import test from "node:test";
import assert from "node:assert/strict";
import parsers from "../wave.js";

const { Samples, textStream, floatStream } = parsers;
const utf8 = text => new TextEncoder().encode(text);
const end = [0x00, 0x00, 0x80, 0x7f];
const join = (...chunks) => Uint8Array.from(chunks.flatMap(chunk => [...chunk]));

function frame(...values) {
  const bytes = new Uint8Array(4 * values.length);
  const view = new DataView(bytes.buffer);
  values.forEach((v, i) => view.setFloat32(i * 4, v, true));
  return join(bytes, end);
}

function stream(decode) {
  const data = new Samples();
  const feed = decode(data);
  return {
    feed,
    expect(rows, invalid = 0) {
      assert.equal(data.invalid, invalid);
      assert.equal(data.total, rows.length);
      assert.deepEqual(rows.map((_, i) => data.at(i)), rows);
    },
  };
}

function everySplit(decode, bytes, row) {
  for (let i = 1; i < bytes.length; i++) {
    const s = stream(decode);
    s.feed(bytes.subarray(0, i));
    s.expect([]);
    s.feed(bytes.subarray(i));
    s.expect([row]);
  }
}

test("FireWater: every split including UTF-8, exponent and CRLF", () => {
  everySplit(textStream, utf8("电压: +3.25, -.5, 2e-3\r\n"), [3.25, -0.5, 0.002]);
});

test("FireWater: coalesced lines, blank line and unfinished suffix", () => {
  const s = stream(textStream);
  s.feed(utf8("0\n\r\nA:1,2\n3,"));
  s.expect([[0], [1, 2]]);
  s.feed(utf8("4\n"));
  s.expect([[0], [1, 2], [3, 4]]);
});

test("FireWater: reject malformed lines and resume at LF", () => {
  const s = stream(textStream);
  s.feed(utf8("1,,2\nbad\nimage:1,2\n1e999\n1,2,3,4,5,6,7,8,9\n42\n"));
  s.expect([[42]], 5);
});

test("FireWater: 1024 bytes accepted, overflow discarded through newline", () => {
  const s = stream(textStream);
  s.feed(utf8(" ".repeat(1023) + "1\n" + " ".repeat(1024)));
  s.feed(utf8("2\n3\n"));
  s.expect([[1], [3]], 1);
});

test("JustFloat: every split inside little-endian floats and the marker", () => {
  const bytes = Uint8Array.of(0, 0, 128, 63, 0, 0, 32, 192, ...end);
  everySplit(floatStream, bytes, [1, -2.5]);
});

test("JustFloat: adjacent frames, eight channels and partial marker", () => {
  const s = stream(floatStream);
  const eight = [0, 1, 2, 3, 4, 5, 6, 7];
  const last = frame(-0.25);
  s.feed(join(frame(1), frame(...eight), last.slice(0, -1)));
  s.expect([[1], eight]);
  s.feed(last.slice(-1));
  s.expect([[1], eight, [-0.25]]);
});

test("JustFloat: empty, misaligned and oversized frames resynchronize", () => {
  const s = stream(floatStream);
  const bytes = join(end, [1, 2, 3], end, frame(1,2,3,4,5,6,7,8,9), frame(5));
  for (const byte of bytes) s.feed(Uint8Array.of(byte));
  s.expect([[5]], 3);
});

test("JustFloat: reject whole rows with NaN or negative infinity", () => {
  const s = stream(floatStream);
  s.feed(join(frame(1, NaN), frame(-Infinity), frame(2, 3)));
  s.expect([[2, 3]], 2);
});

import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { createContext, runInContext } from "node:vm";

// Load the browser scripts in site order. PWM and soft switching require switchingNotes.
const context = createContext();
for (const filename of ["switching.js", "modern.js"]) {
  const source = readFileSync(new URL("../" + filename, import.meta.url), "utf8");
  runInContext(source, context, { filename });
}
const notes = new Map();
runInContext("modernPower", context).register((group, id) => {
  const note = {};
  notes.set(id, note);
  return note;
});

// Pin the IDs from PR #8 so a missing registration cannot silently reduce coverage.
const ids = [
  "pulse-spectrum", "dft-window", "switch-vector", "dq-power", "triplen",
  "buck-perturb", "buck-damping", "boost-rhp", "slope-comp", "pi-current", "delay-margin",
  "diode-recovery", "rect-overlap", "line-inversion", "rl-extinction", "matrix-state",
  "carrier-sync", "deadtime-error", "tank-bandwidth", "zvs-budget",
];

function cases(params) {
  // Slider minimum/default/maximum and every tab index, in Cartesian product.
  let states = [[]];
  for (const param of params) {
    const [, unit, min, max] = param;
    const values = Array.isArray(unit)
      ? Array.from(unit.keys())
      : [...new Set([min, param.at(-1), max])];
    states = states.flatMap(state => values.map(value => [...state, value]));
  }
  return states;
}

function render(id, state) {
  const lesson = notes.get(id)?.modern;
  assert.ok(lesson, "Missing lesson: " + id);
  const values = state ?? lesson.params.map(param => param.at(-1));
  const html = lesson.render(values);
  const label = id + " " + JSON.stringify(values);
  assert.match(html, /<svg\b/, label);
  assert.doesNotMatch(html, /NaN|Infinity|undefined/, label);
  const pairs = html.matchAll(/<dt>([^<]+)<\/dt><dd>([^<]+)<\/dd>/g);
  const readings = Object.fromEntries(Array.from(pairs, ([, name, value]) => [name, value]));
  assert.ok(Object.keys(readings).length, label);
  return readings;
}

for (const id of ids) {
  test(id + ": defaults, limits and options", t => {
    const defaultCount = Object.keys(render(id)).length;
    const states = cases(notes.get(id).modern.params);
    assert.ok(states.length > 0);
    for (const state of states) {
      const readings = render(id, state);
      // The harmonic number in pulse-spectrum is part of the label.
      assert.equal(Object.keys(readings).length, defaultCount, JSON.stringify(state));
      if (id === "matrix-state") {
        const sum = ["uXY", "uYZ", "uZX"].reduce((v, key) => v + parseFloat(readings[key]), 0);
        assert.equal(sum, 0, JSON.stringify(state));
      }
    }
    t.diagnostic(states.length + " parameter combinations");
  });
}

test("DFT: adjacent bins are 50 Hz apart, with unit peak amplitude", () => {
  const a = render("dft-window");
  const b = render("dft-window", [300]);
  assert.equal(a["窗内周期数"], "5");
  assert.equal(b["窗内周期数"], "6");
  assert.equal(a["最高谱线"], "250 Hz");
  assert.equal(parseFloat(b["最高谱线"]) - parseFloat(a["最高谱线"]), 50);
  assert.equal(a["对应峰值"], "1 V");
  assert.equal(b["对应峰值"], "1 V");
});

test("Slope compensation: D = 60%, ramp ratio 0.5", () => {
  const value = Number(render("slope-comp", [60, 0.5])["逐周期倍率 λ"]);
  assert.ok(Math.abs(value + 2 / 3) < 0.005, "Expected λ ≈ −0.67, got " + value);
  assert.equal(render("slope-comp", [60, 0.25])["局部扰动"], "等幅");
});

test("Dead time: reversing current reverses the 6 V error", () => {
  assert.equal(render("deadtime-error", [0, 1, 20])["平均电压误差"], "-6 V");
  assert.equal(render("deadtime-error", [1, 1, 20])["平均电压误差"], "6 V");
});

test("ZVS: 1 nF requires 4 A", () => {
  assert.equal(render("zvs-budget")["临界电流"], "4 A");
  assert.equal(render("zvs-budget", [3, 1])["首次到达"], "未达到");
});

test("RL: extinction angle at α = 90°, φ = 45° and limiting conduction angle", () => {
  assert.equal(render("rl-extinction")["关断角 β"], "220.9°");
  assert.equal(render("rl-extinction", [75, 75])["导通角"], "180°");
});

test("Space vector: all six active states have the same magnitude", () => {
  for (let k = 1; k <= 6; k++) {
    assert.equal(render("switch-vector", [k])["矢量幅值"], "200 V");
  }
});

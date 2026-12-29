// Original study notes. All diagrams use local SVG primitives; no tracking or external runtime.
const modernPower=(()=>{
const refs=[
["Imperix · NPC 中点电压平衡","https://imperix.com/doc/implementation/balancing-of-npc-converters"],
["Imperix · 同步旋转坐标系锁相环","https://imperix.com/doc/implementation/synchronous-reference-frame-pll"],
["TI · 交错 PFC 与均流","https://www.ti.com/lit/an/slyt517/slyt517.pdf"],
["ADI · 开关电源与小信号模型","https://www.analog.com/en/resources/app-notes/an-140.html"],
["TI · SiC 栅极驱动","https://www.ti.com/lit/eb/slyy169/slyy169.pdf"],
["TI · LLC 谐振变换器设计","https://www.ti.com/lit/ug/sluu467/sluu467.pdf"],
["Imperix · 单相逆变器","https://imperix.com/doc/implementation/introduction-to-single-phase-inverter"],
["ADI · 同步整流","https://www.analog.com/en/resources/design-notes/synchronous-rectification-aids-lowvoltage-power-supplies.html"],
["Imperix · 矢量电流控制","https://imperix.com/doc/implementation/vector-current-control"],
["TI · 临界导通 PFC","https://www.ti.com/lit/ds/symlink/ucc28050.pdf"],
["MathWorks · 对称分量","https://www.mathworks.com/help/simscape-electrical/ref/inversesymmetricalcomponentstransform.html"],
["TI · 三电平 Buck","https://www.ti.com/lit/an/slyt807/slyt807.pdf"],
["TI · 移相全桥","https://www.ti.com/lit/ug/tidu248/tidu248.pdf"],
["Imperix · 级联 H 桥","https://imperix.com/doc/implementation/cascaded-h-bridge-converter-control"],
["TI · GaN 第三象限导通","https://www.ti.com/lit/an/snoaa36/snoaa36.pdf"],
["MathWorks · Clarke 与 Park 变换","https://www.mathworks.com/discovery/clarke-and-park-transforms.html"],
["MathWorks · 方波的傅里叶展开","https://blogs.mathworks.com/cleve/2014/02/03/surprising-svd-square-waves-and-pi/"],
["ADI · 环路频响与稳定性","https://www.analog.com/en/resources/technical-articles/understanding-power-supply-loop-stability-and-compensation-part-2.html"]
];
const sixthBook="https://aijiaocai.com/textbook/details?textbook_id=3776034";
const reading={
 pulse:["MIT · 周期脉冲的傅里叶级数","https://web.mit.edu/6.003/F11/www/handouts/lec16.pdf"],
 fft:["MathWorks · FFT 与单边幅值谱","https://www.mathworks.com/help/matlab/ref/fft.html"],
 svm:["Imperix · 空间矢量调制","https://imperix.com/doc/wp-content/uploads/post_to_pdf/TN145.pdf"],
 power:["Imperix · 跟网型逆变器的功率控制","https://imperix.com/doc/wp-content/uploads/post_to_pdf/TN167.pdf"],
 neutral:["Electrical Installation Guide · 中性线与三次谐波","https://www.electrical-installation.org/enwiki/Sizing_the_neutral_conductor"],
 rhp:["TI · TPS43000 升压级的右半平面零点","https://www.ti.com/lit/ds/symlink/tps43000.pdf"],
 slope:["TI · 电流模式控制与斜坡补偿","https://www.ti.com/lit/an/snva555/snva555.pdf"],
 pi:["Imperix · PI 电流控制","https://imperix.com/doc/wp-content/uploads/post_to_pdf/TN109.pdf"],
 delay:["Imperix · 数字控制延时","https://imperix.com/doc/help/discrete-control-delay"],
 qrr:["TI · 体二极管反向恢复","https://www.ti.com/lit/ta/ssztc00/ssztc00.pdf"],
 overlap:["Iowa State · 换相重叠与直流侧电压","https://home.engineering.iastate.edu/~jdm/hvdclearn/AllYear1Modules/Module%201a.pdf"],
 inv:["Iowa State · 逆变与换相角度","https://home.engineering.iastate.edu/jdm/ee552/HVDC2.pdf"],
 rl:["IIT Bombay · 单相交流调压","https://www.ee.iitb.ac.in/~sequel/sequelapp/PE_AC_controller_1.pdf"],
 matrix:["ETH Zürich · 矩阵变换器","https://www.ams-publications.ee.ethz.ch/uploads/tx_ethpublications/IECON_2008_tutorial-301.pdf"],
 dead:["Imperix · 死区时间","https://imperix.com/doc/help/dead-time-selection-for-imperix-power-modules"],
 res:["MIT · 串联谐振带宽与品质因数","https://web.mit.edu/6.101/www/s2020/handouts/L01_4.pdf"],
 zvs:["TI · 移相全桥零电压换流设计","https://www.ti.com/lit/an/slua107a/slua107a.pdf"]
};
const book="https://aijiaocai.com/textbook/details?textbook_id=526102";
const A="var(--accent)",B="var(--sky)",C="var(--ink)",M="var(--muted)",G="var(--line)";
const pi=Math.PI,sin=Math.sin,cos=Math.cos,rad=v=>v*pi/180,f=(x,d=2)=>Number(x.toFixed(d)).toString();
const path=(d,c=M,w=2)=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linejoin="round" stroke-linecap="round"/>';
const label=(x,y,s,c=C,size=15)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" fill="'+c+'" font-size="'+size+'">'+s+'</text>';
const dot=(x,y,c=C,r=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const svg=(s,h,alt)=>'<svg viewBox="0 0 440 '+h+'" role="img" aria-label="'+alt+'">'+s+'</svg>';
const box=(x,y,w,h,s,c=M)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5" stroke="'+c+'" stroke-width="1.7" fill="var(--panel)"/>'+label(x+w/2,y+h/2+5,s,c);
const coil=(x,y)=>path('M'+x+' '+y+' q7 -22 14 0 q7 -22 14 0 q7 -22 14 0 q7 -22 14 0',C);
const cap=(x,y)=>path('M'+x+' '+y+'m-12 -4h24m-24 8h24',C);
const sw=(x,y,name,on)=>path('M'+x+' '+y+'l'+(on?'0':'-13')+' -21',on?B:M,3)+dot(x,y)+dot(x,y-21)+label(x+24,y-5,name,on?B:M,14);
const diode=(x,y,c=M)=>path('M'+x+' '+y+'m-9 -9v18l18 -9z m18 0v18',c);
function plot(series,names,limit=1.2,axis="一个基波周期",base=0){
 let s="",Y=y=>94-(y-base)*68/limit;
 for(let j=0;j<=8;j++)s+=path('M20 '+(26+j*17)+'H420 M'+(20+50*j)+' 26V162',G,1);
 s+=path("M20 94H420",M,1);
 series.forEach((fn,j)=>{
  const color=[A,B,C][j];let d="";
  for(let i=0;i<=400;i++)d+=(i?"L":"M")+(20+i)+" "+f(Y(fn(i/400)));
  s+=path(d,color,2.2)+label(220+(j-(series.length-1)/2)*134,17,names[j],color,14);
 });
 return svg(s+label(220,184,axis,M,13),192,names.join("、")+" 对比曲线");
}
function output(pairs){
 return '<dl>'+pairs.map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join("")+'</dl>'
}
function buck(two,on){
 let s=path("M25 27H98V49 M98 70V113 M98 134V166H25 M98 92H157 M213 92H401V110 M401 146V166H98 M323 92V125 M323 133V166")+sw(98,70,"Q1",on)+sw(98,134,"Q2",!on)+coil(157,92)+cap(323,129)+box(386,110,30,36,"R")+label(185,72,"L₁")+label(299,137,"C")+label(25,18,"+ Uᵢ")+label(28,156,"0")+label(381,81,"+ Uₒ")+dot(98,92)+dot(323,92)+dot(323,166);
 if(two)s+=path("M22 215H96")+box(96,198,68,34,"桥臂 2",A)+path("M164 215H198 M254 215H350V174 Q362 166 350 158 V92 M130 198V166")+coil(198,215)+label(226,195,"L₂")+label(24,205,"+ Uᵢ")+dot(350,92)+dot(130,166);
 return svg(s,two?247:182,two?"两组同步半桥经独立电感接到同一输出，交叉无点不相连":"同步降压电路，高亮为导通开关");
}
function pfc(on){
 return svg(path("M18 55H47M18 120H47 M111 55H141 M197 55H248 M266 55H405V79 M405 115V142H111V120 M225 55V88 M225 109V142 M325 55V94 M325 102V142")+box(47,35,64,106,"整流桥")+label(23,94,"~")+label(122,45,"+")+label(124,130,"−")+coil(141,55)+label(169,30,"L")+diode(257,55,on?M:B)+label(257,31,"D")+sw(225,109,"Q",on)+cap(325,98)+label(349,105,"C")+box(390,79,30,36,"R")+label(388,39,"+ Uₒ")+[225,325].map(x=>dot(x,55)+dot(x,142)).join("")+label(220,170,on?"Q 导通 · 电感储能，电容供电":"Q 关断 · 电源与电感共同供电",B),185,"桥式整流后接 Boost 功率因数校正级");
}
function level(npc,state){
 const states=npc?["1100","0110","0011"]:["1100","1010","0101","0011"];
 let s=path("M52 18H218V32 M218 53V86 M218 107V140 M218 161V194 M218 215V230H52 M218 123H385")+dot(218,123)+label(395,128,"a")+label(35,23,"P")+label(35,235,"N");
 const bits=states[state];
 for(let j=0;j<4;j++)s+=sw(218,53+54*j,"S"+(j+1),bits[j]==="1");
 if(npc)s+=path("M52 18V67 M52 75V171 M52 179V230 M52 123H138 M138 123V105 M138 87V69H218 M138 123V141 M138 159V177H218")+cap(52,71)+cap(52,175)+label(79,75,"C₁")+label(79,179,"C₂")+label(70,114,"O")+dot(52,123)+dot(138,123)+
 '<g transform="translate(138 96) rotate(-90)">'+diode(0,0)+'</g><g transform="translate(138 150) rotate(-90)">'+diode(0,0)+'</g>'+label(111,99,"D₁")+label(111,155,"D₂");
 else s+=path("M218 69H117V119 M117 127V177H218")+cap(117,123)+label(77,129,"Cf")+label(100,108,"+");
 s+=dot(218,69)+dot(218,177)+label(345,64,bits,B,20)+label(345,86,"S1 → S4",M,13)+label(346,164,(npc?["+Udc/2","0","−Udc/2"]:["Uᵢ","Uᵢ/2","Uᵢ/2","0"])[state],A,19)+label(345,186,npc?"相对 O":"相对 N",M,13);
 return svg(s,247,npc?"二极管箝位三电平桥臂":"飞跨电容三电平桥臂");
}
function tank(llc){
 let s=path("M25 50H95 M151 50H201")+coil(95,50)+label(123,26,llc?"Lᵣ":"L")+label(32,39,"uᵢ");
 if(llc)s+=path("M201 37V63 M209 37V63 M209 50H390V78 M390 118V150H25 M281 50V72 M281 128V150")+label(205,26,"Cᵣ")+box(364,78,52,40,"Rac")+dot(281,50)+dot(281,150)+'<g transform="translate(281 72) rotate(90)">'+coil(0,0)+'</g>'+label(252,104,"Lₘ");
 else s+=path("M201 50H390V78 M390 118V150H25 M281 50V96 M281 104V150")+cap(281,100)+dot(281,50)+dot(281,150)+label(254,105,"C")+box(370,78,40,40,"R")+label(385,36,"uₒ");
 return svg(s+dot(25,50)+dot(25,150),166,llc?"LLC 基波等效网络":"逆变桥输出 LC 滤波器");
}
const pages=[];
function lesson(group,id,chapter,title,intro,body,params,render,source,links){
 pages.push({group,id,chapter,title,intro,body,params,render,source,links});
}
const wave=x=>sin(2*pi*x),tri=(x,d)=>(x%=1,x<d?x/d:(1-x)/(1-d));

lesson("power-devices","widegap","3.3–3.6","SiC、GaN 与开关损耗","同样是 10 A，换成高频工作以后，损耗最大的环节可能从导通转到换流。",
["先沿电流路径比较","硅 MOSFET 与 SiC MOSFET 导通时都可以用热态导通电阻估算损耗。SiC 肖特基二极管的少数载流子存储很小，但结电容仍需充放电。增强型 GaN HEMT 没有硅 MOSFET 那样的体二极管，死区仍可反向导通并产生压降。","P导通 ≈ I²rms RDS(on)　　P开关 ≈ (Eon + Eoff) fs","看清测试条件","在实验固定单管有效电流 10 A、热态导通电阻 30 mΩ。开关能量取同一母线电压、电流、温度与栅极电阻下的一组数据。调高频率，观察两种损耗何时相等。","栅极回路也要算","驱动电源平均功耗约为 Qg ΔVg fs。开关节点的高 dv/dt 会通过栅漏电容注入电流，公共源极电感产生的电压还会改变有效栅压。比较器件时应同时查看驱动要求、换流回路和热阻。"],
[["开关频率","kHz",20,500,10,100],["每周期开关能量","µJ",5,100,5,30]],([k,e])=>{
 let p=e*k/1000,h=Math.max(3,p);
 return svg([3,p].map((v,j)=>label(48,37+46*j,j?"开关":"导通")+path("M100 "+(32+46*j)+"h"+(265*v/h),j?B:A,12)+label(400,37+j*46,f(v)+" W")).join(""),110,"单管损耗比较")+output([["两项合计",f(p+3)+" W"],["损耗相等",f(3000/e,1)+" kHz"]])
},[4,14],["power-mosfet","igbt","sync-buck"]);

lesson("dc","sync-buck","4.3","同步整流 · 续流管怎么选？","把 Buck 的续流二极管换成受控 MOSFET，低输出电压、大电流时尤其值得比较。",
["顺着电感电流看两个区间","上管 Q1 导通时，电流由输入经电感流向负载。Q1 关断后电感电流保持原方向，先经下管体二极管（图中省略）续流，再由导通的 Q2 沟道从下往上承载。两管之间需有死区，禁止同时导通。","D ≈ Uₒ/Uᵢ　　Pᴅ ≈ (1−D) VF I　　P₂ ≈ (1−D) I²R","算一个 12 V 转 3 V 的例子","取 VF = 0.5 V、热态 R = 8 mΩ，忽略电流纹波。10 A 时续流支路从 3.75 W 降至 0.60 W。拖动电流看节省多少导通损耗。","轻载为什么可能关掉同步管？","轻载时电感电流可能降为零，继续导通下管会出现反向电流。二极管模拟模式在过零时关断下管。这里没有计入驱动、开关或死区损耗，差值不能直接当作效率增量。"],
[["开关区间",["Q1 供能","Q2 续流"],1],["负载电流","A",1,30,1,10]],([s,i])=>buck(false,!s)+output([["二极管",f(.375*i,3)+" W"],["下管沟道",f(.006*i*i,3)+" W"],["减少",f(.375*i-.006*i*i,3)+" W"]]),[7,3],["buck","widegap","interleave"]);

lesson("dc","interleave","4.4","交错并联 · 纹波如何抵消？","两相 Buck 各自开关一次，输出端为什么会看到两次纹波？",
["并联在电感之后","每相都有独立桥臂和电感，第二相的 PWM 延后半个周期。图中两路输入接同一电源，交叉处无圆点表示不连接。两相电感电流之和减去负载电流，就是流入输出电容的电流。","Δiₗ = Uᵢ D(1−D)/(L fs)","把 D 调到一半","取 24 V、每相 20 µH、100 kHz，假设均流、连续导通。图中只画去掉平均值的交流分量。D = 0.5 时一相恰好上升、另一相等速下降。再把相差改为 0°，合成纹波就会加倍。","纹波小不等于均流","电感或电阻偏差、驱动延迟都会破坏抵消。平均电流偏大的那相可能先饱和，实际控制还要比较各相电流。"],
[["占空比","%",10,90,1,40],["相位差","°",0,180,1,180]],([v,a])=>{
 let d=v/100,r=12*d*(1-d),u=x=>tri(x,d)-.5,w=x=>u(x+1-a/360),z=x=>u(x)+w(x);
 let k=[0,d,a/360,(d+a/360)%1].map(z);
 return buck(true,true)+plot([u,w,z],["相 1","相 2","两相之和"],1.05,"一个开关周期 · 纵轴以单相峰峰值为单位")+output([["单相峰峰值",f(r)+" A"],["合成峰峰值",f(r*(Math.max(...k)-Math.min(...k)))+" A"]])
},[2,3],["sync-buck","boost-pfc"]);

lesson("dc","flycap","4.2","飞跨电容三电平 Buck","利用一只维持在半母线电压的电容，让开关节点多出一个电平。",
["先把四个开关分组","从上至下依次为 S1～S4。S1 与 S4 互补，S2 与 S3 互补，图中省略死区。a 点再接普通 Buck 的输出电感和电容。图中高亮的开关表示接通，1 表示导通。","uₐ ∈ {0，Uᵢ/2，Uᵢ}　　Uₒ = ⟨uₐ⟩","两个中间状态为什么都要用？","设电感电流从 a 流向负载。1010 时由正母线经 S1、Cf、S3 送出，电流进入电容正端。0101 时从负母线经 S4、Cf、S2 续流，电流流出电容正端。两者交替才能调节电荷平衡。","电平越多，代价在哪里？","平衡时可在相邻电平间切换，降低电感承受的电压阶跃。若电容偏离半母线，两种中间电平不再相同，器件电压应力也会偏离设计值。"],
[["开关组合",["1100","1010","0101","0011"],1],["飞跨电容","V",16,32,1,24]],([j,v])=>level(false,j).replace(">Uᵢ/2<",">"+(j===1?48-v:v)+" V<")+output([["母线","48 V"],["a 点",[48,48-v,v,0][j]+" V"],["Cf",["旁路","充电","放电","旁路"][j]]]),[11],["npc","buck"]);

lesson("dc","llc-tank","4.1","LLC 谐振与软开关","先找到两个特征频率，再区分谐振、零电压开通和零电流关断。",
["开关损耗从哪里来？","硬开关换流时，电压与电流有重叠。ZVS 借助换流电流在死区内给开关结电容充放电，使开通前管压接近零。ZCS 则让器件在电流接近零时切换。","fᵣ = 1/(2π√(LᵣCᵣ))　　fₘ = 1/(2π√((Lᵣ+Lₘ)Cᵣ))","看懂基波等效电路","桥输出先经过串联谐振电感 Lᵣ、电容 Cᵣ，再加到励磁电感 Lₘ 与折算交流负载 Rac 的并联支路。副边不导通时 Lₘ 也参与谐振。令角频率 ω = 2πf。串联支路的感抗和容抗相消时，ωLᵣ = 1/(ωCᵣ)。副边开路时再把 Lᵣ 换成 Lᵣ + Lₘ。用上方默认值，两个频率分别约为 134.0 kHz 和 54.7 kHz。两个频率是特征值，实际增益峰值还受负载影响。","ω²LᵣCᵣ = 1　→　fᵣ = 1/(2π√(LᵣCᵣ))<br>fₘ / fᵣ = √[Lᵣ/(Lᵣ + Lₘ)] = √(30/180)","判别 ZVS 的边界","改变频率观察串联支路净电抗。负值只代表该支路偏容性。判断整个谐振腔还要加上并联支路，检查换流电流方向及其在死区内能否移走所需电荷。"],
[["Lᵣ","µH",10,100,1,30],["Lₘ","µH",60,500,10,150],["Cᵣ","nF",10,150,1,47],["开关频率","kHz",30,400,1,134]],([l,m,c,k])=>{
 let fr=x=>1e4*Math.sqrt(10)/(2*pi*Math.sqrt(x*c)),w=2*pi*k*1000;
 return tank(true)+output([["fᵣ",f(fr(l),1)+" kHz"],["fₘ",f(fr(l+m),1)+" kHz"],["串联电抗",f(w*l*1e-6-1e9/(w*c))+" Ω"]])
},[5],["psfb","tuning"]);
lesson("dc","psfb","4.1.5","移相全桥 · 从相位差到有效占空比","两个桥臂各保持 50% 占空比，调节它们的相对时序来控制送入变压器的电压脉宽。",
["相同电位时原边电压为零","把全桥两个中点分别记为 A、B。两上管同时导通时，A、B 都在正母线，原边虽有环流，施加电压却是零。两臂电位相反时才出现正、负母线电压。","uAB = uA − uB　　D有效 ≈ φ / 180°","从零移相拖到半周期","三条波形自上而下分轨显示，原边中线为零，正负幅值均等于母线电压。移相角 φ 取 0°～180°。每半周期两臂电位不同的时间为 Δt = Tₛ φ/360°，全波整流后两段同向脉冲合计持续 2Δt。φ = 90° 时一半时间原边有电压。假设副边全波整流、连续导通、有效匝比 Ns/Np = 0.1，母线 400 V，则理想输出约 20 V。忽略换流时间，记 n = Ns/Np，D 为有效占空比。输出电感在送能段承受 nUᵢ − Uₒ，续流段承受 −Uₒ，按伏秒平衡得","D = 2Δt/Tₛ = φ/180°<br>D(nUᵢ − Uₒ) + (1 − D)(−Uₒ) = 0<br>Uₒ = nUᵢD = 0.1 × 400 × 0.5 = 20 V","轻载的两个限制","漏感有助于结电容换流，但电流反向需要时间，造成副边有效占空比损失。轻载时换流能量不足，尤其要检查滞后桥臂能否实现 ZVS。"],
[["移相角","°",0,180,1,90]],([a])=>{
 let u=x=>+(x%1<.5),v=x=>u(x+1-a/360);
 return plot([x=>u(x)*.52+.53,x=>v(x)*.52-.26,x=>(u(x)-v(x))*.26-.8],["A 点","B 点","原边 uAB"],1.12,"一个开关周期 · A、B 相对负母线，原边取差").replace("</svg>",path("M20 142.57H420",M,0.7)+"</svg>")+output([["有效占空比",f(a/1.8,1)+"%"],["理想输出",f(40*a/180)+" V"]])
},[12],["bridge","llc-tank"]);

lesson("ac","boost-pfc","8.1–8.4","Boost 有源功率因数校正（PFC）","整流后直接接大电容，只有在电源电压接近峰值时才容易充电。加入升压级可主动拉宽取电区间。",
["让整流桥看起来像电阻","慢速电压环根据直流母线误差给出功率需求，快速电流环使电感平均电流跟踪整流电压的绝对值。经桥还原极性后，交流电流就能接近同相正弦。","uᵣ = √2 U sin θ　　D ≈ 1 − uᵣ/Uₒ","在一个开关周期内看伏秒平衡","正半周内 Q 接通时电感电压为 uᵣ，关断时为 uᵣ − Uₒ。假定连续导通、一个周期内输入不变，令电感伏秒和为零。固定 220 V 有效值、400 V 母线，观察峰顶与过零附近的差别。","CCM、临界导通与 DCM","CCM 的电流谷值大于零。临界导通在电流刚回到零时开启下一周期，DCM 还留一段零电流区间。近过零点可能不再满足 CCM，图中占空比不能直接作为驱动指令。"],
[["区间",["接通","关断"],0],["电角度","°",1,179,1,60]],([j,a])=>{
 let u=220*Math.SQRT2*sin(rad(a));return pfc(!j)+output([["整流瞬时值",f(u,1)+" V"],["电感电压",f(u-j*400,1)+" V"],["CCM 占空比",f(100-u/4,1)+"%"]])
},[2,9],["pf-thd","boost","grid-dq"]);
lesson("ac","pf-thd","8.1、8.5","功率因数 · 同相为何仍小于 1？","让电流基波对准电压，再加一点三次谐波，观察有效值和有功功率。",
["分清相位与畸变","设电源电压是纯正弦，U = 220 V，基波电流 I₁ = 5 A。三次谐波与电压基波在完整周期内正交，不能增加平均功率，却增加导线中的有效电流。","PF = P/(UI) = cos φ₁ / √(1 + THDᵢ²)","只改变一个量","保持相移为零，把三次电流有效值调到基波的 50%。此时 THD 为 0.5，PF 约为 0.894，P 仍是 1100 W。反过来，把谐波清零，PF 就只取决于相移。","三相系统如何校正","三相 PWM 整流器用交流侧电感控制网侧电流。在电网电压定向坐标系中，直流母线电压环给出有功电流需求，无功给定可取零。若电压也有谐波，应回到平均瞬时功率与有效值定义。"],
[["基波滞后","°",0,85,1,0],["三次谐波 / 基波","%",0,100,1,50]],([a,h])=>{
 let i=5*Math.hypot(1,h/100),p=1100*cos(rad(a));
 return plot([wave,x=>wave(x-a/360)+h/100*wave(3*x)],["电压","电流"],2,"各自按基波峰值归一化")+output([["I 有效值",f(i)+" A"],["有功功率",f(p,1)+" W"],["PF",f(p/220/i,3)]])
},[2,8],["fourier-lab","boost-pfc","harmonics"]);

lesson("inverter","npc","6.3–6.4","NPC 三电平逆变器 · 箝位与中点","同一根相线可接到正端、中点或负端。切换 P、O、N，看四只开关怎样组合。",
["以直流中点 O 为参考","两只串联电容各承担半母线电压。P 态接通上面两管，N 态接通下面两管。O 态只开内侧两管，正向输出电流从 O 经 D₁、S2 流出，反向电流从 a 经 S3、D₂ 回到 O。图中省略反并联二极管，蓝色表示门极指令。","uₐO ∈ {+Udc/2，0，−Udc/2}　　uₐᵦ = uₐO − uᵦO","为何需要中点平衡？","O 态会改变两只电容的电荷分配。两端电压失衡后，正负台阶不再等高。三相空间矢量调制可在产生相同线电压的冗余状态之间分配作用时间，调节中点电流。","调制与拓扑分开理解","层叠载波法用上下两条三角载波和同一参考波比较，决定相电平。级联 H 桥则把多个独立直流单元的输出串联，N 个等压单元可产生 2N+1 个相电平。"],
[["桥臂状态",["P 正","O 零","N 负"],1],["母线电压","V",200,800,20,600]],([j,u])=>level(true,j)+output([["相对中点",(1-j)*u/2+" V"],["门极指令",["1100","0110","0011"][j]]]),[0,13],["svpwm","flycap","vsi"]);

lesson("inverter","spwm-filter","7.2–7.4","独立逆变 · SPWM 与 LC 输出滤波","怎样保留 50 Hz 基波，同时削弱高频开关分量？先看输出网络，再看反馈控制。",
["把桥输出看作电压源","上图左侧接逆变桥，右侧是电阻负载。电感限制电流变化率，电容为高频电流提供旁路。忽略寄生参数，令桥端平均电压为输入，可得二阶低通。","H(s) = 1 / [LCs² + (L/R)s + 1]","谐振频率不是截止频率的同义词","固定 R = 10 Ω。调节 L、C 比较基波与 20 kHz 分量的增益。无阻尼固有频率 f₀ = 1/(2π√LC)，在该频率的增益随负载阻尼变化，未必是 −3 dB。","负载突变时谁先响应？","独立供电希望负载电压稳定。负载突然加重时，电容先放电，电压外环提高电流给定，电感电流内环再调整桥输出。设计还需检查空载谐振和数字延迟。"],
[["滤波电感","mH",.2,5,.1,2],["滤波电容","µF",2,60,1,10]],([l,c])=>{
 let L=l/1000,H=c*1e-6,db=k=>-20*Math.log10(Math.hypot(1-(2*pi*k)**2*L*H,2*pi*k*L/10));
 return tank(false)+output([["f₀",f(1/(2*pi*Math.sqrt(L*H)),1)+" Hz"],["50 Hz",f(db(50))+" dB"],["20 kHz",f(db(2e4),1)+" dB"]])
},[6,3],["spwm","grid-dq","buck-model"]);

lesson("inverter","grid-dq","7.5–7.6、8.5","并网变流器 · 锁相与电流双环","独立供电关注端电压，接入强电网后，桥端与电网之间的电压差决定电流变化。",
["先让 d 轴跟住电网","同步旋转坐标锁相环将电网电压变换到 dq 轴，用 q 轴电压误差经 PI 校正估计角频率，再积分得到相角。锁定正序时 vq ≈ 0、vd > 0。","P = 1.5 vd id　　Q = −1.5 vd iq","约定方向再调电流","采用幅值不变变换，q 轴超前 d 轴 90°，电流由变流器流向电网为正。取相电压峰值 311 V。id 为负表示从电网吸收有功，iq 为负时输出正无功。图中圆表示电流矢量幅值上限 10 A。","解耦怎么来？","在串联 R、L 接口下，ud = vd + Rid + L·did/dt − ωLiq，uq = vq + Riq + L·diq/dt + ωLid。把电网电压和交叉项前馈，PI 可主要调节各自轴电流。越过电流圆时要重新分配指令。"],
[["id","A",-10,10,.5,6],["iq","A",-10,10,.5,-3]],([d,q])=>{
 let m=Math.hypot(d,q);
 return svg('<circle cx="220" cy="107" r="89" fill="none" stroke="'+M+'" stroke-dasharray="4 4"/>'+path("M100 107H340M220 5V210",M,1)+label(354,112,"d")+label(235,17,"q")+path("M220 107l"+8.9*d+" "+(-8.9*q),B,3)+dot(220+8.9*d,107-8.9*q,B,5),216,"dq 电流矢量与限幅圆")+output([["有功",f(.4665*d,3)+" kW"],["无功",f(-.4665*q,3)+" kvar"],[m>10?"超出上限":"指令幅值",f(m)+" A"]])
},[1,8],["clarke-park","svpwm","pf-thd"]);

lesson("methods","fourier-lab","2.1","傅里叶级数 · 方波如何拆成正弦？","把双极性方波逐项合成，观察基波、奇次谐波和跳变附近的过冲。",
["先利用对称性","取前半周 +1、后半周 −1 的周期方波。平均值为零，半波反对称消去偶次项，原点奇对称消去余弦项。对每个正弦基函数做一个周期的投影，得到奇次峰值 4/(nπ)。","u(θ) ≈ (4/π) [sin θ + sin(3θ)/3 + …]","有效值如何合成","各次正弦在整周期内正交，所以总有效值的平方等于各项有效值平方和。完整方波有效值为 1，基波有效值为 2√2/π。图中 THD 仅统计已保留的谐波，以基波有效值为分母。","为什么边缘还有尖峰？","随着项数增加，跳变点附近的振铃区域变窄，但最大相对过冲不趋于零，这就是吉布斯现象。实际用 FFT 测量时，非整周期截取还会造成频谱泄漏。"],
[["保留奇次项数","项",1,25,1,5]],([n])=>{
 let k=Array.from({length:n},(_,i)=>2*i+1),s=k.reduce((a,h)=>a+1/h**2,0);
 return plot([x=>x<.5?1:-1,x=>4/pi*k.reduce((a,h)=>a+wave(h*x)/h,0)],["原方波","部分和"],1.35)+output([["最高次数",2*n-1],["部分和 RMS",f(Math.sqrt(8*s)/pi,4)],["部分和 THD",f(100*Math.sqrt(s-1),1)+"%"]])
},[16,6],["harmonics","pf-thd","bridge"]);
lesson("methods","clarke-park","2.2–2.3","Clarke、Park 与瞬时功率","把三相正弦投影到静止 αβ 平面，再让坐标轴跟着电压矢量旋转。",
["从三相到两相","采用幅值不变约定，a 相沿 α 正轴。无零序时 a+b+c=0，只有两个独立量。令 a = cos θ，b、c 分别滞后和超前 120°，则 α = cos θ、β = sin θ。","α = (2a−b−c)/3　　β = (b−c)/√3","从静止轴到旋转轴","坐标轴转过 γ 后，d = α cos γ + β sin γ，q = −α sin γ + β cos γ。让 γ 跟随 θ，d、q 就是常数。上图实线为单位电压，紫色轴是旋转坐标，灰色轴固定。","瞬时功率与归一化","在无零序、幅值不变变换下 p = 1.5(uαiα + uβiβ)，旋转后也等于 1.5(udid + uqiq)。若改用功率不变归一化，系数随之变化，不能把两套公式混用。"],
[["电压角 θ","°",0,360,1,45],["坐标角 γ","°",0,360,1,45]],([a,b])=>{
 let x=cos(rad(a)),y=sin(rad(a)),line=(u,v,k)=>path("M220 115l"+u+" "+v,k,3);
 return svg(path("M83 115H357 M220 8V222",M,1)+label(373,120,"α")+label(203,16,"β")+'<g transform="rotate('+(-b)+' 220 115)">'+line(92,0,A)+line(0,-92,A)+'</g>'+label(220+108*cos(rad(b)),120-108*sin(rad(b)),"d",A)+label(220-108*sin(rad(b)),120-108*cos(rad(b)),"q",A)+line(x*75,-y*75,B)+dot(220+x*75,115-y*75,B,5),236,"静止、旋转坐标系与电压矢量")+output([["α / β",f(x)+" / "+f(y)],["d / q",f(cos(rad(a-b)))+" / "+f(sin(rad(a-b)))]])
},[15,8],["grid-dq","svpwm","sequence","switch-vector","dq-power"]);
lesson("methods","sequence","2.4","对称分量 · 三相不平衡怎么拆？","只降低 a 相的幅值，观察原来平衡的三相电压中出现了多少负序和零序。",
["三个同频相量组","正序按 a、b、c 顺序，负序反向，零序三相同相。令算子 z = exp(j120°)，三相电压相量分别为 A、B、C。","U₀ = (A+B+C)/3；U₁ = (A+zB+z²C)/3；U₂ = (A+z²B+zC)/3","单相跌落的算例","令 A = k，B = z²，C = z，幅值用标幺值表示。于是 U₁ = (k+2)/3，U₂ = U₀ = (k−1)/3。上图显示幅值，负号所代表的 180° 相移不在柱长中体现。","为什么 dq 中出现二倍频？","负序相对静止坐标反向旋转，在正序同步坐标中以两倍基频反向旋转。零序电压在线电压相减时抵消。三线制无中性线回路时，零序线电流无法流通。"],
[["a 相剩余电压","%",0,100,5,70]],([v])=>{
 let p=(v/100+2)/3,n=1-p;
 return svg([p,n,n].map((u,j)=>label(40,32+j*43,["正序","负序","零序"][j])+path("M85 "+(27+j*43)+"h260",G,10)+(u?path("M85 "+(27+j*43)+"h"+260*u,[B,A,M][j],10):"")+label(392,32+j*43,f(u,3))).join(""),138,"三序电压标幺幅值")+output([["负序 / 正序",f(100*n/p,2)+"%"]])
},[10,1],["clarke-park","grid-dq"]);

lesson("dynamics","buck-model","5.1–5.3","Buck · 从开关状态到小信号模型","占空比突然增大时，电感电流先变化，电容电压随后变化。两个储能元件对应两个状态。",
["第一步 · 对一个开关周期求平均","在连续导通且纹波较小时，开通时电感电压为 Uᵢ−uₒ，续流时为 −uₒ。按 d 和 1−d 加权，得到 L·di/dt = dUᵢ−uₒ。输出节点满足 C·duₒ/dt = i−uₒ/R。","稳态　Uₒ = D Uᵢ　　I = Uₒ/R","第二步 · 在工作点附近线性化","把 d 写成 D + d̂，输入和输出也分成稳态量与扰动。忽略扰动乘积 d̂·ûᵢ，得到 L·dî/dt = Uᵢ d̂ + Dûᵢ − ûₒ。令输入扰动为零，消去电感电流即可得到控制到输出的传递函数。","Gvd(s) = Uᵢ / [LCs² + (L/R)s + 1]","第三步 · 到 PID 平台验证","这里固定输入 24 V、负载 6 Ω、占空比 0.5。点击实验区的链接，把当前系数带入 PID Lab。被控对象的输入是占空比扰动，输出是电压扰动。该模型忽略 ESR、采样延时及限幅，只在远低于开关频率的范围内使用。"],
[["电感","µH",20,500,10,100],["电容","µF",50,1000,10,220]],([l,c])=>{
 let a=l*c*1e-12,b=l*1e-6/6;
 return buck(false,true)+output([["固有频率",f(1/(2*pi*Math.sqrt(a)))+" Hz"],["阻尼比",f(b/(2*Math.sqrt(a)),3)]])+'<p>分子 <code>24</code>　分母 <code>'+a.toExponential(4)+' '+b.toExponential(4)+' 1</code></p><a href="#pid-buck-'+l+'-'+c+'">将此模型带入 PID Lab →</a>'
},[3],["buck-perturb","buck-damping","loop-gain","buck","spwm-filter"]);

lesson("dynamics","loop-gain","5.4–5.5","PWM 增益与闭环相位裕度","把控制电压、占空比、输出和反馈串起来，看看增加增益怎样改变交越频率。",
["先统一各环节单位","锯齿波峰峰值为 Vm，控制电压在斜坡范围内时，小信号 PWM 增益为 1/Vm。令补偿器为 Gc，功率级为 Gvd，采样系数为 H，则环路增益为 Gc Gvd H / Vm。","T(s) = K / [(1+s/ω₁)(1+s/ω₂)]","用两个实极点做实验","这里单独取一个简化环路，第一极点 100 Hz，第二极点可调。横轴为对数频率，水平线是 0 dB。找到增益等于 1 的位置 fc，再用 180° 加上该处环路相角得到相位裕度。","为什么不能只追求带宽？","增大 K 通常把交越点推向高频，此时两个极点带来的相位滞后更大。若还有纯延时 Td，在 fc 处会再损失 360°·fc·Td。本例无右半平面极点且只有一个交越点，复杂系统要检查完整频响。"],
[["直流增益 K","倍",2,100,1,20],["第二极点","Hz",300,10000,100,2000]],([k,h])=>{
 let db=x=>20*Math.log10(k/Math.hypot(1,x/100)/Math.hypot(1,x/h)),a=10,b=1e5;
 for(let j=0;j<48;j++){let t=(a+b)/2;if(db(t)>0)a=t;else b=t}
 let pm=180-(Math.atan(a/100)+Math.atan(a/h))*180/pi;
 return plot([x=>db(10**(1+4*x))],["幅值 / dB"],110,"10 Hz　　100 Hz　　1 kHz　　10 kHz　　100 kHz").replace('</svg>',dot(20+100*Math.log10(a/10),94,B,5)+label(390,88,"0 dB",M,12)+'</svg>')+output([["交越频率",f(a,1)+" Hz"],["相位裕度",f(pm,1)+"°"]])
},[17,3],["buck-model","grid-dq","pi-current","delay-margin"]);

// 频谱与三相量。柱高按本组最大绝对值归一化，负值画在基线下方。
function stems(values,caption,step=1){
 const signed=values.some(v=>v<0), y=signed?89:150, scale=(signed?68:124)/(Math.max(...values.map(Math.abs))||1);
 const dx=392/(values.length-1);
 let s=path("M16 "+y+"H424",M,1);
 values.forEach((v,k)=>{
  const x=24+k*dx, tip=y-v*scale, color=v<0?B:A;
  s+=path("M"+x+" "+y+"V"+tip,color,Math.min(8,dx*.44))+dot(x,tip,color,2);
  if(k%step===0)s+=label(x,173,k,M,13);
 });
 return svg(s+label(220,198,caption,M,13),206,caption);
}
lesson("methods","pulse-spectrum","2.1.1","矩形脉冲 · 哪些谐波会消失？","固定脉冲高度，只改宽度，看看频谱中哪些位置会落到零。",[
 "先看第 0 根谱线","把每周期宽 DT、高 12 V 的正脉冲放在时间原点两侧，其余时间为零。一个周期的面积除以 T 就是直流分量。波形关于原点对称，正弦系数为零。",
 "U₀ = 12D　　aₙ = (2/T)∫<sub>−DT/2</sub><sup>DT/2</sup> 12 cos(2πnt/T) dt<br> Aₙ = |aₙ| = 24|sin(nπD)|/(nπ)，n ≥ 1",
 "把占空比调成 25%","此时直流为 3 V，基波峰值约 5.40 V。第 4、8、12 次谐波都满足 nD 为整数，积分恰好跨过整周期，正负面积抵消。",
 "平移脉冲会怎样？","把同一脉冲移到周期起点，正弦系数一般不再为零，但各次幅值不变。图中画的是单边峰值谱，计算交流分量的有效值还要除以 √2。"],
 [["占空比 D","%",5,95,5,25],["谐波次数 n","次",1,12,1,4]],([d,n])=>{
 const a=Array.from({length:13},(_,k)=>k?24*Math.abs(sin(k*pi*d/100))/(k*pi):12*d/100);
 return stems(a,"谐波次数 n · 第 0 项为直流")+output([["直流",f(a[0])+" V"],["基波峰值",f(a[1])+" V"],["第 "+n+" 次峰值",f(a[n])+" V"]]);
},["pulse"],["fourier-lab","dft-window","pwm-spectrum"]);

lesson("methods","dft-window","2.1.2","DFT · 单一正弦为什么有好几根谱线？","每秒采 3200 点，取连续 64 点做一次离散傅里叶变换。把 250 Hz 调到 275 Hz 试试。",[
 "每根谱线相隔多少？","第 k 个频点用一段恰好转 k 圈的复指数去匹配信号。这里记录窗为 N/fₛ = 20 ms，频点间距为 50 Hz。FFT 是计算 DFT 的快速算法。",
 "X[k] = Σ x[n] exp(−j2πkn/N)，n = 0,…,N−1<br>fₖ = kfₛ/N　　Δf = fₛ/N",
 "整周期与频谱泄漏","1 V 峰值的 250 Hz 正弦在窗内走完 5 周期，k = 5 处读到 1 V。275 Hz 只走完 5.5 周期，矩形窗截取的片段周期延拓后不再是原正弦，能量分散到相邻频点。",
 "单边谱怎么读？","实信号的正负频率成共轭对，合并后取 2|X[k]|/N。直流和第 32 点各自只算一次。最大谱线所在频率只是估计，补零能加密显示，不能替代更长的观测时间。"],
 [["正弦频率","Hz",100,1400,5,250]],([hz])=>{
 const spectrum=Array.from({length:33},(_,k)=>{
  let re=0,im=0;
  for(let n=0;n<64;n++){
   const v=wave(hz*n/3200),p=2*pi*k*n/64;
   re+=v*cos(p);im-=v*sin(p);
  }
  return Math.hypot(re,im)*(k===0||k===32?1:2)/64;
 });
 const peak=Math.max(...spectrum);
 return stems(spectrum,"频点 k · 相邻谱线间隔 50 Hz",4)+output([["窗内周期数",f(hz/50)],["最高谱线",spectrum.indexOf(peak)*50+" Hz"],["对应峰值",f(peak,3)+" V"]]);
},["fft"],["pulse-spectrum","harmonics"]);

lesson("methods","switch-vector","2.2.3","空间矢量 · 八种开关状态落在哪里？","逐个切换三相桥臂，对照线电压、共模电压和 αβ 平面中的位置。",[
 "先确定电压参考点","三相两电平桥的直流母线为 300 V。以负端为参考，1 表示上管导通，0 表示下管导通。三相桥臂电压分别是 300 倍的 a、b、c 三个开关位。",
 "uα = 300(2a−b−c)/3　　uβ = 300(b−c)/√3<br>uAB = 300(a−b)　　u共模 = 300(a+b+c)/3",
 "为什么外面只有六个点？","100 对应 (200, 0) V，110 对应 (100, 173.2) V。两者长度同为 200 V，方向差 60°。依次切换得到正六边形的六个顶点。",
 "比较 000 和 111","两种状态的线电压都为零，矢量都在原点，但共模电压相差 300 V。调制时分配两个零矢量的时间，还会影响桥臂切换顺序。"],
 [["开关状态",["000","100","110","010","011","001","101","111"],1]],([k])=>{
 const bits=[0,4,6,2,3,1,5,7][k],a=bits>>2,b=bits>>1&1,c=bits&1;
 const xy=j=>[220+86*cos(j*pi/3),111-86*sin(j*pi/3)];
 const pts=Array.from({length:6},(_,j)=>xy(j));
 const x=220+43*(2*a-b-c),y=111-43*Math.sqrt(3)*(b-c);
 return svg(path("M82 111H358M220 10V212",G)+label(370,116,"α")+label(207,16,"β")+path("M"+pts.join("L")+"Z",M,1)+pts.map(p=>dot(...p,B)).join("")+path("M220 111L"+x+" "+y,A,3)+dot(x,y,A,6),222,"开关矢量与六边形")+output([["矢量幅值",k===0||k===7?"0 V":"200 V"],["线电压 AB",300*(a-b)+" V"],["共模电压",100*(a+b+c)+" V"]]);
},["svm",15],["clarke-park","svpwm","pwm-bus"]);

lesson("methods","dq-power","2.3、7.5.3","dq 功率 · 无功的负号从哪里来？","保持电流峰值不变，让电流从滞后变为超前，观察 P、Q 怎样变化。",[
 "先定电流方向","对称正弦三相电源向负载送电，电流流入负载为正，感性负载吸收的无功为正。采用幅值不变变换，d 轴跟随电压，q 轴沿正转方向超前 d 轴 90°。",
 "P = 1.5(u_d i_d + u_q i_q)<br>Q = 1.5(u_q i_d − u_d i_q)",
 "用峰值算一遍","相电压峰值 310 V，电流峰值 10 A，滞后 30° 时 i_d = 8.66 A，i_q = −5 A。此时 u_q = 0，得到 P ≈ 4.03 kW，Q = 2.325 kvar。",
 "i_d = Iₘ cos φ　　i_q = −Iₘ sin φ",
 "换个方向再检查","把滞后角调到 −30°，有功不变而无功反号。若改用并网逆变器的注入电流，先核对功率参考方向。图中为同一相按各自峰值归一化的波形。"],
 [["电流滞后角 φ","°",-90,90,5,30]],([p])=>{
 const a=rad(p);
 return plot([wave,x=>wave(x-p/360)],["相电压","相电流"])+output([["有功 P",f(4.65*cos(a))+" kW"],["无功 Q",f(4.65*sin(a),3)+" kvar"],["q 轴电流",f(-10*sin(a))+" A"]]);
},["power",8],["clarke-park","grid-dq","pf-thd"]);

lesson("methods","triplen","2.4","三次谐波 · 中性线电流为何会相加？","三相负载相同，基波在中性线抵消。把谐波次数从 1 调到 3 再看。",[
 "把时间差换成相位差","三相四线制中，假定三相电流波形完全相同，依次相差基波周期的三分之一。对第 h 次谐波，同样的时间差对应 h 倍的相位差。",
 "İₙ = İₐ [1 + exp(−j2πh/3) + exp(j2πh/3)]",
 "按余数判断相序","h 除以 3 余 1 为正序，余 2 为负序，余 0 为零序。5 次和 7 次的相序相反，但三相相加都为零。3 次和 9 次的三相分量同相。",
 "算的是哪一条线？","若每相三次谐波有效值为 4 A，以流回电源为中性线正方向，中性线该次有效值为 12 A。不同次数要按平方和开方合成。三相三线制没有这条中性线回路。"],
 [["谐波次数 h","次",1,15,1,3],["每相该次有效值","A",1,10,1,4]],([h,i])=>{
 const phases=[0,-1,1].map(j=>x=>wave(x+j*(h%3)/3));
 return plot(phases,["a 相","b 相","c 相"],1.15,"基波 50 Hz · 图示 "+50*h+" Hz 的一个周期 · 同相时重合")+output([["相序",["零序","正序","负序"][h%3]],["相位差",h%3*120+"°"],["中性线有效值",(h%3?0:3*i)+" A"]]);
},["neutral",10],["sequence","harmonics","pf-thd"]);

// 从平均模型到电流环
lesson("dynamics","buck-perturb","5.2","小信号线性化 · 丢掉的乘积有多大？","输入电压和占空比一起变化，比较 Buck 新稳态的精确值与一阶估计。",[
 "从同一个工作点出发","理想 Buck 保持连续导通，初始输入 24 V，占空比 0.5，输出 12 V。分别给输入和占空比一个增量，把乘积完全展开。",
 "ΔUₒ = 0.5ΔUᵢ + 24ΔD + ΔUᵢΔD",
 "对照两种算法","输入增加 4 V，占空比增加 0.1，线性估计得到 16.4 V，直接算 28 × 0.6 得 16.8 V。差的 0.4 V 正是最后一项。图中两项增量从零同步变到设定值。",
 "为什么叫二阶小量？","两项增量同时减半，前两项各减半，误差只剩四分之一。单独改变一项时误差为零，这只说明理想静态乘积关系，不能据此忽略电感与电容的过渡过程。"],
 [["输入增量","V",-8,8,1,4],["占空比增量","",-0.3,0.3,0.01,0.1]],([u,d])=>{
 const linear=x=>(.5*u+24*d)*x,exact=x=>linear(x)+u*d*x*x;
 return plot([exact,linear],["精确增量","一阶增量"],Math.max(1,Math.abs(linear(1))+Math.abs(u*d)),"扰动由 0 增至设定值 · 中线为零增量")+output([["新稳态",f(12+exact(1))+" V"],["一阶估计",f(12+linear(1))+" V"],["精确值减估计",f(u*d)+" V"]]);
},[3],["buck-model","buck-damping","buck"]);

lesson("dynamics","buck-damping","5.2–5.3","Buck 的双极点 · 负载怎样影响振铃？","固定 L 和 C，改变负载电阻。观察同一个小阶跃下，输出要摆动几次才接近终值。",[
 "把分母写成标准型","理想连续导通 Buck 取 L = 100 µH，C = 100 µF，输出接纯电阻 R。将控制到输出传递函数的分母除以 LC，和标准二阶系统逐项比较。",
 "s² + s/(RC) + 1/(LC) = s² + 2ζω₀s + ω₀²<br>ω₀ = 1/√(LC)　　ζ = √(L/C)/(2R)",
 "电阻变大，阻尼变小","R = 2 Ω 时，ζ = 0.25，固有频率约 1.59 kHz。在欠阻尼条件下，极点虚部决定振铃频率，阶跃峰值比终值高约 44.4%。",
 "ω_d = ω₀√(1−ζ²)　　超调量 = exp(−πζ/√(1−ζ²)) × 100%",
 "什么时候不能照搬？","图中为单位终值的开环小信号响应。R 降到 0.5 Ω 时达到临界阻尼。进入断续导通、加入电容 ESR 或接入闭环后，都要重新写模型。"],
 [["负载 R","Ω",0.5,5,0.1,2]],([r])=>{
 const z=.5/r,w=Math.sqrt(1-z*z);
 const response=x=>{const t=30*x;return 1-Math.exp(-z*t)*(w?cos(w*t)+z*sin(w*t)/w:1+t)};
 return plot([response,()=>1],["输出增量","终值"],1.05,"0 至 3 ms · 归一化响应",1)+output([["阻尼比",f(z,3)],["振铃频率",w?f(1e4*w/(2*pi),0)+" Hz":"无振铃"],["超调量",f(w?100*Math.exp(-pi*z/w):0,1)+"%"]]);
},[3,17],["buck-model","loop-gain","boost-rhp"]);

lesson("dynamics","boost-rhp","5.2–5.3","Boost 右半平面零点 · 升压前为什么先掉压？","在占空比刚增大的瞬间，电感电流来不及变，先看二极管能给输出送去多少电流。",[
 "先看第一个开关周期的平均量","理想 Boost 工作在 CCM，输入 12 V，L = 100 µH，输出为电阻负载。开关导通时二极管截止，输出只在关断段得到电感电流。占空比增加 0.01，平均送出电流先减少约 0.01I_L。",
 "C·duₒ/dt = (1−d)i_L − uₒ/R　　L·di_L/dt = Uᵢ − (1−d)uₒ",
 "再看传递函数的分子","固定输入，对两式线性化。令 a = 1−D，消去电感电流扰动，分子为 aUₒ − sLI_L。代入 I_L = Uₒ/(Ra)，得到正实零点。",
 "Gvd(s) = (aUₒ − sLI_L)/(LCs² + Ls/R + a²)<br>f_z = R(1−D)²/(2πL)",
 "升压比越高，零点越低","D = 0.5、R = 12 Ω 时，稳态输出 24 V，零点约 4.77 kHz。增大 D，最终电压升高，但零点向低频移动。它使相位进一步滞后，设计电压环时要留出频率间隔。"],
 [["占空比 D","%",20,70,1,50],["负载 R","Ω",6,24,1,12]],([d,r])=>{
 const a=1-d/100,i=12/(a*a*r);
 return svg(box(18,36,104,42,"电感电流",A)+path("M122 57H190M180 50L190 57L180 64",A)+box(190,36,90,42,"1 − d",B)+path("M280 57H339M329 50L339 57L329 64",B)+box(339,36,86,42,"输出")+label(220,111,"平均送出电流 · 占空比增加 0.01 的瞬间",M)+label(220,140,f(a*i,3)+" A　→　"+f((a-.01)*i,3)+" A",B,18),165,"升压级平均电流路径")+output([["原稳态输出",f(12/a)+" V"],["新稳态输出",f(12/(a-.01))+" V"],["原工作点零点",f(r*a*a*5/pi)+" kHz"]]);
},["rhp",3],["boost","buck-perturb","loop-gain"]);

lesson("dynamics","slope-comp","5.4","峰值电流控制 · 为什么会一高一低？","给某一周期的谷值一点偏差，观察这个偏差在后续周期中是收敛还是放大。",[
 "峰值相同，关断时刻不同","固定频率、连续导通的 Buck，假设一个周期内电压不变。上升斜率 m₁ 和下降斜率的绝对值 m₂ 均取正。把斜率为 mₐ 的补偿斜坡 加到采样电流上，峰值指令保持不变。",
 "Δt = −δiₙ/(m₁+mₐ)<br>δiₙ₊₁ = δiₙ + (m₁+m₂)Δt = λδiₙ",
 "从一个周期推到下一个","按稳态伏秒平衡，m₂/m₁ = D/(1−D)。令 m₁ = 1，D = 0.6 且不加斜坡，λ = −1.5，谷值误差每周期反号并放大。将 mₐ 调到 0.5 后，λ 约为 −0.67。",
 "λ = (mₐ−m₂)/(m₁+mₐ)　　|λ| &lt; 1 ⇔ mₐ &gt; (m₂−m₁)/2",
 "读图时看比例","柱高按本组最大绝对值缩放，初始偏差归一为 1。这里只跟踪局部扰动，实际电流会受到限幅和工作模式的约束。芯片用采样电压比较时，三个斜率要先折算到同一侧。"],
 [["占空比","%",20,75,1,60],["补偿斜率 mₐ / m₁","",0,3,0.05,0]],([d,m])=>{
 const k=(m-d/(100-d))/(1+m),a=Math.abs(k);
 return stems(Array.from({length:9},(_,j)=>k**j),"周期序号 n · 谷值偏差")+output([["逐周期倍率 λ",f(k,3)],["第 8 周期偏差",f(k**8,3)],["局部扰动",Math.abs(a-1)<1e-9?"等幅":a<1?"衰减":"放大"]]);
},["slope"],["buck-model","pwm-current","loop-gain"]);

lesson("dynamics","pi-current","7.6.1","RL 电流环 · PI 两个增益怎么算？","给定电感、电阻和交越频率，从电压指令推到电流响应。",[
 "先看控制器的输出单位","假设控制器直接给出电压指令，反馈电流单位为 A，忽略调制延时与饱和。串联 RL 对象为 1/(Ls+R)，用 PI 的零点对准对象的极点。",
 "C(s) = Kp + Ki/s　　Ki/Kp = R/L",
 "用交越频率定增益","相消后开环为 Kp/(Ls)。令频率 ωc 处幅值为 1，闭环就是 ωc/(s+ωc)。当 L = 2 mH、R = 0.4 Ω、fc = 500 Hz，得到 Kp ≈ 6.28 V/A，Ki ≈ 1257 V/(A·s)。",
 "ωc = 2πfc　　Kp = Lωc　　Ki = Rωc",
 "把结果带回阶跃曲线","单位阶跃达到终值 63.2% 约需 1/ωc，此例为 0.318 ms。若控制器输出的是占空比，还要把调制增益计入开环。参数失配或数字延时都会破坏理想响应。"],
 [["电感 L","mH",0.5,5,0.1,2],["电阻 R","Ω",0.1,2,0.1,0.4],["交越频率","Hz",100,1500,50,500]],([l,r,h])=>{
 const w=2*pi*h;
 return plot([x=>1-Math.exp(-w*.005*x),()=>1],["电流","指令"],.56,"0 至 5 ms · 单位电流阶跃",.5)+output([["Kp",f(l*w/1000)],["Ki",f(r*w,1)],["时间常数",f(1000/w,3)+" ms"]]);
},["pi",8],["pwm-current","grid-dq","delay-margin"]);

lesson("dynamics","delay-margin","5.5、7.6.1","数字控制 · 晚一拍会损失多少相位？","开环幅值曲线没动，为什么相位裕度变小了？把采样到输出的延迟换成角度。",[
 "从正弦信号看延时","同一个波形向右平移 T_d，在频率 f 下就晚了 fT_d 个周期。把采样、计算与更新造成的延迟近似成纯延时，幅值增益为 1。",
 "G延时(s) = exp(−sT_d)　　Δφ = −360° fT_d",
 "在交越点算一次","采样频率 20 kHz，每拍 50 µs。若总延时为 1.5 拍，交越频率为 2 kHz，则损失 54°。原相位裕度 65°，现在只剩 11°。",
 "怎样找回裕度？","固定延时，把交越频率减半，损失的角度也减半。先弄清采样点和 PWM 寄存器的生效时刻，避免重复计入延时。图中只估算单一交越点的变化，实际离散系统还要核对完整频响。"],
 [["交越频率","Hz",500,4000,100,2000],["总延时","拍",0,2,0.1,1.5]],([h,n])=>{
 const t=n/20000,p=360*h*t;
 return plot([wave,x=>wave(x-h*t)],["原信号","延时后"],1.15,"一个交越频率周期")+output([["总延时",f(t*1e6)+" µs"],["相位损失",f(p,1)+"°"],["估计裕度",f(65-p,1)+"°"]]);
},["delay",17],["loop-gain","pi-current","pwm-sampling"]);

// 《电力电子技术》第 6 版 · 器件与电网换相
function sixthLesson(...args){
 lesson(...args);
 pages[pages.length-1].sixth=true;
}
sixthLesson("power-devices","diode-recovery","2.2.2–2.2.3","反向恢复 · 从电流波形读出 Qrr","二极管电流过零后还会反向流一小段时间。保持峰值不变，拉长尾部看看电荷如何变化。",[
 "为什么过零还没关断？","PN 结二极管正向导通时储存了少数载流子。换向时先抽走存储电荷，电流出现反向尖峰。图中从第一次过零开始计时，把波形近似成两段直线。",
 "t_rr = tₐ + t_b　　Qrr = ∫ |i反| dt ≈ I_RM t_rr / 2",
 "把面积换成电荷","峰值 4 A，前段 20 ns，尾段 30 ns，两块三角形的面积合计 100 nC。若每周期恢复一次，母线为 100 V，频率为 100 kHz，则换流相关的功率量级约为 1 W。",
 "P估 ≈ U母线 Qrr fₛ",
 "怎样比较两只管子？","先核对正向电流、换向斜率、结温和恢复终点的定义。数据手册可能用外推或指定比例截尾。上式是换流回路的粗估，不能把它全部算作二极管自身发热，也要避免和开通能量重复计数。"],
 [["反向峰值","A",1,8,0.5,4],["尾段时间","ns",10,100,5,30]],([i,b])=>{
 const t=20+b,q=i*t/2;
 return plot([x=>-i*tri(x,20/t)],["二极管反向电流"],i*.6,"过零至恢复结束 · 0 至 "+t+" ns",-i/2)+output([["恢复时间",t+" ns"],["恢复电荷",f(q)+" nC"],["换流功率估算",f(.01*q,3)+" W"]]);
},["qrr"],["power-diode","commutation","soft-loss"]);

sixthLesson("ac","rect-overlap","3.2","换相重叠 · 漏感让整流电压少了多少？","三相桥的电流从一相换到另一相需要时间。看每次换相缺掉的电压面积怎样变成平均压降。",[
 "两相为什么会同时导通？","设三相全控桥直流电流连续且近似恒定，交流侧每相漏感为 Lₛ。换相时新相电流从零升到 I_d，旧相等量下降，两相线电压作用在两只漏感上。",
 "u新 − u旧 = 2Lₛ di新/dt　　u换相端 = (u新 + u旧)/2",
 "一个周期有六次换相","相对瞬时换相，少掉的电压为线电压的一半。对一次换相积分得 LₛI_d，一个周期累计六次。U_LL 取线电压有效值，α 从自然换相点算起。",
 "ΔU_d = 6f LₛI_d = 3ωLₛI_d/π<br>U_d = (3√2/π) U_LL cos α − ΔU_d",
 "算一次平均值","50 Hz、380 V、α = 30° 时，理想值约 444.4 V。每相 1 mH、20 A 时少 6 V。等效斜率像电阻，但理想漏感不消耗有功功率。这里只考虑相邻两次换相不重叠的情况。"],
 [["每相漏感","mH",0,3,0.1,1],["直流电流","A",5,80,5,20]],([l,i])=>{
 const u=3*Math.sqrt(2)*380*cos(pi/6)/pi,drop=.3*l*i;
 return plot([x=>u-.3*l*80*x,()=>u],["含漏感","理想值"],40,"直流电流 0 至 80 A · 输出平均电压",u-36)+output([["理想电压",f(u,1)+" V"],["换相压降",f(drop,1)+" V"],["输出平均值",f(u-drop,1)+" V"]]);
},["overlap"],["thyristor","line-inversion","rectifier"]);

sixthLesson("ac","line-inversion","3.5.2–3.5.3","有源逆变 · 逆变角里还剩多少关断时间？","全控桥的直流电流方向不变，直流平均电压变负，功率就能从直流侧送回交流侧。",[
 "先判断能量从哪里来","沿用整流时的电压、电流参考方向。连续电流下，理想三相全控桥的 U_d 与 cos α 成正比。α 超过 90°，还要有极性合适、能维持正向电流的直流电源，以及能接受功率的交流电网。",
 "P_d = U_d I_d　　β = 180° − α",
 "把逆变角分成两段","用 μ 表示换相重叠角，γ 表示换相结束后原晶闸管承受反压的电角度。50 Hz 时，α = 145°、μ = 15°，剩下 20°，约为 1.11 ms。",
 "γ = β − μ　　t反压 = γ/(360° f)",
 "继续增大 α 会怎样？","β 变小，若换相又因电压跌落而延长，反压时间可能不足。除器件关断时间外还要预留裕量。这里将 μ 作为给定观测值，若 μ ≥ β，换相已用尽可用角度，不能再按正常逆变计算。"],
 [["触发角 α","°",100,170,1,145],["重叠角 μ","°",5,35,1,15]],([a,m])=>{
 const g=180-a-m,end=20+3.5*(a-90),stop=end+3.5*m;
 return svg(path("M20 66H335",G,8)+path("M"+end+" 66H"+stop,A,8)+(g>0?path("M"+stop+" 66H335",B,8):"")+path("M335 44V87",C)+label(335,33,"180°")+label(end,103,"触发")+label(119,29,"换相重叠 μ",A)+label(234,133,g>0?"剩余反压区间 γ":"反压区间不足",B),151,"逆变角与换相重叠角")+output([["逆变角 β",180-a+"°"],["β − μ",g+"°"],["可用反压时间",g>0?f(g/18,3)+" ms":"不足"]]);
},["overlap","inv"],["rect-overlap","scr","pwm-grid"]);

sixthLesson("ac-ac","rl-extinction","6.1.1","阻感调压 · 电压过零后还导通多久？","把电源电压和晶闸管电流画在同一时间轴上，找出正向电流的自然过零点。",[
 "从触发时刻算起","单相反并联晶闸管带串联 RL 负载。设 φ = arctan(ωL/R)，取 α ≥ φ，触发时 i(α) = 0。以下 θ 和 α 在指数里均用弧度，电流按 Uₘ/|Z| 归一化。",
 "i* = sin(θ−φ) − sin(α−φ) exp[−(θ−α)/tan φ]",
 "关断看电流","在 π 到 2π 之间找使上式为零的角 β。α = 90°、φ = 45° 时，β ≈ 220.9°，导通约 130.9°。电源过零后，电感释放能量，电流仍沿原方向流动。",
 "为什么滑块设了范围？","这里只画正向晶闸管的电流。α = φ 时导通 180°。若 α 小于 φ，前一只管可能尚未关断，必须考虑触发脉冲宽度和连续导通，不能直接沿用零初值。"],
 [["触发角 α","°",75,165,1,90],["阻抗角 φ","°",5,75,1,45]],([a,p])=>{
 const start=rad(a),phi=rad(p),current=t=>sin(t-phi)-sin(start-phi)*Math.exp(-(t-start)/Math.tan(phi));
 let lo=pi,hi=2*pi;
 for(let j=0;j<45;j++){const mid=(lo+hi)/2;if(current(mid)>0)lo=mid;else hi=mid}
 const beta=lo*180/pi;
 return plot([wave,x=>x*360<a||x*360>beta?0:current(2*pi*x)],["电源电压","正向管电流"],1.12,"0° 至 360° · 分别归一化")+output([["关断角 β",f(beta,1)+"°"],["导通角",f(beta-a,1)+"°"],["过零后延续",f(beta-180,1)+"°"]]);
},["rl"],["ac-regulator","ac-triac","thyristor"]);

sixthLesson("ac-ac","matrix-state","6.4","矩阵式变频 · 九个开关有多少种连接？","从 A、B、C 三相输入中给每个输出选一路，看看哪两种连接会得到相同的线电压。",[
 "把一个输出看成三选一","直接矩阵变换器用九个双向开关把三相电压源接到三个感性负载端。稳态开关组合中，每个输出只接一相，避免输入相间短路，也给输出电流保留通路。",
 "uₓ = S_XA u_A + S_XB u_B + S_XC u_C　　每行开关量之和为 1",
 "为什么有 27 种？","三个输出独立选择，共 3³ = 27 种。其中 3 种全接同一输入，输出线电压全为零。6 种恰好各接一相，剩下 18 种只用两相。图中实心点表示选通。",
 "用一组瞬时值验证","取 A、B、C 为 200、−50、−150 V。初始 X 接 A、Y 接 B，得到 uXY = 250 V。把 Z 也接 A，uXY 不变。这里只比较稳态组合，真实换相还要根据电流方向安排开关顺序。"],
 ["X","Y","Z"].map((name,k)=>[name+" 相",["A","B","C"].map(input=>name+" ← "+input),k]),state=>{
 const v=state.map(k=>[200,-50,-150][k]);
 let s="";
 for(let j=0;j<3;j++){
  const x=110+100*j,y=62+52*j;
  s+=label(x,20,"ABC"[j],A)+path("M"+x+" 32V188",M,1)+label(60,y+5,"XYZ"[j],B)+path("M80 "+y+"H354",M,1)+label(392,y+5,v[j]+" V");
 }
 state.forEach((k,j)=>s+=dot(110+100*k,62+52*j,B,7));
 return svg(s,204,"三相矩阵开关连接")+output([["uXY",v[0]-v[1]+" V"],["uYZ",v[1]-v[2]+" V"],["uZX",v[2]-v[0]+" V"]]);
},["matrix"],["cycloconverter","ac-indirect","ac-three-phase"]);

sixthLesson("pwm","carrier-sync","7.2.2","同步与异步调制 · 每周期的脉冲会重复吗？","把相邻两个基波周期的 PWM 波形叠在一起，观察脉冲边沿能否对齐。",[
 "从载波相位看重复性","设正弦参考波频率为 f₁，三角载波频率为 fc，载波比 N = fc/f₁。每过一个基波周期，载波转过 N 圈，整数圈不改变起始相位。",
 "下一周期起始相位增量 = 360° × (N − ⌊N⌋)",
 "两种方式各试一次","同步模式保持 N = 15，调节基波频率时载波跟着变。异步模式固定载波 750 Hz，当基波为 60 Hz，N = 12.5，第二个周期的载波起始相位错开 180°，第三个周期又回到原位。",
 "为什么异步也可能重合？","把基波调回 50 Hz，固定的 750 Hz 载波也刚好走完 15 圈。区分两种策略要看变频时如何跟踪。图中用调制比 0.8 做自然采样，两条波形重合时只看到后一条。"],
 [["调制方式",["同步 · N 固定","异步 · 载波固定"],1],["基波频率","Hz",30,75,1,60]],([mode,h])=>{
 const carrier=mode?750:15*h,n=carrier/h,phase=n-Math.floor(n);
 const pwm=p=>x=>.8*wave(x)>=1-4*Math.abs((n*x+p)%1-.5)?1:-1;
 return plot([pwm(0),pwm(phase)],["第 1 周期","第 2 周期"])+output([["载波频率",carrier+" Hz"],["载波比",f(n,3)],["相位增量",f(360*phase,1)+"°"]]);
},[6],["pwm-sampling","pwm-spectrum","spwm"]);

sixthLesson("pwm","deadtime-error","7.2、9.1","死区效应 · 为什么电流反向后误差也反向？","同样的互补 PWM，电流方向不同，死区内桥臂中点会被箝到不同的母线端。",[
 "死区内谁在续流？","以电流从桥臂中点流向负载为正。两管同时关断时，正电流经下管反并联二极管续流，中点接近负端。负电流经上管反并联二极管续流，中点接近正端。",
 "ΔD ≈ −sgn(i) t_d/Tₛ　　Δu ≈ U_dc ΔD",
 "为什么只算一段死区？","每周期一个高电平脉冲，两个开通沿各延后 t_d。正电流时上升沿推迟，下降沿由续流立即完成，负电流时上升沿不变，下降沿推迟。取 300 V、20 kHz、1 µs，单个桥臂平均电压误差分别为 −6 V 和 +6 V。",
 "过零附近要小心","图中指令占空比为 50%，假设电流在周期内不换向，忽略压降与寄生电容。实际过零附近的续流路径可能发生改变。死区还需满足器件关断与驱动时序，不能为消除误差直接取消。"],
 [["电流方向",["流向负载","流回桥臂"],0],["死区时间","µs",0.5,3,0.5,1],["开关频率","kHz",10,50,5,20]],([rev,t,h])=>{
 const d=t*h/1000,err=(rev?1:-1)*d;
 const pulse=(a,b)=>x=>x>=a&&x<b?1:0;
 return plot([pulse(.25,.75),pulse(.25+(rev?0:d),.75+(rev?d:0))],["理想中点","实际近似"],.6,"一个开关周期 · 电压按母线归一化",.5)+output([["开关周期",f(1000/h)+" µs"],["实际高电平占比",f(50+100*err)+"%"],["平均电压误差",f(300*err)+" V"]]);
},["dead"],["commutation","diode-recovery","pwm-current"]);

sixthLesson("soft","tank-bandwidth","8.4","半功率带宽 · 谐振峰有多宽？","把串联谐振电路的电流换算成电阻上的功率，找出功率降到峰值一半的两个频率。",[
 "先把电流平方","设固定幅值的正弦电压驱动串联 RLC，R 为总串联电阻。谐振角频率 ω₀ = 1/√(LC)，记 x = f/f₀。用谐振点的功率归一化后，只剩频率比和品质因数。",
 "Q = ω₀L/R　　P/P₀ = 1/[1 + Q²(x−1/x)²]",
 "求左右两个交点","令 |ωL−1/(ωC)| = R，分别解两个二次方程。两个正根的差是带宽，几何平均值是谐振频率。半功率点的电流仍为峰值的 1/√2。",
 "f₂ − f₁ = R/(2πL) = f₀/Q　　f₁f₂ = f₀²",
 "试着把电阻翻倍","取 L = 20 µH，C = 100 nF，R = 4 Ω，f₀ ≈ 112.54 kHz，带宽约 31.83 kHz。把 R 调到 8 Ω，带宽翻倍，绝对峰值功率减半。这条曲线不能直接代替 LLC 的电压增益。"],
 [["总串联电阻","Ω",1,12,0.5,4]],([r])=>{
 const w=1/Math.sqrt(20e-6*100e-9),q=w*20e-6/r,h=w/(2000*pi),b=h/q,c=Math.hypot(h,b/2);
 const power=t=>{const x=.25+1.5*t;return 1/(1+(q*(x-1/x))**2)};
 return plot([power,()=>.5],["归一化功率","半功率"],.58,"频率从 0.25 f₀ 至 1.75 f₀",.5)+output([["下限 f₁",f(c-b/2)+" kHz"],["上限 f₂",f(c+b/2)+" kHz"],["带宽",f(b)+" kHz"]]);
},["res",5],["soft-tank","llc-tank","soft-zvs"]);

sixthLesson("soft","zvs-budget","8.3.3","滞后桥臂 · 轻载时还能完成 ZVS 吗？","把换流看成电感向等效电容转移能量的过程，估算桥臂中点能摆过多大的电压。",[
 "先把模型范围划清","只看移相全桥滞后臂的一段换流。用 Lᵣ 表示参与换流的等效电感，用固定 Cₑ 表示两管输出电容和杂散电容的合计。假定电流方向正确，忽略损耗及外部供能，电压变化量从零起算。",
 "E_L = LᵣI₀²/2　　E需 = CₑU_dc²/2",
 "电压最多能摆多少？","理想 LC 第一段四分之一周期内，电压变化量为 I₀√(Lᵣ/Cₑ) sin(ω₀t)。要到达另一端，振幅至少等于母线电压。取 400 V、10 µH、1 nF，临界电流为 4 A。",
 "I临界 = U_dc √(Cₑ/Lᵣ)　　ω₀ = 1/√(LᵣCₑ)",
 "还要检查时间","5 A 时理论振幅为 500 V，约 93 ns 到达 400 V，实际节点随后会受箝位。图中的自由振荡曲线只用于找首次交点。能量达到门槛仍需核对死区、非线性电容及开通前的漏源电压。"],
 [["初始换流电流","A",1,8,0.5,5],["等效电容","nF",0.5,2,0.1,1]],([i,c])=>{
 const peak=i*100/Math.sqrt(c),end=50*pi*Math.sqrt(c),time=100*Math.sqrt(c)*Math.asin(Math.min(1,400/peak));
 return plot([x=>peak*sin(pi*x/2),()=>400],["自由摆幅","母线电压"],.55*Math.max(400,peak),"0 至 "+f(end,1)+" ns · 不计箝位",Math.max(400,peak)/2)+output([["临界电流",f(4*Math.sqrt(c))+" A"],["理论振幅",f(peak,1)+" V"],["首次到达",peak>=400?f(time,1)+" ns":"未达到"]]);
},["zvs",12],["soft-psfb","psfb","soft-zvs"]);

const short={"sync-buck":"同步整流",interleave:"交错并联",flycap:"三电平 Buck","llc-tank":"LLC 谐振",psfb:"移相全桥"};
function menu(current){
 return '<div class="mp-links"><b>高频变换</b>'+pages.filter(x=>x.group==="dc").map(x=>'<a href="#note-'+x.id+'"'+(x.id===current?' aria-current="page"':'')+'>'+short[x.id]+'</a>').join("")+'</div>';
}
function register(add){
 for(const x of pages){
  if((x.group==="pwm"||x.group==="soft")&&typeof switchingNotes==="undefined")continue;
  const n=add(x.group,x.id,x.title,x.intro,x.body.join(" ")+(x.sixth?" 刘进军 王兆安 电力电子技术 第6版 ":" 徐德鸿 现代电力电子学 ")+x.chapter);
  n.modern=x;
 }
}
function read(host,n,topic,all){
 const x=n.modern;
 const sources=x.source.map(i=>refs[i]||reading[i]).map(([name,url])=>'<a href="'+url+'" target="_blank" rel="noopener">'+name+' ↗</a>').join("");
 const copy=x.body.map((s,i)=>i===2||(i===5&&x.body.length===8)?'<div class="formula">'+s+'</div>':i===0||i===3||i===(x.body.length===8?6:5)?'<h2>'+s+'</h2>':'<p>'+s+'</p>');
 const related=x.links.map(k=>all.find(y=>y.id==="note-"+k)).filter(Boolean);
 host.innerHTML='<a class="back" href="#'+topic.id+'">← '+topic.group+'</a><div class="mp-page">'+
 (x.group==="dc"?menu(x.id):"")+'<div class="mp-eyebrow">' + (x.sixth?'电力电子技术 · 第6版':'现代电力电子学') + '　/　§ '+x.chapter+'</div><h1>'+x.title+'</h1><p class="lead">'+x.intro+'</p>'+
 '<section class="mp-lab"><div class="mp-head"><strong>交互实验</strong><button type="button">恢复默认</button></div><div class="mp-fig"></div><div class="mp-fields"></div></section>'+
 copy.join("")+'<div class="mp-links"><b>关联笔记</b>'+related.map(r=>'<a href="#'+r.id+'">'+r.title+'</a>').join("")+'</div>'+
 '<div class="mp-refs"><b>对照阅读</b><a href="'+(x.sixth?sixthBook:book)+'" target="_blank" rel="noopener">' + (x.sixth?'刘进军、王兆安《电力电子技术》第6版':'徐德鸿等《现代电力电子学》') + ' · '+x.chapter+'　目录 ↗</a>'+sources+'</div></div>'+
 '<a class="next" href="#'+topic.id+'">返回'+topic.group+' →</a>';
 const lab=host.querySelector(".mp-lab"),fields=lab.querySelector(".mp-fields"),fig=lab.querySelector(".mp-fig");
 let state;
 const controls=x.params.map(([name,u,lo,hi,step],j)=>{
  const item=document.createElement("div");
  fields.append(item);
  if(Array.isArray(u)){
   item.className="mp-tabs";item.setAttribute("role","group");item.setAttribute("aria-label",name);
   item.innerHTML=u.map(t=>'<button type="button">'+t+'</button>').join("");
   const buttons=Array.from(item.querySelectorAll("button"));
   buttons.forEach((b,k)=>b.onclick=()=>{state[j]=k;update()});
   return ()=>buttons.forEach((b,k)=>b.setAttribute("aria-pressed",String(state[j]===k)));
  }
  item.innerHTML='<label><span>'+name+'</span><output></output><input type="range" aria-label="'+name+'"></label>';
  const input=item.querySelector("input"),out=item.querySelector("output");
  input.min=lo;input.max=hi;input.step=step;
  input.oninput=()=>{state[j]=input.valueAsNumber;update()};
  return ()=>{input.value=state[j];out.textContent=state[j]+" "+u;input.setAttribute("aria-valuetext",out.textContent)};
 });
 function update(){controls.forEach(fn=>fn());fig.innerHTML=x.render(state)}
 function reset(){state=x.params.map(a=>a[a.length-1]);update()}
 lab.querySelector(".mp-head button").onclick=reset;reset();
}
return {register,menu,read};
})();

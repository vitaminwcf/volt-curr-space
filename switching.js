// Original study notes aligned to the section order of 电力电子技术, 6th edition.
const switchingNotes=(()=>{
"use strict";
const groups={
  pwm:["从脉冲面积到逆变输出","调制策略与谐波","电流跟踪与整流"],
  soft:["开关过程与损耗","谐振换流电路","全桥与谐振变流"]
};
const catalog=[];
function lesson(key,slug,section,title,intro,lab,blocks,check,answer,links=[]){
  catalog.push({key,slug,section,title,intro,lab,blocks,check,answer,links});
}
lesson("pwm","pwm-area","7.1","等面积原理与占空比","把一个周期内的电压面积算清楚，就能看懂 PWM 怎样调节平均值。","pulse",[
["为什么可以用窄脉冲代替连续信号？","脉宽调制（PWM）保持脉冲幅值一定，用宽度携带信息。对惯性环节，如果脉冲持续时间远小于系统时间常数，面积相等、作用时刻接近的窄脉冲产生的低频响应近似相同。开关纹波仍取决于脉冲形状与位置。"],
["先分清平均值和有效值","设周期 Tₛ 内有 D Tₛ 的时间输出 Uᴅ，其余时间输出 0。对电压积分得到平均值，对电压平方积分再开方得到有效值。下面用 Uᴅ 表示直流母线电压。","D = tₒₙ / Tₛ　　U平均 = D Uᴅ　　U有效 = √D · Uᴅ"],
["例题 · 24 V 斩波","开关频率 20 kHz，导通 12.5 μs。周期为 50 μs，占空比为 0.25，开关节点电压平均值 6 V、有效值 12 V。理想 Buck 连续导通时，滤波后的直流输出约为 6 V。"]
],"若脉冲低电平改成 −Uᴅ，平均值还等于 D Uᴅ 吗？","正负面积相减，平均值变为 (2D − 1)Uᴅ。D = 0.5 时平均值为零，有效值仍为 Uᴅ。",["buck","rms"]);
lesson("pwm","pwm-sampling","7.2.1–7.2.3","载波比较与采样方法","在同一幅图里对照连续正弦、采样保持与三角载波。","carrier",[
["开关时刻从哪里来？","计算法从目标面积或谐波条件求开关角。调制法常用三角载波与调制波比较，交点决定开关时刻。下图以单相全桥双极性 SPWM 为例，参考值大于载波时输出 +Uᴅ，反之输出 −Uᴅ。"],
["自然采样和规则采样","自然采样直接比较连续波形。对称规则采样在每个载波周期中央取一次值并保持，用该值算出关于中点对称的脉宽。这里载波从峰值下降到谷值再上升。","Dₖ = [1 + m sin(ωtₖ)] / 2　　0 ≤ m ≤ 1"],
["同步与异步","同步调制让载波和基波保持确定的频率比和相位关系。异步调制常固定载波频率，基波改变时载波比随之变化。分段同步调制在不同基波频段选不同的整数载波比，兼顾开关频率和波形对称性。"]
],"50 Hz 基波配 1.05 kHz 载波，载波比是多少？","N = 1050 / 50 = 21。若基波改为 40 Hz 而载波仍为 1050 Hz，N = 26.25，脉冲在相邻基波周期的位置会改变。",["spwm"]);
lesson("pwm","pwm-spectrum","7.2.4","双极性、单极性与谐波","同一个全桥，为什么有时能在输出上看到零电平？","bridge",[
["从两个桥臂的差值读波形","令 S_A、S_B 分别表示 A、B 桥臂上管状态，1 为导通。忽略死区，桥臂内部上下管互补。两端同时接正母线或同时接负母线都会得到零电平。","u_AB = (S_A − S_B) Uᴅ"],
["两种调制怎样比较？","双极性让两桥臂取相反状态，输出在 ±Uᴅ 间跳变。单极性倍频方式让两桥臂用互为相反数的参考波与同一载波比较，输出增加零电平，单次电压跳变量减半。"],
["谐波去了哪里？","理想对称条件下，单极性倍频方式的部分载波谐波在线电压相减时抵消，主要开关频带常移至 2f_c 附近。每个器件的开关频率并没有因此翻倍。电感对高频电流的抑制更强，但开关损耗和死区误差仍要考虑。"]
],"母线 300 V，理想线性区 m = 0.8，单相全桥基波有效值约为多少？","基波峰值约 mUᴅ = 240 V，有效值约 170 V。不能直接拿整个 PWM 波形的有效值代替基波有效值。",["bridge","harmonics","spwm-filter"]);
lesson("pwm","pwm-bus","7.2.5–7.2.7","母线利用率与空间矢量","给三相参考波同时加一个量，为什么线电压不变？","common",[
["先比较相间差值","三相两电平逆变桥带无中线星形负载时，三个参考同时平移 z，任意两相的差不变。取最大与最小参考的中点并将它移到零点，可以给载波上下限留出相同余量。","z = −(max(uₐ,uᵦ,u_c) + min(uₐ,uᵦ,u_c)) / 2"],
["线性范围多出多少？","以 Uᴅ/2 为参考幅值基准。纯正弦调制的 m 上限为 1。采用极值注入，理想线性范围扩展到 2/√3。它与对称分配零矢量的 SVPWM 在线性区得到相同的周期平均线电压。","U线,1有效,max = √3 Uᴅ / (2√2) → Uᴅ / √2"],
["开关次数与电平数","不连续调制可使某一桥臂在部分电角度内钳位，减少换相。多重化采用多个单元错相工作，多电平则增加可用电压台阶。两者都能改变谐波分布，还要分别考虑均流与电容电压平衡。"]
],"为什么不能把 15.47% 理解成效率提升？","它是相同母线下线性输出电压上限的相对增量。效率还与导通损耗、开关损耗和负载有关。",["svpwm","npc"]);
lesson("pwm","pwm-current","7.3","滞环调制与电流跟踪","改变滞环宽度，观察电流纹波与换相次数的关系。","band",[
["电流触及边界时切换","参考电流为 i*，半带宽为 h。实际电流低于 i* − h 时施加正电压，高于 i* + h 时施加负电压，位于带内保持上一个状态。电感决定电流变化速度。","L di/dt = u − Ri − e"],
["一段局部近似","取恒定参考、忽略电阻和反电动势，全桥施加 ±24 V。每段要跨越 2h，一个完整周期包含上升和下降两段。","T ≈ 4hL / Uᴅ　　f ≈ Uᴅ / (4hL)"],
["与线性跟踪控制对照","滞环能直接响应误差，实际频率会随工况变化。线性方案可把误差先送入 PI 控制器，再通过固定频率载波产生 PWM。若可用电压不足，两种方案都可能跟不上参考变化。"]
],"h 减半，演示中的完整周期频率如何变化？","电感和母线不变时频率翻倍，峰峰纹波从 2h 减半。实际电路还受延迟、采样与死区影响。",["pid"]);
lesson("pwm","pwm-grid","7.4","PWM 整流与功率方向","先约定电流正方向，再从相位判断吸收还是回馈有功功率。","grid",[
["交流侧为什么要串电感？","以电网指向变流器为电流正方向。桥臂合成交流端电压 u_c，电网电压与它的差值作用在滤波电感和电阻上，因此可以主动调节电流的斜率。","L di/dt = u_s − u_c − Ri"],
["电压外环与电流内环","直流电压外环根据母线电压偏差给出有功电流指令，内环跟踪电流并合成调制电压。三相同步旋转坐标系中，d 轴对准电网电压时可分开调节有功与无功电流。"],
["用单相正弦模型读功率","电流滞后电压 φ，U、I 均为有效值。φ = 0° 时电网供能，φ = 180° 时有功反向，回馈要求直流侧有能量来源。实际含谐波时还要把畸变计入功率因数。","P = UI cos φ　　Q = UI sin φ"]
],"φ = 90° 时，电流是否为零？","电流仍存在，平均有功功率为零，瞬时功率正负交替，线路仍有损耗。",["grid-dq","pf-thd"]);
lesson("soft","soft-loss","8.1.1","硬开关的损耗从哪里来？","把电压和电流逐点相乘，看开通期间的功率脉冲。","loss",[
["看重叠面积","硬开通时，开关管电流建立和端电压下降都需要时间。若两者同时不为零，就有瞬时耗散功率。关断时也要单独计算，最后乘以每秒发生的周期数。","p(t) = u(t)i(t)　　E_on = ∫p(t)dt　　P_sw = (E_on + E_off)fₛ"],
["为什么有的估算式用 1/6，有的用 1/2？","本图假定电流从 0 线性升到 I，同时电压从 U 线性降到 0。令 x = t/tᵣ，积分 x(1−x) 得 1/6。若电流先在高压下上升，再以满电流降压，两个三角形的总面积近似为 UI(tᵢ + tᵤ)/2。两个模型的时序不同。"],
["如何看待软开关","让器件换态前的电压或电流先降到接近零，可减少重叠。反向恢复、输出电容、磁性器件和驱动仍会带来损耗。演示只算一次开通的重叠能量。"]
],"母线、电流和换态时间不变，开关频率翻倍会怎样？","单次开通能量不变，每秒开通次数翻倍，所以这部分平均损耗翻倍。",["widegap"]);
lesson("soft","soft-zvs","8.1.2","ZVS 与 ZCS 的波形判据","对准门极动作时刻，判断先归零的是器件电压还是电流。","zvs",[
["零电压开通 · ZVS","以半桥下管为例。上管关断后，方向合适的电感电流在死区内给上管输出电容充电，同时给下管输出电容放电。桥臂中点降到负母线附近后，下管体二极管可钳位，再给下管开通信号。"],
["零电流关断 · ZCS","谐振支路把主开关电流引向零点，在电流接近零时关断，随后器件恢复阻断电压。判断时要看器件支路电流，负载电流可能仍由另一条路径续流。ZVS、ZCS 都应说明具体器件及开通或关断过程。"],
["用电荷作初筛","把两只管的输出电容之和近似为常数 C_eq，换流电流方向正确且大小近似恒定。死区内转移的电荷至少要覆盖节点所需电荷。实际 Coss 随电压变化，还需检查谐振能量、电流反向和钳位持续时间。","Q需 ≈ C_eq Uᴅ　　t换 ≈ Q需 / |I|"]
],"为什么轻载容易丢失 ZVS？","换流电流偏小，同样死区内转移的电荷更少。延长死区也有代价，可能增加二极管导通时间，电流反向后节点还可能回摆。",["psfb","llc-tank"]);
lesson("soft","soft-family","8.2","软开关电路怎样分类？","沿着能量路径找谐振位置，再看谐振持续了多久。","zcs",[
["按开关条件分","先看换态瞬间的器件量。并联电容可以限制电压变化率，串联电感可以限制电流变化率，但加了电感或电容并不能保证波形在目标时刻过零。"],
["按谐振位置分","准谐振电路把谐振元件布置在开关单元附近，在部分区间内谐振。谐振直流环节让公共母线出现短暂零电压窗口，多个桥臂可共用。串联、并联谐振变流器则让谐振网络参与主功率传输。"],
["按辅助支路的工作时间分","典型零电压转换 ZVT、零电流转换 ZCT 电路只在换流附近启用辅助支路，主电路仍可按 PWM 调节。代价是增加器件、辅助换流损耗和时序约束。传统准谐振方案常用变频调节。"]
],"固定频率 PWM 能不能同时做到软开关？","能。移相全桥可固定开关频率，用相移调节有效脉宽，并在满足条件时实现 ZVS。");
lesson("soft","soft-transfer","8.3.1 · 8.3.2 · 8.3.4","准谐振、谐振直流环节与 ZVT","比较三种制造零电压窗口的方法，分清主开关和辅助开关。","lc",[
["零电压开关准谐振电路","主开关关断后，电流先给并联电容充电，开关端电压逐渐建立。随后电感与电容交换能量，若电压能回到零并被反并联二极管钳位，就形成开通窗口。峰值电压和可用负载范围是重要代价。"],
["让公共直流环节谐振","直流侧的谐振支路使逆变桥输入电压周期性到达零点。桥臂要配合这一时刻切换，不能假定任意给定的 PWM 边沿都恰好位于零点。"],
["零电压转换 PWM · ZVT","以升压型电路为例，主开关开通前先启动辅助支路，分流整流二极管电流，再使主开关并联电容放电。主开关在电压接近零时开通，辅助支路复位。下图只演示无源 LC 自由响应，不能据此直接决定驱动时序。"]
],"LC 自由响应的四分之一周期就是实际死区吗？","不是。电源、负载、初始电流、二极管钳位和寄生参数都会改变过零时刻。");
lesson("soft","soft-psfb","8.3.3","移相全桥的零电压换流","比较两个桥臂的中点电压，找出原边送能区与零电压区。","phase",[
["先看原边电压","两桥臂分别按接近 50% 占空比工作，定义 φ 为两个桥臂方波之间的相移角。对角开关导通时原边出现正、负电压，同侧开关导通时原边电压为零。","u_AB = u_A − u_B　　D理想 = φ / 180°"],
["区分超前臂和滞后臂","超前臂先换流，使原边由送能状态进入零电压续流状态。滞后臂随后换流，使原边重新建立反向电压。典型电路中超前臂可利用反射到原边的输出滤波电感能量，滞后臂更多依赖漏感或外加谐振电感，轻载时更难实现 ZVS。"],
["不要把零电平当作 ZVS","原边电压为零只说明两个中点电位相同。确认软开通要看待开通管自身的漏源电压与栅极信号。漏感还会限制原边电流换向速度，使副边有效占空比小于理想值。"]
],"相移 90°，开关频率 100 kHz，一个周期中原边非零电压总共持续多久？","周期 10 μs，理想非零占比为 50%，正、负脉冲各 2.5 μs，合计 5 μs。",["psfb","soft-zvs"]);
lesson("soft","soft-tank","8.4","谐振变流与频率调节","移动工作频率，找出串联谐振点和电流超前、滞后的分界。","tank",[
["先用串联 RLC 看清相位","假设逆变输出只取基波，负载折算成串联电阻 R。电感电抗随频率增加，电容电抗的绝对值随频率降低而增加。两者抵消时，输入阻抗最小。","f₀ = 1/(2π√LC)　　Z = R + j(ωL − 1/ωC)"],
["频率改变了什么？","低于 f₀ 时呈容性，电流超前电压。高于 f₀ 时呈感性，电流滞后电压。电压型桥常利用滞后电流完成电容换流，但仍须满足电流方向、能量和死区条件。"],
["从串联谐振到 LLC","串联谐振回路的电流峰值受负载限制。并联谐振需要区分输入电流和支路环流。LLC 多出励磁电感，增益和相位还随负载变化，不能把这张单峰图直接当作 LLC 的增益曲线。"]
],"R 增大时峰值位置变不变？","在本图的理想串联模型中，电流峰值频率仍为 f₀。品质因数 Q = ω₀L/R 下降，归一化曲线变宽。",["llc-tank","soft-zvs"]);
const pi=Math.PI,sin=Math.sin,cos=Math.cos,tau=2*pi;
const fmt=(n,d=2)=>String(+n.toFixed(d));
const tri=x=>4*Math.abs(x-Math.floor(x)-.5)-1;
const freq=(l,c)=>Math.sqrt(1e9)/(tau*Math.sqrt(l*c)); // µH, nF → kHz
const labs={
zcs:["零电流关断窗口",[["关断指令"," μs",.5,4,.1,1.6],["谐振频率"," kHz",150,500,10,250]],[],([t,f])=>{
 const zero=500/f,i=x=>x>=zero?0:sin(pi*x/zero);
 return [[["首次回零",fmt(zero)+" μs"],["关断前电流",fmt(10*i(t))+" A"]],[["谐振电流",x=>1.8*i(x*4)-.9],["门极指令",x=>4*x<t?.9:-.9,1]],"上图为峰值 10 A 的理想半正弦自然电流，回零后假定反向截止。横轴 0～4 μs，竖线为关断指令。"+(t<zero?"关断过早，支路尚有电流。":"已进入零电流窗口。"),t/4];
}],
pulse:["脉宽与平均值",[["占空比","%",5,95,5,40],["母线电压"," V",12,60,6,24]],["单极性脉冲","双极性脉冲"],([d,u],mode)=>{
 const D=d/100,avg=u*(mode?2*D-1:D);
 return [[["平均值",fmt(avg)+" V"],["有效值",fmt(mode?u:u*Math.sqrt(D))+" V"]],[
 ["开关电压",x=>((x*3)%1<D?1:-mode)],["周期平均",()=>avg/u]],"横轴为三个开关周期，纵轴以母线电压为 1。调到 50% 后切换极性，观察平均线。"];
}],
carrier:["正弦波与三角载波",[["调制度 m","",0,1,.05,.8],["载波比 N","",3,21,2,9]],["自然采样","对称规则采样"],([m,N],mode)=>{
 const ref=x=>m*sin(tau*(mode?(Math.floor(x*N)+.5)/N:x)),c=x=>tri(N*x);
 return [[["载波频率",N*50+" Hz"],["载波周期",fmt(20/N)+" ms"]],[["调制波",ref],["三角载波",c],["桥输出",x=>ref(x)>=c(x)?1:-1,1]],"基波 50 Hz，横轴 0～20 ms。下图为归一化输出 ±1，忽略死区。减小 N 更容易分辨两种采样方法。"];
}],
bridge:["两桥臂合成线电压",[["调制度 m","",.1,1,.05,.8],["载波比 N","",5,21,2,9]],["双极性","单极性倍频"],([m,N],mode)=>{
 const A=x=>+(m*sin(tau*x)>=tri(N*x)),B=x=>mode?+(-m*sin(tau*x)>=tri(N*x)):1-A(x);
 return [[["输出电平",mode?"＋1 / 0 / −1":"＋1 / −1"],["单次跳变",mode?"Uᴅ":"2 Uᴅ"]],[["A 臂",x=>A(x)*.7+.15],["B 臂",x=>B(x)*.7-.85],["线电压",x=>A(x)-B(x),1]],"上图两路开关状态已上下错开，下图为 u_AB / Uᴅ。横轴为一个基波周期。"];
}],
common:["零序注入与限幅",[["调制度 m","",.7,1.25,.01,1.1]],["纯正弦","极值注入"],([m],mode)=>{
 const a=x=>m*sin(tau*x),f=x=>{const u=[a(x),a(x+1/3),a(x-1/3)];return mode?a(x)-(Math.max(...u)+Math.min(...u))/2:a(x)};
 const peak=m*(mode?Math.sqrt(3)/2:1);
 return [[["最大参考幅值",fmt(peak,3)],["调制状态",peak>1?"超过线性区":"在线性区"]],[["A 相参考",x=>f(x)/1.3],["正负限值",()=>1/1.3],["",()=>-1/1.3,0,1]],"横轴为一个基波周期。两条水平线对应 ±1，曲线为限幅前参考。试着保持 m = 1.10 切换策略。"];
}],
band:["电流滞环",[["半带宽 h"," A",.2,1,.1,.5],["电感 L"," mH",1,4,.5,2]],[],([h,l])=>{
 const f=24/(4*h*l),i=x=>-tri(x*f);
 return [[["纹波峰峰值",fmt(2*h)+" A"],["开关频率",fmt(f)+" kHz"]],[["电流误差",x=>h*i(x)],["边界",()=>h],["",()=>-h,0,1],["桥电压",x=>(x*f)%1<.5?1:-1,1,2]],"横轴 0～1 ms。上图为实际电流减参考电流，范围 ±1 A。下图为归一化桥电压。"];
}],
grid:["电压、电流与功率",[["电流滞后角","°",-180,180,15,30]],[],([p])=>{
 const a=p*pi/180,u=x=>sin(tau*x),i=x=>sin(tau*x-a);
 return [[["有功功率",fmt(1100*cos(a),0)+" W"],["无功功率",fmt(1100*sin(a),0)+" var"]],[["电压",u],["电流",i],["瞬时功率",x=>u(x)*i(x),1]],"单相 220 V、5 A，均为有效值。横轴为一个周期，上图按各自峰值归一化，下图满量程为 ±2200 W。"];
}],
loss:["开通重叠损耗",[["换态时间"," ns",10,150,5,60],["开关频率"," kHz",20,300,10,100]],[],([t,f])=>{
 const r=x=>Math.max(0,Math.min(1,(x*200-20)/t)),E=400*10*t/6000;
 return [[["单次开通",fmt(E)+" μJ"],["开通损耗",fmt(E*f/1000)+" W"]],[["电压",x=>1-r(x)],["电流",r],["功率",x=>4*r(x)*(1-r(x)),1]],"横轴 0～200 ns。上图满量程分别为 400 V 和 10 A，下图峰值 1 kW。单独改变频率，波形不变，平均损耗改变。"];
}],
zvs:["换流窗口与开通时刻",[["换流电流"," A",.5,8,.5,2],["死区时间"," ns",20,300,10,120]],[],([i,t])=>{
 const need=400*.8/i,v=x=>Math.max(0,1-x*340/need),remain=400*v(t/340);
 return [[["所需时间",fmt(need)+" ns"],["开通前管压",fmt(remain)+" V"]],[["自然放电",x=>v(x)*1.8-.9],["门极指令",x=>x*340<t?-.9:.9,1]],(remain>.001?"仍有残压，换流时间不足。":"在恒流与理想钳位假设下，电荷足够。")+"横轴 0～340 ns，竖线标出开通时刻。上图按 400 V、合计 800 pF 画出未强制开通时的放电趋势。",t/340];
}],
lc:["无源 LC 能量交换",[["谐振电感"," μH",1,40,1,10],["谐振电容"," nF",1,100,1,25]],[],([l,c])=>{
 const f=freq(l,c);
 return [[["谐振频率",fmt(f,1)+" kHz"],["首次电压过零",fmt(250/f,3)+" μs"]],[["电容电压",x=>cos(tau*x)],["放电电流",x=>sin(tau*x)]],"初始电容有电压，电感电流为零。横轴为一个谐振周期，各量按自身峰值归一化。竖线对应首次电压过零。",.25];
}],
phase:["全桥移相",[["相移角 φ","°",0,180,5,90],["开关频率"," kHz",50,200,10,100]],[],([p,f])=>{
 const A=x=>+(x<.5),B=x=>+((x+1-p/360)%1<.5);
 return [[["非零占比",fmt(p/1.8,1)+"%"],["非零总时长",fmt(1000/f*p/180)+" μs"]],[["A 臂",x=>A(x)*.7+.15],["B 臂",x=>B(x)*.7-.85],["原边电压",x=>A(x)-B(x),1]],"横轴为一个开关周期。两臂波形上下错开，下图取两者之差。这里只算理想脉宽，不判定单管 ZVS。"];
}],
tank:["串联 RLC 扫频",[["工作频率"," kHz",25,250,1,125],["等效电阻"," Ω",2,40,1,10]],[],([f,r])=>{
 const f0=freq(25,100),z=x=>tau*x*.025-1e4/(tau*x),angle=Math.atan(z(f)/r)*180/pi;
 return [[["谐振点",fmt(f0)+" kHz"],["阻抗角",fmt(angle,1)+"°"]],[["电流幅值",x=>1.8*r/Math.hypot(z(25+225*x),r)-.9],["阻抗角",x=>Math.atan(z(25+225*x)/r)*2/pi,1]],"L = 25 μH，C = 100 nF。横轴 25～250 kHz。上图从 0 到峰值，下图为 ±90°。当前电流"+(angle>0?"滞后":"超前")+"电压，幅值为峰值的 "+fmt(100*r/Math.hypot(z(f),r),1)+"%。",(f-25)/225];
}]
};
const source='<a class="sw-ref" href="https://www.cmpedu.com/books/book/5606133.htm" target="_blank" rel="noopener">刘进军、王兆安 主编《电力电子技术》第6版 ↗</a>';
const more={pwm:'<a href="https://imperix.com/doc/implementation/svpwm-vs-spwm-modulation-techniques">Imperix · SPWM 与 SVPWM</a>',soft:'<a href="https://www.ti.com/lit/ug/tidu248/tidu248.pdf">TI · 移相全桥设计指南</a>'};
function diagram(lab){
  const series=lab==="tank",half=lab==="zvs";
  if(!series&&!half)return "";
  const title=series?"串联 RLC 基波等效电路":"半桥下管开通前的电容换流";
  const drawing=series?
  '<path d="M45 66V35H102a11 11 0 0 1 22 0a11 11 0 0 1 22 0a11 11 0 0 1 22 0a11 11 0 0 1 22 0H248m0-18v36m10-36v36m0-18h85v33m0 44v25H45v-27"/><circle cx="45" cy="88" r="22"/><path d="M32 88q7-18 13 0t13 0"/><rect x="334" y="68" width="18" height="44"/><path class="sw-arrow" d="M121 98h115m-9-6 9 6-9 6"/><g class="sw-text"><text x="140" y="62">L</text><text x="246" y="73">C</text><text x="361" y="95">R</text><text x="166" y="88">i</text><text x="76" y="94">u₁</text></g>':
  '<path d="M62 15H232V40m-12 0h24m-24 8h24m-12 0v64m-12 0h24m-24 8h24m-12 0v25H62M120 15v16m-11 0h22v28h-22zM120 59v42m-11 0h22v28h-22zM120 129v16M120 80H363"/><g fill="currentColor"><circle cx="120" cy="80" r="3"/><circle cx="232" cy="80" r="3"/></g><path class="sw-arrow" d="M272 80h84m-9-6 9 6-9 6M198 28v37m-5-7 5 7 5-7M198 94v36m-5-7 5 7 5-7"/><g class="sw-text"><text x="9" y="21">+Uᴅ</text><text x="24" y="148">0</text><text x="75" y="51">S₁</text><text x="75" y="122">S₂</text><text x="254" y="49">C₁</text><text x="254" y="122">C₂</text><text x="296" y="68">i_L</text><text x="135" y="73">A</text></g>';
  return '<figure class="sw-circuit"><svg viewBox="0 0 395 162" role="img" aria-label="'+title+'" stroke="currentColor" stroke-width="2" fill="none">'+drawing+'</svg><figcaption>'+title+(half?"。S₁、S₂ 均关断，电流流出 A，C₁ 充电、C₂ 放电。图中省略体二极管。":"。R 为折算到交流侧的等效负载。")+'</figcaption></figure>';
}
function register(add){
 for(const l of catalog){
   const {key,slug,section,title,intro,lab,blocks,check,answer}=l;
   const n=add(key,slug,title,intro,
     '<div class="sw-tag">第6版 · '+section+'</div>'+diagram(lab)+
     blocks.map(([name,p,eq],i)=>'<h3>'+name+'</h3><p>'+p+'</p>'+(eq?'<div class="formula sw-eq">'+eq+'</div>':'')+(!i&&lab?'<div class="sw-anchor"></div>':'')).join("")+
     '<details class="sw-quiz"><summary>想一想 · '+check+'</summary><p>'+answer+'</p></details>'+
     '<div class="sw-links">'+source+more[key]+'</div>');
   n.switching=l;
 }
}
function experiment(box,id){
 const [title,sliders,modes,calculate]=labs[id];
 box.className="sw-lab";
 box.innerHTML='<div class="sw-top"><strong>'+title+'</strong><button type="button">恢复默认</button></div>'+
   (modes.length?'<div class="sw-modes">'+modes.map(s=>'<button type="button">'+s+'</button>').join("")+'</div>':"")+
   '<div class="sw-legend"></div><svg role="img" viewBox="0 0 560 206" aria-label="'+title+'波形"></svg>'+
   '<div class="sw-controls">'+sliders.map(([name,unit,min,max,step,v])=>'<label><span>'+name+'</span><output></output><input aria-label="'+name+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'"></label>').join("")+'</div>'+
   '<div class="sw-values" aria-live="polite"></div><div class="sw-hint"></div>';
 const $=s=>box.querySelector(s),inputs=[...box.querySelectorAll('input')],buttons=[...box.querySelectorAll('.sw-modes button')];
 let mode=0;
 function draw(){
   const values=inputs.map((e,i)=>{e.previousElementSibling.textContent=e.value+sliders[i][1];return +e.value});
   buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===mode));
   const [metrics,series,caption,cursor]=calculate(values,mode);
   const split=series.some(s=>s[2]===1),ink=['var(--accent)','var(--sky)','var(--sw-warm)'];
   let svg='<g stroke="var(--line)" stroke-width="1">';
   for(let i=0;i<=10;i++)svg+='<path d="M'+(10+54*i)+' 6V200"/>';
   for(let i=0;i<=8;i++)svg+='<path d="M10 '+(7+24*i)+'H550"/>';
   svg+='</g>';
   if(split)svg+='<path d="M10 103H550" stroke="var(--muted)" opacity=".5"/>';
   const labels=[];
   series.forEach(([name,fn,row=0,color],i)=>{
     const stroke=ink[color??i],cy=split?(row?151:55):103,amp=split?41:86;
     if(name)labels.push('<span style="color:'+stroke+'">━ '+name+'</span>');
     let d='';
     for(let j=0;j<=1080;j++){
       const value=fn(j===1080?1-1e-9:j/1080);
       d+=(j?'L':'M')+(10+j/2)+' '+(cy-amp*value).toFixed(2);
     }
     svg+='<path fill="none" d="'+d+'" stroke="'+stroke+'" stroke-width="2.25" stroke-linejoin="round"/>';
   });
   if(cursor!=null)svg+='<path d="M'+(10+540*cursor)+' 5V201" stroke="var(--ink)" stroke-width="2" stroke-dasharray="5 5"/>';
   $('svg').innerHTML=svg;
   $('.sw-legend').innerHTML=labels.join("");
   $('.sw-values').innerHTML=metrics.map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join("");
   $('.sw-hint').textContent=caption;
 }
 inputs.forEach(e=>e.oninput=draw);
 buttons.forEach((e,i)=>e.onclick=()=>{mode=i;draw()});
 $('.sw-top button').onclick=()=>{inputs.forEach(e=>e.value=e.defaultValue);mode=0;draw()};
 draw();
}
function directory(host,topic){
 const pwm=topic.key==="pwm";
 host.innerHTML='<a class="back" href="#notes">← 全部主题</a><h1>'+topic.group+'</h1><p class="lead">'+(pwm?
 '第 7 章 · 从一个脉冲开始，观察开关时刻怎样决定输出电压，再看电流怎样跟踪目标。':
 '第 8 章 · 从换流波形判断开关条件，再看电感、电容怎样创造过零窗口。')+'</p><div class="sw-anchor"></div>';
 experiment(host.querySelector('.sw-anchor'),pwm?'carrier':'zvs');
 topic.notes.forEach((note,i)=>{
   if(i%2===0)host.insertAdjacentHTML('beforeend','<h2 class="sw-group">'+groups[topic.key][i/2]+'</h2>');
   const l=note.switching;
   host.insertAdjacentHTML('beforeend','<a class="result sw-row" href="#'+note.id+'"><small>§ '+l.section+(l.lab?"　·　交互演示":"")+'</small><strong>'+note.title+'</strong><p>'+note.intro+'</p></a>');
 });
 host.insertAdjacentHTML('beforeend','<div class="sw-links">'+source+'</div>');
}
function mount(host,note,chapters){
 const l=note.switching;
 if(l.lab)experiment(host.querySelector('.sw-anchor'),l.lab);
 const refs=l.links.map(slug=>slug==='pid'?{id:'pid',title:'PID 调参'}:chapters.find(n=>n.id==='note-'+slug)).filter(Boolean);
 if(refs.length)host.querySelector('.sw-links').insertAdjacentHTML('beforebegin','<div class="sw-links">'+refs.map(n=>'<a href="#'+n.id+'">延伸 · '+n.title+' →</a>').join("")+'</div>');
}
return {register,directory,mount};
})();
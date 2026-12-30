/* Build future lessons before the existing page's lesson registry initializes. No external frameworks. */
(()=>{
const get=id=>document.getElementById(id);
const e=(tag,cls,t)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(t!==undefined)x.textContent=t;return x};
const b=(text,fn)=>{let x=e('button','',text);x.type='button';x.onclick=fn;return x};
const sections=['电气基础与 BMS 入门','电气元件与保护进阶','电池系统与 BMS 进阶','储能并网与电网','故障分析、读图与测量','现场调试与项目管理'];
const ref={
 physics:['OpenStax University Physics Vol. 2 · 电流电阻 Chapter 9','https://openstax.org/books/university-physics-volume-2/pages/9-introduction'],
 ac:['OpenStax University Physics Vol. 2 · 交流 Chapter 15','https://openstax.org/books/university-physics-volume-2/pages/15-introduction'],
 sandia:['DOE / Sandia Energy Storage Handbook · Chapter 索引','https://www.sandia.gov/ess/publications/eshb'],
 safety:['US DOE Energy Storage Safety Strategic Plan · 储能安全与全生命周期','https://www.energy.gov/sites/default/files/2024-05/EED_2827_FIG_SafetyStrategy%20240505v2.pdf'],
 osha:['OSHA · Electrical safety / safe work practices','https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333'],
 commission:['DOE/Sandia · Chapter 21 Commissioning','https://www.sandia.gov/app/uploads/sites/163/2021/09/ESHB_Ch21_Commissioning_Schoenung.pdf'],
 grid:['DOE · Solar-Plus-Storage 101','https://www.energy.gov/cmei/systems/articles/solar-plus-storage-101']
};
const link=(caption,url)=>{const a=e('a','',caption);a.href=url;a.target='_blank';a.rel='noopener';return a};
const fieldFor=n=>n<31?['physics','ac','osha']:n<61?['physics','osha','sandia']:n<91?['sandia','safety']:n<121?['sandia','ac','grid']:n<151?['sandia','safety','osha']:['commission','safety','osha'];
const wrapText=(s,max)=>{let arr=[],i=0;while(i<s.length){arr.push(s.slice(i,i+max));i+=max}return arr};
const svgNS='http://www.w3.org/2000/svg';const S=(tag,a={},t)=>{let x=document.createElementNS(svgNS,tag);for(const[k,v]of Object.entries(a))x.setAttribute(k,v);if(t!==undefined)x.textContent=t;return x};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function addHeading(parent,title,text,cls=''){parent.append(e('h2','',title),e('p',cls,text))}
function quiz(parent,q,a,level){const d=e('details','exercise');let sum=e('summary');sum.append(e('span','qlevel',level),document.createTextNode(q));d.append(sum,e('p','',a));parent.append(d)}
function createFlow(r){
 let [day,title,en,theory,steps,question,answer,evidence,caution]=r,parts=steps.split('>'),lab=e('section','alab'),active=0,timer=null;
 lab.append(e('h3','','原理动图 · '+title),e('p','','点击节点，看清这条因果或功能关系。亮起的节点表示正在学习的环节，不是实际接线或设备动作。'));
 let svg=S('svg',{viewBox:'0 0 660 170',role:'img','aria-label':parts.join(' → ')});
 let nodes=e('div','laneNodes'),out=e('div','alab-result');out.setAttribute('aria-live','polite');let bar=e('div','alab-buttons');
 const nodeColors=['#488a83','#587eaf','#b17e3c','#429971'];
 function draw(){
 svg.replaceChildren();const vw=660,n=parts.length,w=Math.min(150,(vw-30)/n-16),step=(vw-20)/n;for(let i=0;i<n;i++){
 const x=10+i*step+(step-w)/2, nextX=10+(i+1)*step+(step-w)/2;
 if(i<n-1){let y=78;svg.append(S('path',{d:'M'+(x+w)+' '+y+' H'+nextX,stroke:i===active?'#b6f8ce':'#739c99','stroke-width':4,fill:'none',class:i===active?'flow-animated':''}),S('path',{d:'M'+(nextX-8)+' 73 L'+nextX+' 78 L'+(nextX-8)+' 83',stroke:'#b0d5c8','stroke-width':2,fill:'none'}));}
 svg.append(S('rect',{x,y:38,width:w,height:80,rx:11,fill:i===active?'#d0f2d5':nodeColors[i%4],stroke:i===active?'#edffe8':'#91bdab','stroke-width':i===active?3:1.5}));
 let ls=wrapText(parts[i],9);ls.forEach((line,j)=>svg.append(S('text',{x:x+w/2,y:79-((ls.length-1)*8)+j*16,'text-anchor':'middle','font-size':14,'font-weight':650,fill:i===active?'#183b36':'#f3fff8'},line)));
 svg.append(S('text',{x:x+w/2,y:137,'text-anchor':'middle','font-size':12,fill:'#b8ddd0'},'环节 '+(i+1)));
 }
 nodes.querySelectorAll('button').forEach((x,i)=>x.setAttribute('aria-pressed',String(i===active)));
 const explain=[theory,'看这个环节时，要把输入状态与输出功能分开。'+question,answer,evidence+' '+caution];
 out.textContent=parts[active]+' · '+explain[Math.min(active,3)];
 }
 const stop=()=>{if(timer!==null){clearInterval(timer);timer=null}lab.classList.add('paused');play.textContent='播放分步动图';play.setAttribute('aria-pressed','false')};
 const play=b('播放分步动图',()=>{if(timer!==null){stop();return}lab.classList.remove('paused');play.textContent='暂停';play.setAttribute('aria-pressed','true');timer=setInterval(()=>{if(lab.closest('article')?.hidden||document.hidden){stop();return}active=(active+1)%parts.length;draw()},1700)});
 parts.forEach((p,i)=>{let x=b(p,()=>{stop();active=i;draw()});nodes.append(x)});
 bar.append(b('上一环节',()=>{stop();active=(active+parts.length-1)%parts.length;draw()}),b('下一环节',()=>{stop();active=(active+1)%parts.length;draw()}),play,b('重置',()=>{stop();active=0;draw()}));
 lab.append(svg,nodes,bar,out);draw();if(reduce)lab.classList.add('paused');return lab
}
const num=(x,d=2)=>Number.isFinite(x)?Number(x.toFixed(d)):'—';
// A set of distinct numerical practice models. Variables and calculations are educational, not settings.
const labs={
 22:['欧姆定律','电压 V',1,24,12,'电阻 Ω',1,20,6,(a,b)=>'I = '+a+' ÷ '+b+' = '+num(a/b,3)+' A','circuit'],
 23:['相对导线电阻','相对长度',1,5,2,'相对截面积',1,5,2,(a,b)=>'R / R₀ = '+a+' ÷ '+b+' = '+num(a/b),'circuit'],
 24:['串联压降（24 V 理想电源）','R1 Ω',1,24,4,'R2 Ω',1,24,8,(a,b)=>'I = 24/'+(a+b)+' = '+num(24/(a+b))+' A；V1 = '+num(24*a/(a+b))+' V；V2 = '+num(24*b/(a+b))+' V','circuit'],
 25:['并联分流（12 V 理想电源）','R1 Ω',1,24,6,'R2 Ω',1,24,12,(a,b)=>'I1='+num(12/a)+' A；I2='+num(12/b)+' A；Itotal='+num(12/a+12/b)+' A','circuit'],
 26:['纯正弦峰值与周期','有效值 V',12,240,120,'频率 Hz',1,120,60,(a,b)=>'峰值 = '+num(a*Math.SQRT2)+' V；周期 = '+num(1000/b)+' ms','wave'],
 27:['理想平衡星形线/相电压','线电压 V',100,600,480,'相位角 °',0,360,45,(a,b)=>'线对中性点 RMS = '+num(a/Math.sqrt(3))+' V；相 A 瞬时（归一化）='+num(Math.sin(b*Math.PI/180)),'phase'],
 28:['电能','平均功率 kW',1,20,2,'时长 h',1,8,3,(a,b)=>a+'×'+b+' = '+a*b+' kWh','meter'],
 36:['理想 I²t 积分','电流 A',1,25,10,'持续时间 s',1,10,2,(a,b)=>a+'² × '+b+' = '+a*a*b+' A²s（非熔断判据）','meter'],
 40:['理想 RC 时间常数','电阻 Ω',10,300,100,'电容 mF',1,30,10,(a,b)=>'τ = '+a+' × '+(b/1000)+' = '+num(a*b/1000,3)+' s','rc'],
 41:['理想电容能量','电压 V',1,24,12,'电容 mF',1,50,10,(a,b)=>'E = ½ × '+(b/1000)+' × '+a+'² = '+num(.5*b/1000*a*a,4)+' J','meter'],
 50:['分流器的教学计算','压降 mV',1,100,20,'电阻 mΩ',1,10,1,(a,b)=>'I = '+a+' mV ÷ '+b+' mΩ = '+num(a/b)+' A','circuit'],
 53:['转换电源效率','输出功率 W',20,200,120,'效率 %',50,100,80,(a,b)=>'输入 '+num(a/(b/100))+' W；损耗 '+num(a/(b/100)-a)+' W','meter'],
 54:['虚拟后备时长','能量（0.1 kWh）',1,20,6,'负载（0.05 kW）',1,20,3,(a,b)=>'理想持续时间 = '+num(a*.1/(b*.05))+' h','meter'],
 55:['连接电阻发热','电流 A（虚构）',10,100,50,'阻值 mΩ',1,10,2,(a,b)=>'P = I²R = '+num(a*a*b/1000)+' W（只演示数学关系）','circuit'],
 65:['理想串并数','模组数量',1,8,4,'每模组串数',1,20,13,(a,b)=>'串数 = '+a+' × '+b+' = '+a*b+' S','cells'],
 67:['理想同型 3.2 V /100 Ah 电芯','串联数 S',1,24,16,'并联数 P',1,6,2,(a,b)=>'标称 '+num(a*3.2)+' V；'+b*100+' Ah；'+num(a*3.2*b*100/1000)+' kWh','cells'],
 68:['倍率与电流（虚拟）','容量 Ah',50,300,200,'倍率（0.1 C）',1,10,5,(a,b)=>a+' × '+(b/10)+' = '+num(a*b/10)+' A','meter'],
 69:['SOC 理想变化（仿真）','电流 A',1,30,10,'时间 h',1,6,2,(a,b)=>'200 Ah基准：'+a*b+' Ah / 200 Ah × 100% = '+num(a*b/2)+' 个百分点','soc'],
 71:['容量型 SOH','当前容量 Ah',60,100,90,'参考容量 Ah',100,150,100,(a,b)=>'SOH = '+num(a/b*100)+'%（容量型定义）','soc'],
 73:['理论 DCR','ΔV mV',1,50,20,'ΔI A',1,20,10,(a,b)=>'ΔV / ΔI = '+num(a/b)+' mΩ','circuit'],
 74:['理想均衡时间','差额 Ah',1,8,2,'电流（0.1A）',1,10,2,(a,b)=>'理想时间 '+num(a/(b/10))+' h（非设备设置）','meter'],
 76:['温度极差','最高温 °C',25,40,32,'最低温 °C',10,25,25,(a,b)=>'ΔT = '+(a-b)+' °C（非设备阈值）','meter'],
 82:['换热率（虚拟水）','质量流量（0.1 kg/s）',1,10,1,'温差 K',1,10,5,(a,b)=>'Q̇ = '+num(a*.1*4.2*b)+' kW（取水的近似比热）','meter'],
 87:['允许 DC 功率示意','电压 V（虚构）',100,1000,800,'允许电流 A',0,100,50,(a,b)=>'P = '+num(a*b/1000)+' kW（不代表实际许可）','meter'],
 88:['往返效率示意','充入能量（0.1 MWh）',10,20,10,'放出能量（0.1 MWh）',0,10,9,(a,b)=>'RTE = '+num(b/a*100)+'%（同边界教学数据）','meter'],
 94:['PWM 理想脉冲','幅值 V',1,24,12,'占空比 %',0,100,25,(a,b)=>'平均值 = '+num(a*b/100)+' V（非 RMS）','pwm'],
 96:['PCS 理想损耗','输入 kW',10,100,100,'效率 %',80,100,97,(a,b)=>'输出 '+num(a*b/100)+' kW；损耗 '+num(a*(1-b/100))+' kW','meter'],
 97:['PF 比值','有功 kW',0,100,80,'视在 kVA',100,150,100,(a,b)=>'PF = '+num(a/b,3),'meter'],
 99:['理想变压器变比','一次电压 V',120,2400,2400,'匝数比',1,20,10,(a,b)=>'二次理想 '+num(a/b)+' V','transformer'],
 101:['理想三相有功（PF=0.9）','线电压 V',120,600,480,'线电流 A',1,150,100,(a,b)=>'P = √3 × '+a+' × '+b+' × 0.9 ≈ '+num(Math.sqrt(3)*a*b*.9/1000)+' kW','phase'],
 102:['P/Q/S 功率三角形','P kW',0,100,60,'Q kvar',0,100,80,(a,b)=>'S = '+num(Math.hypot(a,b))+' kVA；PF = '+(a||b?num(a/Math.hypot(a,b),3):'未定义'),'triangle'],
 103:['频率与周期','频率 Hz',1,120,60,'波形角度°',0,360,0,(a,b)=>'T = '+num(1000/a)+' ms；归一化波形值 '+num(Math.sin(b*Math.PI/180)),'wave'],
 109:['削峰能量','功率 kW',100,1000,500,'小时 h',1,8,2,(a,b)=>num(a*b/1000)+' MWh（理想能量需求）','meter'],
 111:['平均爬坡率','功率变化 kW',10,1000,600,'时间 s',1,60,30,(a,b)=>num(a/b)+' kW/s（虚构）','meter'],
 117:['理想储能时长','能量（0.1 MWh）',1,50,30,'功率（0.1 MW）',1,30,15,(a,b)=>num(a/b)+' h（理想时长）','meter'],
 118:['备电需求','负载 kW',10,500,100,'分钟',5,60,30,(a,b)=>num(a*b/60)+' kWh（未计损耗）','meter'],
 137:['积分偏差','偏置（0.1 A）',1,20,5,'小时 h',1,24,10,(a,b)=>num(a*.1*b)+' Ah 偏差；200 Ah基准约 '+num(a*.1*b/2)+' 个百分点','soc'],
 138:['虚拟最高与最低电压','最高 mV',3200,3400,3250,'最低 mV',3000,3200,3180,(a,b)=>(a-b)+' mV（非实际阈值）','meter'],
 167:['前置任务与并行依赖','B 天数',1,10,3,'C 天数',1,10,4,(a,b)=>'A先2天，B/C并行：2+max('+a+','+b+')='+ (2+Math.max(a,b))+' 天','meter'],
 172:['虚拟成本偏差','预算（百美元）',10,50,40,'实际（百美元）',0,50,25,(a,b)=>'账面预算余额 $'+ (a-b)*100+'（未计承诺成本）','meter'],
 176:['UPS理想后备需求','关键负载 kW',50,500,500,'时长 min',1,60,10,(a,b)=>num(a*b/60)+' kWh（未计效率）','meter'],
 177:['可用性简化计算','观察 h',100,1000,1000,'停机 h',0,20,5,(a,b)=>num((a-b)/a*100,3)+'%（定义一致时）','meter'],
 180:['电站概念计算','功率 MW',1,10,2,'时长 h',1,8,2,(a,b)=>a*b+' MWh（理想可用能量）','meter']
};
function createMath(day){const x=labs[day];if(!x)return null;
 const [name,aName,aMin,aMax,aVal,bName,bMin,bMax,bVal,calc,kind]=x;
 let lab=e('section','alab'),svg=S('svg',{viewBox:'0 0 600 170',role:'img','aria-label':name+' 教学图示'}),row=e('div','slider-grid'),result=e('output'),a=e('input'),b0=e('input');
 lab.append(e('h3','','虚拟实验 · '+name),e('p','','滑动改变数学模型的变量，观察计算值变化；所有数据为虚构教学，不能用于实际设备设置或测试。'),svg,row,result);
 [["a",a,aName,aMin,aMax,aVal],["b",b0,bName,bMin,bMax,bVal]].forEach(([k,i,n,min,max,val])=>{i.type='range';i.min=min;i.max=max;i.value=val;i.setAttribute('aria-label',n);let l=e('label','',n+' '),v=e('span','');v.dataset.val=k;l.append(v,i);row.append(l)});
 let draw=()=>{let A=+a.value,B=+b0.value;row.querySelector('[data-val=a]').textContent=A;row.querySelector('[data-val=b]').textContent=B;result.value=calc(A,B);result.textContent=calc(A,B);svg.replaceChildren();
 const line=(x1,y1,x2,y2,col='#97e9c3',w=3)=>svg.append(S('line',{x1,y1,x2,y2,stroke:col,'stroke-width':w,'stroke-linecap':'round'}));
 const txt=(x,y,t,c='#daf7e5',sz=15)=>svg.append(S('text',{x,y,fill:c,'font-size':sz,'text-anchor':'middle','font-weight':700},t));
 const rect=(x,y,w,h,c)=>svg.append(S('rect',{x,y,width:w,height:h,rx:6,fill:c,stroke:'#8ac8b0'}));
 if(kind==='wave'||kind==='phase'||kind==='pwm'){line(25,85,575,85,'#7dafaa',1);line(25,20,25,150,'#7dafaa',1);
 if(kind==='pwm'){let pts=[];for(let i=0;i<3;i++){let x=25+i*183;pts.push(x+',120',x+',40',(x+183*B/100)+',40',(x+183*B/100)+',120',(x+183)+',120')}svg.append(S('polyline',{points:pts.join(' '),fill:'none',stroke:'#a8f0cd','stroke-width':3,class:'flow-animated'}));txt(305,158,'占空比 '+B+'%')}
 else for(let k=0;k<(kind==='phase'?3:1);k++){let pts=[];for(let j=0;j<=300;j++){let t=j/300*2*Math.PI,phi=k*2*Math.PI/3;pts.push((25+550*j/300)+','+(85-52*Math.sin(t-phi)))}svg.append(S('polyline',{points:pts.join(' '),fill:'none',stroke:['#a8f0cd','#ffc681','#8bb6ff'][k],'stroke-width':3}));}txt(300,160,'归一化波形示意 · '+aName+'='+A+'，'+bName+'='+B)
 }else if(kind==='triangle'){let scale=100/Math.max(1,A,B),x=245,y=132;line(x,y,x+A*scale,y,'#8ee0b9',4);line(x+A*scale,y,x+A*scale,y-B*scale,'#ffc681',4);line(x,y,x+A*scale,y-B*scale,'#8bb6ff',4);txt(x+A*scale/2,y+20,A+' kW');txt(x+A*scale+55,y-B*scale/2,B+' kvar');txt(x+A*scale/2-40,y-B*scale/2-8,num(Math.hypot(A,B))+' kVA')
 }else if(kind==='rc'){line(30,140,570,140,'#98b5b4',1);line(30,20,30,140,'#98b5b4',1);let tau=A*B/1000,pts=[];for(let i=0;i<=200;i++){let t=i/200*5*Math.max(tau,.001);pts.push(30+540*i/200+','+(140-110*(1-Math.exp(-t/Math.max(.001,tau)))))}svg.append(S('polyline',{points:pts.join(' '),fill:'none',stroke:'#a8f0cd','stroke-width':3,class:'flow-animated'}));txt(300,164,'归一化充电曲线 0–5τ · τ='+num(tau,3)+' s')}
 else if(kind==='cells'){for(let i=0;i<Math.min(A,24);i++){let w=Math.min(20,475/A),x=30+i*(510/A);rect(x,45,w,80,'#448e78');line(x+w*.2,40,x+w*.75,40,'#e5f8e8',2)}txt(300,20,aName+' '+A+' × '+bName+' '+B);txt(300,153,'示意组数 · 非真实电池连接图')}
 else if(kind==='soc'){let v=day===71?A/B*100:Math.max(0,100-(day===69?A*B/2:A*.1*B/2));rect(75,50,450,80,'#245761');rect(80,55,440*Math.min(1,v/100),70,'#3ea981');rect(526,78,13,23,'#6b9e97');txt(300,38,'容量/状态变化比例 '+num(v)+'%');txt(300,145,'数学模型 · 非实际 SOC 指令')}
 else if(kind==='transformer'){for(let i=0;i<6;i++){rect(160+i*10,40,7,90,'#77a8b0');rect(360+i*10,40,7,90,'#dab26f')}rect(222,25,110,125,'#315c64');txt(190,28,A+' V');txt(390,28,num(A/B)+' V');txt(300,160,'理想变比 '+B+':1')}
 else if(kind==='circuit'){rect(30,50,130,60,'#397d78');rect(240,50,130,60,'#719c69');rect(450,50,120,60,'#a17c48');line(160,80,240,80);line(370,80,450,80);txt(95,74,aName);txt(95,95,String(A));txt(305,74,bName);txt(305,95,String(B));txt(510,74,'计算');txt(510,95,'观察');txt(300,145,'仅表示量的关系 · 不作为接线示意')}
 else {let aw=450*(A-aMin)/Math.max(1,aMax-aMin),bw=450*(B-bMin)/Math.max(1,bMax-bMin);txt(57,53,aName,'#b9e4d3',12);txt(57,112,bName,'#b9e4d3',12);rect(120,37,450,27,'#315b60');if(aw>0)rect(120,37,aw,27,'#58ba9a');rect(120,96,450,27,'#315b60');if(bw>0)rect(120,96,bw,27,'#deaa69');txt(300,157,'每条按自身滑块范围显示，不用于实际设置')}
 };a.oninput=b0.oninput=draw;lab.append(b('重置实验',()=>{a.value=aVal;b0.value=bVal;draw()}));draw();return lab;
}
let waterId=0; function waterLab(){const id='water-clip-'+(++waterId);
 let lab=e('section','alab'),svg=S('svg',{viewBox:'0 0 660 246',role:'img','aria-label':'水压与电压、电阻阀门水流类比'}),row=e('div','slider-grid'),v=e('input'),r=e('input'),res=e('output'),sub=e('p'),running=true,closed=true;lab.append(e('h3','','水为什么会流动？ · 电压、电流与电阻'),e('p','','水位差类比电压；阀门阻碍类比电阻；每秒通过的水量类比电流。水箱右侧参考水位固定。水流只是直观模型，电并不真的像水一样流过水管。'),svg,row,res,sub);
 for(const [i,n,min,max,val] of [[v,'电压 Voltage (V)',1,24,19],[r,'电阻 Resistance (Ω)',1,24,6]]){i.type='range';i.min=min;i.max=max;i.value=val;i.setAttribute('aria-label',n+' · 水流模拟');let l=e('label','',n);l.append(i);row.append(l)}
 let controls=e('div','alab-buttons'),toggle=b('断开回路',()=>{closed=!closed;toggle.textContent=closed?'断开回路':'闭合回路';draw()}),pause=b('暂停动画',()=>{running=!running;lab.classList.toggle('paused',!running);pause.textContent=running?'暂停动画':'继续动画'});controls.append(toggle,pause,b('重置',()=>{v.value=19;r.value=6;closed=running=true;lab.classList.remove('paused');toggle.textContent='断开回路';pause.textContent='暂停动画';draw()}));lab.append(controls);
 function draw(){let V=+v.value,R=+r.value,I=closed?V/R:0,h=160-5*V;svg.replaceChildren();
 const q=(tag,at,t)=>svg.append(S(tag,at,t));let txt=(x,y,t,sz=17)=>q('text',{x,y,'text-anchor':'middle',fill:'#dffdf3','font-size':sz,'font-weight':700},t);q('rect',{x:20,y:36,width:121,height:170,fill:'#164d56',stroke:'#a4dad2','stroke-width':2});q('rect',{x:519,y:36,width:121,height:170,fill:'#164d56',stroke:'#a4dad2','stroke-width':2});q('rect',{x:22,y:h,width:117,height:206-h,fill:'#43b9b1',opacity:.9});q('rect',{x:521,y:160,width:117,height:44,fill:'#43b9b1',opacity:.9});
 q('rect',{x:141,y:177,width:378,height:29,fill:'#228c98',stroke:'#a4dad2','stroke-width':2});q('path',{d:'M140 '+h+' H189 V160 H519',fill:'none',stroke:'#97d9cb','stroke-dasharray':'5 6'});txt(330,26,'水位差 ∝ '+V+' V');txt(330,101,'阀门 · '+R+' Ω',21);q('line',{x1:330,y1:114,x2:330,y2:175,stroke:'#ffcc81','stroke-width':8});q('line',{x1:306,y1:114,x2:354,y2:114,stroke:'#ffcc81','stroke-width':7});let gap=closed?Math.max(2,24-R*.8):0;q('rect',{x:317,y:174,width:26,height:(29-gap)/2,fill:'#f5b56b'});q('rect',{x:317,y:206-(29-gap)/2,width:26,height:(29-gap)/2,fill:'#f5b56b'});
 if(I>0){let speed=Math.max(.35,3.4/(I+0.5));let defs=S('defs'),clip=S('clipPath',{id:id});clip.append(S('rect',{x:141,y:178,width:378,height:27}));defs.append(clip);svg.append(defs);let group=S('g',{'clip-path':'url(#'+clip.id+')'});for(let i=0;i<10;i++){let c=S('circle',{cx:145,cy:191,r:3.4,class:'water-dot',style:'animation-duration:'+speed+'s;animation-delay:-'+(speed*i/10)+'s'});group.append(c)}svg.append(group)}txt(330,235,closed?'电流 I ≈ '+num(I)+' A':'回路断开，流动停止');res.textContent=closed?'电流 I = '+V+' ÷ '+R+' ≈ '+num(I)+' A':'回路断开 · I = 0 A';sub.textContent=closed?'理想电阻功率 P = VI ≈ '+num(V*I)+' W；增大电压增加电流，增大阻值减少电流。':'电源仍为 '+V+' V，理想电阻功率为 0 W。断开不表示无电压。';}
 draw();return lab
}
const first=document.querySelector('main>article');if(!first)return;
const frag=document.createDocumentFragment();
for(const r of [...ACADEMY_FUTURE].reverse()){
 let [n,title,en,theory,steps,caseQ,caseA,evidence,caution,english]=r;
 let article=e('article');article.hidden=true;article.dataset.day='day'+n;article.dataset.title=title;article.dataset.topic=en+' · '+sections[Math.floor((n-1)/30)]+' · 预开放详解';
 let d=e('div','deep');d.dataset.futureLesson=n;d.append(e('span','deep-badge','第 '+n+' 天 · 提前开放 · 中英双语'),e('h2','','学习目标：'+title),e('p','takeaway',theory),e('p','color-key','绿色 = 核心原理 · 蓝色 = 数据、计算与证据 · 红色 = 安全与容易误解的点'));
 let terms=e('ul','terms');terms.append(e('li','',en));steps.split('>').forEach(t=>terms.append(e('li','',t)));d.append(e('h3','','重点词汇 / 关系节点'),terms);
 d.append(e('h2','','从原理到 BESS 中的作用'),e('p','',theory),createFlow(r));
 d.append(e('h2','','例题与推导'),e('p','course-case',caseQ),e('p','equation',caseA));
 let m=createMath(n);if(m)d.append(m);
 const evidenceBox=e('div','course-table');let p1=e('div'),p2=e('div');p1.append(e('h3','','现场应保存什么'),e('p','course-evidence',evidence));p2.append(e('h3','','不要把什么误当成结论'),e('p','caution',caution));evidenceBox.append(p1,p2);d.append(e('h2','','工程判断与安全边界'),evidenceBox);
 if(n%7===0){const review=e('div','academy-review');review.append(e('h3','','复盘前 6 天 · 先回忆再查看详细内容'));for(let j=n-6;j<n;j++){let t=ACADEMY_FUTURE.find(x=>x[0]===j);let a=e('a','','Day '+j+' · '+(t?t[1]:['电池管理系统架构','SOC、SOH 与状态估算','电芯均衡','电压与温度采样','BMS 电流采样','BMS 电流限制'][j-15]||'前课复习'));a.href=j===19?'#2026-12-28':j===20?'#2026-12-29':'#day'+j;review.append(a)}d.append(review)}
 let q=e('section','practice2');q.append(e('h2','','分层练习 · 先作答再展开'));let qs=e('div','practice-score');qs.append(e('span','','已展开 '),e('span','',0).cloneNode());const count=qs.lastChild;count.dataset.qCount='';qs.append(document.createTextNode(' / 3 题　'));let hide=b('收起全部答案',()=>{});hide.className='hideanswers';qs.append(hide);q.append(qs);
 quiz(q,'用自己的话解释 '+title+'，核心关系是什么？',theory,'基础');
 quiz(q,caseQ,caseA,'应用');
 quiz(q,'你在现场遇到相关异常，怎样记录才不会把推断写成结论？',evidence+'　安全与易错：'+caution,'工程');
 d.append(q);
 let int=e('section','interview');int.append(e('h2','','英文面试题'),e('p','','How would you explain '+en+' in a BESS context?'));let ide=e('details'),ip=e('p','',english);ip.lang='en';ide.append(e('summary','','查看参考回答'),ip,e('p','','中文要点：'+theory));int.append(ide);
 let scen=e('section','scenario');scen.append(e('h2','','现场实战 · 模拟案例'),e('p','',caseQ));let sd=e('details');sd.append(e('summary','','展开分析与安全边界'),e('p','',caseA),e('p','', '证据链：'+evidence),e('p','caution',caution));scen.append(sd);
 let refs=e('div','refbox');refs.append(e('strong','','继续阅读（公开技术与安全参考）'));let ul=e('ul','academy-ref');for(const k of fieldFor(n)){let li=e('li');li.append(link(ref[k][0],ref[k][1]));ul.append(li)}refs.append(ul,e('p','color-key','此课的计算与现象均为独立教学例子。厂商参数、现场标准、专业资质和批准作业文件以项目为准。'));d.append(int,scen,refs);article.append(d);frag.append(article);
}
first.before(frag);
// Enrich previous courses 1/2 with the requested water analogue without changing their original content.
for(const id of ['day1','day2']){const a=[...document.querySelectorAll('main>article')].find(x=>x.dataset.day===id);if(a){let d=a.querySelector('.deep')||a;d.prepend(waterLab())}}
// Add visually accessible stage navigation to the existing study plan.
let plan=document.querySelector('.plan'),nav=e('div','course-overview');
for(let i=0;i<6;i++){let a=e('a'),day=i*30+1;a.href='#day'+day;let anim=e('div','stage-animation');anim.setAttribute('aria-hidden','true');for(let j=0;j<4;j++)anim.append(e('b'));anim.append(e('i'));a.append(anim,e('strong','',sections[i]),e('small','','第 '+day+'–'+(day+29)+' 天 · 已开放'));nav.append(a)}
let hub=plan.querySelector('.hub');hub.after(nav);
document.addEventListener('visibilitychange',()=>{if(document.hidden)document.querySelectorAll('.alab').forEach(l=>l.classList.add('paused'))});
})();

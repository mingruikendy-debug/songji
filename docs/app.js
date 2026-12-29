'use strict';
const $=x=>document.getElementById(x);
const siteAssets=typeof packedAssets!=='undefined'?packedAssets:null,urls={};
function asset(name){
 if(!siteAssets)return './assets/'+name;
 if(!urls[name]){
   let raw=atob(siteAssets[name]);let bytes=new Uint8Array(raw.length);for(let i=0;i<bytes.length;i++)bytes[i]=raw.charCodeAt(i);
   urls[name]=URL.createObjectURL(new Blob([bytes],{type:({webp:'image/webp',png:'image/png',mp4:'video/mp4',mp3:'audio/mpeg'})[name.split('.').pop()]||'application/octet-stream'}));
 }
 return urls[name]
}
const icons={
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 camera:'<path d="M2 8q0-2 2-2h3l2-3h6l2 3h3q2 0 2 2v10q0 2-2 2H4q-2 0-2-2Z"/><circle cx="12" cy="13" r="4"/>',
 person:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 6 0 0 1 16 0v2"/>',
 flag:'<path d="M5 22V4c4-4 9 3 15 0v10c-7 3-9-4-15 0"/>',
 route:'<circle cx="5" cy="18" r="2"/><circle cx="19" cy="5" r="2"/><path d="M7 18h10a3 3 0 0 0 0-6H7a3.5 3.5 0 0 1 0-7h10"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.4"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="9" r="1.5"/><path d="m4 18 6-6 4 4 3-3 4 4"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10"/>',
 layer:'<path d="m12 3 10 5-10 5L2 8zm-10 9 10 5 10-5M2 16l10 5 10-5"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.2 2.8q-1.2.6-1.2 2M12 17h.01"/>',
 full:'<path d="M4 9V4h5m6 0h5v5m0 6v5h-5M9 20H4v-5"/>',
 exit:'<path d="M4 9h5V4m6 0v5h5m0 6h-5v5m-6 0v-5H4"/>',
 muted:'<path d="M3 9h4l5-4v14l-5-4H3z"/>',
 plus:'<path d="M5 12h14M12 5v14"/>',minus:'<path d="M5 12h14"/>',
 center:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
 pin:'<path d="M12 22s8-8.2 8-13a8 8 0 0 0-16 0c0 4.8 8 13 8 13z"/><circle cx="12" cy="9" r="2.6"/>',
 map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/>',
 hut:'<path d="M2 19 12 4l10 15zM9 19v-6h6v6"/>',
 cabin:'<path d="m2 11 10-8 10 8M5 9v11h14V9M10 20v-7h4v7"/>',
 hall:'<path d="M3 20V8l18-4v16H3zm5 0V7m5 13V6m4 14V5M3 13h18"/>',
 waves:'<path d="M2 7q3 3 6 0t7 0 7 0M2 12q3 3 6 0t7 0 7 0M2 17q3 3 6 0t7 0 7 0"/>',
 play:'<path d="M6 4v16l14-8z" fill="currentColor"/>',x:'<path d="m6 6 12 12m0-12L6 18"/>'
};
icons.mute=icons.muted+'<path d="m16 10 5 5m0-5-5 5"/>';icons.volume=icons.muted+'<path d="M16 8q4 4 0 8m3-11q7 7 0 14"/>';
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[k]+'</svg>';
document.querySelectorAll('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i));
const stations=[
 ['山谷全景',[58,57,84,47],'map'],['林间木屋',[39,36,33,32,44],'hut'],['玻璃大厅',[34,42],'hall'],['冰浮基地',[28,29,85],'cabin'],['下水栈道',[59,52,78],'layer'],['河心冰浮',[66,60,80],'waves'],['冰河俯瞰',[72,73,27],'image']
];
const marks={
58:[[2,.402,.472],[3,.65,.637],[6,.54,.684]],57:[[3,.667,.643],[5,.54,.646]],84:[[3,.56,.567],[2,.39,.403]],47:[[2,.681,.46]],
39:[[2,.85,.524]],36:[[2,.865,.62]],33:[[1,.326,.355,3]],32:[[1,.86,.47,2]],44:[[2,.534,.159]],
34:[[1,.707,.614,2],[2,.39,.513,1]],42:[[2,.57,.40,0],[1,.283,.395]],
28:[[4,.533,.614],[5,.344,.535],[3,.71,.426,1]],29:[[3,.291,.748,0],[6,.086,.53]],
85:[[4,.702,.606],[3,.873,.687,0]],59:[[3,.87,.318],[5,.48,.58]],52:[[3,.53,.129],[5,.34,.7]],78:[[5,.57,.615]],
66:[[5,.46,.543,1],[6,.771,.471]],60:[[5,.548,.499,2]],80:[[5,.493,.536,0],[6,.751,.25]],
72:[[5,.534,.67],[4,.391,.832]],73:[[4,.418,.757],[5,.546,.563]],27:[[2,.442,.315],[3,.762,.646],[6,.71,.787,0]]};
const field=$('field'),land=$('land'),markers=$('markers'),amb=$('ambience'),modal=$('modal');
let idx=0,angle=0,current=null,zoom=1,x=0,y=0,w=0,h=0,mode='photo',token=0,pins=[],clay=false,sound=false,noticeTimer,drag=new Map(),opened=false;
const clamp=(v,l,r)=>Math.max(l,Math.min(r,v));
function say(str,dur=2300){clearTimeout(noticeTimer);$('notice').hidden=!str;$('notice').textContent=str;if(dur)noticeTimer=setTimeout(()=>$('notice').hidden=true,dur)}
const rail=$('rail');
stations.forEach(([txt,ids],i)=>{
 let b=document.createElement('button');b.className='thumb';b.innerHTML='<img alt="" src="'+asset('t'+ids[0]+'.webp')+'">'+txt;b.onclick=()=>go(i);rail.append(b)
});
function caption(){
 $('place').textContent=stations[idx][0];[...rail.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===idx)));
 let b=rail.children[idx];rail.scrollTo({left:b.offsetLeft-rail.clientWidth/2+b.offsetWidth/2,behavior:'smooth'});
 let ids=stations[idx][1];$('angles').replaceChildren();
 ids.forEach((v,i)=>{let t=document.createElement('button');t.title='视角 '+(i+1);t.setAttribute('aria-label',t.title);t.setAttribute('aria-pressed',String(angle===i));t.onclick=()=>go(idx,i);$('angles').append(t)});
 $('angles').insertAdjacentHTML('beforeend','<small>0'+(angle+1)+' &nbsp;/&nbsp; 0'+ids.length+'</small>');
 $('walkHint').textContent=touch()?'摇杆移动 · 拖动环视':(idx===0||idx===5||idx===6?'WASD 移动 · Q/E 升降':'WASD 移动 · 拖动环视');
 $('joy').hidden=mode!=='walk'||!touch();
}
function layout(){
 if(!current)return;
 const W=field.clientWidth,H=field.clientHeight;
 const z=Math.max(W/16,H/9)*zoom;w=16*z;h=9*z;
 x=clamp(x,(W-w)/2,(w-W)/2);y=clamp(y,(H-h)/2,(h-H)/2);
 const left=(W-w)*.5+x,top=(H-h)*.5+y;
 Object.assign(current.style,{width:w+'px',height:h+'px',transform:'translate3d('+left+'px,'+top+'px,0)'});
 let placed=[];
 pins.forEach(([button,a,b])=>{
    let u=a*w+left,v=b*h+top;
    const compact=W<=680;
    button.hidden=u<61||u>W-64||v<(compact?175:126)||v>H-(compact?230:124)||placed.some(([l,t])=>Math.abs(l-u)<122&&Math.abs(t-v)<69);
    if(!button.hidden)placed.push([u,v]);button.style.left=u+'px';button.style.top=v+'px'
 })
}
function reset(){
 if(mode==='walk'){if(playingGame)V3.jump(s3.wet?5:s3.inside?3:4,s3.view);else V3.jump(idx,0);return}
 zoom=1.055;x=0;y=0;
 let id=stations[idx][1][angle];
 const focus=({58:.56,57:.55,85:.68,28:.60,29:.32,59:.63,39:.52,34:.48,52:.38,60:.38})[id]||.5;
 x=(.5-focus)*Math.max(16/9*field.clientHeight,field.clientWidth)*zoom;layout()
}
function zoomBy(s,cx=innerWidth/2,cy=innerHeight/2){
 if(mode==='walk'){V3.zoom(s);return}
 let j=clamp(zoom*s,1,5.5)/zoom;zoom*=j;
 x=x*j+(cx-innerWidth/2)*(1-j);y=y*j+(cy-innerHeight/2)*(1-j);layout();
}
async function go(i,a=0){
 idx=(i+stations.length)%stations.length;angle=a;caption();
 const serial=++token;
 if(mode==='walk'){V3.jump(idx,0);gameUI(false);return}
 let id=stations[idx][1][a],img=new Image();img.alt='筏喻生态村 · '+stations[idx][0];img.draggable=false;
 img.src=asset(id+'.webp');
 try{await img.decode()}catch{if(serial===token)say('图片未能打开，请切换视角重试。');return}
 if(serial!==token)return;
 const old=current;current=img;$('pictures').append(img);markers.replaceChildren();
 pins=(marks[id]||[]).map(([n,p,q,j])=>{
  let l=document.createElement('button');l.className='spot'+(n===3?' base':'');l.innerHTML='<span><i>'+icon(stations[n][2])+'</i>'+(idx===n?'换个角度':stations[n][0])+'</span><b></b>';
  l.onclick=()=>go(n,j||0);markers.append(l);return [l,p,q]
 });
 reset();requestAnimationFrame(()=>{img.style.opacity=1});if(old){old.style.opacity=0;setTimeout(()=>old.remove(),570)}
}
const s3=V3.state,touch=()=>matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0||innerWidth<681;
let modeSeq=0,playingGame=false;
function gameUI(on){
  playingGame=on;$('viewer').classList.toggle('game',on);$('hud').hidden=!on;
  $('gameBtn').setAttribute('aria-pressed',on);$('walkBtn').setAttribute('aria-pressed',!on&&mode==='walk');
  $('photoBtn').setAttribute('aria-pressed',mode==='photo');$('weatherFX').hidden=mode==='photo';
  $('joy').hidden=mode!=='walk'||!touch();
  if(on&&clay)$('clay').click()
}
async function switchMode(next,where=idx,v=0){
 const seq=++modeSeq;const play=next==='game';
 closeSky();stopKeys();drag.clear();
 if(next!=='photo'){
   if(mode==='photo')say('正在加载三维山谷…',0);
   try{await V3.start(land,where,asset,play?v||1:0)}catch(err){console.error(err);say('三维加载失败，请使用支持 WebGL 2 的浏览器。'+err.message.slice(0,80),7000);return}
   if(seq!==modeSeq){if(mode==='photo')V3.stop();return}
   V3.jump(where,play?v||1:0);V3.resize()
 }else V3.stop();
 idx=where;if(angle>=stations[idx][1].length)angle=0;
 mode=next==='photo'?'photo':'walk';const walking=mode==='walk';$('viewer').classList.toggle('walk',walking);
 land.hidden=!walking;$('walkTools').hidden=!walking;$('angles').hidden=walking;markers.hidden=walking;
 $('pictures').hidden=walking;gameUI(play);say('');
 if(walking){++token;caption();V3.resize()}else go(idx,angle);
}
$('photoBtn').onclick=()=>switchMode('photo',playingGame?(s3.wet?5:s3.inside?3:4):idx);
$('walkBtn').onclick=()=>switchMode('walk',playingGame?(s3.wet?6:s3.inside?3:4):idx);
function playNow(){
 if(playingGame)return;
 const start=idx===3?3:idx===5?5:4;
 angle=0;switchMode('game',start,1)
}
$('gameBtn').onclick=playNow;
$('person').onclick=playNow;
$('clay').onclick=()=>{clay=!clay;$('clay').setAttribute('aria-pressed',clay);V3.clay(clay);$('clay').querySelector('span').textContent=clay?'恢复材质':'白模'};
$('viewBtn').onclick=()=>V3.interact('swap');
$('guideBtn').onclick=()=>V3.interact('auto');
$('actionBtn').onclick=()=>V3.interact(s3.done?'restart':s3.wet?'land':s3.inside?'outside':'water');
$('baseBtn').onclick=()=>V3.interact(s3.inside?'outside':'inside');
function closeSky(){$('climate').hidden=true;$('time').setAttribute('aria-expanded',false)}
$('time').onclick=()=>{
  const open=$('climate').hidden;
  $('climate').hidden=!open;$('time').setAttribute('aria-expanded',open);
  if(open){V3.halt();clockReadout()}
};
$('closeSky').onclick=closeSky;
const timeName=()=>[Math.floor(s3.hour),Math.floor(s3.hour*60)%60].map(x=>('0'+x).slice(-2)).join(':');
function label(id,name){const a=$(id);if(a.textContent!==name)a.textContent=name}
function tag(id,name){const a=$(id).querySelector('span');if(a.textContent!==name)a.textContent=name}
function clockReadout(){
 const txt=timeName();tag('time',txt);label('now',txt);
 $('time').title='时间与天气 · '+txt;
 if(!$('climate').hidden){
   if(!scrubbing)$('hour').value=Math.floor(s3.hour*60);
   $('runTime').setAttribute('aria-pressed',s3.playing);label('runTime',s3.playing?'暂停流逝':'播放昼夜');
   document.querySelectorAll('[data-w]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.w===s3.weather));
   document.querySelectorAll('[data-rate]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.rate===s3.speed))
 }
}
let scrubbing=false;
$('hour').onpointerdown=()=>scrubbing=true;
$('hour').onlostpointercapture=$('hour').onchange=()=>scrubbing=false;
function setTime(h){s3.hour=h;s3.playing=false;clockReadout();V3.resize()}
$('hour').oninput=e=>setTime(+e.target.value/60);
$('runTime').onclick=()=>{s3.playing=!s3.playing;clockReadout();V3.resize()};
document.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>setTime(+b.dataset.h));
document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{s3.speed=+b.dataset.rate;s3.playing=true;clockReadout();V3.resize()});
document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{s3.weather=+b.dataset.w;clockReadout();V3.resize()});
let lastClock='',lastUI=0;
s3.frame=s=>{
  weather(s);
  if(sound&&s.view&&!s.inside&&Math.floor(s.t/4.8)!==breathCycle){breathCycle=Math.floor(s.t/4.8);noise(930,1.47,.041,0,.42)}
  if(sound)amb.volume=s.inside?.14:s.wet?.56:.39;
  if(lastClock!==timeName()){lastClock=timeName();clockReadout()}
  if(!playingGame||s.t-lastUI<.065)return;
  lastUI=s.t;
  let count=s.visited.filter(Boolean).length;
  const [dx,dy]=s.target.map((v,i)=>v-s.pos[i]),distance=Math.hypot(dx,dy);
  label('goal',s.done?'冰浮一圈完成':s.wet?(count===3?'返回栈道':'点亮浮标  '+count+' / 3'):s.inside?'冰浮基地 · 暖屋':s.pos[1]>9.7?'从基地走向河边':'沿栈道下水');
  label('direction',s.done?'切换景点或再玩一圈':s.wet?(count===3?'靠近栈道即可上岸':'划向金色浮标 · 可自动带路'):(touch()?'左手摇杆 · 右手环视':'WASD 移动 · 拖动环视'));
  $('headway').hidden=s.done;
  $('needle').style.transform='rotate('+(Math.atan2(dx,dy)-s.yaw)+'rad)';
  label('distance',distance.toFixed(1)+' m');
  for(let i=0;i<3;i++)$('course').children[i].classList.toggle('hit',s.visited[i]);
  tag('viewBtn',s.view===1?'第三人称':'第一人称');
  tag('actionBtn',s.done?'再玩一圈':s.wet?'上岸':s.inside?'去栈道':'下水');
  tag('baseBtn',s.inside?'出暖屋':'进暖屋');$('baseBtn').hidden=s.inside||s.wet;
  tag('guideBtn',s.assist?'停止带路':'自动带路');$('guideBtn').setAttribute('aria-pressed',s.assist);$('guideBtn').hidden=s.done;
};
const fx=$('weatherFX'),brush=fx.getContext('2d'),flakes=Array.from({length:880},()=>[Math.random(),Math.random(),Math.random()]);
let wasFX=false;
function weather(s){
 let visible=!s.inside&&(s.weather===1||s.weather===2||s.view===1);
 if(!visible&&!wasFX)return;
 let W=innerWidth,H=innerHeight;
 if(fx.width!==W||fx.height!==H){fx.width=W;fx.height=H}
 const t=s.t,g=brush;g.clearRect(0,0,W,H);wasFX=visible;if(!visible)return;
 if(s.weather===1||s.weather===2){
   const storm=s.weather===2,count=Math.min(storm?850:326,Math.ceil(W*H/(storm?1120:2660)));
   g.lineCap='round';let wind=storm?.244:.037;
   for(let j=0;j<count;j++){
      let [u,v,d]=flakes[j],rate=.25+d*.8;
      let x=((u+t*wind*rate+.02*Math.sin(t+v*46)-s.yaw*.35)%1+1)%1*W;
      let y=((v+t*.196*rate+s.pitch*.43)%1+1)%1*H;
      g.strokeStyle='rgba(245,250,255,'+(.22+.62*d)+')';g.lineWidth=1+1.9*d;
      g.beginPath();g.moveTo(x,y);g.lineTo(x+d*(storm?9:1),y+d*(storm?5:2));g.stroke()
   }
 }
 if(s.view===1){
   const pulse=(t%4.8)/4.8;
   if(pulse<.58){
     let q=pulse/.58;
     for(let i=0;i<7;i++){
       let a=W*(.5+.081*q*Math.sin(i*7)+.17*q*q),b=H*(.96-q*.33+.044*Math.sin(4*q+i)),r=(.045+q*.141)*Math.min(W,H);
       const v=g.createRadialGradient(a,b,0,a,b,r);v.addColorStop(0,'rgba(235,247,255,'+(.086*Math.sin(q*3.14))+')');v.addColorStop(1,'rgba(235,247,255,0)');
       g.fillStyle=v;g.fillRect(a-r,b-r,r*2,r*2)
     }
   }
   let f=g.createRadialGradient(W/2,H/2,.34*Math.min(W,H),W/2,H/2,.55*Math.hypot(W,H));
   f.addColorStop(0,'rgba(210,237,255,0)');f.addColorStop(.76,'rgba(210,237,255,0)');f.addColorStop(1,'rgba(210,237,255,.19)');g.fillStyle=f;g.fillRect(0,0,W,H)
 }
}
let ctx,noiseBuf;
function initAudio(){
 try{if(!ctx){
    ctx=new AudioContext();noiseBuf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate);const data=noiseBuf.getChannelData(0);
    for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 }ctx.resume().catch(()=>{})}catch{}
}
function noise(hz,dur,level,pan,attack=.02){
 if(!ctx||!sound)return;
 const c=ctx,b=c.createBufferSource(),p=c.createStereoPanner(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;
 b.buffer=noiseBuf;f.type='lowpass';f.frequency.setValueAtTime(hz,t);f.frequency.exponentialRampToValueAtTime(hz*.21,t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(level,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 p.pan.value=pan;b.connect(f).connect(g).connect(p).connect(c.destination);b.start(t,Math.random()*.45);b.stop(t+dur)
}
let breathCycle=-1;
s3.event=(ev,v)=>{
 if(ev==='zone')say(v,1750);
 if(ev==='foot')noise(v?522:2620,.31,.34,Math.sin(s3.gait*.5)*.39);
 if(ev==='splash')noise(3700,1.22,.45,.06,.075);
 if(ev==='paddle'){noise(2940,.62,.208,.68*v,.088);noise(392,.72,.21,.42*v)}
 if(ev==='buoy')say(v===3?'三枚浮标已点亮，回栈道吧':'点亮浮标  '+v+' / 3',1390);
 if(ev==='finish')say('完成冰浮一圈！可以拍张明信片留念',3400)
};
function postcard(){
 const c=document.createElement('canvas'),k=c.getContext('2d'),walk=mode==='walk',pic=walk?V3.shot():current;
 if(!pic)return;
 c.width=walk?pic.width:Math.min(2200,Math.round(innerWidth*2));c.height=walk?pic.height:Math.round(c.width*innerHeight/innerWidth);
 let W=c.width,H=c.height,r=W/innerWidth;
 if(walk){k.drawImage(pic,0,0);k.drawImage(fx,0,0,W,H)}
 else k.drawImage(pic,((innerWidth-w)/2+x)*r,((innerHeight-h)/2+y)*r,w*r,h*r);
 const g=k.createLinearGradient(0,H*.68,0,H);g.addColorStop(0,'transparent');g.addColorStop(1,'#051725cd');k.fillStyle=g;k.fillRect(0,0,W,H);
 let z=Math.min(W,H);k.fillStyle='white';k.font='bold '+z*.055+'px serif';k.fillText('松 际 山 谷',.051*W,H-z*.102);
 k.font=z*.023+'px sans-serif';k.fillText('筏喻生态村    /    '+(playingGame?(s3.wet?'河心冰浮':s3.inside?'冰浮基地':'下水栈道'):stations[idx][0])+(walk?'    ·    '+timeName():''),.051*W,H-z*.049);
 c.toBlob(blob=>{
  if(!blob){say('当前设备无法保存图片');return}
  const url=URL.createObjectURL(blob);
  show('<div class="page"><h2>山谷明信片</h2><img class="infoPhoto" src="'+url+'" alt="当前视角的明信片"><div class="row"><button id="saveShot" class="pill play">保存照片</button><button class="glass pill" id="shareShot">分享照片</button></div></div>','山谷明信片');
  const file=new File([blob],'Songji-Valley.jpg',{type:'image/jpeg'});
  $('saveShot').onclick=()=>{let a=document.createElement('a');a.href=url;a.download=file.name;a.click()};
  $('shareShot').hidden=!navigator.canShare?.({files:[file]});
  $('shareShot').onclick=()=>navigator.share({files:[file],title:'松际山谷'}).catch(()=>{});
  modal.addEventListener('close',()=>URL.revokeObjectURL(url),{once:true})
 },'image/jpeg',.954)
}
$('camera').onclick=postcard;
const tours=['两侧山林围着弯曲的河谷。沿河找绿色的尖顶小屋，那里就是冰浮基地。','木屋藏在树林里。切换航拍角度，可以沿着雪地上的长影寻找三角形屋顶。','大厅的玻璃立面朝向林地。切到三维漫游，试着在傍晚看窗内的暖光。','绿色外墙和白色屋顶标出了冰浮活动的起点。进入冰浮体验，可以走进模拟暖屋，或沿栈道走向河边。','木栈道通向未封冻的水面。进入冰浮体验，沿着中间的深色步道走到尽头就能下水。','红色防寒服在深色河面上格外醒目。进入冰浮体验，试着划向三枚金色浮标，再回到栈道。','从高处能看清河岸的弧线、岸边的皮划艇和通往基地的小路。'];
$('infoBtn').onclick=()=>{
  show('<div class="page"><h2>'+stations[idx][0]+'</h2><img class="infoPhoto" src="'+asset(stations[idx][1][0]+'.webp')+'" alt=""><p>'+tours[idx]+'</p><div class="row"><button class="pill glass" id="narrate">听讲解</button><button class="pill play" id="visit">体验冰浮</button></div></div>','地点介绍');
  $('visit').onclick=()=>{modal.close();playNow()};
  $('narrate').disabled=!window.speechSynthesis;
  $('narrate').onclick=()=>{
    if(speechSynthesis.speaking){speechSynthesis.cancel();label('narrate','听讲解');return}
    const u=new SpeechSynthesisUtterance(stations[idx][0]+'。'+tours[idx]);u.lang='zh-CN';u.rate=.93;
    const b=$('narrate');b.textContent='停止讲解';u.onend=()=>b.textContent='听讲解';u.onerror=()=>b.textContent='语音不可用';speechSynthesis.speak(u)
  }
}
$('plus').onclick=()=>zoomBy(1.25);$('minus').onclick=()=>zoomBy(.8);$('home').onclick=reset;
window.onresize=()=>{layout();V3.resize();caption()};
field.onwheel=e=>{e.preventDefault();zoomBy(Math.exp(clamp(-e.deltaY*.00135,-.38,.38)),e.clientX,e.clientY)};
field.ondblclick=e=>{if(e.target.closest('button'))return;if(mode==='walk'||zoom>1.5)reset();else zoomBy(2,e.clientX,e.clientY)};
field.onpointerdown=e=>{closeSky();if(e.target.closest('button'))return;field.setPointerCapture(e.pointerId);drag.set(e.pointerId,[e.clientX,e.clientY])};
field.onpointermove=e=>{
 let p=drag.get(e.pointerId);if(!p)return;
 let q=[e.clientX,e.clientY],dx=q[0]-p[0],dy=q[1]-p[1];
 drag.set(e.pointerId,q);
 if(drag.size===2){
   const o=[...drag.entries()].find(a=>a[0]!==e.pointerId)[1];
   zoomBy(Math.hypot(q[0]-o[0],q[1]-o[1])/Math.max(1,Math.hypot(p[0]-o[0],p[1]-o[1])),(q[0]+o[0])/2,(q[1]+o[1])/2)
 }else if(mode==='walk')V3.drag(dx,dy);
 else{x+=dx;y+=dy;layout()}
};
field.onlostpointercapture=field.onpointercancel=field.onpointerup=e=>drag.delete(e.pointerId);
const joy=$('joy');
function updateStick(e){let b=joy.getBoundingClientRect(),a=e.clientX-b.x-b.width*.5,c=e.clientY-b.y-b.height*.5,l=Math.max(Math.hypot(a,c),34);
 V3.stick(a/l,-c/l);joy.firstElementChild.style.transform='translate('+a/l*27+'px,'+c/l*27+'px)'}
joy.onpointerdown=e=>{joy.setPointerCapture(e.pointerId);updateStick(e)};
joy.onpointermove=e=>{if(joy.hasPointerCapture(e.pointerId))updateStick(e)};
joy.onlostpointercapture=()=>{V3.stick(0,0);joy.firstElementChild.style.transform=''};
function stopKeys(){V3.halt();joy.firstElementChild.style.transform=''}
window.onblur=stopKeys;document.onvisibilitychange=()=>{if(document.hidden)stopKeys()};
window.onkeydown=e=>{
 if(modal.open||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.target.tagName==='INPUT')return;
 let k=e.key.toLowerCase();
 if(k==='escape')closeSky();
 if(!e.repeat&&playingGame){
    if(k==='v')V3.interact('swap');
    if(k==='g')V3.interact('auto');
    if(e.code==='Space'&&!e.target.closest('button')){e.preventDefault();$('actionBtn').click()}
 }
 if(mode==='walk'&&'wasdqe'.includes(k))V3.key(k,1);
 if(playingGame&&(k==='arrowright'||k==='arrowleft')){e.preventDefault();V3.drag(k==='arrowright'?-45:45,0)}else if(k==='arrowright'||k==='arrowleft'){e.preventDefault();go(idx+(k==='arrowright'?1:-1))}
 if(k==='arrowup'||k==='arrowdown'){e.preventDefault();if(mode==='photo'){let n=stations[idx][1].length;go(idx,(angle+n+(k==='arrowup'?-1:1))%n)}else V3.drag(0,k==='arrowup'?-25:25)}
 if(k==='+'||k==='=')zoomBy(1.25);if(k==='-')zoomBy(.8);if(k==='r')reset()
};
window.onkeyup=e=>V3.key(e.key.toLowerCase(),0);
function show(html,label){closeSky();s3.quiet=true;stopKeys();$('panel').innerHTML=html;modal.setAttribute('aria-label',label);modal.showModal()}
$('close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.onclose=()=>{s3.quiet=false;window.speechSynthesis?.cancel();let film=modal.querySelector('video');if(film){film.pause();if(sound)amb.play().catch(()=>{})}$('panel').replaceChildren()};
$('help').onclick=()=>show('<div class="page"><h2>漫游指南</h2><h3>冰浮体验</h3><p>沿栈道走到尽头，或点“下水”。靠近三枚金色浮标，全部点亮后回栈道。指针会指向最近的目标。点“自动带路”可以跟着走，手动移动或拖动就能接管。</p><h3>移动与视角</h3><p>WASD 移动，拖动环视，V 切换人称，G 自动带路，R 复位。触屏用左侧摇杆。点时钟调天气和昼夜，点相机拍明信片。</p><h3>航拍与三维</h3><p>点缩略图或地图切换地点。实景下点短线换角度，点信息按钮听讲解。三维高空视角用 Q / E 降低或升高。</p><small>实景来自筏喻生态村冬日航拍。三维地形、建筑及暖屋内景为模拟复原，体验路线仅用于虚拟游览。</small></div>','漫游指南');
$('mapBtn').onclick=()=>{
 const coords=[[.133,.715],[.35,.12],[.461,.33],[.768,.59],[.843,.728],[.755,.845],[.626,.785]];
 show('<div class="atlas"><img src="'+asset('27.webp')+'" alt="山谷俯视航拍"><h2>导览地图</h2>'+stations.map(([s],i)=>'<button class="mapdot" aria-current="'+(idx===i)+'" data-st="'+i+'" data-n="'+(i+1)+'" style="left:'+coords[i][0]*100+'%;top:'+coords[i][1]*100+'%">'+s+'</button>').join('')+'</div><div class="maplist">'+stations.map(([s],i)=>'<button data-st="'+i+'">'+(i+1)+'　'+s+'</button>').join('')+'</div>','导览地图');
 modal.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{modal.close();go(+b.dataset.st)})
};
$('filmBtn').onclick=()=>{amb.pause();show('<video autoplay controls playsinline preload="auto" poster="'+asset('57.webp')+'" src="'+asset('guide.mp4')+'"></video>','松际山谷 · 40 秒导览')};
$('sound').onclick=async()=>{
 initAudio();if(!amb.src){amb.src=asset('air.mp3');amb.volume=.52}
 if(sound){amb.pause();sound=false}else{try{await amb.play();sound=true}catch{say('浏览器未能播放环境音')}}$('sound').setAttribute('aria-pressed',sound);$('sound').innerHTML='<i>'+icon(sound?'volume':'mute')+'</i>'
};
if(!document.fullscreenEnabled)$('full').hidden=true;
$('full').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{say('当前浏览器不支持全屏。')}};
document.onfullscreenchange=()=>{$('full').innerHTML='<i>'+icon(document.fullscreenElement?'exit':'full')+'</i>'};
document.addEventListener('pointerdown',e=>{if(e.target.closest('button')&&!e.target.closest('#climate'))e.target.closest('button').blur()});
go(0);

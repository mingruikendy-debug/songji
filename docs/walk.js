// Geometry streamed through the same depth, lighting and reflection passes as the valley.
function winterActors(G,program){
 const unit=a=>{const l=Math.hypot(...a)||1;return a.map(k=>k/l)},sub=(a,b)=>a.map((k,i)=>k-b[i]),add=(a,b,f=1)=>a.map((k,i)=>k+b[i]*f),mix=(a,b,t)=>add(a,sub(b,a),t);
 const cross=([x,y,z],[a,b,c])=>[y*c-z*b,z*a-x*c,x*b-y*a],Z=[0,0,1],X=[1,0,0],Y=[0,1,0],tau=Math.PI*2;
 let data=new Float32Array(12*92000),n=0;
 function batch(){
   const vao=G.createVertexArray(),buf=G.createBuffer();G.bindVertexArray(vao);G.bindBuffer(G.ARRAY_BUFFER,buf);
   for(const [name,count,o] of [['xyz',3,0],['N',3,3],['C',3,6],['M',1,9],['U',2,10]]){
      const l=G.getAttribLocation(program,name);if(l<0)continue;
      G.enableVertexAttribArray(l);G.vertexAttribPointer(l,count,G.FLOAT,false,48,o*4)
   }
   let size=0;
   return {save(){G.bindBuffer(G.ARRAY_BUFFER,buf);G.bufferData(G.ARRAY_BUFFER,data.subarray(0,n),G.DYNAMIC_DRAW);size=n/12;n=0},draw(){if(size){G.bindVertexArray(vao);G.drawArrays(G.TRIANGLES,0,size)}}}
 }
 const room=batch(),body=batch(),head=batch(),props=batch();
 const red=[.81,.046,.138],bright=[1,.09,.17],wine=[.37,.024,.072],seal=[.079,.095,.113],silver=[.85,.89,.925],gold=[1,.61,.18],oak=[.68,.433,.27],birch=[.814,.612,.41],green=[.08,.27,.202],blue=[.062,.68,.675];
 function vert(p,nor,c,m){
   for(let k=0;k<3;k++){data[n+k]=p[k];data[n+3+k]=nor[k];data[n+6+k]=c[k]}
   data[n+9]=m;n+=12
 }
 function quad(a,b,c,d,n1,n2,color,m){
    vert(a,n1,color,m);vert(b,n2,color,m);vert(c,n2,color,m);
    vert(a,n1,color,m);vert(c,n2,color,m);vert(d,n1,color,m)
 }
 function box(p,s,col,k=2,B=[X,Y,Z]){
    for(let i=0;i<3;i++)for(const d of [-1,1]){
        let j=(i+1)%3,h=(i+2)%3,o=add(p,B[i],s[i]*.5*d),N=B[i].map(x=>x*d);
        let a=(u,v)=>add(add(o,B[j],s[j]*u*.5),B[h],s[h]*v*.5);
        quad(a(-1,-1),a(-1,1),a(1,1),a(1,-1),N,N,col,k)
    }
 }
 function tube(a,b,r,R,c,m=12,count=10){
   const dir=unit(sub(b,a)),x=unit(cross(dir,Math.abs(dir[2])>.93?X:Z)),y=cross(dir,x);
   let u=x;
   for(let i=1;i<=count;i++){
     const phi=tau*i/count,v=add(x.map(k=>k*Math.cos(phi)),y,Math.sin(phi));
     quad(add(a,u,r),add(a,v,r),add(b,v,R),add(b,u,R),u,v,c,m);u=v;
   }
 }
 function ball(p,rad,c,m=12,B=[X,Y,Z],detail=10){
   for(let j=0;j<5;j++){
     const a=(j/5-.5)*Math.PI,b=((j+1)/5-.5)*Math.PI;
     let ua,ub,un;
     for(let i=0;i<=detail;i++){
       const q=tau*i/detail,ax=Math.cos(q),ay=Math.sin(q);
       let vec=add(B[0].map(v=>v*ax*rad[0]),B[1],ay*rad[1]),pt=(phi)=>add(add(p,vec,Math.cos(phi)),B[2],rad[2]*Math.sin(phi));
       let v=pt(a),w=pt(b),normal=unit(sub(pt((a+b)/2),p));
       if(i)quad(ua,v,w,ub,un,normal,c,m);
       ua=v;ub=w;un=normal
     }
   }
 }
 // Warm-up cabin. The outer shell and its door are cut in the valley shader.
 box([0,23,.87],[11.98,13.99,.075],oak);
 for(let j=0;j<34;j++)box([0,16.2+j*.409,.91],[11.97,.4,.024],j%2?birch:[.768,.545,.362]);
 box([0,23,3.89],[11.99,13.96,.08],oak);
 box([0,29.88,2.36],[11.84,.12,3.06],birch);
 for(let j=0;j<44;j++)box([-5.79+j*.27,29.78,2.35],[.029,.09,3.0],oak);
 for(const s of [-1,1]){
    box([s*5.91,23,2.36],[.1,13.84,3.06],birch);
    for(let j=0;j<6;j++){
      let y=17.4+j*2.19;
      box([s*5.77,y,2.33],[.18,.18,3.02],oak);
      box([s*5.83,y+.98,2.52],[.13,1.59,1.14],silver,3)
    }
    for(const y of [19,22.6,26.2]){
       box([s*3.47,y,1.36],[.63,2.83,.135],oak);
       for(const yy of [y-1,y+1])box([s*3.47,yy,1.14],[.53,.14,.46],seal,4);
       box([s*2.12,y,3.72],[.14,1.75,.086],gold,6)
    }
    tube([s*4.99,18.1,2.75],[s*4.99,28.3,2.75],.035,.035,seal,4);
    for(let y=18.7;y<28;y+=1.02){
      const a=[s*4.99,y,2.45];tube(add(a,Z,.34),a,.021,.021,seal,4);
      box(a,[.26,.46,.46],red,12);box(add(a,Z,-.34),[.235,.45,.5],red,12);
      for(let side of [-1,1]){
        box([a[0],y+side*.115,1.59],[.20,.205,.72],red,12);
        box([a[0],y+side*.30,2.28],[.157,.135,.65],red,12);
        box([a[0],y+side*.30,2.38],[.17,.15,.063],silver,4);
      }
      box([a[0],y,1.97],[.26,.46,.077],seal,4)
    }
 }
 box([0,27.67,1.43],[4.56,1.02,1.04],green,4);box([0,27.66,1.976],[4.74,1.19,.086],oak);
 box([0,29.64,2.65],[3.3,.18,1.44],green,4);
 for(const s of [-1,1])for(let j=0;j<3;j++)tube([s*.12,29.50,2.23+j*.22],[s*(.8-j*.2),29.5,2.49+j*.22],.028,.028,gold,6);
 for(let j=0;j<4;j++)box([0,17.7+j*3.18,3.81],[11.96,.17,.18],oak);
 box([0,17.8,.933],[2,3.36,.017],green,4);room.save();

 function build(s){
   const {pos,yaw,wet,t,gait,effort,view,door,visited,prints}=s,x=[Math.cos(yaw),-Math.sin(yaw),0],y=[Math.sin(yaw),Math.cos(yaw),0],B=[x,y,Z];
   // Head, torso and limbs in an orthonormal frame along the water or ground.
   const bob=.021*Math.sin(t*2.1)+.009*Math.cos(t*3.88),origin=add(pos,Z,wet?bob-.305:.018*effort*Math.sin(gait*2)-1.625);
   const p=(a,b,h)=>add(add(add(origin,x,a),y,b),Z,h);
   const frame=wet?[x,Z,y]:[x,y,Z],upper=wet?p(0,.236,.016):p(0,0,1.43),hip=wet?p(0,.72,.004):p(0,0,.84);
   const suit=(a,b,r,R,c=red)=>{tube(a,b,r,R,c);ball(a,[r,r,r],c);ball(b,[R,R,R],c)};
   tube(upper,hip,.213,.18,red,12,20);
   ball(upper,[.223,.214,.153],red,12,frame,16);ball(hip,[.191,.145,.137],red,12,frame,16);
   const belt=mix(upper,hip,.78);
   tube(belt,mix(upper,hip,.93),.20,.193,seal,4,16);
   let front=wet?Z:y;
   tube(add(upper,front,.214),add(belt,front,.201),.017,.015,seal,4);
   tube(add(upper,front,.231),add(belt,front,.216),.003,.003,silver,4);
   box(add(belt,front,.195),[.10,.036,.078],silver,4,frame);
   box(add(add(upper,x,.112),front,.192),[.07,.024,.074],seal,4,frame);
   for(let side of [-1,1]){
     let q=side*Math.sin(gait),step=q*effort,scull=effort*(.55+.45*Math.cos(gait+side*.7));
     let shoulder=add(upper,x,.192*side),elbow,hand,knee,ankle;
     if(wet){
       elbow=p(side*(.486-.068*scull),.349+.158*scull,.073+.045*q*effort);
       hand=p(side*(.748-.24*scull),.552+.194*scull,.079+.095*Math.sin(gait+1)*effort);
       knee=p(side*.146,1.109,.042+step*.042);ankle=p(side*.202,1.53,.053-step*.065)
     }else{
       elbow=p(side*.277,.011-.163*step,1.144+.057*step*step);
       hand=p(side*.30,.19-.256*step,.952+.089*Math.abs(step));
       knee=p(side*.114,.068+.149*step,.48+.086*Math.max(0,side*Math.cos(gait))*effort);
       ankle=p(side*.129,.276*step,.127+.146*Math.max(0,side*Math.cos(gait))*effort);
     }
     suit(shoulder,elbow,.103,.082);suit(elbow,hand,.087,.061);
     tube(mix(shoulder,elbow,.29),mix(shoulder,elbow,.48),.106,.099,silver,4);
     tube(mix(elbow,hand,.73),mix(elbow,hand,.88),.076,.072,wine);
     const mitten=add(hand,unit(sub(hand,elbow)),.053);
     ball(mitten,[.075,.104,.064],bright,12,wet?B:frame);
     ball(add(mitten,x,-.056*side),[.036,.066,.042],red,12,B,8);
     let thigh=add(hip,x,.104*side);
     suit(thigh,knee,.113,.095);suit(knee,ankle,.10,.079);
     tube(mix(knee,ankle,.62),mix(knee,ankle,.76),.096,.092,wine);
     box(add(mix(thigh,knee,.64),front,.103),[.049,.014,.157],silver,4,frame);
     let boot=wet?add(ankle,Z,.064):add(ankle,y,.055);
     ball(boot,[.102,.159,.107],red,12,frame);
     box(add(boot,wet?y:Z,wet?.084:-.092),[.173,.255,.036],seal,4,frame);
   }
   body.save();
   let hood=wet?p(0,-.038,.148):p(0,0,1.655);
   ball(hood,[.171,.177,.188],red,12,frame,16);
   box(wet?p(0,-.045,.048):p(0,-.14,1.58),[.365,.14,.348],wine,12,frame);
   ball(add(hood,front,.118),[.133,.073,.131],seal,4,frame);
   ball(add(hood,front,.154),[.103,.061,.107],[.82,.538,.404],0,frame);
   for(let side of [-1,1])ball(add(add(hood,front,.213),x,.041*side),[.019,.008,.006],seal,4,frame,6);
   box(add(add(hood,front,.187),wet?y:Z,wet?.066:-.066),[.222,.069,.081],red,12,frame);
   head.save();
   if(wet){
     let a=add(belt,x,-.183),last=a;
     for(let i=1;i<=22;i++){
        let q=i/22,r=mix(a,[1.25,.71,.478],q);
        r[0]+=.17*Math.sin(q*6+t*.9)*Math.sin(Math.PI*q);
        r[2]=.032+.021*Math.cos(q*8+t)+.45*q**10+.093*(1-q)**10;
        tube(last,r,.011,.011,bright,12,5);last=r
     }
   }
   if(door>.12)for(let side of [-1,1]){
     box([side*door,15.703,2.07],[.053,.062,2.409],seal,4);
     box([side*door,15.636,2.04],[.038,.07,.47],gold,4)
   }
   for(let [a,b,h,phi] of prints){
     let c=Math.cos(phi),v=Math.sin(phi);
     box([a,b,h],[.124,.28,.009],[.58,.673,.756],1,[[c,-v,0],[v,c,0],Z])
   }
   if(view)for(let j=0;j<s.buoys.length;j++){
     let [a,b]=s.buoys[j],c=visited[j]?blue:gold,h=.11+.046*Math.sin(t*2+a);
     if(!visited[j]){
       ball([a,b,h],[.18,.18,.228],c,4);
       tube([a,b,h-.006],[a,b,h+.055],.186,.182,silver,4);
       tube([a,b,h+.17],[a,b,h+.71],.016,.012,seal,4,6);
       box([a+.132,b,h+.61],[.28,.033,.175],c,6);
     }
     for(let k=0;k<18;k++){
       let point=l=>[a+.89*Math.cos(l*tau/18),b+.89*Math.sin(l*tau/18),.054];
       tube(point(k),point(k+.69),.013,.013,c,6,4)
     }
   }
   props.save()
 }
 return {build,draw(pass,s){
    if(s.nearCabin||pass===2)room.draw();
    if(pass!==2){
       props.draw();
       if(s.showPlayer){
         body.draw();if(s.view!==1||pass===1)head.draw()
       }
    }
 }}
}

const V3 = (function(){
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0), cross=([a,b,c],[d,e,f])=>[b*f-c*e,c*d-a*f,a*e-b*d],unit=a=>{let n=Math.hypot(...a);return a.map(x=>x/n)}, scale=(a,s)=>a.map(x=>x*s), sub=(a,b)=>a.map((x,i)=>x-b[i]), mat=rows=>new Float32Array(rows.flatMap((r,i)=>r.map((_,j)=>rows[j][i]))),cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const sun=unit([-.71,-.60,.44]),up=[0,0,1],axes=y=>[Math.sin(y),Math.cos(y),0];
const shots=[
[[39,-140,90],[-53,28,7],66], [[-222,159,28.1],[-198,153,29.3],74],
[[-206,93,28.2],[-192,108,29],75],[[11,4.5,2.32],[0,17,2.4],76],
[[0,8.6,2.19],[-1,0,.38],79],[[3.7,-7.96,3.24],[-1.6,-4.0,.20],86],
[[-32,-37,57],[-14,0,0],76]];
let pos,yaw,pitch,fov,id,active=false,flat=0,paint,last=0,dirty=true,keys={},stick=[0,0],maker,local=-1,canvas,gl,raf;
const S={view:0,wet:false,gait:0,effort:0,door:0,hour:10,playing:false,speed:1,weather:0,
  visited:[false,false,false],buoys:[[0,-4.7],[4.32,-6.53],[-2.54,-8.18]],prints:[],done:false,assist:false,quiet:false};
let vx=0,vy=0,stepNo=0,wakeId=0,travel=0,aim=0,oldLight=-1,drift=0;
const wakes=new Float32Array(24),emit=(name,value)=>{if(S.event)S.event(name,value)};
function halt(){keys={};stick=[0,0];S.assist=false;vx=vy=S.effort=0}
function wetAt(a,b,angle){
 S.wet=true;pos=[a,b,.305];yaw=angle;pitch=-.131;fov=97;S.gait=0;vx=vy=0;S.door=0;drift=0;dirty=true
}
function jump(i,view){
 halt();id=i;S.wet=false;S.door=0;S.view=view===undefined?(i===5?1:0):view;
 if(S.done&&S.view){S.done=false;S.visited.fill(false)}
 let [p,q,z]=shots[i];pos=p.slice();let [a,b,c]=sub(q,p);yaw=Math.atan2(a,b);pitch=Math.atan2(c,Math.hypot(a,b));fov=z;
 if(S.view){
   if(i===5)wetAt(-.98,-6.69,.43);
   else if(i===3){pos=[0,12.4,1.99];yaw=0;pitch=.016;fov=91}
   else{pos=[0,8.65,2.19];yaw=Math.PI;pitch=-.174;fov=91}
 }
 dirty=true;S.inside=false;S.yaw=yaw;S.pos=pos;S.pitch=pitch;S.id=i;
}
function ripple(a,b,size){
 wakes.set([a,b,performance.now()/1000,size],4*(wakeId++%6))
}
function enter(){
 wetAt(0,-1.84,Math.PI);ripple(0,-1.84,1.8);emit('splash');emit('zone','下水了，划向金色浮标')
}
function land(){
 let complete=S.visited.every(Boolean)&&!S.done;
 halt();S.wet=false;pos=[0,1.42,2.04];pitch=-.103;yaw=0;fov=91;dirty=true;
 if(complete){S.done=true;emit('finish')}else emit('zone','已回到栈道')
}
function targetPoint(){
 const [x,y]=pos;
 if(!S.wet)return y>16?[0,14]:Math.abs(x)>1.33?[0,10]:[0,.33];
 let picks=S.buoys.filter((p,i)=>!S.visited[i]);
 return picks.sort((a,b)=>Math.hypot(x-a[0],y-a[1])-Math.hypot(x-b[0],y-b[1]))[0]||[0,-1.37]
}
function interact(action){
 if(action==='restart'){S.visited.fill(false);S.done=false;S.prints=[];jump(4,1);return}
 if(action==='swap'){S.view=S.view===1?2:1;dirty=true;return}
 if(action==='land'){if(S.wet)land();return}
 if(action==='water'){if(!S.wet){if(S.done){S.visited.fill(false);S.done=false}enter()}return}
 if(action==='inside'){jump(3,S.view||1);pos=[0,18.97,2.537];yaw=0;S.inside=true;S.door=1.078;pitch=-.089;return}
 if(action==='outside'){jump(4,S.view||1);return}
 if(action==='auto'){S.assist=!S.assist;dirty=true;return}
}
function move(x,y,z,dt,t){
 const fly=id===0||id===6;
 if(S.view&&S.assist){
    let [tx,ty]=targetPoint(),d=Math.atan2(tx-pos[0],ty-pos[1])-yaw;
    d=Math.atan2(Math.sin(d),Math.cos(d));yaw+=cl(d,-dt*3.15,dt*3.15);
    pitch+=((S.wet?-.128:-.202)-pitch)*Math.min(1,dt*5);x=0;y=Math.abs(d)<.34?1:0;
 }
 const strength=Math.min(1,Math.hypot(x,y)),speed=(S.wet?1.56:fly?24:S.view?2.16:2.65)/Math.max(1,Math.hypot(x,y)),co=Math.cos(yaw),si=Math.sin(yaw);
 let dx=(x*co+y*si)*speed,dy=(y*co-x*si)*speed;
 let a=pos[0]+dx*dt,b=pos[1]+dy*dt;
 if(!S.view){
    if(!x&&!y&&!z)return;
    if(fly)pos=[cl(a,-360,135),cl(b,-170,245),cl(pos[2]+z*speed*dt,56,235)];
    else if(id===5)pos=[cl(a,-20,12),cl(b,-13,-2.45),cl(pos[2]+z*speed*dt,1.1,13)];
    else if(id===1)pos=[cl(a,-240,-215.5),cl(b,136,189),28.18];
    else if(id===2)pos=[cl(a,-219,-199.5),cl(b,77,134),28.12];
    else{
      a=cl(a,-13,17);b=cl(b,1.02,29);
      if(b>14.5&&Math.abs(a)<6.6)return;
      if(b<8.8&&Math.abs(a)>1.49&&Math.abs(a)<4.5)return;
      if(id===4&&b<10)a=cl(a,-1.37,1.37);
      pos=[a,b,1.98+(Math.abs(a)<1.76?.37*cl(Math.min(10-b,b-1)*.45,0,1):0)]
    }
    dirty=true;return
 }
 let wet=S.wet;
 S.effort+=(strength-S.effort)*(1-Math.exp(-dt*7));S.gait+=dt*(wet?4.2:9.6)*S.effort;
 if(wet){
    let ease=1-Math.exp(-dt*3.15);vx+=(dx-vx)*ease;vy+=(dy-vy)*ease;
    drift+=dt;a=pos[0]+dt*(vx+.039*Math.sin(drift*.92));b=pos[1]+dt*(vy+.028*Math.cos(drift*.8));
    if(Math.abs(a)<1.36&&b> -1.51&&dy>0){land();return}
    const r=Math.hypot(a-1.25,b-.71),limit=10.85;
    if(r>limit){a=1.25+(a-1.25)*limit/r;b=.71+(b-.71)*limit/r}
    let d=Math.hypot(a+5.33,b+4.65);
    if(d<1.92){a=-5.33+(a+5.33)*1.92/(d||1);b=-4.65+(b+4.65)*1.92/(d||1)}
    a=cl(a,-8.45,8.4);b=cl(b,-12+(a*2/7)+1.98,-1-a/7-1.62);
    if(Math.abs(a)<1.34)b=cl(pos[1]+dt*vy,-10+a*2/7,-1.52);
    pos=[a,b,.305];
    S.buoys.forEach(([u,v],i)=>{
      if(!S.visited[i]&&Math.hypot(a-u,b-v)<1.16){S.visited[i]=true;emit('buoy',S.visited.filter(Boolean).length);ripple(u,v,1.26)}
    })
 }else{
    a=cl(a,-9,10);b=cl(b,.33,28.85);
    if(pos[1]<9.57&&Math.abs(pos[0])<1.6)a=cl(a,-1.29,1.29);
    if(b<9.57&&Math.abs(a)>1.29)b=9.57;
    if(Math.abs(a)<1.32&&b<.63){
      if(S.done){S.done=false;S.visited.fill(false)}
      enter();return
    }
    if(pos[1]>16.19){a=cl(a,-2.84,2.84);b=Math.min(26.67,b);if(Math.abs(a)>.79)b=Math.max(b,16.5)}
    else if(Math.abs(a)>.79&&b>15.34)b=15.34;
    if(Math.abs(b-15.88)<.6&&S.door<.78)b=pos[1]<15.9?15.25:16.51;
    let z=.314;
    if(b<9.75)z=.059+Math.min(.68,.29+(b-.67)*.1398,.39+(9.6-b)*.093);
    else if(Math.abs(a)<.78)z=.4;
    if(b>14.77)z=.395+.53*cl((b-14.77)/1.07,0,1);
    pos=[a,b,z+1.625];
    let inside=b>16.05;
    if(inside!==S.inside)emit('zone',inside?'冰浮基地 · 暖屋':'沿栈道前往河边');
    S.inside=inside;S.door+=(Math.abs(b-15.88)<2.68&&Math.abs(a)<1.7?1.097-S.door:.001-S.door)*(1-Math.exp(-dt*6.4));
 }
 if(Math.floor(S.gait/Math.PI)!==stepNo){
   stepNo=Math.floor(S.gait/Math.PI);let side=stepNo%2?1:-1;
   if(strength>.11){
     if(wet){ripple(a+side*co*.63+si*.46,b-side*si*.63+co*.46,1.1);emit('paddle',side)}
     else{emit('foot',pos[1]<9.8||S.inside);if(Math.abs(a)>.61&&b>9.8&&b<14.65){
      S.prints.push([a+.12*side*co,b-.12*side*si,.328,yaw]);if(S.prints.length>28)S.prints.shift()
     }}
   }
 }
 dirty=true
}
async function init(el,asset){
 canvas=el;gl=el.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});
 if(!gl||!window.DecompressionStream)throw Error('请使用支持 WebGL 2 的新版浏览器');
 let [table,vs,fs,sv,sf]=meshData;
 let image=new Image();image.src=asset('winter.png');
 const [res]=await Promise.all([fetch(asset('mesh.bin')),image.decode()]);
 if(!res.ok)throw Error('模型加载失败');
 const mesh=await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
 const G=gl;
 function make(v,f){
   let p=G.createProgram();
   for(const [src,k] of [[v,G.VERTEX_SHADER],[f,G.FRAGMENT_SHADER]]){
     const s=G.createShader(k);G.shaderSource(s,src);G.compileShader(s);if(!G.getShaderParameter(s,G.COMPILE_STATUS))throw Error('着色器 '+G.getShaderInfoLog(s));G.attachShader(p,s)
   }
   G.linkProgram(p);if(!G.getProgramParameter(p,G.LINK_STATUS))throw Error(G.getProgramInfoLog(p));
   let u={};for(let j=0;j<G.getProgramParameter(p,G.ACTIVE_UNIFORMS);j++){let name=G.getActiveUniform(p,j).name;u[name]=G.getUniformLocation(p,name)}
   return [p,u]
 }
 vs=vs.replace('in vec3 P,N,C;','in vec3 xyz,N,C;uniform vec3 corner,span;').replace('pos=P;', 'vec3 P=corner+xyz*span;pos=P;');
 let [p,u]=make(vs,fs),[sky,su]=make(sv,sf.replace('vec4 d=invVP','vec4 d=invVP'));
 G.useProgram(p);
 let start=0;
 const groups=table.map(([name,n,ct,lo,sz])=>{
   let vao=G.createVertexArray();G.bindVertexArray(vao);
   G.bindBuffer(G.ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ARRAY_BUFFER,new Uint8Array(mesh,start,n*16),G.STATIC_DRAW);start+=n*16;
   for(let [a,num,type,normalized,offset] of [['xyz',3,G.UNSIGNED_SHORT,true,0],['N',3,G.BYTE,true,6],['C',3,G.UNSIGNED_BYTE,true,9],['M',1,G.UNSIGNED_BYTE,false,12],['U',2,G.UNSIGNED_BYTE,true,13]]){
      let ix=G.getAttribLocation(p,a);if(ix<0)continue;
      G.enableVertexAttribArray(ix);G.vertexAttribPointer(ix,num,type,normalized,16,offset)
   }
   G.bindBuffer(G.ELEMENT_ARRAY_BUFFER,G.createBuffer());G.bufferData(G.ELEMENT_ARRAY_BUFFER,new Uint32Array(mesh,start,ct),G.STATIC_DRAW);start+=ct*4;
   return {vao,ct,lo,sz,name}
 });
 function bind(slot,tex){G.activeTexture(G.TEXTURE0+slot);G.bindTexture(G.TEXTURE_2D,tex)}
 function texture(slot,wrap=G.CLAMP_TO_EDGE){
   let s=G.createTexture();bind(slot,s);
   for(let k of [G.TEXTURE_WRAP_S,G.TEXTURE_WRAP_T])G.texParameteri(G.TEXTURE_2D,k,wrap);
   for(let k of [G.TEXTURE_MIN_FILTER,G.TEXTURE_MAG_FILTER])G.texParameteri(G.TEXTURE_2D,k,G.LINEAR);
   return s;
 }
 G.uniform3fv(u.sun,sun);
 ['forest','tex','sh','localSh','reflected'].forEach((k,i)=>G.uniform1i(u[k],i));
 texture(0);G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,true);G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);G.texImage2D(G.TEXTURE_2D,0,G.RGBA,G.RGBA,G.UNSIGNED_BYTE,image);G.generateMipmap(G.TEXTURE_2D);G.texParameteri(G.TEXTURE_2D,G.TEXTURE_MIN_FILTER,G.LINEAR_MIPMAP_LINEAR);
 G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,false);G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);
 texture(1,G.REPEAT);let bytes=new Uint8Array(512*512*4);for(let i=0;i<bytes.length;i++)bytes[i]=Math.random()*256;
 G.texImage2D(G.TEXTURE_2D,0,G.RGBA,512,512,0,G.RGBA,G.UNSIGNED_BYTE,bytes);
 function target(slot,w,h,shadow){
   let fb=G.createFramebuffer();G.bindFramebuffer(G.FRAMEBUFFER,fb);
   let tex=texture(slot);
   if(shadow){
     G.texImage2D(G.TEXTURE_2D,0,G.DEPTH_COMPONENT24,w,h,0,G.DEPTH_COMPONENT,G.UNSIGNED_INT,null);
     G.texParameteri(G.TEXTURE_2D,G.TEXTURE_COMPARE_MODE,G.COMPARE_REF_TO_TEXTURE);
     G.texParameteri(G.TEXTURE_2D,G.TEXTURE_COMPARE_FUNC,G.LEQUAL);
     G.framebufferTexture2D(G.FRAMEBUFFER,G.DEPTH_ATTACHMENT,G.TEXTURE_2D,tex,0);G.drawBuffers([G.NONE]);G.readBuffer(G.NONE)
   }else{
     G.texImage2D(G.TEXTURE_2D,0,G.RGBA,w,h,0,G.RGBA,G.UNSIGNED_BYTE,null);
     G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,tex,0);
     G.bindRenderbuffer(G.RENDERBUFFER,G.createRenderbuffer());G.renderbufferStorage(G.RENDERBUFFER,G.DEPTH_COMPONENT24,w,h);
     G.framebufferRenderbuffer(G.FRAMEBUFFER,G.DEPTH_ATTACHMENT,G.RENDERBUFFER,G.getParameter(G.RENDERBUFFER_BINDING))
   }
   if(G.checkFramebufferStatus(G.FRAMEBUFFER)!==G.FRAMEBUFFER_COMPLETE)throw Error('显卡未能创建渲染缓冲区');
   return {fb,w,h,tex}
 }
 const actors=winterActors(G,p);let playerWas=false,doorWas=0;
 const small=matchMedia('(max-width:760px),(pointer:coarse)').matches;
 const size=matchMedia('(max-width:760px)').matches?1024:2048;
 const far=target(2,size,size,true),near=target(3,size,size,true),mirror=target(4,small?416:768,small?300:484,false);
 // Keep sampled textures separate from the active render target.
 const dummy=target(6,2,2,true);
 function clear(tar){G.bindFramebuffer(G.FRAMEBUFFER,tar.fb);G.viewport(0,0,tar.w,tar.h);G.clear(G.COLOR_BUFFER_BIT|G.DEPTH_BUFFER_BIT)}
 function draw(m,pass,clip,eye){
   G.useProgram(p);G.enable(G.DEPTH_TEST);
   G.uniformMatrix4fv(u.VP,false,m);G.uniform1i(u.passID,pass);G.uniform4fv(u.cut,clip);G.uniform3fv(u.eye,eye);
   for(const g of groups){
     if(g.name.startsWith('03')&&pass!==0)continue;
     if((g.name==='170'||g.name==='160')&&S.view)continue;
     if(pass===2&&g.name==='21d'&&small)continue;
     G.uniform3fv(u.corner,g.lo);G.uniform3fv(u.span,g.sz);G.bindVertexArray(g.vao);G.drawElements(G.TRIANGLES,g.ct,G.UNSIGNED_INT,0)
   }
   G.uniform3f(u.corner,0,0,0);G.uniform3f(u.span,1,1,1);actors.draw(pass,S);
 }
 function shadow(slot,buf,target,extent){
   let a=unit(cross(up,sun)),b=cross(sun,a);
   const m=mat([scale(a,1/extent),scale(b,1/extent),scale(sun,-1/1500)].map(v=>v.concat(-dot(v,target))).concat([[0,0,0,1]]));
   bind(slot,dummy.tex);clear(buf);draw(m,2,[0,0,0,1],pos);bind(slot,buf.tex);
   G.uniformMatrix4fv(slot===2?u.sunVP:u.localVP,false,m);
 }

 const empty=G.createVertexArray();
 function view(eye,axis,f,aspect,pass,clip){
    let a=1/Math.tan(f*Math.PI/360),b=a*aspect,z=.048,d=1750;
    let [x,y,w]=axis;
    const vp=mat([scale(x,a),scale(y,b),scale(w,(d+z)/(d-z)),w].map((row,i)=>row.concat(-dot(eye,row)-(i===2?2*d*z/(d-z):0))));
    const inv=new Float32Array([...scale(x,1/a),0,...scale(y,1/b),0,0,0,0,0,...eye.map((v,i)=>v+w[i]),1]);
    G.disable(G.DEPTH_TEST);G.useProgram(sky);G.uniformMatrix4fv(su.invVP,false,inv);G.uniform3fv(su.sun,sun);G.uniform3fv(su.eye,eye);G.uniform1f(su.white,flat);
    G.bindVertexArray(empty);G.drawArrays(G.TRIANGLES,0,3);
    draw(vp,pass,clip,eye);return vp
 }
 paint=time=>{
   let w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;
   const pixelMax=small?1000:1480;
   let k=Math.min(devicePixelRatio,pixelMax/Math.max(w,h),1.7),W=Math.round(w*k),H=Math.round(h*k);
   if(W!==el.width||H!==el.height){el.width=W;el.height=H}
   const t=time*.001,area=id===1||id===2?1:0;
   const angle=(S.hour-6.85)*Math.PI/10.24,solar=unit([Math.cos(angle)*-.88,-.62,Math.sin(angle)*.64]);
   const day=cl((solar[2]+.169)*2.44,0,1),dusk=Math.exp(-((solar[2]-.014)**2)/.036);
   const cycle=[day,dusk,[0,.48,.84,.71][S.weather],[0,.0018,.014,.037][S.weather]];
   let dir=unit([solar[0],solar[1],Math.max(.083,solar[2])]);sun.splice(0,3,...dir);
   Object.assign(S,{pos,yaw,pitch,t,day,id,showPlayer:S.view>0,nearCabin:!area&&Math.hypot(pos[0],pos[1]-20)<65});
   const opening=cl(S.door,0,1.1);
   G.useProgram(p);G.uniform3fv(u.sun,sun);G.uniform3fv(u.solar,solar);G.uniform4fv(u.lightCycle,cycle);
   G.uniform1f(u.t,t);G.uniform1f(u.white,flat);G.uniform1f(u.door,opening);
   G.uniform4fv(u.player,S.view?[pos[0],pos[1],S.wet?1:0,1]:[-1,-6.1,1,0]);G.uniform4fv(u["wake[0]"],wakes);
   G.useProgram(sky);G.uniform3fv(su.solar,solar);G.uniform4fv(su.lightCycle,cycle);
   if(S.view||playerWas)actors.build(S);playerWas=!!S.view;
   const slot=Math.round(S.hour*12);
   if(slot!==oldLight||area!==local||Math.abs(doorWas-opening)>.3){
      if(slot!==oldLight)shadow(2,far,[-66,39,15],410);
      oldLight=slot;local=area;doorWas=opening;
      shadow(3,near,area?[-195,136,25]:[-6,5,2],area?68:52)
   }
   let eye=pos.slice(),ang=pitch;
   const sy=Math.sin(yaw),cy=Math.cos(yaw);
   if(S.view){
      if(S.wet){eye[2]+=.071+.021*Math.sin(t*2.1)+.009*Math.cos(t*3.88);ang+=.009*Math.cos(t*2.21)}
      else {eye[2]+=.018*Math.sin(2*S.gait)*S.effort;eye[0]+=.116*sy;eye[1]+=.116*cy}
      if(S.view===2){
         const d=S.wet?3.58:3.27;
         const back=d*Math.cos(cl(ang,-1.19,.56));
         eye[0]-=sy*back;eye[1]-=cy*back;eye[2]+=S.wet?.98:0;
         eye[2]+=Math.sin(-ang)*d+.84;
         if(!S.wet){
           if(S.inside){eye[0]=cl(eye[0],-4.5,4.5);eye[1]=cl(eye[1],16.45,29.3);eye[2]=cl(eye[2],1.59,3.61)}
           else {eye[1]=Math.min(eye[1],15.46);eye[2]=Math.max(1.29,eye[2])}
         }else eye[2]=Math.max(1.05,eye[2]);
         const forwardDist=Math.hypot(eye[0]-pos[0],eye[1]-pos[1])+(S.wet?1.24:0);
         ang=Math.atan2(pos[2]-(S.wet?.18:.55)-eye[2],Math.max(.37,forwardDist))+.023;
      }
   }
   const forward=[sy*Math.cos(ang),cy*Math.cos(ang),Math.sin(ang)],right=unit(cross(forward,up)),axis=[right,cross(right,forward),forward];
   let normal=up,dist=.023;
   if((id===3||S.view)&&!S.wet&&pos[1]>9.2&&!S.inside&&cy>.1){normal=[0,-1,0];dist=-15.79}
   if(id===1||id===2){normal=id===1?[-.9687,-.2482,0]:[-.98384,-.17903,0];dist=dot(normal,id===1?[-198,153,0]:[-185,106,0])+(id===1?5.78:8.23)}
   G.useProgram(p);G.uniform1i(u.facade,normal===up?0:1);
   let flip=x=>sub(x,scale(normal,2*dot(normal,x))),f=Math.min(116,2*Math.atan(Math.tan(fov*Math.PI/360)*Math.max(1,Math.min(1.42,w/h)) /1.32*Math.min(1.4,Math.max(1,1.38*h/w)))*180/Math.PI);
   if(w<h)f=2*Math.atan(Math.tan(fov*Math.PI/360)*Math.pow(w/h,.68)*.87)*180/Math.PI;
   if(!S.inside){
     bind(4,null);clear(mirror);
     const r=view(sub(eye,scale(normal,2*(dot(normal,eye)-dist))),axis.map(flip),f*1.04,w/h,1,[...normal,-dist-.024]);
     bind(4,mirror.tex);G.uniformMatrix4fv(u.reflectVP,false,r)
   }
   clear({fb:null,w:W,h:H});view(eye,axis,f,w/h,0,[0,0,0,1]);
   S.eye=eye;S.axis=axis;S.f=f;S.target=S.view?targetPoint():null;if(S.frame)S.frame(S)
 }
}
function loop(t){
 if(!active)return;
 raf=requestAnimationFrame(loop);
 if(document.hidden||S.quiet){last=t;return}
 let dt=cl((t-last)*.001,0,.094);
 if(dt<.027&&!dirty)return;
 last=t;
 if(S.playing)S.hour=(S.hour+dt*S.speed/10)%24;
 const key=k=>keys[k]?1:0;
 move(key('d')-key('a')+stick[0],key('w')-key('s')+stick[1],key('e')-key('q'),dt,t*.001);
 if(dirty||S.playing||S.weather||id>=3||id===0||t-(S.drawn||0)>320){paint(t);S.drawn=t;dirty=false}
}
return {
 state:S,interact,halt,
 async start(el,i,asset,v){jump(i,v);try{maker??=init(el,asset);await maker}catch(e){maker=null;throw e}
 if(!active){active=true;last=performance.now();raf=requestAnimationFrame(loop)}},
 jump,stop(){active=false;cancelAnimationFrame(raf);halt()},
 drag(x,y){S.assist=false;yaw-=x*.004*fov/76;pitch=cl(pitch+y*.004*fov/76,-1.47,1.5);dirty=true},
 zoom(mult){fov=cl(fov/mult,39,109);dirty=true},clay(on){flat=on?1:0;dirty=true},
 key(k,v){keys[k]=v;if(v)S.assist=false},stick(x,y){if(Math.hypot(x,y)>.12)S.assist=false;stick=[x,y]},resize(){dirty=true},
 shot(){paint(performance.now());return canvas}
}
})();

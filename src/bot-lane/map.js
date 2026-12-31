{
const $=id=>document.getElementById(id);
const face=n=>`<img class="av ${n=='kaisa'?'kk':'tt'}" src="${IMG['c-'+n]}" alt="">`;
// k, t: đường đi của Kai'Sa, Thresh; e: địch [tướng, x, z]; w: mắt; f: chỗ lính gặp nhau (0 nhà mình, 1 nhà địch); c: camera [x, z, xa, góc, cao]
const S=[
{b:'Cấp 1–2',h:'Tranh cấp 2',a:'Đánh lính liên tục',s:'Giữ bụi, dọa địch',k:[[318,364],[334,364]],t:[[330,338],[348,330]],e:[['jinx',368,296],['lulu',356,278]],w:[],f:.55,c:[346,326,170,-.5,.75]},
{b:'Móc cấp 3',h:'Móc trúng, vào ngay',a:"Theo ngay sau cú móc",s:'Móc qua khe lính',k:[[340,366],[352,340]],t:[[340,334],[340,334]],e:[['jinx',366,280],['lulu',352,262]],w:[],f:.53,hook:1,c:[350,316,150,-.65,.68]},
{b:'Đẩy rồi về',h:'Lính vào trụ địch rồi về',a:'Dọn hết lính trước khi về',s:'Cắm mắt trên đường lui',k:[[366,312],[362,358],[330,366],[200,366],[80,352]],t:[[346,318],[338,346],[300,354],[190,354],[80,336]],e:[['jinx',368,256]],w:[[318,298]],f:.64,c:[250,316,270,-.25,.85]},
{b:'Rồng 5:00',h:'SP đi trước, AD đẩy lính',a:'Lính vào trụ rồi mới đi',s:'Cắm và quét mắt ở sông',k:[[364,318],[342,326],[312,308],[290,298]],t:[[330,316],[302,294],[284,264]],e:[['jinx',370,262],['lulu',322,226]],w:[[316,284],[246,248],[294,246]],f:.62,c:[302,284,190,-.45,.8]},
{b:'SP đi giữa',h:'Lính vừa vào trụ địch: đi giữa',a:'Lùi gần trụ, ăn lính an toàn',s:'Đi qua rừng mình',k:[[346,352],[304,364]],t:[[322,344],[268,328],[220,284],[202,226]],e:[['jinx',368,282],['lulu',222,184]],w:[[316,296]],f:.6,c:[272,282,250,-.4,.9]},
{b:'Trụ dưới gãy',h:'AD vào đường giữa',a:'Đẩy giữa rồi lùi',s:'Đứng giữa AD và sông',k:[[284,364],[232,330],[196,262],[186,216]],t:[[300,346],[258,304],[224,246]],e:[['jinx',228,172],['lulu',240,190]],w:[[250,254],[164,166]],f:.5,down:1,c:[226,250,250,-.4,.9]},
{b:'Baron 20:00',h:'Đẩy giữa rồi vào Baron',a:'Đi sau người đỡ đòn',s:'Cắm mắt cùng đồng đội',k:[[196,206],[172,178],[156,152]],t:[[172,182],[154,158],[138,142]],e:[['jinx',196,126],['lulu',178,104]],w:[[112,112],[162,112],[180,150]],f:.5,down:1,c:[158,146,190,.35,.8]}];
let cur=1,start=0,setup=()=>{};
const cap=()=>{const s=S[cur];$('cap').innerHTML=`<h2>${s.h}</h2><p>${face('kaisa')}${s.a}</p><p>${face('thresh')}${s.s}</p>`;[...$('steps').children].forEach((b,i)=>b.setAttribute('aria-pressed',i==cur))};
$('steps').innerHTML=S.map((s,i)=>`<button id="s${i}">${s.b}</button>`).join('');
S.forEach((_,i)=>$('s'+i).onclick=()=>{cur=i;cap();setup()});cap();

let R;const cv=$('gl');
try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true})}catch(e){cv.style.display='none';$('cap').style.position='static';$('cap').style.padding='24px 16px'}
if(R){
const V=(x,z,y=0)=>new THREE.Vector3(x-200,y,z-200),still=matchMedia('(prefers-reduced-motion:reduce)').matches;
R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.shadowMap.enabled=true;R.shadowMap.type=THREE.PCFSoftShadowMap;
const sc=new THREE.Scene();sc.background=new THREE.Color('#0a1518');sc.fog=new THREE.Fog('#0a1518',260,620);
const cam=new THREE.PerspectiveCamera(38,1,1,1200);
sc.add(new THREE.HemisphereLight('#cfeaff','#20352a',1.5));
const sun=new THREE.DirectionalLight('#ffe9c4',2.6);sun.position.set(-150,240,90);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-290,right:290,top:290,bottom:-290,far:700});sun.shadow.bias=-.001;sun.shadow.normalBias=.6;sc.add(sun);
const mat=(c,o={})=>new THREE.MeshStandardMaterial({color:c,roughness:.9,flatShading:true,...o});
const add=(g,m,p,parent=sc)=>{const o=new THREE.Mesh(g,m);o.position.copy(p);o.castShadow=o.receiveShadow=true;parent.add(o);return o};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
// nền
const slab=add(new THREE.BoxGeometry(412,14,412),mat('#1c3a33'),V(200,200,-7.6));slab.castShadow=false;
const pg=new THREE.PlaneGeometry(404,404,60,60).toNonIndexed(),cl=[],ca=new THREE.Color();for(let i=0;i<pg.attributes.position.count;i+=3){ca.set('#2f6b46').offsetHSL((rnd()-.5)*.03,0,(rnd()-.5)*.045);for(let j=0;j<3;j++)cl.push(ca.r,ca.g,ca.b)}
pg.setAttribute('color',new THREE.Float32BufferAttribute(cl,3));const gr=add(pg,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,flatShading:true}),V(200,200,0));gr.rotation.x=-Math.PI/2;gr.castShadow=false;
const curve=(p,y=0)=>new THREE.CatmullRomCurve3(p.map(a=>V(a[0],a[1],y)),false,'centripetal');
const ribbon=(c,w,y,m)=>{const n=90,ps=c.getSpacedPoints(n),v=[],ix=[];ps.forEach((p,i)=>{const a=ps[Math.max(0,i-1)],b=ps[Math.min(n,i+1)],dx=b.x-a.x,dz=b.z-a.z,l=Math.hypot(dx,dz)||1,h=w/2*(1+.08*Math.sin(i*1.7));v.push(p.x-dz/l*h,y,p.z+dx/l*h,p.x+dz/l*h,y,p.z-dx/l*h);if(i<n){const k=i*2;ix.push(k,k+1,k+2,k+1,k+3,k+2)}});
const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();m.side=THREE.DoubleSide;const o=new THREE.Mesh(g,m);o.receiveShadow=true;sc.add(o)};
const river=curve([[48,48],[84,100],[122,134],[165,166],[212,206],[244,246],[284,284],[324,322],[352,352]]);
ribbon(river,34,.35,mat('#2f8fa6',{roughness:.25,metalness:.1,flatShading:false}));
const pitM=mat('#256f84',{roughness:.3});[[266,280],[134,118]].forEach(p=>{const o=add(new THREE.CylinderGeometry(23,23,.8,28),pitM,V(p[0],p[1],.25));o.castShadow=false});
const bot=curve([[52,366],[150,366],[260,366],[330,366],[356,358],[366,332],[366,260],[366,150],[366,52]]),mid=curve([[56,344],[130,270],[200,200],[270,130],[344,56]]),top=curve([[34,348],[34,250],[34,140],[34,72],[44,44],[72,34],[140,34],[250,34],[348,34]]);
[bot,mid,top].forEach((l,i)=>ribbon(l,20,.6+i*.02,mat('#8d8468',{flatShading:false})));
const B='#4ba3f5',E='#f0593a';
const base=(x,z,c)=>{const o=add(new THREE.CylinderGeometry(50,54,3,32),mat('#7d8a88'),V(x,z,1.4));add(new THREE.CylinderGeometry(15,18,6,8),mat('#a9b3ae'),V(x,z,6));const n=add(new THREE.OctahedronGeometry(13),mat(c,{emissive:c,emissiveIntensity:.55}),V(x,z,25));n.scale.y=1.4;return n};
const nx=[base(44,356,B),base(356,44,E)];
const tower=(x,z,c)=>{const g=new THREE.Group();g.position.copy(V(x,z));sc.add(g);const st=mat('#a5aca4'),p=(y)=>new THREE.Vector3(0,y,0);add(new THREE.CylinderGeometry(6,7.5,4,8),st,p(2),g);add(new THREE.CylinderGeometry(3.4,5,16,8),st,p(12),g);add(new THREE.CylinderGeometry(5.4,3.6,4,8),st,p(22),g);const k=add(new THREE.OctahedronGeometry(4),mat(c,{emissive:c,emissiveIntensity:.8}),p(29),g);k.scale.y=1.5;return g};
const TW=[[283,376,B],[186,356,B],[376,279,E],[356,186,E],[153,236,B],[128,264,B],[247,164,E],[272,136,E],[24,119,B],[44,214,B],[117,24,E],[214,44,E]],tw=TW.map(t=>tower(...t));
const rubble=new THREE.Group();for(let i=0;i<9;i++)add(new THREE.DodecahedronGeometry(1.5+rnd()*2),mat('#8c928b'),V(278+rnd()*12,371+rnd()*10,1),rubble);sc.add(rubble);
// rừng
const avoid=[];const put=(c,n,r)=>c.getSpacedPoints(n).forEach(p=>avoid.push([p.x+200,p.z+200,r]));[bot,mid,top].forEach(l=>put(l,80,15));put(river,60,20);avoid.push([44,356,60],[356,44,60],[266,280,28],[134,118,28]);TW.forEach(t=>avoid.push([t[0],t[1],11]));
S.forEach(s=>{put(curve(s.k),24,10);put(curve(s.t),24,10);s.e.forEach(e=>avoid.push([e[1],e[2],11]));s.w.forEach(w=>avoid.push([w[0],w[1],6]))});
const free=[];for(let i=0;i<5200&&free.length<620;i++){const x=6+rnd()*388,z=6+rnd()*388;if(Math.sin(x*.055)*Math.cos(z*.05)<-.32&&rnd()<.85)continue;if(avoid.every(a=>(a[0]-x)**2+(a[1]-z)**2>a[2]**2)&&free.every(a=>(a[0]-x)**2+(a[1]-z)**2>46))free.push([x,z])}
const inst=(g,m,l,f)=>{const o=new THREE.InstancedMesh(g,m,l.length),d=new THREE.Object3D();l.forEach((p,i)=>{seed=1+i*7919;f(d,p,i,o);d.updateMatrix();o.setMatrixAt(i,d.matrix)});o.castShadow=o.receiveShadow=true;sc.add(o)};
const rock=free.filter((_,i)=>i%7==0),tree=free.filter((_,i)=>i%7);
const tr=(h,y)=>(d,p,i,o)=>{const s=.75+rnd()*.7;d.position.copy(V(p[0],p[1],y*s));d.scale.setScalar(s);d.rotation.y=rnd()*6;if(o)o.setColorAt(i,ca.set(h).offsetHSL((rnd()-.5)*.05,0,(rnd()-.5)*.08))};
inst(new THREE.CylinderGeometry(.8,1.1,5,5),mat('#5a4632'),tree,tr('#ffffff',2));
inst(new THREE.ConeGeometry(5,10,6),mat('#ffffff'),tree,tr('#1f5a3c',8));inst(new THREE.ConeGeometry(3.6,8,6),mat('#ffffff'),tree,tr('#2c7a4d',13));
inst(new THREE.DodecahedronGeometry(4.2),mat('#6f7d78'),rock,(d,p)=>{d.position.copy(V(p[0],p[1],1.5));d.scale.set(1+rnd(),.8+rnd()*.9,1+rnd());d.rotation.set(rnd(),rnd()*6,rnd())});
// rồng
const dr=new THREE.Group();dr.position.copy(V(262,284,0));dr.scale.setScalar(1.25);sc.add(dr);const dm=mat('#d9793a'),dp=(x,y,z)=>new THREE.Vector3(x,y,z);
const bd=add(new THREE.SphereGeometry(5,8,6),dm,dp(0,9,0),dr);bd.scale.set(1,.85,1.6);
for(let i=0;i<5;i++)add(new THREE.SphereGeometry(2.6-i*.25,7,5),dm,dp(0,11+i*1.9,-7-i*1.3),dr);
const hd=add(new THREE.ConeGeometry(2.6,7,6),dm,dp(0,20,-15),dr);hd.rotation.x=-1.75;[-1,1].forEach(s=>{const h=add(new THREE.ConeGeometry(.7,4,5),mat('#f3dfb4'),dp(s*1.5,22.5,-11),dr);h.rotation.x=.8});
for(let i=0;i<6;i++)add(new THREE.SphereGeometry(2.8-i*.42,7,5),dm,dp(Math.sin(i*.6)*2,8-i*.7,8+i*2.8),dr);
const wing=s=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([0,0,-4, s*17,7,-6, s*8,1,8, 0,0,-4, s*8,1,8, 0,0,5],3));g.computeVertexNormals();return add(g,mat('#a84a26',{side:THREE.DoubleSide}),dp(s*2,12,0),dr)};const wg=[wing(-1),wing(1)];
// baron
const ba=new THREE.Group();ba.position.copy(V(130,114));sc.add(ba);for(let i=0;i<9;i++){const o=add(new THREE.SphereGeometry(6.4-i*.36,8,6),mat(i%2?'#7a4f9e':'#5c3a80'),dp(Math.sin(i*.55)*4,3+i*4.3,Math.cos(i*.5)*3),ba);if(i>1&&i%2)[-1,1].forEach(s=>{const c=add(new THREE.ConeGeometry(1,6,5),mat('#d8c6a0'),dp(o.position.x+s*6,o.position.y+1,o.position.z),ba);c.rotation.z=-s*.9})}
[-1,1].forEach(s=>{const o=add(new THREE.SphereGeometry(1,6,5),mat('#ffd35c',{emissive:'#ffd35c'}),dp(-2+s*2,39,4),ba)});
// nhãn, avatar
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;f(c.getContext('2d'),t);return t};
const spr=(t,w,h)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true,fog:false}));s.scale.set(w,h,1);s.renderOrder=5;return s};
const label=(txt,x,z,y)=>{const s=spr(tex(256,72,(c,t)=>{const d=()=>{c.clearRect(0,0,256,72);c.font='600 38px "Be Vietnam Pro",sans-serif';c.textAlign='center';c.lineWidth=9;c.lineJoin='round';c.strokeStyle='#0a1518';c.strokeText(txt,128,48);c.fillStyle='#fff';c.fillText(txt,128,48);t.needsUpdate=true};d();document.fonts&&document.fonts.ready.then(d)}),34,9.5);s.position.copy(V(x,z,y));sc.add(s)};
label('Rồng',266,280,40);label('Baron',134,118,54);label('Nhà mình',44,356,50);label('Nhà địch',356,44,50);
const token=(n,c,big)=>{const g=new THREE.Group(),r=big?6.5:5;const ring=new THREE.Mesh(new THREE.TorusGeometry(r,.8,8,28),new THREE.MeshBasicMaterial({color:c}));ring.rotation.x=Math.PI/2;ring.position.y=1.4;g.add(ring);
add(new THREE.CylinderGeometry(r*.55,r*.8,2.2,16),mat(c),new THREE.Vector3(0,1.6,0),g);add(new THREE.CylinderGeometry(.6,.6,8,6),mat(c),new THREE.Vector3(0,6,0),g);
const z=big?18:13.5,s=spr(tex(192,192,(x,t)=>{const i=new Image();i.onload=()=>{x.save();x.beginPath();x.arc(96,96,84,0,7);x.clip();x.drawImage(i,8,8,176,176);x.restore();x.lineWidth=12;x.strokeStyle=c;x.beginPath();x.arc(96,96,86,0,7);x.stroke();t.needsUpdate=true};i.src=IMG['c-'+n]}),z,z);s.position.y=9+z/2;g.add(s);sc.add(g);return g};
const kk=token('kaisa','#ffce5e',1),th=token('thresh','#b38cff',1),en={jinx:token('jinx',E),lulu:token('lulu',E)};
const mini=(c)=>Array.from({length:7},()=>{const g=new THREE.Group();add(new THREE.CapsuleGeometry(1.5,2,3,7),mat(c),new THREE.Vector3(0,2.6,0),g);add(new THREE.SphereGeometry(1.25,7,6),mat('#e9dfc8'),new THREE.Vector3(0,5.6,0),g);sc.add(g);return g}),mb=mini(B),mr=mini(E);
const links=Array.from({length:14},()=>{const o=new THREE.Mesh(new THREE.TorusGeometry(1.3,.5,6,10),new THREE.MeshBasicMaterial({color:'#dcbcff'}));o.visible=false;sc.add(o);return o});
let dyn=new THREE.Group();sc.add(dyn);let ck,ct,lane;const look=new THREE.Vector3(),pos={x:0,z:0,d:200,a:0,p:.8};let to={...pos},yaw=0,pit=0;
setup=()=>{const s=S[cur];start=performance.now();sc.remove(dyn);dyn.traverse(o=>o.geometry&&o.geometry.dispose());dyn=new THREE.Group();sc.add(dyn);ck=curve(s.k,0);ct=curve(s.t,0);
[[s.k,'#ffce5e'],[s.t,'#b38cff']].forEach(([p,c])=>{const q=curve(p,1.6),L=q.getLength();if(L<4)return;const m=new THREE.MeshBasicMaterial({color:c}),n=Math.max(2,Math.floor(L/6));for(let i=0;i<n;i++){const a=q.getPointAt(i/n),b=q.getPointAt(Math.min(1,(i+.55)/n)),o=new THREE.Mesh(new THREE.BoxGeometry(1.5,.5,a.distanceTo(b)),m);o.position.copy(a).lerp(b,.5);o.lookAt(b);dyn.add(o)}
const e=q.getPointAt(1),d=q.getTangentAt(1),o=new THREE.Mesh(new THREE.ConeGeometry(3,7,4),m);o.position.copy(e);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),d);dyn.add(o)});
s.w.forEach(w=>{add(new THREE.CylinderGeometry(.7,1,8,6),mat('#c9b27a'),V(w[0],w[1],4),dyn);add(new THREE.OctahedronGeometry(2.6),mat('#ffe27a',{emissive:'#ffd35c',emissiveIntensity:1}),V(w[0],w[1],10),dyn);const r=new THREE.Mesh(new THREE.RingGeometry(12,13,36),new THREE.MeshBasicMaterial({color:'#ffe27a',transparent:true,opacity:.7,side:2}));r.rotation.x=-Math.PI/2;r.position.copy(V(w[0],w[1],1.2));dyn.add(r)});
Object.entries(en).forEach(([n,g])=>{const e=s.e.find(e=>e[0]==n);g.visible=!!e;e&&g.position.copy(V(e[1],e[2]))});
tw[0].visible=!s.down;rubble.visible=!!s.down;lane=s.down?mid:bot;yaw=pit=0;links.forEach(l=>l.visible=false);
to={x:s.c[0],z:s.c[1],d:s.c[2],a:s.c[3],p:s.c[4]}};
setup();Object.assign(pos,to);
let drag=null;cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(!drag)return;yaw-=(e.clientX-drag[0])*.006;pit=Math.max(-.45,Math.min(.5,pit+(e.clientY-drag[1])*.004));drag=[e.clientX,e.clientY]};cv.onpointerup=cv.onpointercancel=()=>drag=null;
const size=()=>{const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};const ro=new ResizeObserver(size);ro.observe(cv);size();
const ease=x=>x*x*(3-2*x),cl1=x=>Math.max(0,Math.min(1,x));
const frame=now=>{const s=S[cur],T=still?4:(now-start)/1000,len=Math.max(ck.getLength(),ct.getLength()),mv=Math.max(1.6,len/42),cy=mv+2.6,u=still?mv+.6:T%cy;
const g=ease(cl1((u-.5)/mv));let gk=g;
if(s.hook){const f=cl1((u-.4)/.35),pl=ease(cl1((u-.9)/.7));gk=ease(cl1((u-1.1)/.8));const e=s.e[0],A=ct.getPointAt?V(s.t[0][0],s.t[0][1],6):0,H=V(e[1],e[2],6),N=V(e[1],e[2],6).lerp(A,.55),tip=pl>0?H.clone().lerp(N,pl):A.clone().lerp(H,f);en.jinx.position.set(H.x+(N.x-H.x)*pl,0,H.z+(N.z-H.z)*pl);th.position.set(A.x,0,A.z);
links.forEach((l,i)=>{l.visible=f>0&&u<3.4;l.position.copy(A).lerp(tip,i/13);l.lookAt(tip);l.rotateY(i%2?1.57:.3)})}
else ct.getPointAt(g,th.position);
ck.getPointAt(gk,kk.position);
nx.forEach(n=>n.rotation.y=T*.5);wg.forEach((w,i)=>w.rotation.z=(i?1:-1)*(.25+Math.sin(T*3)*.35));dr.position.y=Math.sin(T*1.5)*1.2+1;ba.rotation.y=Math.sin(T*.6)*.35;
[[mb,-1],[mr,1]].forEach(([l,sg])=>l.forEach((m,i)=>{const q=cl1(s.f+sg*(.012+Math.floor(i/3)*.014)),p=lane.getPointAt(q),t=lane.getTangentAt(q),o=(i%3-1)*4.6;m.position.set(p.x-t.z*o,.6+Math.abs(Math.sin(T*5+i))*.7,p.z+t.x*o)}));
const kf=still?1:.07;for(const k in pos)pos[k]+=(to[k]-pos[k])*kf;
const D=pos.d*Math.max(1,1.25/cam.aspect)**.7,a=pos.a+yaw+(still?0:Math.sin(T*.25)*.06),p=Math.max(.3,Math.min(1.45,pos.p+pit));look.copy(V(pos.x,pos.z,6));cam.position.set(look.x+D*Math.sin(a)*Math.cos(p),D*Math.sin(p),look.z+D*Math.cos(a)*Math.cos(p));cam.lookAt(look);
// chữ ở góc trái trên: đẩy cảnh lệch xuống phải
const w=cv.clientWidth,h=cv.clientHeight;w>860?cam.setViewOffset(w,h,-w*.14,-h*.03,w,h):cam.setViewOffset(w,h,0,-h*.12,w,h);
R.render(sc,cam)};
const io=new IntersectionObserver(([e])=>R.setAnimationLoop(e.isIntersecting?frame:null),{rootMargin:'80px'});io.observe(cv);
}
}

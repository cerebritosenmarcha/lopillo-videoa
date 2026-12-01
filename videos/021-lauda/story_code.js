// ================= HISTORIA 021: tú eres Niki Lauda (1976) =================
const ROOM=new THREE.Vector3(0,0,-400); const ST={}; const cl=x=>Math.min(1,Math.max(0,x)), seg=(t,a,b)=>cl((t-a)/(b-a));
const kf=(K,t)=>{let j=0; while(j<K.length-2&&t>=K[j+1][0]) j++; const e=eio(seg(t,K[j][0],K[j+1][0])); return K[j].slice(1).map((v,i)=>lerp(v,K[j+1][i+1],e));};
const kfl=(K,t)=>{let j=0; while(j<K.length-2&&t>=K[j+1][0]) j++; const e=seg(t,K[j][0],K[j+1][0]); return K[j].slice(1).map((v,i)=>lerp(v,K[j+1][i+1],e));};
const V=(x,y,z)=>new THREE.Vector3(x,y,z), BX=9.6, IPZ=-120, BED=V(-4,0,IPZ+8), FIN=-260;
function trackTex(){return canvasTex(512,2048,(x,w,h)=>{x.fillStyle='#2a2d33';x.fillRect(0,0,w,h);for(let i=0;i<3000;i++){x.fillStyle=Math.random()<.5?'#30333a':'#25282d';x.fillRect(Math.random()*w,Math.random()*h,3,3);}
 x.fillStyle='#e8e8e8';x.fillRect(8,0,10,h);x.fillRect(w-18,0,10,h);});}
function kerbTex(){return canvasTex(64,512,(x,w,h)=>{for(let i=0;i<16;i++){x.fillStyle=i%2?'#f2f2f2':'#d92a2a';x.fillRect(0,i*h/16,w,h/16);}});}
function makeCar(col,acc){const G=new THREE.Group(); const F=new THREE.Group(), Rr=new THREE.Group(); G.add(F); G.add(Rr);
 const body=M(col,{roughness:.35,metalness:.35}), dark=M(0x1a1c22,{roughness:.6}), red=M(acc,{roughness:.4}), tyre=M(0x15161a,{roughness:.8});
 const mono=new THREE.Mesh(new RoundedBoxGeometry(1.5,.85,4.6,3,.25),body); mono.position.set(0,.6,-.8); F.add(mono);
 const nose=new THREE.Mesh(new THREE.CylinderGeometry(.18,.45,2.2,16),body); nose.rotation.x=Math.PI/2; nose.position.set(0,.45,-4.1); F.add(nose);
 const stripe=new THREE.Mesh(new THREE.BoxGeometry(.3,.02,4.2),red); stripe.position.set(0,1.04,-1.4); F.add(stripe);
 const fw=new THREE.Mesh(new THREE.BoxGeometry(3.6,.1,.8),red); fw.position.set(0,.18,-4.9); F.add(fw);
 for(const s of [-1,1]){const ep=new THREE.Mesh(new THREE.BoxGeometry(.08,.5,.9),dark); ep.position.set(s*1.8,.35,-4.9); F.add(ep);
  const w=new THREE.Mesh(new THREE.CylinderGeometry(.6,.6,.55,24),tyre); w.rotation.z=Math.PI/2; w.position.set(s*1.55,.6,-3.0); F.add(w);
  const sp=new THREE.Mesh(new RoundedBoxGeometry(.9,.6,2.2,2,.2),body); sp.position.set(s*1.05,.45,.6); F.add(sp);}
 const halo=new THREE.Group(); const hm=M(0x9aa0aa,{metalness:.8,roughness:.25,emissive:0xffc21a,emissiveIntensity:0});
 const arc=new THREE.Mesh(new THREE.TorusGeometry(.62,.09,10,32,Math.PI),hm); arc.rotation.x=-Math.PI/2; arc.rotation.z=Math.PI; arc.position.set(0,1.45,.35); halo.add(arc);
 for(const s of [-1,1]){const leg=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.5,8),hm); leg.position.set(s*.62,1.2,.35); halo.add(leg);}
 const strut=new THREE.Mesh(new THREE.CylinderGeometry(.06,.07,.85,8),hm); strut.position.set(0,1.2,-.45); strut.rotation.x=-.85; halo.add(strut); F.add(halo);
 const eng=new THREE.Mesh(new RoundedBoxGeometry(1.2,1.0,3.0,3,.3),body); eng.position.set(0,.75,2.9); Rr.add(eng);
 const fin=new THREE.Mesh(new THREE.BoxGeometry(.06,.5,1.6),red); fin.position.set(0,1.4,3.2); Rr.add(fin);
 const rw=new THREE.Mesh(new THREE.BoxGeometry(2.6,.12,.7),red); rw.position.set(0,1.75,4.4); Rr.add(rw);
 for(const s of [-1,1]){const ep=new THREE.Mesh(new THREE.BoxGeometry(.08,1.1,1),dark); ep.position.set(s*1.3,1.3,4.4); Rr.add(ep);
  const w=new THREE.Mesh(new THREE.CylinderGeometry(.66,.66,.75,24),tyre); w.rotation.z=Math.PI/2; w.position.set(s*1.5,.66,3.4); Rr.add(w);}
 G.userData={F,Rr,hm}; return G;}

async function buildStory(){
 const W0=new THREE.Group(); W0.position.copy(ROOM); S.add(W0); ST.W=W0; floor.visible=false;
 const tr=new THREE.Mesh(new THREE.PlaneGeometry(20,420),new THREE.MeshStandardMaterial({map:trackTex(),roughness:.85})); tr.rotation.x=-Math.PI/2; tr.position.set(0,.02,-140); W0.add(tr);
 const run=new THREE.Mesh(new THREE.PlaneGeometry(50,420),M(0x2f5a2a,{roughness:.95})); run.rotation.x=-Math.PI/2; run.position.set(0,.01,-140); W0.add(run);
 ST.rails=[]; const rm=M(0xc9ced6,{metalness:.7,roughness:.3}); for(let z=-80;z>-170;z-=4){for(const y of [.55,.95]){const r=new THREE.Mesh(new THREE.BoxGeometry(.14,.32,4.05),rm); r.userData={z:z-2,y}; r.position.set(BX,y,z-2); W0.add(r); ST.rails.push(r);}}
 // pancarta que cambia: Nürburgring → Monza
 ST.banA=canvasTex(1024,190,(x,w,h)=>{x.fillStyle='#f2ead6';x.fillRect(0,0,w,h);x.fillStyle='#1a1c22';x.font='900 120px Nunito';x.textAlign='center';x.fillText('NÜRBURGRING',w/2,140);});
 ST.banB=canvasTex(1024,190,(x,w,h)=>{x.fillStyle='#d92a2a';x.fillRect(0,0,w,h);x.fillStyle='#fff';x.font='900 130px Nunito';x.textAlign='center';x.fillText('MONZA',w/2,140);});
 ST.ban=new THREE.Mesh(new THREE.PlaneGeometry(16,3),new THREE.MeshBasicMaterial({map:ST.banA})); ST.ban.position.set(0,9,-30); W0.add(ST.ban);
 for(const s of [-1,1]){const p=new THREE.Mesh(new THREE.BoxGeometry(.6,10.5,.6),M(0x30343c)); p.position.set(s*8.3,5,-30); W0.add(p);}
 ST.finL=new THREE.Mesh(new THREE.BoxGeometry(20,.03,.8),new THREE.MeshBasicMaterial({map:canvasTex(256,16,(x,w,h)=>{for(let i=0;i<32;i++){x.fillStyle=i%2?'#fff':'#111';x.fillRect(i*8,0,8,8);x.fillStyle=i%2?'#111':'#fff';x.fillRect(i*8,8,8,8);}})})); ST.finL.position.set(0,.05,FIN); W0.add(ST.finL);
 const pos=[]; const cs=[0xd92a2a,0xffd23f,0xffffff,0xd92a2a,0x3a3f4a,0xd92a2a,0x2a62d8]; const stM=M(0x22262f,{roughness:.8});
 for(let r=0;r<6;r++){const st=new THREE.Mesh(new THREE.BoxGeometry(2.8,1.4+r*1.4,300),stM); st.position.set(-16-r*2.8,.7+r*.7,-130); W0.add(st); for(let k=0;k<90;k++) pos.push([-16-r*2.8,1.9+r*1.4,20-k*3.3,(k*7+r*3)%10/10]);}
 const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.6,1.1,.6),new THREE.MeshStandardMaterial({roughness:.8}),pos.length); const cc=new THREE.Color(); ST.dm=new THREE.Object3D();
 pos.forEach((p,k)=>{ST.dm.position.set(p[0],p[1],p[2]); ST.dm.updateMatrix(); im.setMatrixAt(k,ST.dm.matrix); im.setColorAt(k,cc.setHex(cs[k%7]));}); W0.add(im); ST.crowd=im; ST.cpos=pos;
 ST.car=makeCar(0xd92a2a,0xffffff); W0.add(ST.car); ST.car2=makeCar(0xd92a2a,0xffffff); W0.add(ST.car2);
 ST.riv=[[0xf2f2f2,-3.5,-12],[0x1d2a5a,3.5,8],[0x2e9a4a,-3.5,16]].map(r=>{const c=makeCar(r[0],0x1a1c22); c.userData.x0=r[1]; c.userData.dz=r[2]; W0.add(c); return c;});
 // tú
 ST.J=new THREE.Group(); ST.J.rotation.order='YXZ'; ST.h=human(0xff9a4a,.75); ST.J.add(ST.h); W0.add(ST.J); ST.head=ST.h.children[1];
 ST.eyes=[-.11,.11].map(ex=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.075,14,10),new THREE.MeshBasicMaterial({color:0xffffff})); e.position.set(ex,.06,.26); const pu=new THREE.Mesh(new THREE.SphereGeometry(.04,10,8),new THREE.MeshBasicMaterial({color:0x111111})); pu.position.z=.055; e.add(pu); ST.head.add(e); return e;});
 ST.helm=new THREE.Mesh(new THREE.SphereGeometry(.4,24,16),new THREE.MeshStandardMaterial({color:0xd92a2a,metalness:.3,roughness:.3,transparent:true,opacity:.45})); ST.head.add(ST.helm);
 ST.band=new THREE.Mesh(new THREE.TorusGeometry(.31,.08,8,24),M(0xf2f2f2)); ST.band.rotation.x=Math.PI/2; ST.band.position.y=.12; ST.head.add(ST.band);
 // rescatadores, cama, fuego
 ST.res=[0x1d2a5a,0xffc21a,0xf2f2f2].map(col=>{const J=new THREE.Group(); J.rotation.order='YXZ'; const h=human(col,.75); J.add(h); W0.add(J); return {J,h};});
 ST.bed=new THREE.Group(); const fr=new THREE.Mesh(new THREE.BoxGeometry(2.2,.5,4.4),M(0xf2f2f2)); fr.position.y=1.0; ST.bed.add(fr); for(const x of [-1,1]) for(const z of [-2,2]){const l=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.8,6),M(0x8a8f9c,{metalness:.6})); l.position.set(x,.4,z); ST.bed.add(l);} ST.bed.position.copy(BED); W0.add(ST.bed);
 ST.flames=[]; const fg=new THREE.IcosahedronGeometry(1,1); for(let i=0;i<90;i++){const m=new THREE.Mesh(fg,new THREE.MeshBasicMaterial({color:0xffa020,transparent:true,opacity:.2,blending:THREE.AdditiveBlending,depthWrite:false,fog:false})); const a=rnd()*6.28, r=Math.sqrt(rnd())*2.4; m.userData={x:Math.cos(a)*r,z:Math.sin(a)*r*1.3,ph:rnd(),sp:.7+rnd()*.6,s:.6+rnd()*.8}; m.castShadow=false; W0.add(m); ST.flames.push(m);}
 ST.fireL=new THREE.PointLight(0xff7a2a,0,40,1.4); W0.add(ST.fireL);
 ST.candle=await icon3D('candle',0xffd23f,1.2,{depth:3}); W0.add(ST.candle); ST.pulse=await icon3D('heart-pulse',0xff4f6a,1.1,{depth:3}); W0.add(ST.pulse);
 ST.bub=[]; for(let i=0;i<9;i++){const b=await icon3D(i%3?'message-text':'comment-question',[0x3fb8ff,0xff4fd8,0xffc21a,0x7dff9a,0xff7a1a][i%5],1.2,{depth:2}); b.userData={x:(rnd()-.5)*10,y:2+rnd()*5,z:(rnd()-.5)*6,d:i*.1,ph:rnd()*6}; b.visible=false; W0.add(b); ST.bub.push(b);}
}
window.setTL=async x=>{TL=x; await buildStory(); S.traverse(o=>{if(o.isMesh&&o!==floor&&o!==sky){o.castShadow=true; o.receiveShadow=true;}}); ST.crowd.castShadow=false; ST.flames.forEach(m=>{m.castShadow=false;}); window.popsReady=true;};
let K=null;
function setupK(c){
 K={C:[[0,2,-30,0],[c.nur,2,-30,0],[c.plena,1,-80,0],[c.control,1.5,-104,0],[c.chocas,8.2,IPZ,-.6],[1e9,8.2,IPZ,-.6]],
  C2:[[0,0,-30],[c.vuelves,0,-30],[c.cuarto,0,FIN+2],[1e9,0,FIN+2]]};
 const W=v=>ROOM.clone().add(v); FX.init();
 FX.ring(W(V(BX,1,IPZ)),c.chocas,0xffffff,7,.7,V(1,0,0)); FX.burst('sparks',W(V(BX,1,IPZ)),c.chocas,140,[0xffd23f,0xffffff,0xff7a1a],1.5);
 FX.ring(W(V(8,1.5,IPZ)),c.arde,0xff7a1a,10,1); FX.burst('sparks',W(V(8,1.5,IPZ)),c.arde,160,[0xffd23f,0xff7a1a,0xd92a2a],2);
 [0,.5,1,1.5].forEach(d=>FX.burst('dust',W(V(7,1.2,IPZ+1)),c.sacan+d,30));
 FX.ring(W(V(0,1,FIN)),c.cuarto,0xffd23f,7,.9,V(0,0,1)); FX.burst('sparks',W(V(0,2,FIN)),c.cuarto,100,[0xffd23f,0xffffff,0xd92a2a],1.3);
 FX.flashField(ST.cpos.map(p=>[ROOM.x+p[0],ROOM.y+p[1]+.6,ROOM.z+p[2]]));}
const S120=s=>'<span style="font-size:120px">'+s+'</span>', S100=s=>'<span style="font-size:100px">'+s+'</span>';
const BIG=[["","como",S100("EXTREMAUNCIÓN…")],["como","nur",S100("…Y 42 DÍAS")],["nur","eres",S120("1976")+"<small>Nürburgring</small>"],["eres","plena",S100("NIKI LAUDA")+"<small>campeón con Ferrari</small>"],["chocas","otros",S120("¡FUEGO!")],
 ["otros","hosp",S100("TE SACAN")+"<small>otros pilotos</small>"],["hosp","d42",S100("EXTREMAUNCIÓN")],["monza","cuarto",S100("CON VENDAS")],["cuarto","pregunta","4.º<small>42 días después</small>"],["pregunta","leo",S100("¿VALENTÍA O LOCURA?")]];
window.render=(t)=>{const c=TL.cues; if(!K) setupK(c); const end=TL.end; const W0=ST.W;
 const hook=t<c.como, loopT=t>=c.loop; const ret=t>=c.d42&&!loopT;
 // ---- coche del accidente
 let [cx,cz,cyaw]=kf(K.C,t); if(t>=c.control&&t<c.chocas) [cx,cz,cyaw]=kfl(K.C,t); const car=ST.car; car.position.set(cx,0,cz); car.rotation.set(0,cyaw,t>=c.chocas?.2:0);
 car.visible=!ret||t<c.d42+1.2; const fade=seg(t,c.d42,c.d42+1.2); car.position.y=-fade*2; if(hook||loopT){car.position.set(8.2,0,IPZ); car.rotation.set(0,-.6,.2);}
 // ---- coche nuevo en Monza
 const [c2x,c2y,c2z]=[...kf(K.C2,t)]; const on2=ret&&t>=c.d42+.6; ST.car2.visible=on2; ST.car2.position.set(0,0,kfl(K.C2,t)[2]); if(on2&&t<c.vuelves) ST.car2.position.set(0,Math.max(0,4*(1-seg(t,c.d42+.6,c.vuelves-.3))),-30);
 ST.ban.material.map=ret?ST.banB:ST.banA;
 // ---- rivales
 ST.riv.forEach((r,i)=>{const u=r.userData; let z=-30+u.dz; if(t>=c.plena&&t<c.d42) z=-30+u.dz-(t-c.nur)*14; if(ret&&t>=c.vuelves) z=kfl(K.C2,t)[2]+u.dz*.4-6+(i-1)*-4; if(hook||loopT||(t>=c.otros&&t<c.d42)) z=-500; r.position.set(u.x0,0,z); r.visible=z>-470;});
 // ---- fuego
 const fire=hook||loopT?.3:seg(t,c.arde,c.arde+.3)*(1-seg(t,c.humo,c.hosp)); const FC=V(8,0,IPZ); ST.flames.forEach(m=>{const u=m.userData; const life=(t*u.sp+u.ph)%1; m.visible=fire>.02; if(!m.visible) return;
  m.position.set(FC.x+u.x,life*6*fire+.3,FC.z+u.z); m.scale.setScalar(Math.max(.01,(1-life)*u.s*1.3*fire)); m.material.color.setHex(life<.25?0xffd23f:life<.6?0xff7a1a:0xd92a2a);});
 ST.fireL.position.set(FC.x,3,FC.z); ST.fireL.intensity=fire*(60+20*Math.sin(t*23));
 // ---- tú
 const U2=ST.h.userData; [U2.aL,U2.aR,U2.lL,U2.lR].forEach(l=>l.rotation.set(0,0,0)); ST.h.position.set(0,0,0); ST.h.rotation.set(0,0,0);
 let jp, jx=.45, jy=Math.PI, inCar=true;
 const onBed=hook||loopT||(t>=c.hosp&&t<c.vuelves-.6);
 if(onBed){inCar=false; jp=BED.clone().add(V(0,1.5,-1.0)); jx=-Math.PI/2; jy=Math.PI;}
 else if(t>=c.otros&&t<c.hosp){inCar=false; const a=eio(seg(t,c.otros+.6,c.humo)); jp=V(8,0,IPZ+1).lerp(BED.clone().add(V(0,1.5,-1.0)),eio(seg(t,c.humo,c.hosp))); jp.y=lerp(1.2,.2,a); if(t>=c.humo) jp.y=lerp(.2,1.3,seg(t,c.humo,c.hosp)); jx=-Math.PI/2*a;}
 else if(ret&&t<c.vuelves){inCar=false; const a=eio(seg(t,c.vuelves-.6,c.vuelves)); jp=BED.clone().add(V(0,1.5,-1.0)).lerp(V(0,.05,-29.65),a);}
 else if(ret){const c2=ST.car2; c2.updateMatrixWorld(true); jp=c2.localToWorld(V(0,.05,.35)).sub(ROOM);}
 else {car.updateMatrixWorld(true); jp=car.localToWorld(V(0,.05,.35)).sub(ROOM); jy=cyaw+Math.PI;}
 if(inCar){U2.lL.rotation.x=U2.lR.rotation.x=1.45; U2.aL.rotation.x=U2.aR.rotation.x=1.1;}
 ST.J.position.copy(jp); ST.J.rotation.set(jx,jy,0);
 ST.band.visible=onBed||ret; ST.helm.visible=!onBed&&!(t>=c.otros&&t<c.d42);
 ST.eyes.forEach(e=>e.scale.set(1,onBed&&!ret&&!hook&&!loopT||(t>=c.otros&&t<c.hosp)?.15:1,1));
 if(ret&&t>=c.cuarto){U2.aR.rotation.x=-2.6*seg(t,c.cuarto,c.cuarto+.4);}
 // ---- rescatadores
 ST.res.forEach((r,i)=>{const on=t>=c.otros-.6&&t<c.hosp; r.J.visible=on; if(!on) return; const a=eio(seg(t,c.otros-.6,c.otros+.4)); r.J.position.set(lerp(-2+i*2,6+i*1.2,a),0,IPZ+4-i*1.5); r.J.rotation.set(0,Math.atan2(8-r.J.position.x,IPZ-r.J.position.z),0); const u=r.h.userData; u.aL.rotation.x=u.aR.rotation.x=a>=1?-1.4:0; if(a<1) walk(r.h,t,10,i,.7);});
 // ---- CÁMARA
 const carW=V(cx,0,cz), bedW=BED.clone(), c2W=V(0,0,ST.car2.position.z);
 let L=carW.clone(), ly=1.6; if(onBed) {L=bedW.clone(); ly=2;} else if(t>=c.otros&&t<c.hosp) L=V(7,0,IPZ+2).lerp(bedW,seg(t,c.humo,c.hosp)); else if(ret) L=t<c.vuelves?bedW.clone().lerp(V(0,0,-30),seg(t,c.vuelves-.8,c.vuelves)):c2W;
 const CK=[[0,2.6,7,.45,0],[c.como,2.3,9,.4,0],[c.nur,.3,15,.3,0],[c.eres,2.7,6.5,.3,0],[c.plena,.15,12,.22,0],[c.control,1.2,12,.2,0],[c.chocas,2.2,14,.12,0],[c.arde,1.6,18,.3,0],[c.otros,.6,14,.3,0],[c.sacan,1.0,11,.25,0],[c.humo,1.6,13,.4,0],
  [c.hosp,2.6,7,.5,0],[c.extrema,2.8,6,.55,0],[c.creen,3.0,6.5,.5,0],[c.d42,2.4,12,.4,0],[c.vuelves,2.8,8,.2,0],[c.monza,.2,11,.2,0],[c.vendas,2.9,6.5,.3,0],[c.cuarto,2.6,10,.15,0],[c.pregunta,2.4,12,.25,0],[c.pillas,2.3,13,.3,0],[c.loop,2.6,7,.45,0],[end,2.6,7,.45,0],[1e9,2.6,7,.45,0]];
 let [ca,cd,chh]=kf(CK,t); const Lw=ROOM.clone().add(L).add(V(0,ly,0));
 const P=Lw.clone().add(V(Math.sin(ca)*cd,cd*chh,Math.cos(ca)*cd)); if(P.y<ROOM.y+.8) P.y=ROOM.y+.8;
 let pkk=0; TL.punch.forEach(v=>{const d0=t-v; if(d0>=0&&d0<.6) pkk=Math.max(pkk,Math.exp(-d0*6));}); const shake=pkk*1.5+fire*.06;
 cam.up.set(0,1,0); cam.position.copy(P); cam.position.x+=Math.sin(t*70)*shake*.12; cam.position.y+=Math.cos(t*61)*shake*.12; cam.lookAt(Lw); cam.near=.1; cam.far=900;
 cam.fov=50-pkk*3-7*seg(t,c.control,c.chocas)*(1-seg(t,c.chocas,c.chocas+.5)); cam.updateProjectionMatrix();
 const icon=(m,on,pos,s)=>{m.visible=on>.01; if(!m.visible) return; m.position.copy(pos); m.scale.setScalar(s*back(on)); m.lookAt(cam.position);};
 icon(ST.candle,Math.max(hook||loopT?1:0,seg(t,c.extrema,c.extrema+.3)*(1-seg(t,c.d42,c.d42+.4))),BED.clone().add(V(-1.6,2.6,0)),.9);
 icon(ST.pulse,seg(t,c.hosp,c.hosp+.3)*(1-seg(t,c.d42,c.d42+.4)),BED.clone().add(V(1.6,2.8,0)),.8);
 ST.bub.forEach(b=>{const q=b.userData, d0=t-c.leo-q.d; b.visible=d0>0&&t<c.pillas+.2; b.scale.setScalar(Math.max(.01,back(d0/.4)*(1-seg(t,c.pillas-.2,c.pillas+.2)))*1.2); b.position.set(L.x+q.x,q.y,L.z+q.z); b.lookAt(cam.position);});
 const kb=Lw.clone(); key.position.set(kb.x+8,kb.y+26,kb.z+14); keyT.position.copy(kb); fill.position.set(kb.x-16,kb.y+12,kb.z-8); fillT.position.copy(kb); rim.position.set(kb.x-6,kb.y+6,kb.z-6); key.distance=200; key.angle=.9;
 parts.position.set(kb.x,0,kb.z); for(let i=0;i<PN;i++){const q=pb[i]; pp[i*3]=q[0]+Math.sin(t*.25+q[3]*9)*.8; pp[i*3+1]=(q[1]+t*(.25+q[3]*.4))%35; pp[i*3+2]=q[2];} pg.attributes.position.needsUpdate=true; parts.material.opacity=.3;
 sky.position.copy(cam.position);
 const cine=Math.max(hook?.6:0,seg(t,c.control,c.control+.3)*(1-seg(t,c.otros,c.otros+.5)),seg(t,c.hosp,c.hosp+.4)*(1-seg(t,c.d42,c.d42+.5)),seg(t,c.vendas,c.vendas+.3)*(1-seg(t,c.cuarto+.6,c.cuarto+1.2)));
 FX.update(t,{cine,vig:.5*seg(t,c.hosp,c.hosp+.4)*(1-seg(t,c.d42,c.d42+.5)),flash:(ret&&t>=c.vuelves&&t<c.pregunta)?.22:0});
 const gf=(TL.ding||[]).reduce((m,d)=>Math.max(m,1-Math.abs(t-d-.1)/.5),0); document.getElementById('gflash').style.opacity=Math.min(1,gf)*.35; document.getElementById('flash').style.opacity=0;
 C.render();
 let bg=BIG.find(b=>t>=(b[0]?c[b[0]]:0)&&t<c[b[1]]); let bh=bg?bg[2]:'';
 if(!bg&&t>=c.d42&&t<c.monza) bh=Math.round(lerp(1,42,eio(seg(t,c.d42,c.vuelves))))+' días<small>después</small>';
 document.getElementById('big').innerHTML=bh; document.getElementById('big').style.transform='scale('+(1+pkk*.06)+')';
 document.getElementById('hook').innerHTML='';
 const ws=TL.words; let ci=ws.findIndex(w=>t<w.t1+0.04);
 document.getElementById('cap').innerHTML=ci>=0?'<span class="'+(ws[ci].k?'k':'')+'" style="opacity:'+(t>=ws[ci].t0-0.04?1:.35)+'">'+ws[ci].w+'</span>':'';
 document.getElementById('src').textContent=''; const ec=t>=c.pillas&&t<c.loop; document.getElementById('endc').style.opacity=ec?ease((t-c.pillas)/.3)*(1-ease((t-c.loop+.25)/.25)):0; if(ec){document.getElementById('cap').innerHTML='';document.getElementById('big').innerHTML='';}
 document.getElementById('bar').style.width=(100*t/TL.end).toFixed(2)+'%';
};

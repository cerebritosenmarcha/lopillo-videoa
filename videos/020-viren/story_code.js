// ================= HISTORIA 020: tú eres Lasse Virén (Múnich, 1972) =================
const ROOM=new THREE.Vector3(0,0,-400); const ST={}; const cl=x=>Math.min(1,Math.max(0,x)), seg=(t,a,b)=>cl((t-a)/(b-a));
const kf=(K,t)=>{let j=0; while(j<K.length-2&&t>=K[j+1][0]) j++; const e=eio(seg(t,K[j][0],K[j+1][0])); return K[j].slice(1).map((v,i)=>lerp(v,K[j+1][i+1],e));};
const V=(x,y,z)=>new THREE.Vector3(x,y,z), VP=9;
const RIV=[[-1.6,-6,0x2a62d8],[1.4,-4,0xd92a2a],[-.2,-3,0x2e9a4a],[2.2,-1,0xffffff],[-2.2,2,0xffc21a],[1.0,3,0x1d2a5a],[-1.0,5,0x8a8f9c]];
async function buildStory(){
 const W0=new THREE.Group(); W0.position.copy(ROOM); S.add(W0); ST.W=W0; floor.visible=false;
 const grass=new THREE.Mesh(new THREE.PlaneGeometry(120,420),M(0x2f6b34,{roughness:.95})); grass.rotation.x=-Math.PI/2; grass.position.set(10,0,-160); W0.add(grass);
 const tt=canvasTex(512,1024,(x,w,h)=>{x.fillStyle='#b5523b';x.fillRect(0,0,w,h);x.fillStyle='#f2f2f2';for(let i=0;i<=6;i++) x.fillRect(i*w/6-3,0,6,h);}); tt.wrapT=THREE.RepeatWrapping; tt.repeat.set(1,8);
 const trk=new THREE.Mesh(new THREE.PlaneGeometry(9,420),new THREE.MeshStandardMaterial({map:tt,roughness:.85})); trk.rotation.x=-Math.PI/2; trk.position.set(0,.02,-160); W0.add(trk);
 ST.fin=new THREE.Mesh(new THREE.BoxGeometry(9,.03,.5),new THREE.MeshBasicMaterial({color:0xffffff})); W0.add(ST.fin);
 const pos=[]; const cs=[0xd9d2c4,0x2a62d8,0xffd23f,0x2e9a4a,0xffffff,0x3a3f4a,0xd92a2a]; const stM=M(0x22262f,{roughness:.8});
 for(let r=0;r<8;r++){const x=-9-r*2.6; const st=new THREE.Mesh(new THREE.BoxGeometry(2.6,1.6+r*1.6,420),stM); st.position.set(x,.8+r*.8,-160); W0.add(st); for(let k=0;k<120;k++) pos.push([x,2.2+r*1.6,40-k*3.5,(k*7+r*3)%10/10]);}
 const im=new THREE.InstancedMesh(new THREE.BoxGeometry(.7,1.2,.7),new THREE.MeshStandardMaterial({roughness:.8}),pos.length); const cc=new THREE.Color(); ST.dm=new THREE.Object3D();
 pos.forEach((p,k)=>{ST.dm.position.set(p[0],p[1],p[2]); ST.dm.updateMatrix(); im.setMatrixAt(k,ST.dm.matrix); im.setColorAt(k,cc.setHex(cs[k%7]));}); W0.add(im); ST.crowd=im; ST.cpos=pos;
 ST.scr=new THREE.Mesh(new THREE.PlaneGeometry(14,7),new THREE.MeshBasicMaterial({map:canvasTex(1024,512,(x,w,h)=>{x.fillStyle='#0a0d14';x.fillRect(0,0,w,h);x.fillStyle='#ffd23f';x.font='900 90px Nunito';x.textAlign='center';x.fillText('VIRÉN · FIN',w/2,150);x.fillStyle='#fff';x.font='900 190px Nunito';x.fillText('27:38.35',w/2,360);x.fillStyle='#ff4f6a';x.font='900 80px Nunito';x.fillText('RÉCORD DEL MUNDO',w/2,470);})}));
 W0.add(ST.scr);
 const mk=(col,sc=1.6)=>{const J=new THREE.Group(); J.rotation.order='YXZ'; const h=human(col,sc); J.add(h); W0.add(J); return {J,h};};
 ST.you=mk(0xff9a4a); ST.head=ST.you.h.children[1];
 ST.eyes=[-.11,.11].map(ex=>{const e=new THREE.Mesh(new THREE.SphereGeometry(.075,14,10),new THREE.MeshBasicMaterial({color:0xffffff})); e.position.set(ex,.06,.26); const pu=new THREE.Mesh(new THREE.SphereGeometry(.04,10,8),new THREE.MeshBasicMaterial({color:0x111111})); pu.position.z=.055; e.add(pu); ST.head.add(e); return e;});
 const bib=new THREE.Mesh(new THREE.PlaneGeometry(.5,.4),new THREE.MeshBasicMaterial({map:canvasTex(128,100,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);x.fillStyle='#1d4fa8';x.font='900 60px Nunito';x.textAlign='center';x.fillText('FIN',w/2,70);})})); bib.position.set(0,1.6,.36); ST.you.h.add(bib);
 ST.riv=RIV.map(r=>{const a=mk(r[2]); a.x=r[0]; a.dz=r[1]; return a;});
 ST.bub=[]; for(let i=0;i<9;i++){const b=await icon3D(i%3?'message-text':'comment-question',[0x3fb8ff,0xff4fd8,0xffc21a,0x7dff9a,0xff7a1a][i%5],1.3,{depth:2}); b.userData={x:(rnd()-.5)*10,y:3+rnd()*6,z:(rnd()-.5)*6,d:i*.1,ph:rnd()*6}; b.visible=false; W0.add(b); ST.bub.push(b);}
}
window.setTL=async x=>{TL=x; await buildStory(); S.traverse(o=>{if(o.isMesh&&o!==floor&&o!==sky){o.castShadow=true; o.receiveShadow=true;}}); ST.crowd.castShadow=false; window.popsReady=true;};
let K=null, ZF=0, ZFIN=0;
const ref=(ts,c)=>-VP*Math.max(0,ts-c.munich);
function setupK(c){K=true; ZF=ref(c.suelo,c)+1; ZFIN=ref(c.cruzas,c)-8; ST.fin.position.set(0,.05,ZFIN); ST.scr.position.set(5,9,ZFIN-14); ST.scr.rotation.y=-.35;
 const W=v=>ROOM.clone().add(v); FX.init();
 FX.ring(W(V(3.4,.2,ZF)),c.suelo,0xffffff,4,.6); FX.burst('dust',W(V(3.4,.3,ZF)),c.suelo,40); FX.burst('dust',W(V(3.4,.3,ZF)),.4,40);
 FX.ring(W(V(3.4,.3,ZF)),c.levantas,0xffd23f,5,.7);
 FX.ring(W(V(0,1.5,ZFIN)),c.cruzas,0xffd23f,8,1,V(0,0,1)); FX.burst('sparks',W(V(0,3,ZFIN)),c.record,120,[0xffd23f,0xffffff,0x2a62d8],1.4); FX.burst('confetti',W(V(0,14,ZFIN-4)),c.record+.1,200,[0xffffff,0x2a62d8,0xffd23f],1.6);
 [[-24,30,ZF+10],[-24,30,ZFIN],[16,30,ZFIN-10]].forEach((p,i)=>FX.beam(W(V(...p)),0xfff2d0,40,i*1.3));
 FX.flashField(ST.cpos.map(p=>[ROOM.x+p[0],ROOM.y+p[1]+.6,ROOM.z+p[2]]));}
const S120=s=>'<span style="font-size:120px">'+s+'</span>', S100=s=>'<span style="font-size:100px">'+s+'</span>';
const BIG=[["","como",S100("SE CAYÓ…")],["como","munich",S100("…Y RÉCORD")],["munich","eres",S120("MÚNICH 1972")+"<small>final de 10.000 m</small>"],["eres","vuelta",S100("LASSE VIRÉN")],["vuelta","suelo","VUELTA 12<small>de 25</small>"],["suelo","levantas",S120("¡AL SUELO!")],
 ["levantas","p1",S120("¡ARRIBA!")],["segundo","ultima","2.º<small>en 200 metros</small>"],["ultima","record",S100("ÚLTIMA VUELTA")],["record","pregunta","27:38,35<small>récord del mundo</small>"],["pregunta","leo",S100("¿MÉRITO O ALAS?")]];
window.render=(t)=>{const c=TL.cues; if(!K) setupK(c); const end=TL.end; const W0=ST.W;
 const hook=t<c.como, loopT=t>=c.loop; const ts=hook?c.suelo-.5+t*.5:(loopT?c.suelo-.5+(t-c.loop)*.5:(t<c.munich?c.munich:t));
 const R0=ref(ts,c); const reset=B=>{const u=B.h.userData; B.h.position.set(0,0,0); B.h.rotation.set(0,0,0); B.J.rotation.set(0,0,0); [u.aL,u.aR,u.lL,u.lR].forEach(l=>l.rotation.set(0,0,0)); return u;};
 // ---- tú
 const U2=reset(ST.you); let yz=R0+1, fall=0, yx=3.4;
 if(ts>=c.suelo-.3&&ts<c.levantas+.4){yz=Math.max(ZF,R0+1); fall=seg(ts,c.suelo-.3,c.suelo+.2)*(1-seg(ts,c.levantas,c.levantas+.4));}
 if(ts>=c.levantas+.4){const a=eio(seg(ts,c.levantas+.4,c.segundo)); const b=eio(seg(ts,c.segundo,c.cruzas)); yz=lerp(ZF,R0-5,a); if(b>0) yz=lerp(R0-5,R0-8,b); yx=lerp(3.4,2.8,a);}
 if(ts>=c.cruzas){yz=ZFIN-Math.min(6,(ts-c.cruzas)*3);}
 const won=ts>=c.record&&!hook&&!loopT;
 if(fall<.05&&!won){walk(ST.you.h,ts,15,0,1.1); ST.you.h.rotation.x=.18;} if(won){U2.aL.rotation.x=U2.aR.rotation.x=-2.9*seg(ts,c.record,c.record+.4);}
 if(fall>0){ST.you.J.rotation.x=fall*1.35; U2.aL.rotation.x=U2.aR.rotation.x=-1.6*fall;}
 ST.you.J.position.set(yx,fall*.35,yz); ST.you.J.rotation.y=Math.PI;
 ST.eyes.forEach(e=>e.scale.set(1,(Math.sin(t*2.7)>.985)||(fall>.6)?.15:1,1));
 // ---- rivales
 ST.riv.forEach((r,i)=>{reset(r); let z=R0+r.dz; if(ts>=c.cruzas) z=R0+r.dz+Math.min(10,(ts-c.cruzas)*3)*0+ (ts-c.cruzas)*0; r.J.position.set(r.x,0,ts>=c.cruzas?Math.max(z, ZFIN+2+i*1.2- (ts-c.cruzas)*4):z); r.J.rotation.y=Math.PI; walk(r.h,ts,15,i,1.1); r.h.rotation.x=.18;});
 ST.scr.visible=ts>=c.ultima&&!hook&&!loopT;
 // ---- público
 const roar=Math.max(seg(ts,c.levantas,c.levantas+.5)*(1-seg(ts,c.p1,c.p1+1)),seg(ts,c.cruzas,c.cruzas+.5)*(hook||loopT?0:1)); const dm=ST.dm;
 ST.cpos.forEach((q,k)=>{dm.position.set(q[0],q[1]+roar*(.4+.3*Math.abs(Math.sin(t*6+q[3]*6))),q[2]); dm.updateMatrix(); ST.crowd.setMatrixAt(k,dm.matrix);}); ST.crowd.instanceMatrix.needsUpdate=true;
 // ---- CÁMARA
 let L=V(yx,0,yz), ly=2.4;  if(won) L=V(yx,0,yz).lerp(V(5,0,ZFIN-14),seg(ts,c.record-.2,c.record+.5)*(1-seg(ts,c.pregunta,c.pregunta+1))); if(won) ly=lerp(2.4,8,seg(ts,c.record-.2,c.record+.5)*(1-seg(ts,c.pregunta,c.pregunta+1)));
 const CK=[[0,1.2,8,.12,0],[c.como,1.5,10,.2,0],[c.munich,.7,24,.35,0],[c.eres,1.4,7.5,.1,0],[c.vuelta,1.4,12,.18,0],[c.tropiezo,1.5,8,.12,0],[c.suelo,1.7,7,.2,0],[c.grupo,.25,9,.35,0],[c.rendir,.1,8,.3,0],[c.levantas,3.0,7,.1,0],
  [c.p1,1.5,10,.15,0],[c.p3,1.2,11,.15,0],[c.segundo,.4,14,.25,0],[c.ultima,2.9,9,.12,0],[c.cruzas,3.1,8,.08,0],[c.record,2.6,16,.15,0],[c.pregunta,2.8,12,.2,0],[c.pillas,2.6,14,.25,0],[c.loop,1.2,8,.12,0],[end,1.4,9,.15,0],[1e9,1.4,9,.15,0]];
 let [ca,cd,chh]=kf(CK,t); const Lw=ROOM.clone().add(L).add(V(0,ly,0));
 const P=Lw.clone().add(V(Math.sin(ca)*cd,cd*chh,Math.cos(ca)*cd)); if(P.y<ROOM.y+.8) P.y=ROOM.y+.8;
 let pkk=0; TL.punch.forEach(v=>{const d0=t-v; if(d0>=0&&d0<.6) pkk=Math.max(pkk,Math.exp(-d0*6));}); const shake=pkk*1.2;
 cam.up.set(0,1,0); cam.position.copy(P); cam.position.x+=Math.sin(t*70)*shake*.12; cam.position.y+=Math.cos(t*61)*shake*.12; cam.lookAt(Lw); cam.near=.1; cam.far=900;
 cam.fov=50-pkk*3-7*seg(t,c.ultima,c.cruzas)*(1-seg(t,c.cruzas,c.cruzas+.5)); cam.updateProjectionMatrix();
 ST.bub.forEach(b=>{const q=b.userData, d0=t-c.leo-q.d; b.visible=d0>0&&t<c.pillas+.2; b.scale.setScalar(Math.max(.01,back(d0/.4)*(1-seg(t,c.pillas-.2,c.pillas+.2)))*1.3); b.position.set(L.x+q.x,q.y,L.z+q.z); b.lookAt(cam.position);});
 const kb=ROOM.clone().add(V(L.x,0,L.z)); key.position.set(kb.x+10,kb.y+26,kb.z+12); keyT.position.copy(kb); fill.position.set(kb.x-16,kb.y+12,kb.z-8); fillT.position.copy(kb); rim.position.set(kb.x-6,kb.y+6,kb.z-6); key.distance=220; key.angle=.9;
 parts.position.set(kb.x,0,kb.z); for(let i=0;i<PN;i++){const q=pb[i]; pp[i*3]=q[0]+Math.sin(t*.25+q[3]*9)*.8; pp[i*3+1]=(q[1]+t*(.25+q[3]*.4))%35; pp[i*3+2]=q[2];} pg.attributes.position.needsUpdate=true; parts.material.opacity=.3;
 sky.position.copy(cam.position);
 const cine=Math.max(hook?.6:0,seg(t,c.tropiezo,c.tropiezo+.3)*(1-seg(t,c.levantas+.4,c.levantas+1)),seg(t,c.ultima,c.ultima+.4)*(1-seg(t,c.record+.6,c.record+1.2)));
 FX.update(t,{cine,vig:.45*seg(t,c.suelo,c.suelo+.4)*(1-seg(t,c.levantas,c.levantas+.4)),beams:won?.16:.07,flash:roar>.3?.22:(t>c.munich&&t<c.vuelta?.08:0)});
 const gf=(TL.ding||[]).reduce((m,d)=>Math.max(m,1-Math.abs(t-d-.1)/.5),0); document.getElementById('gflash').style.opacity=Math.min(1,gf)*.35; document.getElementById('flash').style.opacity=0;
 C.render();
 let bg=BIG.find(b=>t>=(b[0]?c[b[0]]:0)&&t<c[b[1]]); let bh=bg?bg[2]:'';
 if(!bg&&t>=c.p1&&t<c.segundo){bh=(t<c.p2?'5.º':t<c.p3?'4.º':'3.º')+'<small>remontando</small>';}
 document.getElementById('big').innerHTML=bh; document.getElementById('big').style.transform='scale('+(1+pkk*.06)+')';
 document.getElementById('hook').innerHTML='';
 const ws=TL.words; let ci=ws.findIndex(w=>t<w.t1+0.04);
 document.getElementById('cap').innerHTML=ci>=0?'<span class="'+(ws[ci].k?'k':'')+'" style="opacity:'+(t>=ws[ci].t0-0.04?1:.35)+'">'+ws[ci].w+'</span>':'';
 document.getElementById('src').textContent=''; const ec=t>=c.pillas&&t<c.loop; document.getElementById('endc').style.opacity=ec?ease((t-c.pillas)/.3)*(1-ease((t-c.loop+.25)/.25)):0; if(ec){document.getElementById('cap').innerHTML='';document.getElementById('big').innerHTML='';}
 document.getElementById('bar').style.width=(100*t/TL.end).toFixed(2)+'%';
};

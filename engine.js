"use strict";
/* Motor: tuval, kamera, arı, anı levhaları, altyazı, ses. Dünya yüksekliği 900 birimdir. */
const $=id=>document.getElementById(id),cv=$('cv'),cx=cv.getContext('2d');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let CW=1,CH=1,DPR=1,VS=1,VW=900,VH=900,T=0,run=0,pend=0,waiters=[];
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,rnd=(a,b)=>a+Math.random()*(b-a),dist=(a,b,c,d)=>Math.hypot(a-c,b-d),ez=t=>t<0?0:t>1?1:1-(1-t)**3;
function size(){const r=cv.getBoundingClientRect();DPR=Math.min(2,devicePixelRatio||1);CW=Math.max(1,r.width);CH=Math.max(1,r.height);cv.width=Math.round(CW*DPR);cv.height=Math.round(CH*DPR);fit()}
function fit(){const w=W?W.w:1600;VS=Math.max(Math.min(CH/900,CW/660),CW/w);VW=CW/VS;VH=CH/VS}
// ---- şekilleri resme çevir
const NS='http://www.w3.org/2000/svg',lab=document.createElementNS(NS,'svg');lab.setAttribute('width',10);lab.setAttribute('height',10);lab.style.cssText='position:absolute;left:-9999px;visibility:hidden';lab.setAttribute('aria-hidden','true');document.body.append(lab);
function raster(inner,pad=18){
 lab.innerHTML=`<g>${inner}</g>`;let b={x:0,y:0,width:10,height:10};try{b=lab.firstChild.getBBox()}catch(e){}lab.innerHTML='';
 const x=b.x-pad,y=b.y-pad,w=Math.min(2600,b.width+pad*2),h=Math.min(1400,b.height+pad*2),q=Math.min(2,Math.max(.8,CH*DPR/900*1.05)),o={x,y,w,h,c:null};
 pend++;const im=new Image(),end=()=>{pend--;if(!pend){waiters.splice(0).forEach(f=>f())}};
 im.onload=()=>{const c=document.createElement('canvas');c.width=Math.ceil(w*q);c.height=Math.ceil(h*q);c.getContext('2d').drawImage(im,0,0,c.width,c.height);o.c=c;end()};im.onerror=end;
 im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="${NS}" width="${Math.ceil(w*q)}" height="${Math.ceil(h*q)}" viewBox="${x} ${y} ${w} ${h}">${inner}</svg>`);return o}
const ready=()=>pend?new Promise(r=>waiters.push(r)):Promise.resolve();
const pal=(p,c)=>c?{...PAL[p],...c}:PAL[p];
const GOLD={dk:'#5b3d10',md:'#eebf4e',lt:'#fff0b0',ln:'#7a5416'};
const F=(f,p='clay',k=1,c,d=5)=>raster(rel(at(0,0,k,f),pal(p,c),d));
const FF=(f,p,k,c,d)=>F(fl(f),p,k,c,d);
const RAW=(s,pad)=>raster(s,pad);
function dr(s,x,y,o={}){if(!s||!s.c)return;const g=cx;g.save();g.translate(x,y);if(o.r)g.rotate(o.r);const k=o.k??1;g.scale(k*(o.fx?-1:1)*(o.sx??1),k*(o.sy??1));if(o.a!=null)g.globalAlpha*=clamp(o.a,0,1);g.drawImage(s.c,s.x,s.y,s.w,s.h);g.restore()}
const glowC=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d'),r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'rgba(255,224,138,.9)');r.addColorStop(.4,'rgba(255,214,110,.35)');r.addColorStop(1,'rgba(255,214,110,0)');g.fillStyle=r;g.fillRect(0,0,128,128);return c})();
const glow=(x,y,r,a=1)=>{cx.save();cx.globalAlpha*=clamp(a,0,1);cx.drawImage(glowC,x-r,y-r,r*2,r*2);cx.restore()};
const grain=(()=>{const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');const lay=(n,a)=>{const s=document.createElement('canvas');s.width=s.height=n;const q=s.getContext('2d'),d=q.createImageData(n,n);for(let i=0;i<n*n;i++){const v=Math.random()>.5;d.data.set(v?[255,238,210,Math.random()*a]:[30,12,4,Math.random()*a],i*4)}q.putImageData(d,0,0);g.drawImage(s,0,0,256,256)};lay(256,34);lay(90,34);lay(28,26);return c})();
let grainP=null;
// ---- arı
const beeS={b:RAW(BEE.body,6),w:RAW(BEE.wing,6),v:RAW(BEE.wing2,6)};
const bee={x:300,y:400,vx:0,vy:0,f:1,tilt:0,carry:null,mood:0};
function drawBee(x,y,k=.62,f=1,tilt=0,fly=1,g=1){if(g)glow(x,y,150*k,.8);cx.save();cx.translate(x,y);cx.scale(f,1);cx.rotate(tilt);const s=fly?Math.sin(T*(calm?14:62)):.6;dr(beeS.w,-2*k,-28*k,{k,sy:.55+.45*s,r:.05});dr(beeS.v,12*k,-30*k,{k,sy:.6+.4*Math.cos(T*(calm?14:62)),r:-.05});dr(beeS.b,0,0,{k});cx.restore()}
// ---- parçacıklar
let parts=[];
function burst(x,y,n=16,c='#ffd566',v=260){for(let i=0;i<n;i++){const a=rnd(0,6.28),s=rnd(.2,1)*v;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,l:rnd(.5,1.1),t:0,c,r:rnd(3,7),g:220})}}
function puff(x,y,c,r=20,vx=0,vy=-40,l=1.6){parts.push({x,y,vx,vy,l,t:0,c,r,g:0,sm:1})}
function stepParts(dt){for(const p of parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.g*dt;p.vx*=.985}if(parts.length>420)parts.splice(0,parts.length-420);parts=parts.filter(p=>p.t<p.l)}
function drawParts(){for(const p of parts){const q=1-p.t/p.l;cx.globalAlpha=p.sm?q*.4:q;cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.sm?p.r*(1.6-q*.6):p.r*q+1,0,7);cx.fill()}cx.globalAlpha=1}
// ---- ses
let AC=null,MG,FX,MU,buzzG,buzzO,muted=false,mus=null;
const SC=[0,1,4,5,7,8,10,12,13,16,17,19,20,22,24],hz=n=>146.83*2**(((SC[((n%15)+15)%15]??0)+(Math.floor(n/15)*24))/12);
function audio(){if(AC){AC.resume&&AC.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{AC=new A();MG=AC.createGain();MG.gain.value=muted?0:.8;const cp=AC.createDynamicsCompressor();MG.connect(cp);cp.connect(AC.destination);FX=AC.createGain();FX.gain.value=.7;FX.connect(MG);MU=AC.createGain();MU.gain.value=0;MU.connect(MG);
 const dl=AC.createDelay(1),fb=AC.createGain(),wet=AC.createGain();dl.delayTime.value=.31;fb.gain.value=.34;wet.gain.value=.28;MU.connect(dl);FX.connect(dl);dl.connect(fb);fb.connect(dl);dl.connect(wet);wet.connect(MG);
 buzzG=AC.createGain();buzzG.gain.value=0;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=300;buzzO=[0,1.1].map((d,q)=>{const o=AC.createOscillator(),g=AC.createGain();o.type=q?'sine':'triangle';o.frequency.value=124+d;g.gain.value=q?.7:.5;o.connect(g);g.connect(lp);o.start();return o});lp.connect(buzzG);buzzG.connect(MG);AC.resume&&AC.resume()}catch(e){AC=null}}
const bufs={};
function pluck(n,t=0,v=.5,out){if(!AC)return;const f=hz(n),key=n;let b=bufs[key];if(!b){const sr=AC.sampleRate,N=Math.floor(sr/f),L=Math.floor(sr*1.9);b=AC.createBuffer(1,L,sr);const d=b.getChannelData(0),r=new Float32Array(N);for(let i=0;i<N;i++)r[i]=Math.random()*2-1;let p=0;for(let i=0;i<L;i++){const a=r[p],q=(p+1)%N;d[i]=a*(1-i/L);r[p]=(a+r[q])*.4985;p=q}bufs[key]=b}const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=v;s.connect(g);g.connect(out||FX);s.start(AC.currentTime+t)}
function flute(n,t=0,len=.8,v=.12,out){if(!AC)return;const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain(),l=AC.createOscillator(),lg=AC.createGain(),s=AC.currentTime+t,f=hz(n)*2;o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;const g2=AC.createGain();g2.gain.value=.18;l.frequency.value=5.2;lg.gain.value=f*.009;l.connect(lg);lg.connect(o.frequency);o.connect(g);o2.connect(g2);g2.connect(g);g.connect(out||FX);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+.09);g.gain.setValueAtTime(v,s+Math.max(.1,len-.15));g.gain.linearRampToValueAtTime(0,s+len+.1);for(const q of[o,o2,l]){q.start(s);q.stop(s+len+.15)}}
let nb=null;const noise=()=>{if(!nb){nb=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=AC.createBufferSource();s.buffer=nb;s.loop=true;return s};
function drumS(t=0,hi=0,v=.6,out){if(!AC)return;const s=AC.currentTime+t,o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(hi?230:120,s);o.frequency.exponentialRampToValueAtTime(hi?150:52,s+.16);g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+(hi?.16:.42));o.connect(g);g.connect(out||FX);o.start(s);o.stop(s+.5);const n=noise(),ng=AC.createGain(),bf=AC.createBiquadFilter();bf.type='bandpass';bf.frequency.value=hi?2600:700;ng.gain.setValueAtTime(v*.3,s);ng.gain.exponentialRampToValueAtTime(.001,s+.07);n.connect(bf);bf.connect(ng);ng.connect(out||FX);n.start(s);n.stop(s+.1)}
function whoosh(v=.3,f0=400,f1=1800,len=.6){if(!AC)return;const s=AC.currentTime,n=noise(),g=AC.createGain(),b=AC.createBiquadFilter();b.type='bandpass';b.Q.value=1.2;b.frequency.setValueAtTime(f0,s);b.frequency.exponentialRampToValueAtTime(f1,s+len);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+len*.35);g.gain.linearRampToValueAtTime(0,s+len);n.connect(b);b.connect(g);g.connect(FX);n.start(s);n.stop(s+len)}
const thunder=()=>{whoosh(.8,900,60,1.5);drumS(.02,0,.9);drumS(.22,0,.5)};
let flyT=0,quiet=0;const good=()=>{quiet=T+4;[4,6,8,11].forEach((n,i)=>pluck(n,i*.08,.4))},bad=()=>{pluck(1,0,.4);pluck(0,.09,.4)},pick=()=>{pluck(9,0,.35);pluck(12,.07,.3)};
// ---- şarkılar: her bölümün kendi makamı, usulü, ezgisi ve çalgısı var
/* s: dizi, r: karar sesi (Hz), b: sekizlik süresi, d: usul (D düm, t tek), v: ezgi çalgısı, m: [derece,süre,...]; null = sus */
const HI=[0,1,4,5,7,8,10],HU=[0,2,3,5,7,9,10],NI=[0,2,3,5,7,8,11],RA=[0,2,4,5,7,9,10],KU=[0,1,3,5,7,8,10],PE=[0,3,5,7,10,12,15],SA=[0,1,4,5,6,9,10],n_=null;
const SONGS={
 bas:{r:147,s:RA,b:.23,d:'D.t.D.t.t',v:'kaval',m:[0,2,1,2,2,2,4,3, 5,2,4,2,2,2,1,3, 2,2,3,2,4,2,5,3, 4,2,2,2,1,2,0,3]},
 bahce:{r:196,s:RA,b:.21,d:'D.t.D.t.t',v:'lir',m:[4,2,4,2,5,2,4,1,3,2, 2,2,3,2,4,2,2,3, 1,2,2,2,3,2,1,1,0,2, 2,2,1,2,0,2,0,3]},
 0:{r:110,s:HI,b:.3,d:'D...t.D.t.',v:'boru',m:[0,4,1,2,2,4, 3,3,2,1,1,2,0,4, 4,4,5,2,4,2,3,2, 2,3,1,1,1,2,0,4]},
 1:{r:220,s:NI,b:.27,d:'D..t..',v:'can',m:[4,3,2,3,3,2,2,1,1,3, 0,3,2,3,4,6, 5,3,4,3,2,2,3,1,2,3, 1,3,-1,3,0,6]},
 2:{r:130,s:KU,b:.24,d:'D.tD.t.',v:'kaval',m:[0,3,1,2,0,2, 3,3,2,2,1,2, 4,3,5,2,4,2, 3,1,2,1,1,1,0,4]},
 3:{r:165,s:HI,b:.15,d:'D.tt.tD.t.t.',v:'zurna',m:[4,2,5,1,4,1,3,2,2,2,3,2,2,2, 1,2,2,1,1,1,0,2,1,2,2,4, 4,2,4,1,5,1,6,2,5,2,4,4, 3,1,2,1,3,1,2,1,1,2,0,6]},
 4:{r:174,s:HU,b:.33,d:'D.......t...',v:'lir',m:[4,3,3,1,2,4,n_,4, 2,3,1,1,0,4,n_,4, 0,2,2,2,4,4,5,4, 4,2,2,2,1,2,0,6]},
 5:{r:98,s:PE,b:.31,d:'D.D.t...',v:'boru',m:[0,4,2,4, 1,2,2,2,0,4, 3,4,4,2,3,2, 2,2,1,2,0,4]},
 6:{r:147,s:SA,b:.25,d:'D.t.t.D.t.',v:'can',m:[0,2,3,2,4,2,5,4, 4,2,3,2,2,2,1,4, 6,2,5,2,4,2,3,4, 2,2,1,2,0,6]},
 7:{r:146,s:HU,b:.36,d:'D.....',v:'kaval',m:[4,4,3,2, 2,3,1,1,0,2, 2,4,1,2, -1,2,0,4, 4,2,5,2,4,2, 2,2,1,1,0,3]},
 8:{r:196,s:RA,b:.18,d:'D.tD.tD.',v:'lir',m:[0,1,1,1,2,1,4,3,2,2, 5,3,4,3,2,2, 4,1,3,1,2,1,1,3,2,2, 1,3,0,5]},
 9:{r:123,s:HI,b:.2,d:'DtD.tDt.',v:'zurna',m:[0,1,0,1,1,2,2,4, 3,2,2,1,1,1,0,4, 4,2,3,2,4,2,5,2, 4,1,3,1,2,1,1,1,0,4]},
 10:{r:165,s:KU,b:.22,d:'D.tD.tt.',v:'kaval',m:[0,3,2,1,3,4, 4,3,3,1,2,4, 5,2,4,2,3,2,2,2, 1,3,2,1,0,4]},
 11:{r:131,s:NI,b:.29,d:'D..t.t',v:'lir',m:[0,2,2,1,4,3, 5,2,4,1,2,3, 3,2,2,1,1,3, 4,2,-1,1,0,3]},
 12:{r:196,s:RA,b:.2,d:'D.t.D.t.t',v:'hepsi',m:[0,2,2,2,4,2,5,3, 4,2,5,2,4,2,2,3, 6,2,5,2,4,2,5,3, 4,2,2,2,1,2,0,3]}};
let song=null,sP=null,sI=0,sT=0,sLen=0,lvl=0;
const sf=(S,d,o=0)=>{const n=S.s.length,k=((d%n)+n)%n;return S.r*2**((S.s[k]+12*Math.floor(d/n))/12+o)};
function tone(type,f,t,len,v,at,lpf,vib){const o=AC.createOscillator(),g=AC.createGain(),s=AC.currentTime+t;o.type=type;o.frequency.value=f;let out=o;if(lpf){const l=AC.createBiquadFilter();l.type='lowpass';l.frequency.value=lpf;o.connect(l);out=l}out.connect(g);g.connect(MU);g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v,s+at);if(vib){g.gain.setValueAtTime(v,s+Math.max(at,len*.7));g.gain.linearRampToValueAtTime(0,s+len);const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=5;lg.gain.value=f*.008;l.connect(lg);lg.connect(o.frequency);l.start(s+.15);l.stop(s+len+.1)}else g.gain.exponentialRampToValueAtTime(.0008,s+len);o.start(s);o.stop(s+len+.1)}
const VO={kaval:(f,t,l)=>{tone('triangle',f*2,t,l*1.02,.12,.07,0,1);tone('sine',f*4,t,l*.8,.018,.07,0,1)},boru:(f,t,l)=>{tone('sawtooth',f,t,l*1.05,.12,.12,520,1);tone('triangle',f*2,t,l,.05,.12,0,1)},zurna:(f,t,l)=>tone('square',f*2,t,l*.95,.045,.03,1500,1),can:(f,t,l)=>{tone('sine',f*2,t,1.6,.16,.005);tone('sine',f*5.4,t,.6,.03,.005)},lir:(f,t)=>string(f*2,t,.5),hepsi:(f,t,l)=>{VO.lir(f,t);VO.kaval(f,t,l)}};
const strB={};function string(f,t,v){const k=Math.round(f);let b=strB[k];if(!b){const sr=AC.sampleRate,N=Math.floor(sr/f),Q=Math.floor(sr*1.7);b=AC.createBuffer(1,Q,sr);const d=b.getChannelData(0),r=new Float32Array(N);for(let i=0;i<N;i++)r[i]=Math.random()*2-1;let p=0;for(let i=0;i<Q;i++){const a=r[p],q=(p+1)%N;d[i]=a*(1-i/Q);r[p]=(a+r[q])*.498;p=q}strB[k]=b}const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=v;s.connect(g);g.connect(MU);s.start(AC.currentTime+Math.max(0,t))}
function setSong(k){if(song===k)return;song=k;const S=SONGS[k];sP=null;if(!S)return;const ev={};let p=0;for(let i=0;i<S.m.length;i+=2){if(S.m[i]!=null)ev[p]=[S.m[i],S.m[i+1]];p+=S.m[i+1]}sP=ev;sLen=p;sI=0;if(AC)sT=AC.currentTime+.6}
const music=()=>{};
function stepMusic(dt){if(!AC)return;const want=!sP||muted?0:mode=='play'?(W&&W.quietSong?0:Math.hypot(bee.vx,bee.vy)<90||T<quiet?.42:.2):.62;lvl+=clamp(want-lvl,-dt*.6,dt*.6);MU.gain.setTargetAtTime(lvl,AC.currentTime,.1);if(!sP)return;const S=SONGS[song];if(sT<AC.currentTime-.5)sT=AC.currentTime+.05;while(sT<AC.currentTime+.22){const t=Math.max(0,sT-AC.currentTime),q=sI%sLen,e=sP[q],turn=Math.floor(sI/sLen),u=S.d[sI%S.d.length];if(e&&!(turn%4==3&&q<sLen/2))VO[S.v](sf(S,e[0]),t,e[1]*S.b);if(u=='D'){drumS(t,0,.26,MU);string(sf(S,0),t,.3)}else if(u=='t')drumS(t,1,.11,MU);if(turn%2==1&&sI%2==0)string(sf(S,[0,2,4,2][(sI/2)%4])*2,t,.13);sT+=S.b;sI++}}
// ---- girdi
const ptr={on:false,x:0,y:0,sx:0,sy:0,t:0};let keys={},onTap=null;
const world=(x,y)=>({x:x/VS+cam.x,y:y/VS+cam.y});
const cam={x:0,y:0,sh:0};
cv.addEventListener('pointerdown',e=>{audio();ptr.on=true;ptr.x=ptr.sx=e.offsetX;ptr.y=ptr.sy=e.offsetY;ptr.t=T;try{cv.setPointerCapture(e.pointerId)}catch(_){}
 if(mode=='tell'){nextLine();ptr.on=false;return}if(mode!='play'||!W)return;const p=world(ptr.x,ptr.y);W.seek=null;if(W.down&&W.down(p)===true)return;let b=null,bd=1e9;for(const h of hots()){const d=dist(p.x,p.y,h.x+(h.hx||0),h.y+(h.hy||0));if(d<Math.max(h.hr||70,34/VS)&&d<bd){b=h;bd=d}}if(b)W.seek=b});
cv.addEventListener('pointermove',e=>{if(!ptr.on)return;ptr.x=e.offsetX;ptr.y=e.offsetY;if(W&&W.seek&&dist(ptr.x,ptr.y,ptr.sx,ptr.sy)>26)W.seek=null});
const up=()=>{if(ptr.on&&W&&W.up&&mode=='play')W.up(T-ptr.t);ptr.on=false};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('button,a')&&(e.key==' '||e.key=='Enter'))return;const k=e.key.length==1?e.key.toLowerCase():e.key;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(k))e.preventDefault();if(keys[k])return;keys[k]=T||.001;audio();if(k==' '||k=='Enter'){if(mode=='tell')nextLine();else if(mode=='play'&&W){if(W.down&&W.down({x:bee.x,y:bee.y})===true)return;let b=null,bd=1e9;for(const h of hots()){const d=dist(bee.x,bee.y,h.x+(h.hx||0),h.y+(h.hy||0));if(d<bd&&d<(h.hr||70)+130){b=h;bd=d}}if(b)W.seek=b}}});
addEventListener('keyup',e=>{const k=e.key.length==1?e.key.toLowerCase():e.key;if((k==' '||k=='Enter')&&W&&W.up&&mode=='play')W.up(T-(keys[k]||T));delete keys[k]});
addEventListener('blur',()=>{keys={};ptr.on=false});
const hots=()=>W?W.e.filter(e=>e.act&&!e.off&&(!e.when||e.when())):[];
// ---- telefonda yuvarlak kumanda ve dokunma düğmesi
const joy={x:0,y:0,m:0,id:null,on:false};let touchUI=matchMedia('(pointer:coarse)').matches,actT=0;
const near=()=>{let b=null,bd=1e9;for(const h of hots()){const d=dist(bee.x,bee.y,h.x+(h.hx||0),h.y+(h.hy||0));if(d<bd&&d<(h.hr||70)+150){b=h;bd=d}}return b};
function doAct(){if(mode=='tell'){nextLine();return}if(mode!='play'||!W)return;if(W.down&&W.down({x:bee.x,y:bee.y})===true)return;const b=near();if(b)W.seek=b}
{const J0=$('joy'),K0=$('knob'),A0=$('act');const mv=e=>{const q=J0.getBoundingClientRect(),R=q.width/2-14;let x=e.clientX-q.left-q.width/2,y=e.clientY-q.top-q.height/2;const d=Math.hypot(x,y)||1,m=Math.min(1,d/R);x/=d;y/=d;joy.m=m<.14?0:m;joy.x=x;joy.y=y;K0.style.transform=`translate(${x*m*R}px,${y*m*R}px)`};const off=e=>{if(joy.id!==e.pointerId)return;joy.id=null;joy.m=0;K0.style.transform=''};
J0.addEventListener('pointerdown',e=>{e.preventDefault();audio();joy.id=e.pointerId;try{J0.setPointerCapture(e.pointerId)}catch(_){}if(W)W.seek=null;mv(e)});J0.addEventListener('pointermove',e=>{if(joy.id===e.pointerId)mv(e)});J0.addEventListener('pointerup',off);J0.addEventListener('pointercancel',off);
A0.addEventListener('pointerdown',e=>{e.preventDefault();audio();actT=T||.001;keys.act=1;doAct()});const au=()=>{if(!keys.act)return;delete keys.act;if(mode=='play'&&W&&W.up)W.up(T-actT)};A0.addEventListener('pointerup',au);A0.addEventListener('pointercancel',au);A0.addEventListener('pointerleave',au)}
addEventListener('pointerdown',e=>{if(e.pointerType=='touch')touchUI=true;else if(e.pointerType=='mouse')touchUI=false},true);
let uiS='';function syncUI(){const p=mode=='play'&&touchUI,n=p&&(!!near()||W.press&&W.press()),k=p+'|'+n;if(k!=uiS){uiS=k;$('joy').hidden=!p;$('act').hidden=!p;$('act').classList.toggle('hot',!!n);document.body.classList.toggle('pad',p)}}
// ---- durum: sahne (play), anı (tell), kart
let W=null,mode='idle',fade=1,fadeTo=1,tl=null,plate=null,clocks=[];
const live=v=>new Promise(r=>r(v));
const guard=p=>{const id=run;return new Promise(r=>p.then(v=>{if(id===run)r(v)}))};
const wait=s=>guard(new Promise(r=>clocks.push({t:s,r})));
const dark=async(on,s=.45)=>{fadeTo=on?1:0;await wait(s)};
function say(t){const g=$('goal');g.textContent=t||'';g.hidden=!t}
let toastT=0;function toast(t,s=4.5){$('sub').hidden=false;$('sub').classList.add('toast');$('subt').textContent=t;$('cont').hidden=true;toastT=s}
function hideSub(){$('sub').hidden=true;toastT=0}
function gauge(label,v){const b=$('bar');if(W&&W.fin)label=null;if(label==null){b.hidden=true;return}b.hidden=false;$('barl').textContent=label;$('barf').style.width=clamp(v,0,100)+'%'}
// anı levhası: {p:palet,o:süs,it:[[resim,x,y,{en,dl,bob,gl}]],t:yazı,fx}
const slabs={};
function slabS(p,o='spiral'){const k=p+o;if(slabs[k])return slabs[k];const q=PAL[p],b={spiral:y=>spiral(y,q.md,4,18),loz:y=>loz(y,q.md,q.bg,20,22),guil:y=>guil(y,q.md,5,18)}[o];return slabs[k]=raster(`<rect width="1000" height="1000" fill="${q.bg}"/><g fill="none" stroke="${q.dk}" stroke-width="3" opacity=".45"><path d="M0 220 L70 245 L104 300 L170 306M1000 610 L930 630 L890 690 L820 694M700 60 L690 110 L722 150"/></g><rect width="1000" height="62" fill="${q.dk}"/><rect y="938" width="1000" height="62" fill="${q.dk}"/>${b(o=='spiral'?38:31)}${b(o=='spiral'?976:969)}<path d="M0 68h1000M0 932h1000" stroke="${q.dk}" stroke-width="4"/>`,0)}
const IT=(f,x,y,k=1,p='clay',o={})=>({s:f.raw?RAW(f.raw):F(f,p,k,o.c),x,y,...o});
let view='idle';const snap=document.createElement('canvas');let snT=-9,snD=.8;
function xfade(d=.8){if(!cv.width)return;snap.width=cv.width;snap.height=cv.height;snap.getContext('2d').drawImage(cv,0,0);snT=T;snD=calm?.35:d}
const readT=t=>2.1+t.length*.064;
async function tell(list){const pm=mode,pw=$('goal').hidden;mode='tell';joy.m=0;hideSub();$('goal').hidden=true;$('hint').hidden=true;$('solve').hidden=true;$('bar').style.visibility='hidden';ptr.on=false;$('skip').hidden=list.length<2;tell.skip=false;const mk0=list.map(()=>null),build=i=>{if(i<list.length&&!mk0[i]){list[i].seen=1;const q=list[i]();q.b=slabS(q.p,q.o);mk0[i]=q}return mk0[i]};
 for(let i=0;i<list.length;i++){if(tell.skip){list[i].seen=1;continue}const q=build(i);await guard(ready());xfade(i?.9:.8);plate={...q,t0:T,a:0,n:i};view='plate';$('sub').hidden=false;$('sub').classList.remove('toast');$('cont').hidden=false;const s=$('subt');s.textContent=q.t;s.style.animation='none';void s.offsetWidth;s.style.animation='';const br=$('cont');br.style.animation='none';void br.offsetWidth;br.style.animation=`rd ${readT(q.t)}s linear forwards`;const id=run;build(i+1);await guard(new Promise(r=>{tl=r;const me=plate;clocks.push({t:readT(q.t),r(){if(id===run&&tl===r&&plate===me){tl=null;r()}}})}))}
 $('skip').hidden=true;hideSub();$('bar').style.visibility='';mode=pm;$('goal').hidden=pw;ptr.on=false;if(W&&pm=='play'){xfade();view='world';W.seek=null;$('hint').hidden=false}}
function nextLine(){if(!tl||!plate||T-plate.t0<.4)return;const r=tl;tl=null;r()}
function drawPlate(){const g=cx;g.setTransform(DPR,0,0,DPR,0,0);const q=PAL[plate.p];g.fillStyle='#17100c';g.fillRect(0,0,CW,CH);const port=CH>CW,bot=$('sub').offsetHeight+18,top=port?64:10,s=Math.min(CW*(port?.97:.9),CH-bot-top,900),x=(CW-s)/2,y=port?top+Math.max(0,(CH-bot-top-s)*.45):top,t=T-plate.t0;
 g.globalAlpha=.32;glow(CW/2,y+s/2,s*.95);g.globalAlpha=1;g.save();g.translate(x+s/2,y+s/2);const z=calm?1:1.015+.03*Math.min(t,12)/12;g.beginPath();g.rect(-s/2,-s/2,s,s);g.clip();g.scale(s/1000*z,s/1000*z);g.translate(-500,-500);dr(plate.b,0,0);
 for(const i of plate.it){const u=ez((t-(i.dl||.1))/.9);if(u<=0)continue;let dx=0,dy=0,k=1;if(!calm){if(i.en=='L')dx=-(1-u)*260;if(i.en=='R')dx=(1-u)*260;if(i.en=='U')dy=-(1-u)*300;if(i.en=='D')dy=(1-u)*260;if(i.en=='pop')k=.4+.6*u;if(i.bob)dy+=Math.sin(t*1.6+(i.x||0))*i.bob;if(i.sh)dx+=Math.sin(t*34)*i.sh*(t<2.2?1:0)}if(i.gl)glow(i.x+dx,i.y+dy+(i.gy||0),i.gl,(.7+.3*Math.sin(t*2.2))*u);if(i.bee){drawBee(i.x+dx,i.y+dy+Math.sin(t*3)*8,i.k||.8,i.f||1,i.r||0,1);continue}dr(i.s,i.x+dx,i.y+dy,{k,a:u,r:i.r?i.r:i.sw?Math.sin(t*1.3+i.x)*i.sw:0})}
 if(plate.fx)plate.fx(g,t);drawParts();g.restore();g.globalAlpha=1;grainAll()}
const fxRain=(c='#cfd9f5')=>(g,t)=>{g.strokeStyle=c;g.globalAlpha=.5;g.lineWidth=4;g.beginPath();for(let i=0;i<60;i++){const x=(i*137)%1000,y=((i*271+t*900)%900)+60;g.moveTo(x,y);g.lineTo(x-10,y+36)}g.stroke();g.globalAlpha=1};
const fxSpark=(g,t)=>{g.fillStyle='#ffd566';for(let i=0;i<22;i++){const x=(i*173+Math.sin(t+i)*30)%1000,y=930-((i*91+t*60)%860);g.globalAlpha=.25+.35*Math.sin(t*2+i)**2;g.beginPath();g.arc(x,y,3+i%4,0,7);g.fill()}g.globalAlpha=1};
const fxSmoke=(c)=>(g,t)=>{g.fillStyle=c;for(let i=0;i<16;i++){const u=((i*.13+t*.09)%1);g.globalAlpha=.16*(1-u);g.beginPath();g.arc(500+Math.sin(i*2.4+t*.4)*430,930-u*900,60+u*120,0,7);g.fill()}g.globalAlpha=1};
function grainAll(){if(!grainP)grainP=cx.createPattern(grain,'repeat');cx.setTransform(DPR,0,0,DPR,0,0);cx.fillStyle=grainP;cx.globalAlpha=.55;cx.fillRect(0,0,CW,CH);cx.globalAlpha=1}
// ---- sahne
/* tanım: {w,sky:[üst,alt],back(),front(),e:[varlık],goal,hint,solve,bee:[x,y],up(dt),dark} */
const camY=()=>VH>900?-(VH-900)*(touchUI?.34:.5):clamp(bee.y-VH*.5,0,900-VH);
async function play(mk){const id=run,d=mk();await guard(ready());xfade();d.w=d.w||2000;d.e=d.e||[];d.t=0;d.idle=0;W=d;fit();view='world';bee.x=d.bee?d.bee[0]:200;bee.y=d.bee?d.bee[1]:400;bee.vx=260;bee.vy=0;bee.carry=d.carry||null;bee.lock=!!d.lock;bee.hide=!!d.hideBee;parts=[];cam.x=clamp(bee.x-VW/2,0,Math.max(0,d.w-VW));cam.y=camY();cam.sh=0;mode='play';ptr.on=false;joy.m=joy.id!=null?joy.m:0;say(d.goal);$('hint').hidden=false;hintN=0;const p=guard(new Promise(r=>d.done=r));if(d.start)d.start();const v=await p;d.fin=1;say('');gauge(null);$('hint').hidden=true;$('solve').hidden=true;await wait(.35);mode='idle';return v}
let hintN=0;
function hint(){if(mode!='play'||!W)return;W.idle=0;hintN++;W.show=T+6;const h=typeof W.hint=='function'?W.hint():W.hint;if(hintN>=2&&W.solve){$('solve').hidden=false}toast(h||'Parlayan yere uç.',6)}
const quake=(n=14)=>{if(!calm)cam.sh=Math.max(cam.sh,n)};
function stepPlay(dt){const w=W;w.t+=dt;w.idle+=dt;if(w.idle>38&&!w.show){w.show=T+5}
 const kx=(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),ky=(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0);
 if(!bee.lock){let tx=null,ty=null;if(kx||ky){w.seek=null;tx=bee.x+kx*260;ty=bee.y+ky*260}else if(w.seek){tx=w.seek.x+(w.seek.hx||0);ty=w.seek.y+(w.seek.hy||0)}else if(joy.m){const sp=(w.speed||860)*joy.m,k=w.orbit&&w.orbit();if(k&&dist(bee.x,bee.y,k[0],k[1])<215){tx=k[0]+joy.x*112;ty=k[1]+joy.y*112}else{tx=bee.x+joy.x*sp/4.2;ty=bee.y+joy.y*sp/4.2}}else if(ptr.on&&!touchUI&&T-ptr.t>.05){const p=world(ptr.x,ptr.y);tx=p.x;ty=p.y;if(p.x!=null&&dist(ptr.x,ptr.y,CW/2,CH/2)>CW*.36)tx+=(ptr.x-CW/2)/VS*.5}
  let ax=0,ay=0;if(tx!=null){const dx=tx-bee.x,dy=ty-bee.y,d=Math.hypot(dx,dy)||1,sp=Math.min(w.speed||860,d*4.2);ax=(dx/d*sp-bee.vx)*7;ay=(dy/d*sp-bee.vy)*7}else{ax=-bee.vx*5;ay=-bee.vy*5}
  bee.vx+=ax*dt;bee.vy+=ay*dt;bee.x=clamp(bee.x+bee.vx*dt,50,w.w-50);bee.y=clamp(bee.y+bee.vy*dt,w.top||60,w.floor||800);if(w.move)w.move(dt);
  if(w.seek&&dist(bee.x,bee.y,w.seek.x+(w.seek.hx||0),w.seek.y+(w.seek.hy||0))<Math.max(26,(w.seek.hr||70)*.45)){const h=w.seek;w.seek=null;if(!h.off&&(!h.when||h.when())){w.idle=0;h.act(h)}}}
 if(Math.abs(bee.vx)>40)bee.f=bee.vx>0?1:-1;bee.tilt=lerp(bee.tilt,clamp(bee.vy/1500,-.4,.4)*1,.12);
 if(w.up2)w.up2(dt);const ty=camY(),txx=clamp((w.camx!=null?w.camx:bee.x+bee.vx*.16)-VW/2,0,Math.max(0,w.w-VW)),q=1-Math.exp(-dt*4.5);cam.x=lerp(cam.x,txx,q);cam.y=lerp(cam.y,ty,q);cam.sh*=.9;
 if(Math.random()<dt*9&&Math.hypot(bee.vx,bee.vy)>160&&!bee.hide)parts.push({x:bee.x-bee.f*40,y:bee.y+10,vx:0,vy:20,l:.9,t:0,c:'#ffd566',r:3.4,g:30})}
const paths={};const pth=d=>paths[d]||(paths[d]=new Path2D(d));
// dağ sırası: [x,genişlik,yükseklik]
function hills(list,c,c2,par,base=770){cx.save();cx.translate(cam.x*(1-par),0);for(const[x,w,h]of list){const k=x+'|'+w+'|'+h+base;if(!paths[k]){paths[k]=[new Path2D(`M${x} ${base} Q${x+w*.2} ${base-h*.5} ${x+w*.42} ${base-h} Q${x+w*.5} ${base-h*1.08} ${x+w*.58} ${base-h*.9} Q${x+w*.78} ${base-h*.4} ${x+w} ${base}Z`),new Path2D(`M${x+w*.5} ${base-h*1.02} Q${x+w*.56} ${base-h*.98} ${x+w*.6} ${base-h*.86} Q${x+w*.78} ${base-h*.4} ${x+w} ${base} L${x+w*.62} ${base} Q${x+w*.6} ${base-h*.6} ${x+w*.5} ${base-h*1.02}Z`)]}cx.fillStyle=c;cx.fill(paths[k][0]);cx.fillStyle=c2;cx.fill(paths[k][1])}cx.restore()}
const box=(x,y,w,h,c)=>{if(y+h>=890)h+=1600;if(y<=0){y-=1200;h+=1200}cx.fillStyle=c;cx.fillRect(x,y,w,h)};
const ground=(y,c,c2)=>{box(cam.x-60,y,VW+120,960-y,c);if(c2)box(cam.x-60,y,VW+120,7,c2)};
const line=(pts,c,w,dash,a=1)=>{cx.save();cx.globalAlpha*=a;cx.strokeStyle=c;cx.lineWidth=w;cx.lineCap='round';cx.lineJoin='round';if(dash)cx.setLineDash(dash);cx.beginPath();pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke();cx.restore()};
const ring=(x,y,r,c,w=5,a=1)=>{cx.save();cx.globalAlpha*=clamp(a,0,1);cx.strokeStyle=c;cx.lineWidth=w;cx.beginPath();cx.arc(x,y,Math.max(0,r),0,7);cx.stroke();cx.restore()};
const disc=(x,y,r,c,a=1,ry)=>{cx.save();cx.globalAlpha*=clamp(a,0,1);cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,Math.max(0,r),Math.max(0,ry??r),0,0,7);cx.fill();cx.restore()};
const waves=(y,c,n=4,g=28)=>{cx.strokeStyle=c;cx.lineWidth=4;for(let r=0;r<n;r++){const o=(r%2*40+T*(18+r*6))%80;cx.beginPath();for(let x=Math.floor((cam.x-160)/80)*80+o;x<cam.x+VW+100;x+=80){cx.moveTo(x,y+r*g);cx.quadraticCurveTo(x+20,y+r*g-16,x+40,y+r*g);cx.quadraticCurveTo(x+60,y+r*g+16,x+80,y+r*g)}cx.stroke()}};
const rainW=(n,c='#b9c8ee')=>{if(n<=0)return;cx.save();cx.strokeStyle=c;cx.globalAlpha=.55;cx.lineWidth=3;cx.beginPath();for(let i=0;i<n;i++){const h=((Math.sin(i*12.9898)*43758.5453)%1+1)%1,h2=((Math.sin(i*78.233)*24634.63)%1+1)%1,x=cam.x+((h*VW-T*130)%VW+VW)%VW,y=cam.y+((h2*(VH+60)+T*(1000+h*400))%(VH+60))-40;cx.moveTo(x,y);cx.lineTo(x-9,y+36)}cx.stroke();cx.restore()};
const starsW=(par=.12,h=430)=>{cx.fillStyle='#f4ecd0';for(let i=0;i<70;i++){const x=cam.x+((((Math.sin(i*12.9898)*43758.5453)%1+1)%1*(VW+40)-cam.x*par)%(VW+40)+VW+40)%(VW+40)-20,y=cam.y+((Math.sin(i*78.233)*24634.63)%1+1)%1*(h-cam.y),r=2+(i%4);cx.globalAlpha=.45+.45*Math.sin(T*1.3+i)**2;cx.fillRect(x-r/2,y-r*1.6,r,r*3.2);cx.fillRect(x-r*1.6,y-r/2,r*3.2,r)}cx.globalAlpha=1};
let dkC=null;
function drawPlay(){const g=cx,w=W;g.setTransform(DPR,0,0,DPR,0,0);const s=g.createLinearGradient(0,0,0,CH);s.addColorStop(0,w.sky[0]);s.addColorStop(1,w.sky[1]);g.fillStyle=s;g.fillRect(0,0,CW,CH);const sx=cam.sh?rnd(-1,1)*cam.sh:0,sy=cam.sh?rnd(-1,1)*cam.sh:0;g.setTransform(DPR*VS,0,0,DPR*VS,DPR*VS*(-cam.x+sx),DPR*VS*(-cam.y+sy));
 if(w.back)w.back();const E=w.e.filter(e=>!e.gone).sort((a,b)=>(a.z||0)-(b.z||0)),show=w.show&&T<w.show;if(w.show&&T>=w.show)w.show=0;
 let bd=false;const B=()=>{bd=true;if(bee.hide)return;if(bee.carry)dr(bee.carry,bee.x,bee.y+62+Math.sin(T*5)*3,{k:bee.ck||.7});drawBee(bee.x,bee.y+Math.sin(T*4.2)*5,.6,bee.f,bee.tilt)};
 for(const e of E){if(!bd&&(e.z||0)>50)B();if(e.x+900<cam.x||e.x-900>cam.x+VW)continue;const hot=e.act&&!e.off&&(!e.when||e.when());if(hot&&!e.quiet)glow(e.x+(e.hx||0),e.y+(e.hy||0),(e.hr||70)*(show?2:1.35),(show?1:.42)*(.7+.3*Math.sin(T*3+e.x)));if(e.draw)e.draw(e);if(e.s)dr(e.s,e.x+(e.sh?Math.sin(T*50)*e.sh:0),e.y+(e.bob?Math.sin(T*1.7+e.x)*e.bob:0),e);if(e.sh){e.sh*=.93;if(e.sh<.4)e.sh=0}}
 if(!bd)B();if(w.front)w.front();drawParts();
 if(w.dark){if(!dkC)dkC=document.createElement('canvas');const q=.5,cw=Math.ceil(CW*q),ch=Math.ceil(CH*q);if(dkC.width!=cw||dkC.height!=ch){dkC.width=cw;dkC.height=ch}const h=dkC.getContext('2d');h.globalCompositeOperation='source-over';h.clearRect(0,0,cw,ch);h.fillStyle=`rgba(6,12,14,${w.dark})`;h.fillRect(0,0,cw,ch);h.globalCompositeOperation='destination-out';for(const[lx,ly,lr,la=1]of w.lights()){const x=(lx-cam.x)*VS*q,y=(ly-cam.y)*VS*q,r=lr*VS*q;if(x+r<0||x-r>cw)continue;const gr=h.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(0,0,0,${la})`);gr.addColorStop(.55,`rgba(0,0,0,${la*.7})`);gr.addColorStop(1,'rgba(0,0,0,0)');h.fillStyle=gr;h.fillRect(x-r,y-r,r*2,r*2)}g.setTransform(DPR,0,0,DPR,0,0);g.drawImage(dkC,0,0,CW,CH);g.setTransform(DPR*VS,0,0,DPR*VS,DPR*VS*-cam.x,DPR*VS*-cam.y)}
 if(w.over)w.over();grainAll()}
// ---- döngü
let last=0,hid=false;
function step(dt){T+=dt;for(const c of clocks)c.t-=dt;const dn=clocks.filter(c=>c.t<=0);clocks=clocks.filter(c=>c.t>0);dn.forEach(c=>c.r());fade+=clamp(fadeTo-fade,-dt*2.6,dt*2.6);if(toastT>0&&mode!='tell'){toastT-=dt;if(toastT<=0)hideSub()}
 if(mode=='play'&&W)stepPlay(dt);stepParts(dt);stepMusic(dt);if(AC&&buzzG){const sp=mode=='play'&&!bee.hide&&!bee.lock?Math.hypot(bee.vx,bee.vy):0;flyT=sp>120?flyT+dt:0;const on=sp>120&&T>quiet&&flyT%5<3.2,v=on?Math.min(1,sp/700)*.03*(.7+.3*Math.sin(T*2.1)):0;buzzG.gain.setTargetAtTime(v,AC.currentTime,on?.25:.12);buzzO.forEach((o,i)=>o.frequency.setTargetAtTime(122+i*1.1+sp*.03,AC.currentTime,.2))}}
function draw(){if(view=='plate'&&plate)drawPlate();else if(view=='world'&&W&&W.sky)drawPlay();else{cx.setTransform(DPR,0,0,DPR,0,0);cx.fillStyle='#17100c';cx.fillRect(0,0,CW,CH);if(idleDraw)idleDraw()}
 const u=(T-snT)/snD;if(u<1&&u>=0&&snap.width){cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1-u*u*(3-2*u);cx.drawImage(snap,0,0,cv.width,cv.height);cx.globalAlpha=1}syncUI()}
let idleDraw=null;
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1000||0);last=t;if(document.hidden)return;step(dt);draw()}
document.addEventListener('visibilitychange',()=>{if(AC)document.hidden?AC.suspend():AC.resume()});
new ResizeObserver(size).observe(cv);

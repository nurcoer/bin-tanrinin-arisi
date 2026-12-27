"use strict";
// ---- yardımcılar: her şekil {s:silüet, i:oyma çizgi}
const R=(seed=>()=>(seed=(seed*16807)%2147483647)/2147483647)(77);
const P=(d,x='')=>`<path d="${d}" fill="currentColor" ${x}/>`;
const L=(d,w=4,x='')=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const C=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`;
const O=(x,y,r,w=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="currentColor" stroke-width="${w}"/>`;
const G=(t,...f)=>({s:`<g transform="${t}">${f.map(a=>a.s).join('')}</g>`,c:f.some(a=>a.c)?`<g transform="${t}">${f.map(a=>a.c||'').join('')}</g>`:'',i:`<g transform="${t}">${f.map(a=>a.i||'').join('')}</g>`});
const at=(x,y,k,...f)=>G(`translate(${x} ${y}) scale(${Array.isArray(k)?k.join(' '):k})`,...f);
const rot=(a,...f)=>G(`rotate(${a})`,...f);
const J=(...f)=>({s:f.map(a=>a.s).join(''),c:f.map(a=>a.c||'').join(''),i:f.map(a=>a.i||'').join('')});
// kabartma: koyu gölge, açık kenar, gövde, oyma
const rel=(f,p,d=5)=>`<g color="${p.dk}" opacity=".85" transform="translate(${d} ${d*1.1})">${f.s}</g><g color="${p.lt}" transform="translate(${-d*.45} ${-d*.5})">${f.s}</g><g color="${p.md}">${f.s}</g>${f.c||''}<g color="${p.ln||p.dk}">${f.i}</g>`;
const flat=(f,c,l)=>`<g color="${c}">${f.s}</g><g color="${l}">${f.i}</g>`;

// ---- insan figürü (ayak y=0, boy ~240, sağa bakar). Renkler: k ten, g giysi, t süs, h başlık, r saç/sakal, d pelerin
function man(o={}){
 const {hat='cone',beard=1,robe=0,sit=0,bend=0,a=[[34,-108],[58,-124]],b=[[-34,-108],[-24,-84]],child=0,eye=1,stride=1,col=0,pat='',ek=[]}=o;
 const N=()=>({s:'',c:'',i:''}),lo=N(),up=N(),hd=N(),bk=N(),K0=col||{};
 const F1=(t,d,q)=>{t.s+=P(d);if(col&&q)t.c+=`<path d="${d}" fill="${q}"/>`},S1=(t,d,w,q)=>{t.s+=L(d,w);if(col&&q)t.c+=`<path d="${d}" fill="none" stroke="${q}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`},C1=(t,x,y,r,q)=>{t.s+=C(x,y,r);if(col&&q)t.c+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${q}"/>`};
 const cd=(t,h)=>{if(col)t.c+=h},{k,g,t:tr,h:hc,r:hr,d:cl}=K0,dy=sit?34:0;
 const SH='M-9 -13 L5 -13 L16 -7 Q26 -5 27 -17 Q36 -8 28 -1 Q24 1 18 0 L-9 0Z',shoe=(x,y)=>{lo.s+=`<g transform="translate(${x} ${y})">${P(SH)}</g>`;cd(lo,`<path d="${SH}" transform="translate(${x} ${y})" fill="${tr}"/>`)};
 let skirt='';
 if(sit){if(robe){skirt='M-20 -62 L24 -62 Q56 -62 56 -46 L60 -6 L30 -6 L22 -26 L-20 -26Z';F1(lo,skirt,g)}else{S1(lo,'M0 -52 L42 -52 L44 -8',17,k);F1(lo,'M-18 -62 L30 -62 L34 -42 L-18 -42Z',g);shoe(30,0)}shoe(44,0);if(robe)lo.i+=L('M36 -54 L48 -8 M46 -52 L55 -8',2)}
 else if(robe){shoe(-8,0);shoe(12,0);skirt='M-19 -94 L19 -94 Q26 -50 32 -7 L-30 -7 Q-26 -50 -19 -94Z';F1(lo,skirt,g);cd(lo,`<path d="M-30 -7 L32 -7 L30 -20 L-29 -20Z" fill="${tr}"/>`);if(!pat)for(const x of[-16,-6,4,14])lo.i+=L(`M${x*.7} -84 Q${x} -50 ${x*1.5} -22`,2);lo.i+=L('M-29 -20 L30 -20',2.5)}
 else{const w=stride;S1(lo,`M-7 -56 L${-13*w} -30 L${-20*w} -6`,14,k);S1(lo,`M10 -56 L${19*w} -31 L${22*w} -6`,14,k);shoe(-20*w,0);shoe(22*w,0);skirt='M-19 -94 L19 -94 L29 -48 Q4 -42 -22 -46Z';F1(lo,skirt,g);cd(lo,`<path d="M-22 -46 Q4 -42 29 -48 L27 -57 Q4 -51 -21 -55Z" fill="${tr}"/>`);lo.i+=L('M-20 -55 Q4 -51 27 -57',2.2);if(!pat)lo.i+=L('M8 -88 L14 -58 M-4 -88 L-3 -56',2)}
 if(col&&!sit){const y1=robe?-26:-60,put=(x,y,h)=>`<g transform="translate(${x} ${y})">${h}</g>`,ws=y=>robe?18+(-94-y)*-.13:19;let q='';
  if(pat=='pul')for(let y=-84,r=0;y<y1;y+=11,r++)for(let x=-ws(y)+5+(r%2)*6;x<ws(y)-3;x+=12)lo.i+=L(`M${x-6} ${y} q6 9 12 0`,2);
  if(pat=='benek')for(let y=-82,r=0;y<y1+6;y+=11,r++)for(let x=-ws(y)+6+(r%2)*5;x<ws(y);x+=11)q+=put(x,y,`<circle r="3.4" fill="${tr}"/><circle r="1.4" fill="${g}"/>`);
  if(pat=='yildiz')for(let y=-78,r=0;y<y1;y+=17,r++)for(let x=-ws(y)+8+(r%2)*8;x<ws(y)-2;x+=17)q+=put(x,y,`<path d="M0 -5L1.500 -1.500L5 0L1.500 1.500L0 5L-1.500 1.500L-5 0L-1.500 -1.500Z" fill="${tr}"/>`);
  if(pat=='simsek')q+=[-10,4,17].map(x=>put(x,-72,`<path d="M4 -13L-6 1L0 1L-5 13L7 -3L1 -3Z" fill="${tr}"/>`)).join('');
  if(pat=='zikzak')for(let y=-80;y<y1;y+=15){let d=`M${-ws(y)} ${y}`;for(let x=-ws(y);x<ws(y)-6;x+=10)d+=' l5 6 l5 -6';q+=`<path d="${d}" fill="none" stroke="${tr}" stroke-width="3"/>`}
  if(pat=='serit')q+=[-12,0,12].map(x=>`<path d="M${x*.8} -90 L${x*(robe?1.8:1.3)} ${robe?-22:-58}" stroke="${tr}" stroke-width="4"/>`).join('');lo.c+=q}
 // arkadaki ekler
 if(cl)F1(bk,'M-22 -142 Q-52 -110 -46 -20 L-20 -30 L-14 -130Z',cl);
 if(ek.includes('kanat')){for(const[r,q]of[[0,'#e9a15c'],[1,'#f6d9a4'],[2,'#c8573d']])F1(bk,`M-14 ${-128+r*5} Q${-60+r*8} ${-204+r*22} ${-104+r*18} ${-196+r*34} Q${-84+r*10} ${-150+r*18} ${-60+r*8} ${-112+r*10} Q-34 ${-96+r*4} -14 ${-110+r*4}Z`,q);bk.i+=L('M-96 -190 L-40 -126 M-84 -164 L-36 -116 M-68 -138 L-32 -108',2.5)}
 if(ek.includes('yay')){S1(bk,'M-18 -178 Q-74 -128 -30 -58',6,'#8a4a20');bk.i+=L('M-18 -178 L-30 -58',2);S1(bk,'M-34 -84 L-8 -172',5,'#d9b26a');F1(bk,'M-6 -188 L-18 -168 L2 -166Z','#e8e0d0')}
 if(ek.includes('su'))for(const[x,q]of[[-1,'#6fb9c9'],[1,'#8fd3dd']]){S1(bk,`M${x*20} -136 Q${x*60} -150 ${x*56} -108 Q${x*44} -70 ${x*64} -40 Q${x*70} -18 ${x*58} -4`,9,q);F1(bk,`M${x*62} -66 q${x*12} -9 ${x*22} 0 l${x*8} -7 l0 14 l${x*-8} -7 q${x*-10} 9 ${x*-22} 0Z`,'#f0c25a')}
 // üst gövde
 const tor='M-29 -138 Q0 -148 30 -138 Q26 -112 19 -88 L-19 -88 Q-25 -112 -29 -138Z';F1(up,tor,K0.top===0?k:g);if(K0.top===0)cd(up,`<path d="M-26 -138 L-8 -143 L22 -88 L4 -88Z" fill="${g}"/>`);
 cd(up,`<path d="M-20 -97 L20 -97 L19 -86 L-19 -86Z" fill="${tr}"/><path d="M-15 -141 Q2 -126 19 -141" fill="none" stroke="${tr}" stroke-width="6"/>`);up.i+=L('M-19 -97 L19 -97 M-19 -86 L19 -86',2.2)+L('M-14 -141 Q2 -126 18 -141',2.2);
 if(ek.includes('kolye'))cd(up,[-12,-4,4,12].map(x=>`<path d="M${x-3} ${-128+Math.abs(x)*-.3} l6 0 l-3 10Z" fill="#fff4d8"/>`).join(''));
 if(ek.includes('ip')){S1(up,'M-24 -138 L16 -92',8,'#e3bd80');up.i+=L('M-18 -134 l6 -2 M-8 -124 l6 -2 M2 -113 l6 -2 M10 -103 l6 -2',2)}
 if(ek.includes('kilic')){S1(up,'M-14 -92 L-40 -58',6,'#d8dde6');S1(up,'M-22 -92 L-8 -82',5,'#c98a3c')}
 const arm=(sx,[e,h])=>{const d=`M${sx} -131 L${e[0]} ${e[1]} L${h[0]} ${h[1]}`;S1(up,d,12,k);if(K0.kol)cd(up,`<path d="M${sx} -131 L${(sx+e[0])/2} ${(-131+e[1])/2}" stroke="${g}" stroke-width="14" stroke-linecap="round"/>`);C1(up,h[0],h[1],8,k)};arm(-23,b);arm(24,a);
 const wx=a[1][0]-(a[1][0]-a[0][0])*.28,wy=a[1][1]-(a[1][1]-a[0][1])*.28;up.i+=L(`M${wx-4} ${wy-6} l8 12`,2.5);
 // baş
 if(hr&&(robe||ek.includes('sac'))&&hat!='duvak'&&hat!='ortu')F1(hd,'M-14 -190 Q-38 -160 -30 -100 L-12 -112 L-8 -180Z',hr);
 F1(hd,child?'M-16 -146 L-17 -176 Q-14 -194 3 -194 Q18 -193 19 -178 L23 -169 L18 -165 L18 -158 Q14 -148 6 -147 L7 -138 L-10 -138Z':'M-15 -146 L-15 -178 Q-14 -194 4 -194 Q18 -194 18 -180 L27 -167 L18 -163 L19 -156 Q16 -148 7 -147 L8 -136 L-12 -136Z',k);
 if(eye==1){cd(hd,'<path d="M2 -178 Q10 -185 18 -177 Q10 -171 2 -178Z" fill="#fff6e2"/><circle cx="10.500" cy="-178" r="3.200" fill="#23130a"/>');if(!col)hd.i+=P('M3 -178 Q10 -184 17 -177 Q10 -172 3 -178Z');hd.i+=L('M1 -185 Q10 -190 18 -184',2.4)}else hd.i+=L('M3 -177 Q10 -172 16 -177',2.6);
 hd.i+=L('M10 -158 L18 -159',2)+L('M-6 -176 q-6 6 0 11',2.2);
 if(ek.includes('kirik'))cd(hd,'<path d="M9 -161 L18 -162 L17 -155 L14 -155 L13 -158 L11 -154Z" fill="#fff"/>');
 if(ek.includes('kiris'))hd.i+=L('M-2 -168 q4 3 7 2 M12 -166 q3 3 2 6',1.6);
 if(beard){const lg=beard==2;F1(hd,lg?'M-4 -158 Q8 -150 20 -157 Q30 -118 12 -88 Q-6 -104 -8 -152Z':'M0 -158 Q8 -150 20 -157 Q24 -132 10 -118 Q-2 -128 -6 -152Z',hr);for(const x of[0,6,12])hd.i+=L(`M${x+2} -150 Q${x+4} ${lg?-126:-138} ${x*.7+3} ${lg?-102:-126}`,1.8)}
 if(ek.includes('orgu')){S1(hd,'M-14 -178 Q-36 -150 -30 -104',9,hr);hd.i+=L('M-28 -156 l8 4 M-33 -142 l9 3 M-35 -128 l9 2 M-35 -114 l9 1',2)}
 const horn=(y,w,q)=>{S1(hd,`M${w} ${y} Q${w+16} ${y-4} ${w+13} ${y-19}`,6,q);S1(hd,`M${-w+3} ${y} Q${-w-12} ${y-4} ${-w-10} ${y-18}`,6,q)};
 if(hat=='cone'){F1(hd,'M-18 -184 L21 -186 L8 -240 Q3 -250 -2 -240Z',hc);const n=o.horns||1;for(let q=0;q<n;q++)horn(-190-q*16,20-q*4,tr);hd.i+=L('M-15 -196 L18 -198 M-11 -211 L14 -212 M-7 -225 L10 -226',2.2)}
 if(hat=='tac'){F1(hd,'M-19 -184 L21 -186 L27 -218 L14 -203 L4 -226 L-6 -203 L-22 -216Z',hc);cd(hd,[-22,4,27].map((x,q)=>`<circle cx="${x}" cy="${[-216,-226,-218][q]}" r="4.500" fill="#b5342a"/>`).join(''));hd.i+=L('M-18 -192 L22 -194',2.4)}
 if(hat=='polos'){F1(hd,'M-17 -188 L20 -188 L23 -222 L-20 -222Z',hc);cd(hd,`<path d="M-19 -216 L22 -216 L22 -208 L-18 -208Z" fill="${tr}"/>`);for(let x=-12;x<20;x+=8)hd.i+=L(`M${x} -206 L${x} -191`,2);if(!hr)F1(hd,'M-18 -196 Q-36 -160 -30 -104 L-12 -120 L-14 -180Z',hc)}
 if(hat=='kule'){F1(hd,'M-18 -186 L21 -186 L26 -240 L18 -240 L18 -250 L10 -250 L10 -240 L2 -240 L2 -250 L-6 -250 L-6 -240 L-14 -240 L-14 -250 L-24 -250Z',hc);hd.i+=L('M-20 -204 L23 -204 M-21 -222 L24 -222 M-4 -204 L-4 -188 M10 -204 L10 -188 M2 -222 L2 -206 M16 -222 L16 -206',2.2)}
 if(hat=='cap'){F1(hd,'M-18 -178 Q-18 -206 4 -206 Q20 -205 19 -186Z',hc);cd(hd,`<path d="M-18 -178 L19 -186 L19 -192 L-18 -186Z" fill="${tr}"/>`);hd.i+=L('M-17 -185 L19 -191',2)}
 if(hat=='bant'){F1(hd,'M-17 -168 Q-24 -206 4 -205 Q20 -203 19 -186 L-2 -184 L-8 -164Z',hr);cd(hd,`<path d="M-18 -188 L20 -192 L20 -184 L-18 -179Z" fill="${tr}"/>`);S1(hd,'M-18 -184 L-34 -174 M-18 -183 L-32 -164',4,tr)}
 if(hat=='tuy'){for(const[x,y,q]of[[-20,-238,'#4e8c6a'],[-4,-250,'#f0e2c0'],[13,-242,'#c8573d']])F1(hd,`M${x*.4} -192 Q${x-9} ${(y-192)/2} ${x} ${y} Q${x+9} ${(y-192)/2} ${x*.4+4} -192Z`,q);F1(hd,'M-17 -166 Q-24 -206 4 -205 Q20 -203 19 -186 L-2 -184 L-8 -164Z',hr);cd(hd,`<path d="M-18 -190 L20 -194 L20 -185 L-18 -180Z" fill="${tr}"/>`)}
 if(hat=='duvak'){F1(hd,'M20 -186 Q16 -212 -2 -210 Q-26 -206 -28 -168 Q-34 -120 -46 -70 L-18 -96 L-14 -140 L-10 -178Z',hc);cd(hd,`<path d="M20 -186 Q16 -212 -2 -210" fill="none" stroke="${tr}" stroke-width="5"/><circle cx="17" cy="-195" r="5" fill="${tr}"/>`);hd.i+=L('M-20 -176 Q-26 -130 -34 -92',2)}
 if(hat=='ortu'){C1(hd,-20,-196,12,hr);F1(hd,'M-17 -166 Q-24 -206 4 -205 Q20 -203 19 -186 L-2 -184 L-8 -164Z',hr);F1(hd,'M-14 -150 Q-40 -140 -44 -96 L-10 -108 L14 -118 L26 -134 L8 -140Z',hc);hd.i+=L('M-14 -190 Q0 -198 14 -190 M-34 -126 Q-16 -128 6 -132',2)}
 if(hat=='hilal'){F1(hd,'M-17 -166 Q-24 -204 4 -203 Q20 -202 19 -186 L-2 -184 L-8 -164Z',hr);F1(hd,'M-24 -240 Q-28 -200 4 -200 Q34 -202 28 -242 Q24 -216 3 -216 Q-18 -216 -24 -240Z',hc)}
 if(hat=='hair'){F1(hd,'M-18 -146 Q-24 -204 5 -202 Q20 -201 19 -186 L0 -184 L-6 -146Z',hr||hc);hd.i+=L('M-14 -186 Q-18 -166 -13 -150',2)}
 if(ek.includes('yildiz')){const d='M3 -276 L8 -258 L24 -254 L8 -249 L3 -232 L-2 -249 L-18 -254 L-2 -258Z';F1(hd,d,'#ffe08a')}
 if(child&&hat=='hair'){F1(hd,'M-15 -188 Q-34 -186 -30 -160 Q-28 -150 -20 -152 Q-24 -164 -14 -172Z',hr)}
 if(ek.includes('basak')){S1(hd,'M-10 -190 Q-6 -212 8 -224',3,'#d9a72e');for(let q=0;q<4;q++)F1(hd,`M${-4+q*4} ${-206-q*6} q-10 -2 -9 -11 q9 1 9 11Z M${-4+q*4} ${-206-q*6} q9 -3 13 5 q-9 5 -13 -5Z`,'#ffd552')}
 const z=child?'translate(0 -136) scale(1.42) translate(0 136)':'',W=q=>z?`<g transform="${z}">${q}</g>`:q,T1=`translate(0 ${dy}) rotate(${bend} 0 -88)`,U=q=>`<g transform="${T1}">${q}</g>`;
 return{s:U(bk.s)+lo.s+U(up.s+W(hd.s)),c:col?U(bk.c)+lo.c+U(up.c+W(hd.c)):'',i:U(bk.i)+lo.i+U(up.i+W(hd.i))};
}
/* Her kişinin değişmeyen görünüşü */
const LOOK={
 tel:{hat:'hair',beard:0,child:1,stride:.8,ek:['basak'],pat:'zikzak',col:{k:'#dca06c',g:'#5f9a4a',t:'#ffd552',r:'#5a2d16'}},
 kum:{hat:'tac',beard:2,robe:1,ek:['kolye','kirik'],pat:'serit',col:{k:'#b98a74',g:'#5b3a6e',t:'#c9a04a',h:'#d9ab45',r:'#cfc6bd',d:'#38214a',kol:1}},
 anu:{hat:'cone',horns:2,beard:2,robe:1,ek:['yildiz'],col:{k:'#d9aa84',g:'#f3ead6',t:'#e0ae3f',h:'#f7f0de',r:'#fbf7ee',d:'#8db4d6',kol:1}},
 tes:{hat:'cone',horns:3,beard:1,ek:['orgu','kilic'],pat:'simsek',col:{k:'#c07f57',g:'#28569c',t:'#ffd23f',h:'#3f79c9',r:'#23181a'}},
 ogul:{hat:'cap',beard:0,pat:'serit',ek:['sac'],col:{k:'#d39a6e',g:'#7fb2e0',t:'#f4e9cf',h:'#28569c',r:'#23181a'}},
 ea:{hat:'cone',horns:1,beard:2,robe:1,ek:['su'],pat:'pul',col:{k:'#b98867',g:'#1f8a83',t:'#f0c25a',h:'#17625f',r:'#3c5a5c',kol:1}},
 ina:{hat:'tuy',beard:0,ek:['yay','sac'],pat:'benek',col:{k:'#c58150',g:'#d9963c',t:'#4a2412',r:'#2b130c',h:'#4e8c6a'}},
 hup:{hat:'bant',beard:1,ek:['ip'],col:{k:'#bb7b50',g:'#8a6b45',t:'#d8c39a',r:'#3a2115',top:0}},
 sau:{hat:'polos',beard:0,robe:1,ek:['kanat'],pat:'yildiz',col:{k:'#d59a72',g:'#b8353f',t:'#ffd98a',h:'#e5b04a',r:'#2a1216',kol:1}},
 han:{hat:'ortu',beard:0,robe:1,ek:['kiris'],pat:'zikzak',bend:9,col:{k:'#c9936c',g:'#a8541f',t:'#f6cf74',h:'#f0dfb8',r:'#f4f0e8',kol:1}},
 kam:{hat:'duvak',beard:0,robe:1,pat:'yildiz',col:{k:'#c48a68',g:'#6a3fa0',t:'#8fe0c0',h:'#472673',r:'#2b1430',kol:1}},
 kyb:{hat:'kule',beard:0,robe:1,ek:['kolye'],col:{k:'#d69c78',g:'#8f1d2c',t:'#f1c665',h:'#e6cfa4',r:'#3a1512',d:'#5d101c',kol:1}},
 kas:{hat:'hilal',beard:0,robe:1,pat:'yildiz',col:{k:'#dfe4ee',g:'#4b5b8f',t:'#e9eefb',h:'#f6f8ff',r:'#8d97b5',d:'#2b3560',kol:1}},
 gok:{hat:'polos',beard:0,robe:1,col:{k:'#e2c3a8',g:'#6d8fd0',t:'#eaf1ff',h:'#c9d6f6',r:'#1f2747',kol:1}},
 adam:{hat:'cap',beard:1,pat:'serit',col:{k:'#bd7f55',g:'#b5672d',t:'#f0d9a4',h:'#7a2f22',r:'#2e1a12'}},
 kadin:{hat:'hair',beard:0,robe:1,col:{k:'#cf9468',g:'#3f7d86',t:'#f1cf8a',r:'#3a1c12',kol:1}},
 kiz:{hat:'hair',beard:0,child:1,stride:.8,col:{k:'#d79c70',g:'#c8573d',t:'#f1cf8a',r:'#3a1c12'}},
 oglan:{hat:'hair',beard:0,child:1,stride:.8,pat:'serit',col:{k:'#cf9164',g:'#3f7d86',t:'#f1cf8a',r:'#23130c'}},
 ham:{hat:'cap',robe:1}};
const H=Object.fromEntries(Object.entries(LOOK).map(([n,l])=>[n,(o={})=>man({...l,...o})]));
const throne=()=>({s:P('M-34 -64 L26 -64 L26 -48 L20 -48 L24 0 L10 0 L8 -48 L-18 -48 L-22 0 L-36 0Z')+P('M-46 -150 Q-36 -156 -32 -146 L-26 -50 L-38 -50Z'),i:L('M-30 -56 L22 -56',3)});
// ---- nesneler
const ear=(h=120)=>{let s=L(`M0 0 Q4 ${-h*.5} 0 ${-h}`,5),i='';for(let k=0;k<6;k++){const y=-h*.62-k*h*.085;s+=P(`M0 ${y} Q-15 ${y-6} -13 ${y-22} Q0 ${y-16} 0 ${y}Z`)+P(`M0 ${y} Q15 ${y-6} 13 ${y-22} Q0 ${y-16} 0 ${y}Z`)+L(`M-12 ${y-20} L-19 ${y-42}`,1.8)+L(`M12 ${y-20} L19 ${y-42}`,1.8)}s+=P(`M0 ${-h*1.05} Q-9 ${-h*1.15} 0 ${-h*1.27} Q9 ${-h*1.15} 0 ${-h*1.05}Z`)+P(`M0 ${-h*.12} Q-34 ${-h*.3} -40 ${-h*.52} Q-14 ${-h*.4} 0 ${-h*.12}Z`);return{s,i}};
const jar=()=>({s:P('M-24 -170 L24 -170 L20 -150 Q66 -128 58 -70 Q50 -16 20 0 L-20 0 Q-50 -16 -58 -70 Q-66 -128 -20 -150Z')+L('M-22 -152 Q-58 -160 -52 -118',9)+L('M22 -152 Q58 -160 52 -118',9),i:L('M-57 -100 L57 -100',3)+L('M-58 -72 L58 -72',3)+L('M-56 -86 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10 l8 -10 l8 10',2.5)});
const serpent=(pts,w=46)=>{let s=L(pts,w),i=`<path d="${pts}" fill="none" stroke="currentColor" stroke-width="${w*.62}" stroke-dasharray="3 ${w*.42}"/>`;return{s,i}};
const snakeHead=()=>({s:P('M-30 -22 Q20 -46 66 -12 Q82 0 66 8 L26 14 L62 22 Q40 36 -30 24Z')+L('M-10 -28 Q-22 -58 -40 -58',9)+L('M12 -32 Q6 -62 -10 -68',8),i:C(26,-13,6)+L('M66 8 L28 14 L60 21',3)+L('M66 14 L92 12 L104 4 M92 12 L104 20',3)});
const lion=()=>({s:P('M-96 -84 Q-40 -104 20 -92 L34 -66 Q36 -40 28 0 L50 0 L50 -10 L44 -14 L52 -70 L70 -84 Q100 -84 104 -104 L96 -112 L84 -140 Q56 -156 34 -138 Q14 -120 20 -92Z')+P('M-98 -86 Q-112 -50 -98 -28 L-104 0 L-78 0 L-78 -10 L-86 -14 L-70 -46 L-20 -50 L20 -46 L8 0 L30 0 L34 -60Z')+L('M-98 -78 Q-136 -76 -128 -120 Q-124 -136 -112 -132',8),i:C(78,-122,4)+L('M100 -104 L84 -100',3)+L('M50 -136 Q36 -110 56 -78',3)+L('M38 -132 Q22 -108 40 -76',3)+L('M62 -136 Q50 -112 66 -88',3)+L('M-82 -74 Q-66 -56 -74 -38',3)});
const sheep=()=>({s:P('M-56 -74 Q-60 -92 -42 -90 Q-34 -102 -20 -92 Q-6 -104 6 -92 Q22 -102 30 -88 Q48 -88 46 -70 Q52 -46 34 -38 L-44 -38 Q-62 -50 -56 -74Z')+P('M36 -86 Q44 -108 62 -106 Q82 -98 88 -82 L80 -74 L56 -76 L46 -62Z')+L('M-40 -40 L-42 0 M-26 -40 L-24 0 M20 -40 L18 0 M34 -40 L37 0',8),i:[[-38,-70],[-18,-74],[4,-72],[24,-70],[-28,-54],[-6,-56],[16,-54]].map(([x,y])=>L(`M${x-7} ${y} q7 -10 13 0 q-3 7 -8 3`,2.5)).join('')+C(66,-94,3)});
const eagle=()=>({s:P('M0 -14 Q-60 -90 -190 -84 L-176 -66 L-196 -60 L-172 -46 L-186 -36 L-152 -28 L-160 -16 L-112 -10 L-40 18 L-92 44 L-70 50 L-76 62 L-26 40 L20 22 Q70 -10 176 -24 L160 -36 L184 -50 L158 -56 L172 -74 L140 -72 Q60 -78 24 -20 L46 -14 L62 0 L58 10 L48 4 L20 10Z'),i:L('M-20 -8 Q-90 -56 -168 -66 M-24 2 Q-90 -34 -160 -40 M-30 10 Q-80 -8 -140 -20 M24 -8 Q80 -52 150 -62 M26 0 Q90 -32 156 -44',3)+C(40,-6,3.5)});
function _x(){}
const pine=()=>{let s=L('M0 0 L0 -330',20),i='';for(let k=0;k<6;k++){const y=-70-k*46,w=130-k*20;s+=P(`M0 ${y-66} Q${-w*.4} ${y-14} ${-w} ${y+4} Q${-w*.5} ${y+12} 0 ${y} Q${w*.5} ${y+12} ${w} ${y+4} Q${w*.4} ${y-14} 0 ${y-66}Z`);for(const q of[-.7,-.4,.4,.7])i+=L(`M${w*q*.4} ${y-26} L${w*q} ${y}`,2.5)}return{s,i}};
const violet=(x,y,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0 Q3 16 -2 34" stroke="#4d6b3c" stroke-width="3.5" fill="none"/><g fill="#7c5aa8"><ellipse cx="-8" cy="-7" rx="9" ry="7" transform="rotate(30 -8 -7)"/><ellipse cx="8" cy="-7" rx="9" ry="7" transform="rotate(-30 8 -7)"/><ellipse cx="-8" cy="3" rx="8" ry="6"/><ellipse cx="8" cy="3" rx="8" ry="6"/><ellipse cx="0" cy="9" rx="7" ry="8"/></g><circle r="3.4" fill="#f4c542"/></g>`;
const lyre=()=>({s:L('M-22 0 Q-46 -40 -30 -92 M22 0 Q46 -40 30 -92 M-40 -92 L40 -92',8)+P('M-26 -8 L26 -8 L20 18 L-20 18Z'),i:[-14,-5,4,13].map(x=>L(`M${x} -88 L${x} 8`,2)).join('')});
const drum=()=>({s:C(0,0,44),i:O(0,0,34)+O(0,0,22,2)+[0,60,120,180,240,300].map(a=>`<g transform="rotate(${a})">${C(0,-39,2.6)}</g>`).join('')});
const vat=()=>({s:P('M-70 -110 L70 -110 Q86 -40 44 0 L-44 0 Q-86 -40 -70 -110Z')+P('M-82 -126 L82 -126 L78 -106 L-78 -106Z')+L('M-72 -84 Q-112 -80 -78 -46 M72 -84 Q112 -80 78 -46',10)+L('M-40 -2 L-52 22 M40 -2 L52 22',12),i:L('M-74 -92 L74 -92 M-76 -30 L76 -30',3)});
const boat=()=>({s:P('M-300 -70 Q-330 -130 -356 -136 Q-326 -160 -286 -92 L270 -92 Q320 -130 316 -190 Q352 -160 338 -100 Q310 -10 230 0 L-210 0 Q-280 -20 -300 -70Z')+L('M0 -90 L0 -400',13),i:L('M-292 -66 L322 -66',4)+L('M-276 -44 L306 -44',3)+[-200,-120,-40,40,120,200].map(x=>O(x,-24,8)).join('')});
const hand=()=>({s:P('M-34 90 L-30 20 Q-54 -6 -62 -30 Q-56 -42 -44 -32 L-26 -8 L-30 -78 Q-22 -92 -13 -78 L-8 -24 L-5 -94 Q4 -108 12 -94 L11 -24 L20 -84 Q30 -96 36 -82 L30 -16 L44 -56 Q54 -64 58 -52 L46 6 Q42 30 30 44 L34 90Z'),i:L('M-22 8 Q2 26 26 4',3)+L('M-10 34 Q4 36 14 26',2.5)});
const moon=(r,sm)=>({s:C(0,0,r),i:L(`M${-r*.1} ${-r*.3} q${-r*.16} ${-r*.14} ${-r*.34} 0 M${r*.36} ${-r*.3} q${-r*.16} ${-r*.14} ${-r*.34} 0`,r*.04)+L(`M${-r*.28} ${-r*.18} q${r*.08} ${r*.08} ${r*.16} 0 M${r*.12} ${-r*.18} q${r*.08} ${r*.08} ${r*.16} 0`,r*.035)+L(`M0 ${-r*.12} L${-r*.05} ${r*.14} L${r*.06} ${r*.14}`,r*.035)+L(`M${-r*.16} ${r*.36} q${r*.16} ${r*(sm?.16:-.1)} ${r*.32} 0`,r*.04)+O(-r*.55,r*.3,r*.1,r*.02)+O(r*.55,-r*.52,r*.08,r*.02)+O(r*.42,r*.6,r*.12,r*.02)});
const bolt=()=>({s:P('M10 -110 L-34 -10 L-6 -14 L-26 90 L36 -34 L8 -30 L38 -110Z'),i:''});
const stone=(r)=>({s:P(`M${-r} ${r*.3} Q${-r*1.1} ${-r*.5} ${-r*.4} ${-r*.8} Q${r*.3} ${-r*1.05} ${r*.85} ${-r*.45} Q${r*1.15} ${r*.3} ${r*.6} ${r*.75} Q${-r*.5} ${r} ${-r} ${r*.3}Z`),i:L(`M${-r*.5} ${-r*.4} L${-r*.1} ${-r*.1} L${-r*.3} ${r*.4} M${r*.3} ${-r*.6} L${r*.5} ${-r*.1}`,3)});
const saw=(w)=>{let d=`M0 -30 L${w} -30 L${w} 6 `;const n=Math.floor(w/26);for(let k=n;k>0;k--)d+=`L${k*26-13} 32 L${(k-1)*26} 6 `;return{s:P(d+'Z')+P('M-110 -24 Q-60 -44 4 -30 L4 8 Q-60 22 -110 2Z'),i:L(`M20 -16 L${w-16} -16`,3)+L('M-96 -10 L-14 -12',3)}};
const mt=(x,w,h,c,c2)=>`<path d="M${x} 770 Q${x+w*.2} ${770-h*.5} ${x+w*.42} ${770-h} Q${x+w*.5} ${770-h*1.08} ${x+w*.58} ${770-h*.9} Q${x+w*.78} ${770-h*.4} ${x+w} 770Z" fill="${c}"/><path d="M${x+w*.5} ${770-h*1.02} Q${x+w*.56} ${770-h*.98} ${x+w*.6} ${770-h*.86} Q${x+w*.78} ${770-h*.4} ${x+w} 770 L${x+w*.62} 770 Q${x+w*.6} ${770-h*.6} ${x+w*.5} ${770-h*1.02}Z" fill="${c2}"/>`;
// süs kuşakları
const spiral=(y,c,w=4,n=27)=>{let s='';for(let k=0;k<n;k++){const x=k*60+20;s+=`<path d="M${x-30} ${y+14} Q${x-8} ${y+16} ${x} ${y} a9 9 0 1 0 -15 -5 a5 5 0 0 0 8 4 M${x} ${y} Q${x+8} ${y-14} ${x+30} ${y+14}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`}return s};
const loz=(y,c,c2,h=26,n=34)=>{let s='';for(let k=0;k<n;k++){const x=k*48+8;s+=`<path d="M${x} ${y} l24 ${-h} l24 ${h} l-24 ${h}Z" fill="${k%2?c:c2}"/><path d="M${x+14} ${y} l10 ${-h*.42} l10 ${h*.42} l-10 ${h*.42}Z" fill="${k%2?c2:c}"/>`}return s};
const guil=(y,c,w=5,n=28,r=17)=>{let s='';for(let k=0;k<n;k++){const x=k*60;s+=`<path d="M${x} ${y} q15 ${-r*2} 30 0 t30 0" fill="none" stroke="${c}" stroke-width="${w}"/><path d="M${x} ${y} q15 ${r*2} 30 0 t30 0" fill="none" stroke="${c}" stroke-width="${w}"/><circle cx="${x+15}" cy="${y}" r="4" fill="${c}"/><circle cx="${x+45}" cy="${y}" r="4" fill="${c}"/>`}return s};
// sansür: tabletin kırık yeri, mühür deseniyle örtülü
function seal(x,y,w,h,p){const e=[];const N=26;for(let k=0;k<N;k++){const a=k/N*6.283,r=.92+R()*.16;e.push(`${x+Math.cos(a)*w/2*r*(1/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))))**.55} ${y+Math.sin(a)*h/2*r*(1/Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))))**.55}`)}
 const d='M'+e.join('L')+'Z',id='s'+Math.floor(R()*1e9);let q='';for(let r=20;r<Math.max(w,h);r+=26)q+=`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${p.dk}" stroke-width="5" ${r%52<26?'stroke-dasharray="14 9"':''}/>`;
 return `<path d="${d}" fill="${p.dk}" transform="translate(7 8)"/><path d="${d}" fill="${p.lt}" transform="translate(-4 -4)"/><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${p.bg}"/><g clip-path="url(#${id})" opacity=".6">${q}</g><circle cx="${x}" cy="${y}" r="13" fill="${p.dk}"/>`}
const cracks=(p)=>`<g fill="none" stroke="${p.dk}" stroke-width="3" opacity=".45"><path d="M0 180 L70 205 L110 260 L190 268 M1600 520 L1530 540 L1490 600 L1420 604 M1240 0 L1228 50 L1262 92"/></g>`;
const PAL={
 bas:{bg:'#4b5162',dk:'#23262f',md:'#848da0',lt:'#bcc5d6',ac:'#e8edf5'},
 clay:{bg:'#c98d5e',dk:'#7a4326',md:'#dba877',lt:'#f2cfa2',ac:'#f7e2bd'},
 pom:{bg:'#8c2f2b',dk:'#451311',md:'#d48a58',lt:'#f3bd86',ac:'#ffdf9e'},
 sea:{bg:'#2e6568',dk:'#143436',md:'#7fada3',lt:'#c4dfd3',ac:'#e9a56b'},
 smo:{bg:'#8f8778',dk:'#463f34',md:'#bdb29d',lt:'#e6ddc9',ac:'#f0d9a0'},
 tuf:{bg:'#b8736a',dk:'#63302b',md:'#dfa897',lt:'#f7d6c7',ac:'#fbe6cf'},
 hon:{bg:'#c47f1d',dk:'#66390a',md:'#efbb54',lt:'#ffe5a6',ac:'#fff3cf'}};
const cloud=()=>({s:P('M-130 20 Q-160 -20 -110 -36 Q-96 -80 -44 -62 Q-10 -100 34 -66 Q84 -84 96 -38 Q150 -26 126 20Z'),i:[[-90,-10],[-30,-26],[36,-24],[84,-6]].map(([x,y])=>L(`M${x-20} ${y+8} Q${x-18} ${y-22} ${x+6} ${y-14} q10 14 -6 16`,3)).join('')});
const foot=()=>({s:P('M-52 -330 L52 -330 L44 -96 Q70 -70 128 -58 Q176 -54 178 -110 Q216 -62 190 -22 Q168 2 130 0 L-46 0 Q-70 -20 -58 -70Z'),i:L('M-46 -120 L46 -120 M-50 -104 L48 -100 M-48 -26 L150 -26',5)+L('M0 -90 L50 -60 M22 -100 L76 -66',4)});
const house=(w=360,h=300)=>({s:P(`M${-w/2} 0 L${-w/2} ${-h} L${w/2} ${-h} L${w/2} 0Z`)+P(`M${-w/2-26} ${-h-26} L${w/2+26} ${-h-26} L${w/2+26} ${-h} L${-w/2-26} ${-h}Z`)+[...Array(6)].map((_,k)=>P(`M${-w/2-10+k*(w/5)-12} ${-h-46} l24 0 l0 22 l-24 0Z`)).join(''),i:[...Array(5)].map((_,k)=>L(`M${-w/2+14} ${-h+40+k*52} L${-w/2+58} ${-h+40+k*52} M${w/2-58} ${-h+62+k*46} L${w/2-14} ${-h+62+k*46}`,3)).join('')});
const giant=(h)=>({s:P(`M-150 0 L-140 ${-h*.62} Q-190 ${-h*.66} -150 ${-h*.72} L-70 ${-h*.76} L-86 ${-h*.96} Q-60 ${-h*1.02} 0 ${-h} Q70 ${-h*1.02} 84 ${-h*.95} L70 ${-h*.76} L150 ${-h*.72} Q190 ${-h*.66} 140 ${-h*.62} L156 0Z`),i:L(`M-46 ${-h*.89} L-14 ${-h*.89} M20 ${-h*.89} L52 ${-h*.89} M-20 ${-h*.8} L26 ${-h*.8} M2 ${-h*.88} L-4 ${-h*.835} L10 ${-h*.835}`,5)+L(`M-110 ${-h*.6} L-60 ${-h*.4} L-100 ${-h*.2} M90 ${-h*.66} L60 ${-h*.44} L110 ${-h*.3} L80 ${-h*.1} M-20 ${-h*.55} L10 ${-h*.3} L-20 ${-h*.12}`,4)});
const fleece=()=>({s:P('M-34 -10 Q-60 -4 -70 16 L-52 24 L-48 60 Q-60 90 -78 104 L-62 116 Q-40 104 -30 90 L30 90 Q40 104 62 116 L78 104 Q60 90 48 60 L52 24 L70 16 Q60 -4 34 -10 Q0 -26 -34 -10Z'),i:[[-24,20],[4,16],[28,24],[-14,48],[14,46],[-24,72],[6,72]].map(([x,y])=>L(`M${x-8} ${y} q8 -12 15 0 q-4 8 -9 3`,3)).join('')});

const BEE={wing:`<g fill="#fff3cf" fill-opacity=".72" stroke="#7a4a12" stroke-width="2.5"><path d="M0 0 Q-68 -100 -116 -68 Q-126 -30 -16 6Z"/></g><path d="M-4 -2 Q-58 -52 -106 -60M-12 2 Q-58 -26 -108 -44" stroke="#7a4a12" stroke-width="1.8" fill="none"/>`,
wing2:`<g fill="#fff3cf" fill-opacity=".72" stroke="#7a4a12" stroke-width="2.5"><path d="M0 0 Q-20 -110 38 -108 Q72 -82 12 4Z"/></g><path d="M2 -2 Q10 -60 40 -98M6 -2 Q30 -50 52 -82" stroke="#7a4a12" stroke-width="1.8" fill="none"/>`,
body:`<g stroke="#2c1606" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M22 20 L34 44 L48 46M6 24 L8 50 L22 56M-10 22 L-22 48 L-10 58"/></g><circle cx="-16" cy="44" r="8" fill="#ffc93a"/><path d="M-6 -24 Q-60 -40 -104 -4 Q-112 6 -100 12 Q-60 40 -6 22Z" fill="#e79a1c"/><g fill="#2c1606"><path d="M-28 -31 L-44 -31 Q-36 0 -46 30 L-30 29 Q-20 0 -28 -31Z"/><path d="M-58 -27 L-72 -21 Q-66 0 -73 22 L-60 27 Q-50 0 -58 -27Z"/><path d="M-86 -14 L-98 -7 L-112 8 L-97 13 L-88 16 Q-80 0 -86 -14Z"/></g><path d="M-14 -26 Q-40 -36 -64 -30" stroke="#ffd877" stroke-width="4" fill="none" opacity=".7"/><ellipse cx="12" cy="-2" rx="30" ry="28" fill="#a8620f"/><path d="M-10 -14 Q12 -34 36 -14" stroke="#e9ae4e" stroke-width="6" fill="none" stroke-linecap="round"/><g stroke="#5b3207" stroke-width="2.5"><path d="M-6 4 l6 8M8 6 l5 10M22 4 l4 9"/></g><ellipse cx="54" cy="0" rx="20" ry="19" fill="#c97e17"/><ellipse cx="60" cy="-3" rx="8" ry="11" fill="#1d0e04"/><circle cx="62" cy="-7" r="2.6" fill="#fff"/><path d="M58 -17 Q66 -40 88 -40M52 -18 Q54 -44 74 -52" stroke="#2c1606" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="88" cy="-40" r="4" fill="#2c1606"/><circle cx="74" cy="-52" r="4" fill="#2c1606"/>`};
// küçük simgeler (yaklaşık 100 birim, ortası 0,0)
const gl={
 tac:()=>({s:P('M-44 34 L-50 -26 L-24 0 L0 -44 L24 0 L50 -26 L44 34Z'),i:L('M-38 20 L38 20',4)}),
 alev:()=>({s:P('M-34 44 Q-58 -4 -14 -40 Q-14 -14 2 -12 Q-4 -40 14 -58 Q18 -22 36 -4 Q54 26 30 44Z'),i:L('M-8 38 Q-18 18 2 2 Q18 20 10 38',4)}),
 uc:()=>({s:C(0,-28,19)+C(-28,20,19)+C(28,20,19)+L('M0 -28 L-28 20 L28 20Z',6),i:C(0,-28,6)+C(-28,20,6)+C(28,20,6)}),
 tas:()=>stone(44),
 ekmek:()=>({s:P('M-50 20 Q-54 -26 0 -30 Q54 -26 50 20 Q0 34 -50 20Z'),i:L('M-26 -14 L-16 10 M-2 -18 L4 8 M22 -14 L26 8',5)}),
 su:()=>({s:P('M-40 -28 L40 -28 Q42 30 14 38 L-14 38 Q-42 30 -40 -28Z')+L('M38 -14 Q66 -8 34 18',9),i:L('M-34 -12 q8 -9 17 0 t17 0 t17 0 t17 0',4)}),
 tutsu:()=>({s:P('M-36 6 L36 6 Q30 34 8 36 L14 48 L-14 48 L-8 36 Q-30 34 -36 6Z')+L('M-8 -2 Q-24 -18 -8 -32 T-6 -58 M12 -2 Q0 -14 12 -26 T14 -46',6),i:L('M-28 16 L28 16',3)}),
 davul:()=>drum(),
 boru:()=>({s:P('M-52 20 Q0 34 34 -26 L54 -44 L58 -4 L44 -12 Q8 48 -52 30Z'),i:L('M-22 26 L-18 36 M8 14 L16 24',4)}),
 yilan:()=>({s:L('M-46 34 Q-10 50 0 24 Q8 0 -18 -6 Q-40 -16 -18 -36 Q4 -50 30 -34',15)+P('M20 -48 Q52 -46 54 -30 Q48 -20 24 -22Z'),i:C(38,-37,3.5)}),
 kup:()=>{const j=jar();return at(0,52,.62,j)},
 dugum:()=>({s:L('M-50 20 Q-20 -40 10 -6 Q34 26 8 32 Q-24 34 -8 -4 Q10 -40 50 -18',13),i:''}),
 simsek:()=>at(0,6,.52,bolt()),
 basak:()=>at(0,54,.85,ear(100)),
 ay:()=>({s:P('M14 -48 A50 50 0 1 0 14 48 A38 44 0 1 1 14 -48Z'),i:''}),
 goz:()=>({s:P('M-52 0 Q0 -46 52 0 Q0 46 -52 0Z'),i:O(0,0,16,5)+C(0,0,7)}),
 kalp:()=>({s:P('M0 44 Q-58 2 -44 -28 Q-22 -52 0 -20 Q22 -52 44 -28 Q58 2 0 44Z'),i:L('M-26 -18 Q-32 -4 -20 10',4)}),
 dis:()=>({s:P('M-36 -30 Q0 -52 36 -30 Q46 10 26 46 L8 6 L-8 6 L-26 46 Q-46 10 -36 -30Z'),i:L('M4 -36 L-6 -14 L8 -4',4)}),
 testere:()=>at(-34,0,.42,saw(200)),
 pencere:()=>({s:P('M-42 -44 L42 -44 L42 44 L-42 44Z'),i:L('M0 -40 L0 40 M-38 0 L38 0',6)}),
 dag:()=>at(0,48,.2,giant(480)),
 el:()=>at(0,-6,.5,hand()),
 lir:()=>at(0,36,.9,lyre()),
 post:()=>at(0,-36,.72,fleece())};
const bebek=()=>({s:P('M-30 34 Q-44 -10 -20 -34 Q0 -58 22 -34 Q42 -8 30 34 Q0 50 -30 34Z'),i:C(-7,-24,3)+C(9,-24,3)+L('M-6 -12 q7 6 14 0 M-32 4 L30 18 M-34 20 L28 0',4)});
const yaprak=()=>({s:P('M0 0 Q90 -70 220 -26 Q300 0 340 56 Q200 70 100 50 Q30 34 0 0Z'),i:L('M10 2 Q170 0 326 52 M96 8 L128 -26 M170 14 L216 -14 M110 14 L132 46',4)});
const sutun=()=>({s:P('M-44 0 L-36 -500 L36 -500 L44 0Z')+P('M-62 -540 L62 -540 L44 -498 L-44 -498Z'),i:L('M-38 -460 L38 -460 M-40 -440 L40 -440 M-42 -60 L42 -60',4)});
const fl=f=>at(0,0,[-1,1],f);

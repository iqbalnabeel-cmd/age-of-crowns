// SAMPLE ONLY, not part of the game. Laid over v12.9 at runtime to make the pictures in this folder.
function H(a,b,c){let h=Math.imul((a*73+17)|0,374761393)^Math.imul((b*73+31)|0,668265263)^Math.imul((c+7)|0,2147483647);h=Math.imul(h^(h>>>13),1274126177);return ((h^(h>>>16))>>>0)/4294967296;}
function rings0(d){return d.split('M').slice(1).map(r=>{const n=r.replace(/[LZ]/g,' ').trim().split(/[\s,]+/).map(Number),o=[];for(let i=0;i+1<n.length;i+=2)o.push([n[i],n[i+1]]);return o;});}
// split every side at any corner of a neighbour lying on it, so shared sides bend the same way
const _V=[];{const seen={};for(const c in MAPD5.cells)rings0(MAPD5.cells[c].d).forEach(r=>r.forEach(p=>{if(!seen[p]){seen[p]=1;_V.push(p);}}));}
const _rc={};
function rings(d){if(_rc[d])return _rc[d];return _rc[d]=rings0(d).map(r=>{const o=[];r.forEach((a,i)=>{const b=r[(i+1)%r.length];o.push(a);const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy);if(L<2)return;const x0=Math.min(a[0],b[0])-1.3,x1=Math.max(a[0],b[0])+1.3,y0=Math.min(a[1],b[1])-1.3,y1=Math.max(a[1],b[1])+1.3,on=[];for(const v of _V){if(v[0]<x0||v[0]>x1||v[1]<y0||v[1]>y1)continue;const t=((v[0]-a[0])*dx+(v[1]-a[1])*dy)/L;if(t<=.6||t>=L-.6)continue;if(Math.abs((v[0]-a[0])*dy-(v[1]-a[1])*dx)/L<1.2)on.push([t,v]);}on.sort((m,n)=>m[0]-n[0]).forEach(z=>o.push(z[1]));});return o;});}
const ek=(a,b)=>a[0]<b[0]||(a[0]===b[0]&&a[1]<b[1])?a+'|'+b:b+'|'+a;
const _use={};for(const c in MAPD5.cells)rings(MAPD5.cells[c].d).forEach(r=>r.forEach((p,i)=>{const k=ek(p,r[(i+1)%r.length]);_use[k]=(_use[k]||0)+1;}));
{const A=[];for(const c in MAPD5.cells)rings(MAPD5.cells[c].d).forEach(r=>r.forEach((p,i)=>{const q=r[(i+1)%r.length];if(_use[ek(p,q)]===1)A.push([p,q,c]);}));
 for(const [p,q,c] of A){const L=Math.hypot(q[0]-p[0],q[1]-p[1])||1,mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2,nx=-(q[1]-p[1])/L*2,ny=(q[0]-p[0])/L*2;let n=0;for(const sg of [1,-1]){for(const k in MAPD5.cells){const b=cellBox(k);if(mx+nx*sg<b[0]||mx+nx*sg>b[2]||my+ny*sg<b[1]||my+ny*sg>b[3])continue;if(inPoly(mx+nx*sg,my+ny*sg,MAPD5.cells[k].d)){n++;break;}}}if(n===2)_use[ek(p,q)]=3;}}
const _ed={};
function edge(a,b){const k=ek(a,b);let e=_ed[k];const f=k===a+'|'+b;
 if(!e){const [p,q]=f?[a,b]:[b,a],amp=_use[k]===1?0.15:_use[k]===3?0:0.09;
  const go=(p,q,n)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]);if(L<6||n>3)return [q];
   const r=(H(p[0],p[1]+q[1]*3,n)-0.5)*2*amp*Math.min(L,30),t=0.42+0.16*H(q[0],p[1],n+9);
   const m=[p[0]+(q[0]-p[0])*t-(q[1]-p[1])/L*r,p[1]+(q[1]-p[1])*t+(q[0]-p[0])/L*r];return [...go(p,m,n+1),...go(m,q,n+1)];};
  e=_ed[k]=[p,...go(p,q,0)];}
 return f?e:e.slice().reverse();}
const rough=d=>rings(d).map(r=>{let o='M'+r[0].join(' ');r.forEach((p,i)=>{edge(p,r[(i+1)%r.length]).slice(1).forEach(q=>o+='L'+q[0].toFixed(1)+' '+q[1].toFixed(1));});return o+'Z';}).join('');
function inPoly(x,y,d){let c=false;rings(d).forEach(r=>{for(let i=0,j=r.length-1;i<r.length;j=i++)if((r[i][1]>y)!==(r[j][1]>y)&&x<(r[j][0]-r[i][0])*(y-r[i][1])/(r[j][1]-r[i][1])+r[i][0])c=!c;});return c;}
function patchMap(){
 const $q=s=>document.querySelector(s),R={};for(const c in MAPD5.cells)R[c]=rough(MAPD5.cells[c].d);
 document.querySelectorAll('#gCell path').forEach(e=>e.setAttribute('d',R[e.dataset.c]));
 let coast='',border='';
 for(const p in MAPD5.provs)rings(provOf(p).outline||'').forEach(r=>r.forEach((a,i)=>{const b=r[(i+1)%r.length],s='M'+edge(a,b).map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L');if(_use[ek(a,b)]===1)coast+=s;else border+=s;}));
 document.querySelectorAll('#gOut path').forEach(e=>e.setAttribute('d',rough(provOf(e.dataset.p).outline)));
 // two solid bands, plain corners: they sit under the land, so fine detail there is wasted work
 let raw='';for(const p in MAPD5.provs)raw+=provOf(p).outline||'';
 const sea=[[17,'#a6c5c3'],[8,'#c2dad1']].map(([w,c])=>'<path d="'+raw+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>').join('');
 $q('#gSea .seabed').insertAdjacentHTML('afterend','<g pointer-events="none">'+sea+'</g>');
 // land under the cells so no hairline of sea shows between them
 const w=$q('#gTerWash');let wash='',sy=[];
 for(const c in MAPD5.cells){const q=MAPD5.cells[c],kind=CELLTER[c]||'plain',k=TERKIND[kind];
  const op={mount:.34,hills:.26,forest:.34,desert:.34,steppe:.26,marsh:.3,suburb:.1}[kind];
  if(k&&k.fill)wash+='<path d="'+R[c]+'" fill="'+(kind==='mount'?'#8d7a5e':k.fill)+'" opacity="'+op+'"/>';
  const n={mount:7,hills:5,forest:15,desert:5,steppe:7,marsh:6,plain:3}[kind]||0,b=cellBox(c),pv=q.city&&provOf(q.p);
  const area=(b[2]-b[0])*(b[3]-b[1]),N=Math.min(n*2,Math.max(area<700?1:2,Math.round(n*area/1500)));
  for(let i=0,t=0;i<N&&t<N*8;t++){const x=b[0]+(b[2]-b[0])*H(q.x,t,1),y=b[1]+(b[3]-b[1])*H(q.y,t,2);
   if(!inPoly(x,y,q.d)||!inPoly(x-4,y,q.d)||!inPoly(x+4,y,q.d)||Math.hypot(x-q.x,(y-q.y)*1.6)<9||(pv&&Math.hypot(x-pv.cx,y-pv.cy)<17))continue;sy.push([kind,x,y,H(x,y,3)]);i++;}}
 sy.sort((a,b)=>a[2]-b[2]);const f=v=>v.toFixed(1);
 const S=(k,x,y,r)=>{const z=.8+r*.6;if(k==='mount'){const h=8*z,v=6*z;return '<path d="M'+f(x-v)+' '+f(y)+'L'+f(x-v*.45)+' '+f(y-h*.55)+'L'+f(x)+' '+f(y-h)+'L'+f(x+v*.5)+' '+f(y-h*.45)+'L'+f(x+v)+' '+f(y)+'Z" fill="#cdbb98" stroke="#4d4030" stroke-width=".55" stroke-linejoin="round"/><path d="M'+f(x)+' '+f(y-h)+'L'+f(x+v*.5)+' '+f(y-h*.45)+'L'+f(x+v)+' '+f(y)+'L'+f(x+v*.1)+' '+f(y)+'L'+f(x-v*.12)+' '+f(y-h*.45)+'Z" fill="#6f5d47" opacity=".8"/><path d="M'+f(x)+' '+f(y-h)+'l'+f(-v*.26)+' '+f(h*.27)+'l'+f(v*.2)+' '+f(-h*.04)+'l'+f(v*.12)+' '+f(h*.1)+'l'+f(v*.17)+' '+f(-h*.1)+'Z" fill="#fbf7ec"/>';}
  if(k==='hills')return '<path d="M'+f(x-5*z)+' '+f(y)+'q'+f(5*z)+' '+f(-6*z)+' '+f(10*z)+' 0Z" fill="#c3ae7c" stroke="#6b5a3e" stroke-width=".45"/><path d="M'+f(x)+' '+f(y-3*z)+'q'+f(3*z)+' .4 '+f(5*z)+' '+f(3*z)+'h'+f(-3.4*z)+'Z" fill="#8b7650" opacity=".55"/>';
  if(k==='forest'||k==='plain'){const g=k==='plain'?'#8ea067':'#5f8550',u=k==='plain'?z*.7:z;return '<ellipse cx="'+f(x+.8)+'" cy="'+f(y+.2)+'" rx="'+f(2.3*u)+'" ry=".7" fill="#2f2a1c" opacity=".22"/><path d="M'+f(x)+' '+f(y)+'v-1.6" stroke="#5b4430" stroke-width=".6"/><circle cx="'+f(x)+'" cy="'+f(y-2.9*u)+'" r="'+f(2.1*u)+'" fill="'+g+'" stroke="#35472b" stroke-width=".35"/><circle cx="'+f(x-.6*u)+'" cy="'+f(y-3.5*u)+'" r="'+f(1*u)+'" fill="#a9c07f" opacity=".75"/>';}
  if(k==='desert')return '<path d="M'+f(x-5*z)+' '+f(y)+'q'+f(4*z)+' '+f(-3.4*z)+' '+f(10*z)+' 0" fill="none" stroke="#a9834a" stroke-width=".7" opacity=".7"/>';
  if(k==='marsh')return '<path d="M'+f(x-3)+' '+f(y)+'h6M'+f(x-1)+' '+f(y)+'v-3M'+f(x+1)+' '+f(y)+'v-2.4" stroke="#4d7a78" stroke-width=".6" opacity=".7" fill="none"/>';
  return '<path d="M'+f(x-1.6)+' '+f(y)+'l-.5 -2.2M'+f(x)+' '+f(y)+'v-3M'+f(x+1.6)+' '+f(y)+'l.5 -2.2" stroke="#7f7a3c" stroke-width=".5" opacity=".7" fill="none"/>';};
 w.innerHTML=wash;$q('#gTerSym').innerHTML=sy.map(a=>S(...a)).join('');
 // rivers: through the very same points, bending between them, thin at the spring and wide at the mouth
 [...document.querySelectorAll('#gTer > path')].forEach(e=>e.remove());
 let r1='',r2='';RIVERS.forEach(d=>{const P=rings0(d)[0];let pts=[P[0]];P.slice(1).forEach((q,i)=>{const p=P[i],L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=Math.max(2,Math.round(L/5)),o=P[i-1]||p,z=P[i+2]||q;for(let j=1;j<=n;j++){const t=j/n,t2=t*t,t3=t2*t,c=k=>.5*(2*p[k]+(q[k]-o[k])*t+(2*o[k]-5*p[k]+4*q[k]-z[k])*t2+(3*p[k]-o[k]-3*q[k]+z[k])*t3),g=j<n?(H(p[0]+j,q[1],5)-.5)*3.4:0;pts.push([c(0)-(q[1]-p[1])/L*g,c(1)+(q[0]-p[0])/L*g]);}});
  const m=pts.length;for(let i=0;i<m-2;i+=2){const a=pts[i],b=pts[i+1],c=pts[Math.min(m-1,i+2)],s='M'+f(a[0])+' '+f(a[1])+'Q'+f(b[0])+' '+f(b[1])+' '+f(c[0])+' '+f(c[1]),W=1+1.7*i/m;r1+='<path d="'+s+'" stroke-width="'+f(W+1.1)+'"/>';r2+='<path d="'+s+'" stroke-width="'+f(W)+'"/>';}});
 $q('#gTer').insertAdjacentHTML('beforeend','<g fill="none" stroke-linecap="round" pointer-events="none"><g stroke="#41707f">'+r1+'</g><g stroke="#86bccb">'+r2+'</g></g>');
 const st=document.createElement('style');st.textContent='.cell{stroke-opacity:.2;stroke-width:.5}.provline{stroke-width:1.25}.provhalo:not(.warline){display:none}.road{stroke-width:2.3}.roadcase{stroke-width:3.8!important}.roadline{display:none}.sealane{stroke-opacity:.3;stroke-dasharray:3 5}.cellpip{opacity:0}.seabed{fill:#93b4b6}#mapwrap{background:#93b4b6}#map{will-change:auto}';document.head.append(st);
}
// ---- cities: a small walled town, a castle for a capital. 40x34 box, feet at 20,30
const TOWN=(c,cap)=>{const ink='stroke="#2a2018" stroke-width=".9" stroke-linejoin="round"',w='#e2d3b1',ws='#b39f78';
 const tower=(x,y,W,h,flag)=>'<path d="M'+x+' '+y+'v'+(-h)+'h'+W+'v'+h+'Z" fill="'+w+'" '+ink+'/><path d="M'+(x+W*.58)+' '+y+'v'+(-h)+'h'+W*.42+'v'+h+'Z" fill="'+ws+'"/><path d="M'+(x-1)+' '+(y-h)+'L'+(x+W/2)+' '+(y-h-W*1.05)+'L'+(x+W+1)+' '+(y-h)+'Z" fill="'+c+'" '+ink+'/><path d="M'+(x+W/2)+' '+(y-h-W*1.05)+'L'+(x+W+1)+' '+(y-h)+'H'+(x+W*.6)+'Z" fill="#000" opacity=".25"/>'+(flag?'<path d="M'+(x+W/2)+' '+(y-h-W)+'v-5" stroke="#2a2018" stroke-width=".9"/><path d="M'+(x+W/2)+' '+(y-h-W-5)+'l6 1.6l-6 1.8Z" fill="#f0c43c" stroke="#2a2018" stroke-width=".5"/>':'');
 const house=(x,y,W)=>'<path d="M'+x+' '+y+'v-5h'+W+'v5Z" fill="'+w+'" '+ink+'/><path d="M'+(x-1)+' '+(y-5)+'l'+(W/2+1)+' -4.6l'+(W/2+1)+' 4.6Z" fill="'+c+'" '+ink+'/>';
 let o='<ellipse cx="20" cy="29.5" rx="19" ry="5.5" fill="#2a2018" opacity=".28"/><ellipse cx="20" cy="28.5" rx="17.6" ry="5" fill="'+c+'" stroke="#2a2018" stroke-width="1"/><ellipse cx="20" cy="27.6" rx="13.5" ry="3.6" fill="#a89a6c"/>';
 if(cap)o+=tower(15,24,10,14,1)+tower(8,25,6,9)+tower(26,25,6,9); else o+=house(9,24,9)+tower(17.5,24,6.5,10)+house(24,24,8);
 return o+'<path d="M4 30v-7h2.4v1.8h2.4v-1.8h2.4v1.8h2.4v-1.8h2.4v1.8h8v-1.8h2.4v1.8h2.4v-1.8h2.4v1.8h2.4v-1.8H36v7Q20 34.5 4 30Z" fill="'+w+'" '+ink+'/><path d="M25 32.3V24.8h1.4v-1.8h2.4v1.8h2.4v-1.8h2.4v1.8h0v-1.8H36v7Q31 31.8 25 32.3Z" fill="'+ws+'" opacity=".75"/><path d="M17.4 32.7v-4q2.6 -3.4 5.2 0v4Z" fill="#3a2a1c"/>';};
function patchCities(){const s=VB.w/document.getElementById('map').clientWidth;document.querySelectorAll('#gPin g.pin:not(.clbl):not(.cgar)').forEach(g=>{const pid=g.dataset.p,pv=provOf(pid);if(!pv||g._t)return;g._t=1;const hx=[...g.children].filter(e=>e.tagName==='path');hx.slice(-3).forEach(e=>e.remove());const st=[...g.children].find(e=>e.tagName==='text');if(st&&pv.cap)st.remove();
 const k=cityHexR(pid,s)/12*(pv.cap?1.12:.92)*(innerWidth>500?.95:1);const n=document.createElementNS('http://www.w3.org/2000/svg','g');n.setAttribute('transform','translate('+(pv.cx-20*k)+' '+(pv.cy-22*k)+') scale('+k+')');n.innerHTML=TOWN(empColor(ownerOf(pid)),pv.cap);g.children[0].after(n);});}
// ---- units: redrawn in the same 32x32 box, crown colour on the cloth only, real steel, skin, leather
const UI_='stroke="#231a12" stroke-width=".7" stroke-linejoin="round" stroke-linecap="round"';
const GR='<ellipse cx="16" cy="29.4" rx="9.5" ry="2.3" fill="#231a12" opacity=".32"/>';
const man=(o)=>{const p=(d,f,x)=>'<path d="'+d+'" fill="'+f+'" '+(x||UI_)+'/>';
 let b=p('M12.6 22L12 28.4H15.3L16 23.6L16.8 28.4H20L19.4 22Z','#5a4632')+p('M11.6 27.2h3.9v2h-4.8q0-1.4.9-2ZM16.7 27.2h3.6q1 .6 1 2h-4.6Z','#33251a');
 b+=p('M11.2 13.6Q16 11.6 20.8 13.6L20.6 19L22 25Q16 27 10 25L11.4 19Z','currentColor');
 b+='<path d="M17.2 12.8Q19.4 13 20.8 13.6L20.6 19L22 25Q20 25.8 17.8 26Z" fill="#000" opacity=".22"/><path d="M12.6 13.8Q12 17 12.4 19L11.4 24" stroke="#fff" stroke-width=".9" opacity=".35" fill="none"/>';
 if(o.mail)b+=p('M11 13.8Q16 11.4 21 13.8L20.8 17.6Q16 19.4 11.2 17.6Z','#a9adb0')+'<path d="M11.8 15.2h8.6M11.8 16.7h8.4" stroke="#5d6163" stroke-width=".5" stroke-dasharray=".8 .6"/>';
 b+='<path d="M11.2 19.6Q16 21 20.8 19.6" stroke="#4a301c" stroke-width="1.5" fill="none"/><rect x="15.1" y="19.5" width="1.8" height="1.7" fill="#d9b143"/>';
 b+='<circle cx="16" cy="9.2" r="3.4" fill="#dcae86" '+UI_+'/><path d="M17.4 6.4a3.4 3.4 0 0 1 0 5.7Z" fill="#8a5a3a" opacity=".4"/><path d="M14.6 9.3h.7M16.9 9.3h.7" stroke="#231a12" stroke-width=".8"/>';
 if(o.hood)b+=p('M12 12.6Q11.4 5 16 4.8Q20.6 5 20 12.6Q18.6 13.2 18.6 10Q18.4 7.4 16 7.4Q13.6 7.4 13.4 10Q13.4 13.2 12 12.6Z',o.hood);
 else if(o.great)b+=p('M12.3 5.6Q16 3.6 19.7 5.6V11.6Q16 14 12.3 11.6Z','#c3c8cb')+'<path d="M17.4 4.8L19.7 5.6V11.6L17.4 12.8Z" fill="#000" opacity=".22"/><path d="M12.6 8.4H19.4M16 5v8" stroke="#231a12" stroke-width=".9"/>'+p('M15.4 4.6Q13 .6 9.6 2.4Q12.4 2.6 13.8 5Z','currentColor');
 else b+=p('M12.2 8Q12.2 4 16 4Q19.8 4 19.8 8Z','#b7bcbf')+p('M10.6 8.2Q16 6.6 21.4 8.2Q16 9.6 10.6 8.2Z','#d3d7d9')+'<path d="M13.4 6.8Q13.8 5 15.6 4.8" stroke="#fff" stroke-width=".8" fill="none"/>';
 return b;};
const arm=(d)=>'<path d="'+d+'" stroke="#231a12" stroke-width="3.3" fill="none" stroke-linecap="round"/><path d="'+d+'" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>';
const hand=(x,y)=>'<circle cx="'+x+'" cy="'+y+'" r="1.25" fill="#dcae86" stroke="#231a12" stroke-width=".5"/>';
const NEW={
 spear:GR+'<path d="M24.4 29.4L24.4 3.6" stroke="#231a12" stroke-width="2"/><path d="M24.4 29.4V3.6" stroke="#96683c" stroke-width="1.1"/><path d="M24.4 -1.6L26.3 3L24.4 5.2L22.5 3Z" fill="#dfe3e5" '+UI_+'/>'+man({})+arm('M20.4 14.6L23.6 17.4')+hand(24.2,17.4)+'<path d="M5.4 14Q9.6 12.2 13.6 14Q13.8 21.6 9.5 25.2Q5.2 21.6 5.4 14Z" fill="currentColor" stroke="#231a12" stroke-width=".9"/><path d="M9.5 13.2Q12 13.2 13.6 14Q13.8 21.6 9.5 25.2Z" fill="#000" opacity=".2"/><path d="M9.5 13.6V24M6 17.2H13" stroke="#f1e6c6" stroke-width="1.5"/>',
 sword:GR+man({mail:1})+arm('M20.4 14.6L24 16.8')+'<path d="M24.6 16.6L28.4 3.4L29.8 2.2L30 4L26.4 17Z" fill="#dfe3e5" '+UI_+'/><path d="M22.6 15.8L28 17.4" stroke="#231a12" stroke-width="2.1"/><path d="M22.6 15.8L28 17.4" stroke="#d9b143" stroke-width="1.1"/>'+hand(24.6,18.2)+'<path d="M5 13.6Q9.4 11.6 13.8 13.6Q14 21.8 9.4 25.8Q4.8 21.8 5 13.6Z" fill="currentColor" stroke="#231a12" stroke-width=".9"/><path d="M9.4 12.8Q12 12.8 13.8 13.6Q14 21.8 9.4 25.8Z" fill="#000" opacity=".2"/><path d="M5.4 18.6L9.4 15.4L13.4 18.6" stroke="#f1e6c6" stroke-width="1.7" fill="none"/>',
 longbow:GR+'<path d="M19.8 13l3.4-4.6" stroke="#5b3a20" stroke-width="3"/>'+man({hood:'#5f7340'})+'<path d="M24.6 4.6Q31 15.6 24.6 27" stroke="#231a12" stroke-width="2.4" fill="none"/><path d="M24.6 4.6Q31 15.6 24.6 27" stroke="#a87440" stroke-width="1.3" fill="none"/><path d="M24.6 4.6L18.6 15.6L24.6 27" stroke="#efe8d6" stroke-width=".5" fill="none"/>'+arm('M20.2 14.8L26 15.6')+hand(27,15.7)+arm('M12 14.8L10.4 18L15.6 16.4')+hand(17.4,15.9)+'<path d="M17 15.7H30.2" stroke="#6b4a2a" stroke-width=".8"/><path d="M32 15.7l-2.6-1.2v2.4Z" fill="#dfe3e5" stroke="#231a12" stroke-width=".4"/>',
 cavalry:'<ellipse cx="16" cy="29.4" rx="13" ry="2.2" fill="#231a12" opacity=".32"/><path d="M6 17Q2.6 18 3.4 23.6Q4.6 21 6.6 20.4Z" fill="#33251a"/><path d="M8 20L6.4 24.6L7.4 29H9.4L9 25L12 21ZM19.4 21L20.4 25L19.6 29H21.8L22.6 24.6L22.4 19Z" fill="#5d3f28" '+UI_+'/><path d="M5.4 18Q6 14.6 11 15Q17 16 20.4 14.4L24 7.6L25 5.4L26 7.4Q28.6 9.2 30.4 12.4Q30 14.4 28 14L25.6 13.2Q25 18.6 22.8 21.2Q15 23.6 8.6 21.6Q5.4 21 5.4 18Z" fill="#8a5f3c" '+UI_+'/><path d="M24 7.6Q20.4 9.8 19.6 14.6L21.8 13.6Z" fill="#33251a"/><circle cx="26.8" cy="9.8" r=".55" fill="#231a12"/><path d="M8 15Q15 17 22 14.2L23.4 21.6Q21.6 24.6 19.8 22.4Q17.8 25.4 15.8 23Q13.6 25.6 11.8 22.8Q9.8 24.8 8 22Z" fill="currentColor" '+UI_+'/><path d="M8.4 20.6Q15 22.6 23 19.8" stroke="#f1e6c6" stroke-width="1" fill="none"/><path d="M10 23L9.6 26L11 29.2H13L12 25.6L13 22.6ZM22.8 21.6L25 24.6L24 29H26.2L27.4 24L25.2 19.6Z" fill="#7a5233" '+UI_+'/><g transform="translate(3.6 -5) scale(.72)">'+man({great:1,mail:1})+'</g><path d="M14.4 14L15.6 21.4L18 21.4L17.8 14Z" fill="#a9adb0" '+UI_+'/><path d="M6 14.6L30.6 -.4" stroke="#231a12" stroke-width="1.9"/><path d="M6 14.6L30.6 -.4" stroke="#e7dcc0" stroke-width="1"/><path d="M33 -2l-3.6.6l1.4 2Z" fill="#dfe3e5" stroke="#231a12" stroke-width=".4"/><path d="M25 2.8L20 2.6L22 4.8Z" fill="currentColor" stroke="#231a12" stroke-width=".4"/>'
};
const TRK={militia:'spear',spear:'spear',pike:'spear',levy:'sword',sword:'sword',marms:'sword',shortbow:'longbow',longbow:'longbow',warbow:'longbow',lighthorse:'cavalry',cavalry:'cavalry',knight:'cavalry'};
function patchUnits(){for(const t in TRK){_artC['p'+t]=_artC['f'+t]=NEW[TRK[t]];}}

// Wspólna mapa dla pogody i lotnisk: odwzorowanie Merkatora na płótnie, przesuwanie, przybliżanie i kontury kontynentu (składają je lotniska/europa.py i swiat.py)
const mapa=(()=>{
 const X0=-11,K=10000/53,R=Math.PI/180,me=y=>Math.asinh(Math.tan(y*R))/R,YG=me(70.5),
 WX=x=>(x-X0)*K,WY=y=>(YG-me(y))*K,LO=X=>X/K+X0,LA=Y=>Math.atan(Math.sinh((YG-Y/K)*R))/R,
 // kontynenty: nazwa i zasięg [zachód, południe, wschód, północ]; wszystkie mapy mają wspólną skalę i początek
 REG={eu:['Europa',[-11,34.6,41.5,70.4]],apn:['Ameryka Północna',[-170,7,-50,72]],apd:['Ameryka Południowa',[-82,-56,-34,13.5]],afr:['Afryka i Bliski Wschód',[-26,-36,60,38]],azj:['Azja',[26,-11,180,74]],oce:['Australia i Oceania',[110,-48,180,0]]},rg=id=>{const r=(id||'').split('.')[0];return r!='eu'&&REG[r]?r:'eu'};
 const E={};const wLinie=(P,l)=>{let x=l[0],y=l[1];P.moveTo(x,y);for(let i=2;i<l.length;i+=2)P.lineTo(x+=l[i],y+=l[i+1])};
 const dane=(r='eu')=>E[r]??=fetch((r=='eu'?'europa-mapa':'swiat-'+r)+'.json'+WER).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(j=>{
  const kr=j.k.map(([i,L,b])=>{const p=new Path2D,o=[1e9,1e9,-1e9,-1e9];for(const l of L){wLinie(p,l);p.closePath();let x=0,y=0;for(let n=0;n<l.length;n+=2){x=n?x+l[n]:l[0];y=n?y+l[n+1]:l[1];o[0]=Math.min(o[0],x);o[1]=Math.min(o[1],y);o[2]=Math.max(o[2],x);o[3]=Math.max(o[3],y)}}return{i,p,o,b}}),
  lad=new Path2D,morze=new Path2D,rz=[new Path2D,new Path2D],je=new Path2D,wo=new Path2D;morze.rect(-4e4,-2e4,9e4,7e4);for(const k of kr){lad.addPath(k.p);morze.addPath(k.p)}for(const[s,l]of j.r)wLinie(rz[s],l);for(const l of j.j){wLinie(je,l);je.closePath()}for(const l of j.w)wLinie(wo,l);
  return{kr,lad,morze,rz,je,wo,m:j.m.map(([n,e,x,y,r])=>({n:LANG=='en'&&e?e:n,s:goly(n+' '+(e||'')),X:x,Y:y,r,x:LO(x),y:LA(y)}))}}).catch(e=>{delete E[r];throw e}),
 goly=s=>s.toLowerCase().replace(/ł/g,'l').replace(/ø/g,'o').replace(/ß/g,'ss').normalize('NFD').replace(/[\u0300-\u036f]/g,''),
 // lista krajów z przybliżaniem do wybranego; nazwy podaje przeglądarka
 obszary=(s,M,kody,mapa_)=>{s.ariaLabel=T('Obszar mapy');const N=new Intl.DisplayNames(LC,{type:'region'}),L=M.kr.filter(k=>k.i&&kody.has(k.i)).map(k=>[k.i,N.of(k.i),k.b]).sort((a,b)=>(b[0]=='PL')-(a[0]=='PL')||a[1].localeCompare(b[1],LC));s.innerHTML=`<option value="">${T('Wybierz kraj')}</option>`+L.map(([i,n])=>`<option value="${i}">${n}</option>`).join('');s.onchange=()=>mapa_.cel(L.find(q=>q[0]==s.value)?.[2])},
 kontynenty=(s,f)=>{s.ariaLabel=T('Kontynent');s.innerHTML=Object.entries(REG).map(([k,[n]])=>`<option value="${k}">${T(n)}</option>`).join('');s.onchange=()=>f(s.value)},
 // Napisy bez nakładania: miejsce dostaje ten, kto pyta pierwszy
 napisy=c=>{const Z=[],F=getComputedStyle(document.body).fontFamily;return(t,x,y,r,f,kol='#0a2038',a='center')=>{c.font=f+F;const w=c.measureText(t).width+6,h=r+4,x0=a=='center'?x-w/2:x-3,y0=y-h/2;for(const q of Z)if(x0<q[2]&&x0+w>q[0]&&y0<q[3]&&y0+h>q[1])return false;Z.push([x0,y0,x0+w,y0+h]);c.textAlign=a;c.textBaseline='middle';c.lineWidth=3;c.lineJoin='round';c.strokeStyle='#ffffffd9';c.strokeText(t,x,y);c.fillStyle=kol;c.fillText(t,x,y);return true}};
 // o: rysuj(c,V) maluje w pikselach strony; klik(V,px,py,e), ruch(V,px,py) zwraca podpis przy kursorze, zmiana() po zatrzymaniu, max: największe przybliżenie
 const nowa=(box,o)=>{const c=document.createElement('canvas'),g=c.getContext('2d');c.tabIndex=0;c.setAttribute('role','application');c.setAttribute('aria-label',T(o.opis));c.className='mc';box.prepend(c);
  const et=document.createElement('div');et.className='dym_';et.hidden=true;et.translate=false;box.append(et);
  let w=0,h=0,cx=0,cy=0,s=0,smin=.05,kl=0,lot=0,cz=0,do_=1,B,X1,Y1,W,H,cel_;const zas=r=>{B=REG[r][1];X1=WX(B[0]);Y1=WY(B[3]);W=WX(B[2])-X1;H=WY(B[1])-Y1;cel_=B;smin=Math.min(w/(W+300),h/(H+300))};zas('eu');
  const V={get s(){return s},get w(){return w},get h(){return h},px:X=>(X-cx)*s+w/2,py:Y=>(Y-cy)*s+h/2,X:x=>(x-w/2)/s+cx,Y:y=>(y-h/2)/s+cy,blisko:(X,Y,m=30)=>{const x=(X-cx)*s+w/2,y=(Y-cy)*s+h/2;return x>-m&&y>-m&&x<w+m&&y<h+m},swiat:(f)=>{g.save();g.setTransform(do_*s,0,0,do_*s,do_*(w/2-cx*s),do_*(h/2-cy*s));f(g,1/s);g.restore()}};
  const ogr=()=>{s=Math.max(smin,Math.min(o.max||2,s));const a=w/2/s,b=h/2/s;cx=2*a>W+400?X1+W/2:Math.max(X1+a-200,Math.min(X1+W+200-a,cx));cy=2*b>H+400?Y1+H/2:Math.max(Y1+b-200,Math.min(Y1+H+200-b,cy));c.style.touchAction=s>smin*1.02?'none':'pan-y'},
  rys=()=>{kl=0;if(!w)return;ogr();g.setTransform(do_,0,0,do_,0,0);o.rysuj(g,V)},od=()=>{kl||=requestAnimationFrame(rys)},koniec=()=>{clearTimeout(cz);cz=setTimeout(()=>o.zmiana?.(V),220)},
  dop=b=>{const x0=WX(b[0]),x1=WX(b[2]),y0=WY(b[3]),y1=WY(b[1]);return[(x0+x1)/2,(y0+y1)/2,Math.min(w/(x1-x0),h/(y1-y0))*.94]},
  lec=(x,y,z)=>{cancelAnimationFrame(lot);const a=[cx,cy,s];z=Math.max(smin,Math.min(o.max||2,z));koniec();if(!w||!c.offsetParent||matchMedia('(prefers-reduced-motion:reduce)').matches){[cx,cy,s]=[x,y,z];return od()}const t0=performance.now(),f=t=>{const p=Math.max(0,Math.min(1,(t-t0)/600)),e=1-(1-p)**3,q=a[2]*(z/a[2])**e,u=Math.abs(z/a[2]-1)<.02?e:(1/a[2]-1/q)/(1/a[2]-1/z);cx=a[0]+(x-a[0])*u;cy=a[1]+(y-a[1])*u;s=q;rys();if(p<1)lot=requestAnimationFrame(f)};lot=requestAnimationFrame(f)},
  zoom=(q,px=w/2,py=h/2)=>{const n=Math.max(smin,Math.min(o.max||2,s*q));if(Math.abs(n/s-1)<1e-4)return false;cancelAnimationFrame(lot);cel_=null;cx+=(px-w/2)*(1/s-1/n);cy+=(py-h/2)*(1/s-1/n);s=n;od();koniec();return true};
  new ResizeObserver(()=>{const r=box.getBoundingClientRect();if(!r.width||r.width==w&&r.height==h)return;w=r.width;h=r.height;do_=Math.min(2,devicePixelRatio||1);c.width=w*do_;c.height=h*do_;smin=Math.min(w/(W+300),h/(H+300));if(cel_)[cx,cy,s]=dop(cel_);cancelAnimationFrame(kl);rys();koniec()}).observe(box);
  const pk=new Map();let ru=0,ro=0;const poz=e=>{const r=c.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  c.addEventListener('wheel',e=>{if(zoom(Math.exp(-Math.max(-120,Math.min(120,e.deltaY*(e.deltaMode?30:1)))*.0024),...poz(e)))e.preventDefault()},{passive:false});
  c.onpointerdown=e=>{pk.set(e.pointerId,poz(e));if(pk.size==1)ru=0;if(pk.size==2){const[a,b]=[...pk.values()];ro=Math.hypot(a[0]-b[0],a[1]-b[1]);ru=99}c.setPointerCapture(e.pointerId)};
  c.onpointermove=e=>{const p=pk.get(e.pointerId),q=poz(e);if(!p){if(e.pointerType!='mouse')return;const t=o.ruch?.(V,...q);et.hidden=!t;c.style.cursor=t&&o.reka?'pointer':'';if(t){et.textContent=t;et.style.transform=`translate(${Math.max(4,Math.min(q[0]+14,w-et.offsetWidth-8))}px,${Math.max(6,q[1]-40)}px)`}return}
   pk.set(e.pointerId,q);if(pk.size==2){const[a,b]=[...pk.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1])||1;zoom(d/ro,(a[0]+b[0])/2,(a[1]+b[1])/2);ro=d;return}
   ru+=Math.hypot(q[0]-p[0],q[1]-p[1]);if(ru>4){cancelAnimationFrame(lot);cel_=null;et.hidden=true;cx-=(q[0]-p[0])/s;cy-=(q[1]-p[1])/s;od();koniec()}};
  c.onpointerup=e=>{if(!pk.delete(e.pointerId))return;if(ru<6)o.klik(V,...poz(e),e)};c.onpointercancel=e=>pk.delete(e.pointerId);c.onpointerleave=()=>et.hidden=true;
  c.onkeydown=e=>{const d={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(d){cel_=null;cx+=d[0]*60/s;cy+=d[1]*60/s;od();koniec()}else if(e.key=='+'||e.key=='=')zoom(1.4);else if(e.key=='-')zoom(1/1.4);else if(e.key=='Enter')o.klik(V,w/2,h/2,e);else return;e.preventDefault()};
  const z=box.querySelector('.zo');if(z)z.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.value=='0')return M_.cel();cel_=null;lec(cx,cy,s*(b.value=='+'?1.9:1/1.9))};
  const M_={V,od,region(r){cancelAnimationFrame(lot);zas(r);if(w)[cx,cy,s]=dop(B);od();koniec()},cel(b=B){cel_=b;if(w)lec(...dop(b));koniec()},do(x,y,z){cel_=w?null:[x-2.4,y-1.6,x+2.4,y+1.6];if(w)lec(WX(x),WY(y),Math.max(s,z||0))},ekran:(x,y)=>{const r=c.getBoundingClientRect();return[r.left+V.px(WX(x)),r.top+V.py(WY(y))]}};return M_};
 // Podkład wspólny dla obu map
 const granice=(V,M,kol,gr,woj)=>V.swiat((g,p)=>{const a=V.X(0),b=V.Y(0),c=V.X(V.w),d=V.Y(V.h);g.lineJoin='round';g.strokeStyle=kol;g.lineWidth=gr*p;for(const k of M.kr)if(k.o[0]<c&&k.o[2]>a&&k.o[1]<d&&k.o[3]>b)g.stroke(k.p);if(woj&&V.s>.22){g.lineWidth=.7*p;g.strokeStyle=woj;g.stroke(M.wo)}}),
 woda=(V,M,kol)=>V.swiat((g,p)=>{g.fillStyle=kol;if(V.s>.075)g.fill(M.je);g.strokeStyle=kol;g.lineCap='round';if(V.s>.11){g.lineWidth=(V.s>.3?1.6:1)*p;g.stroke(M.rz[0])}if(V.s>.32){g.lineWidth=p;g.stroke(M.rz[1])}}),
 miasta=(V,M,N,c,kol='#0a2038')=>{const pr=[0,.095,.15,.26,.5,.95];for(const m of M.m){if(V.s<pr[m.r]||!V.blisko(m.X,m.Y))continue;const x=V.px(m.X),y=V.py(m.Y),r=m.r<2?13:12;if(N(m.n,x,y-9,r,`${m.r<2?560:480} ${r}px `,kol)){c.beginPath();c.arc(x,y,1.8,0,7);c.fill()}}};
 return{WX,WY,LO,LA,REG,rg,dane,goly,nowa,napisy,obszary,kontynenty,granice,woda,miasta}
})();

# Sprawdza schematy przyrządów: napisy nie mogą się stykać ani wychodzić poza ramkę, w żadnym języku i stanie lotu.
# użycie: python3 schematy.py [katalog, w którym leży zbudowana strona aerium/] ; zrzuty trafiają do /tmp/sch-*.png
import subprocess,time,sys
from playwright.sync_api import sync_playwright
K=sys.argv[1] if len(sys.argv)>1 else '/tmp/pg';s=subprocess.Popen(['python3','-m','http.server','8177','-d',K],stderr=subprocess.DEVNULL,stdout=subprocess.DEVNULL);time.sleep(1);zle=0
ST='[{v:110,w:1.2,p:0,s:0,h:850,k:40,b:0,g:1,mx:1,mn:1},{v:190,w:-3,p:-35,s:.6,h:3200,k:200,b:.18,g:2.4,mx:3.1,mn:.4},{v:280,w:5,p:60,s:-1,h:5000,k:315,b:-.3,g:2,mx:2,mn:1},{v:0,w:-5,p:-60,s:1,h:0,k:0,b:.3,g:2,mx:2,mn:1}]'
try:
 with sync_playwright() as p:
  b=p.chromium.launch()
  for l in('pl','en'):
   g=b.new_page(viewport=dict(width=1300,height=900));g.on('pageerror',lambda e:print('BLAD',str(e)[:300]));g.add_init_script(f"localStorage.setItem('aerium-jezyk','{l}')");g.goto('http://localhost:8177/aerium/#o');g.wait_for_timeout(2500)
   for n in range(4):
    r=g.evaluate("""([ST,n])=>{const st=eval(ST)[n];document.body.innerHTML='<div id=k style="display:grid;grid-template-columns:repeat(4,310px);gap:12px;padding:8px;background:#dfe8ef"></div>';SCH.forEach((q,i)=>{const d=document.createElement('div');d.style='background:#f5fafd;position:relative;height:194px';d.innerHTML=`<svg viewBox="0 0 276 172" style="position:absolute;inset:0;width:100%">${q[0]}</svg><svg translate="no" viewBox="0 0 276 172" style="position:absolute;inset:0;width:100%">${q[1](st,WT.t)}</svg>`;k.append(d)});
     return new Promise(ok=>setTimeout(()=>{const Z=[];[...k.children].forEach((d,i)=>{const D=d.getBoundingClientRect(),T=[...d.querySelectorAll('text')].map(t=>{const b=t.getBoundingClientRect(),m=b.height*.2;return{t:t.textContent,l:b.left,r:b.right,u:b.top+m,d:b.bottom-m}});T.forEach((a,j)=>{if(a.l<D.left+1||a.r>D.right-1||a.d>D.bottom)Z.push(i+': poza ramką '+a.t);T.slice(j+1).forEach(c=>{if(a.l<c.r+1&&c.l<a.r+1&&a.u<c.d&&c.u<a.d)Z.push(i+': '+a.t+' × '+c.t)})})});ok(Z)},500))}""",[ST,n])
    g.screenshot(path=f'/tmp/sch-{l}{n}.png');zle+=len(r);print(l,n,r or 'OK')
finally:s.terminate()
sys.exit(bool(zle))

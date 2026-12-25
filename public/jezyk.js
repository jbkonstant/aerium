// Języki. Treść źródłowa jest po polsku; dla innych języków słownik podmienia teksty w chwili, gdy trafiają na stronę.
const WER=new URL(document.currentScript.src).search; // ?v=… dopisuje astro.py
const JEZYKI={pl:['Polski','<path fill="#fff" d="M0 0h24v8H0z"/><path fill="#d4213d" d="M0 8h24v8H0z"/>'],en:['English','<path fill="#012169" d="M0 0h24v16H0z"/><path stroke="#fff" stroke-width="3.200" d="m0 0 24 16M24 0 0 16"/><path stroke="#c8102e" stroke-width="1.300" d="m0 0 24 16M24 0 0 16"/><path stroke="#fff" stroke-width="5.200" d="M12 0v16M0 8h24"/><path stroke="#c8102e" stroke-width="3" d="M12 0v16M0 8h24"/>']};
const LANG=(()=>{let l;try{l=localStorage.getItem('aerium-jezyk')}catch{}return JEZYKI[l]?l:(navigator.languages||['pl']).some(x=>/^pl/i.test(x))?'pl':'en'})();
document.documentElement.lang=LANG;
const LC=LANG=='pl'?'pl-PL':'en-GB';
let SLOW={};
// Liczby w kluczu zastępuje #. Najpierw szukamy całego tekstu, potem zdanie po zdaniu.
const T=(()=>{const re=/\d+(?:[.,]\d+)?/g,one=s=>{if(!/\p{L}/u.test(s))return s;const e=SLOW[s];if(e!=null)return e;const n=s.match(re)||[],k=SLOW[s.replace(re,'#')];if(k==null){window.BRAK?.add(s.replace(re,'#'));return s}let i=0;return k.replace(/#(\d)?/g,(_,j)=>n[j?j-1:i++]??'')};
 return t=>{if(LANG=='pl'||typeof t!='string')return t;const m=t.match(/^(\s*)([\s\S]*?)(\s*)$/),s=m[2].replace(/\s+/g,' ');if(!s)return t;if(SLOW[s]!=null||SLOW[s.replace(re,'#')]!=null)return m[1]+one(s)+m[3];return m[1]+s.split(/(?<=[.!?:;]["”]?) (?=[\p{Lu}„(\d])/u).map(one).join(' ')+m[3]}})();
const slownik=LANG=='pl'?Promise.resolve():fetch(LANG+'.json'+WER).then(r=>{if(!r.ok)throw r.status;return r.json()}).then(d=>{SLOW=d;
 const A=['aria-label','placeholder','title','alt'],zr=new WeakMap(),txt=n=>{if(zr.get(n)===n.data||/^(SCRIPT|STYLE)$/.test(n.parentNode?.nodeName))return;const t=T(n.data);zr.set(n,t);if(t!==n.data)n.data=t},
 el=e=>{if(e.nodeType==3)return txt(e);if(e.nodeType!=1)return;const w=document.createTreeWalker(e,5);for(let n=e;n;n=w.nextNode())n.nodeType==3?txt(n):at(n)},at=n=>{for(const a of A)if(n.hasAttribute(a)){const v=n.getAttribute(a),t=T(v);if(t!==v)n.setAttribute(a,t)}};
 el(document.body);document.title=T(document.title);new MutationObserver(M=>{for(const m of M)m.type=='characterData'?txt(m.target):m.type=='attributes'?at(m.target):m.addedNodes.forEach(el)}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:A})});
document.addEventListener('DOMContentLoaded',()=>{const s=document.getElementById('jz');s.innerHTML=Object.entries(JEZYKI).map(([k,[n,f]])=>`<button type="button" value="${k}" lang="${k}" title="${n}" aria-label="${n}" aria-pressed="${k==LANG}"><svg viewBox="0 0 24 16" width="24" height="16" aria-hidden="true">${f}</svg></button>`).join('');s.onclick=e=>{const b=e.target.closest('button');if(!b||b.value==LANG)return;try{localStorage.setItem('aerium-jezyk',b.value)}catch{}location.reload()}});

// Pobiera prognozę Open-Meteo dla siatki punktów i zapisuje ją jako mały plik strony. Uruchamia go workflow kilka razy na dobę,
// więc przeglądarki odwiedzających nie łączą się z obcym serwisem. Gdy pobranie się nie uda, zostaje ostatni dobry plik ze strony.
import {readFileSync,writeFileSync} from 'node:fs';
const wy=process.argv[2]||'public/prognoza.json',S=JSON.parse(readFileSync(new URL('siatka.json',import.meta.url))),DNI=5,G=[...Array(14)].map((_,i)=>i+7),POZ=[950,925,900,850,800,700];
// nazwa: skala zapisu (wartość = liczba / skala)
const V={temperature_2m:10,dew_point_2m:10,precipitation:10,precipitation_probability:1,cloud_cover_low:1,cloud_cover_mid:1,cloud_cover_high:1,shortwave_radiation:1,wind_speed_10m:10,wind_gusts_10m:10,wind_direction_10m:1,cape:1,...Object.fromEntries(POZ.flatMap(p=>[[`temperature_${p}hPa`,10],[`geopotential_height_${p}hPa`,1],[`relative_humidity_${p}hPa`,1]])),...Object.fromEntries([925,850,700].flatMap(p=>[[`wind_speed_${p}hPa`,10],[`wind_direction_${p}hPa`,1]]))};
export const zloz=(J,teraz=new Date())=>{
 if(J.length!=S.length)throw Error(`punktów ${J.length}, a miało być ${S.length}`);
 const t=J[0].hourly.time,idx=t.map((q,i)=>G.includes(+q.slice(11,13))?i:-1).filter(i=>i>=0).slice(0,DNI*G.length);if(idx.length!=DNI*G.length)throw Error('za mało godzin');
 const v=Object.fromEntries(Object.entries(V).map(([n,s])=>[n,[s,J.flatMap(j=>idx.map(i=>{const q=j.hourly[n]?.[i];return q==null?null:Math.round(q*s)}))]]));
 for(const n of['temperature_2m','dew_point_2m','shortwave_radiation','temperature_850hPa','geopotential_height_850hPa'])if(v[n][1].filter(q=>q==null).length>v[n][1].length*.02)throw Error('braki w '+n);
 return{czas:teraz.toISOString().slice(0,16)+'Z',od:t[idx[0]].slice(0,10),godz:G,p:J.map((j,i)=>[...S[i],Math.round(j.elevation||0)]),v}};
if(process.argv[1]?.endsWith('prognoza.mjs')){
 try{const u=new URL('https://api.open-meteo.com/v1/forecast');for(const[k,q]of Object.entries({latitude:S.map(p=>p[0]),longitude:S.map(p=>p[1]),hourly:Object.keys(V),forecast_days:DNI,wind_speed_unit:'ms',timezone:'Europe/Warsaw'}))u.searchParams.set(k,q);
  let J;for(let i=0;i<3&&!J;i++){const r=await fetch(u,{signal:AbortSignal.timeout(6e4)});if(r.ok)J=[].concat(await r.json());else{console.log('odpowiedź',r.status,(await r.text()).slice(0,200));await new Promise(k=>setTimeout(k,2e4))}}
  if(!J)throw Error('serwis nie odpowiada');writeFileSync(wy,JSON.stringify(zloz(J)));console.log('prognoza zapisana, punktów',J.length)}
 catch(e){console.log('nie pobrano:',e.message);const r=await fetch('https://aerium.com.pl/prognoza.json').catch(()=>null);if(r?.ok){writeFileSync(wy,await r.text());console.log('zostaje poprzednia prognoza')}}
}

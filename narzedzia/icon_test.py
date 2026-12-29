# Czy warunki() w icon.py i licz() w pogoda.js dają to samo: python3 narzedzia/icon_test.py
import json,subprocess,pathlib,numpy as np
from icon import warunki,POZ
R=np.random.default_rng(1);n=4000;u=lambda a,b:R.uniform(a,b,n);T,ele=u(-5,35),u(0,1200);Td=T-u(-1,20);S,wi,cape,nis=u(200,900),u(0,10),u(0,1500),u(0,100);po=wi*u(1,2);op=np.where(R.random(n)<.7,0,u(0,1));zz=[540,760,990,1460,1950,3010];gr=u(.0065,.0105)
hp=[z+u(-30,30) for z in zz];tp=[T-gr*(h-ele)+u(-1,1) for h in hp];P=np.stack(warunki(T,np.minimum(Td,T),S,wi,po,op,cape,nis,tp,hp,ele),1)
H=dict(time=['2026-06-01T12:00']*n,temperature_2m=T,dew_point_2m=np.minimum(Td,T),shortwave_radiation=S,wind_speed_10m=wi,wind_gusts_10m=po,precipitation=op,cape=cape,cloud_cover_low=nis)
for p,t,h in zip(POZ,tp,hp):H[f'temperature_{p}hPa']=t;H[f'geopotential_height_{p}hPa']=h
js=(pathlib.Path(__file__).parent.parent/'public/pogoda.js').read_text()+';const D=JSON.parse(require("fs").readFileSync(0));console.log(JSON.stringify(D.e.map((e,i)=>{const g=pogoda.licz(D.H,i,e);return[g.zi,g.pc,g.z,g.no,g.pk]})))'
J=np.array(json.loads(subprocess.run(['node','-e',js],input=json.dumps(dict(e=ele.tolist(),H={k:v if k=='time' else v.tolist() for k,v in H.items()})),capture_output=True,text=True,check=True).stdout))
assert (np.abs(J-P).max(0)<[1e-3]*4+[1.01]).all() and (np.abs(J-P)[:,4]>.5).mean()<.002,np.abs(J-P).max(0);print('zgodne, lotnych',(P[:,4]>0).mean())

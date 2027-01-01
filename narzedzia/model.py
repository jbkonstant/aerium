# Pakuje model 3D bez straty: public/szybowiec.json -> public/szybowiec.gz (czyta go load() w scena3d.js). Uruchom po każdej zmianie modelu: python3 narzedzia/model.py
# Układ po rozpakowaniu: długość nagłówka (uint32), nagłówek JSON, a potem dla wszystkich części razem różnice kolejnych wartości, osobno bajty młodsze i starsze:
# x, y, z (int16), normalne x, y, z (int8), trójkąty (uint16), zacienienie (uint8).
import json,gzip,struct,pathlib,numpy as np
P=pathlib.Path(__file__).parent.parent/'public';D=json.load(open(P/'szybowiec.json'));Z={c:i for i,c in enumerate('0123456789abcdefghijklmnopqrstuvwxyz')}
def roz(L,t):q=np.concatenate([np.diff(np.asarray(a,np.int64),prepend=0) for a in L]).astype(t);return q.view(np.uint8).reshape(len(q),-1).T.tobytes()
H=[{**{k:v for k,v in d.items() if k not in('p','r','t','ao')},'a':len(d['p'])//3,'b':len(d['t'])} for d in D];assert all(len(d.get('ao') or '')in(0,h['a']) for d,h in zip(D,H)) and max(max(map(abs,d['p'])) for d in D)<32768 and max(h['a'] for h in H)<65536
h=json.dumps(H,separators=(',',':'),ensure_ascii=False).encode();b=struct.pack('<I',len(h))+h
for i in range(3):b+=roz([d['p'][i::3] for d in D],np.int16)
for i in range(3):b+=roz([d['r'][i::3] for d in D],np.int8)
b+=roz([d['t'] for d in D],np.uint16)+roz([[Z[c] for c in d['ao']] if d.get('ao') else [36]*q['a'] for d,q in zip(D,H)],np.uint8)
(P/'szybowiec.gz').write_bytes(gzip.compress(b,9,mtime=0));print((P/'szybowiec.json').stat().st_size,'->',(P/'szybowiec.gz').stat().st_size)

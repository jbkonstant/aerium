# Prognoza dla Europy z otwartych danych DWD (model ICON-EU, CC BY 4.0). Uruchamia ją workflow po każdym głównym przebiegu modelu.
# python3 icon.py KATALOG [adres działającej strony, z której bierze gotowe pliki, gdy przebieg się nie zmienił]
# Wynik: spis.json, warstwy mapy <warstwa>-<dzień>.gz (uint8, różnice w wierszu) i kafle ze szczegółami k<w>-<k>.gz (int16, różnice w wierszu).
import sys,os,json,gzip,math,time,urllib.request,urllib.error,datetime as dt
from concurrent.futures import ThreadPoolExecutor
from zoneinfo import ZoneInfo
import numpy as np
URL=os.environ.get('ICON_URL','https://opendata.dwd.de/weather/nwp/v1/m/icon-eu/p/');UTC=dt.timezone.utc;PL=ZoneInfo('Europe/Warsaw')
Y0,Y1,X0,X1=34.5,70.5,-11.,42.;DY,DX=.125,.1875;NY,NX=round((Y1-Y0)/DY)+1,int((X1-X0)/DX)+1 # siatka mapy, od południa i od zachodu
GODZ=list(range(8,20));DNI=5;POZ=[950,925,900,850,800,700];WP=[925,850,700]
POJ=['T_2M','TD_2M','U_10M','V_10M','VMAX_10M','TOT_PREC','CLCL','CLCM','CLCH','ASWDIR_S','ASWDIFD_S','CAPE_ML']
SUMY={'TOT_PREC','ASWDIR_S','ASWDIFD_S'}
def nazwa(r,v,f,p=None):return f"{URL}{v}/{f'lvt1/100/lv1/{p*100}/' if p else ''}r/{r:%Y-%m-%dT%H}%3A00/s/PT{f:03d}H00M.grib2"
def pobierz(u,proby=5):
    for i in range(proby):
        try:
            with urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'aerium.com.pl'}),timeout=30) as o:
                b=[];t=time.time()
                while c:=o.read1(1<<20):
                    b.append(c)
                    if time.time()-t>60:raise TimeoutError('za wolno')
                b=b''.join(b)
                if len(b)!=int(o.headers.get('Content-Length') or len(b)):raise OSError('urwane pobieranie')
                return b
        except Exception as e:
            if getattr(e,'code',0)==404 or i==proby-1:print('nie pobrano',u.split('/p/')[-1],e);raise
            time.sleep(2*(i+1))
def jest(u):
    try:
        with urllib.request.urlopen(urllib.request.Request(u,method='HEAD',headers={'User-Agent':'aerium.com.pl'}),timeout=30) as o:return o.status==200
    except Exception:return False
def ostatni(): # ostatni kompletny przebieg główny
    t=dt.datetime.now(UTC).replace(minute=0,second=0,microsecond=0);t-=dt.timedelta(hours=t.hour%6)
    for i in range(6):
        r=t-dt.timedelta(hours=6*i)
        if jest(nazwa(r,'CAPE_ML',120)) and jest(nazwa(r,'V',120,700)):return r
    raise SystemExit('brak przebiegu modelu')
def odczyt(b):
    import eccodes as E
    h=E.codes_new_from_message(b)
    try:E.codes_set(h,'missingValue',9999.);a=E.codes_get_values(h).astype(np.float32);return np.where(a==9999,0,a) # brak wartości (CAPE, chmury) znaczy zero
    finally:E.codes_release(h)
OCZKA=None
def siatka(r): # siatka modelu to trójkąty: każdy trafia do oczka mapy, a puste oczka daleko na północy biorą najbliższy
    global OCZKA
    from scipy.spatial import cKDTree
    la,lo=(odczyt(pobierz(nazwa(r,v,0))).astype(float) for v in('CLAT','CLON'));k=57.29577951 if np.abs(la).max()<3.2 else 1.;la*=k;lo=(lo*k+180)%360-180;assert len(la)==len(lo)>5e5 and la.max()>Y1-.1 and lo.max()>X1-.1,(len(la),la.max(),lo.max())
    j,i=np.rint((la-Y0)/DY).astype(int),np.rint((lo-X0)/DX).astype(int);w=np.flatnonzero((j>=0)&(j<NY)&(i>=0)&(i<NX));g=j[w]*NX+i[w];n=np.bincount(g,minlength=NY*NX);p=np.flatnonzero(n==0)
    x=lambda a,o:np.stack([a,o*np.cos(np.radians(a))],1);bl=cKDTree(x(la,lo)).query(x(Y0+p//NX*DY,X0+p%NX*DX))[1] if len(p) else p;OCZKA=(w,g,np.maximum(n,1),p,bl,len(la));print('oczek mapy',NY*NX,'pustych',len(p))
def pole(u): # średnia z trójkątów modelu w oczku mapy
    a=odczyt(pobierz(u));w,g,n,p,bl,N=OCZKA;assert len(a)==N,(u,len(a));q=np.bincount(g,a[w],NY*NX)/n;q[p]=a[bl];return q.reshape(NY,NX).astype(np.float32)
def warunki(T,Td,S,wi,po,op,cape,nis,tp,hp,ele): # to samo co licz() w pogoda.js; zgodność pilnuje narzedzia/icon_test.py
    z0=np.zeros(T.shape);r0=np.zeros(T.shape);zi=np.zeros(T.shape);kon=np.zeros(T.shape,bool)
    for t,h in zip(tp,hp):
        H=h-ele;ok=(H>=100)&~kon;r=T-.0098*H-t;st=ok&(r<=0);zi=np.where(st,z0+(H-z0)*np.where(r0>0,r0/np.where(r0-r==0,1,r0-r),0),zi);kon|=st;ko=ok&~st;z0=np.where(ko,H,z0);r0=np.where(ko,r,r0)
    zi=np.where(kon,zi,z0);pc=125*np.maximum(0,T-Td);z=np.minimum(zi,pc);no=np.maximum(0,np.cbrt(9.81/(T+273)*.3*np.maximum(0,S-50)/1206*z)-.75)
    lin=lambda v,a,b:np.clip((v-a)/(b-a),0,1);lot=(S>10)&(op<.2)&(wi<9)&(po<13)&~((cape>=800)&(op>=.2))&~((nis>70)&(pc<400))
    pk=np.where(~lot|(z<500)|(no<.3),0,np.floor(40*lin(z,500,1800)+35*lin(no,.2,1.6)+15*(1-lin(wi,5,10))+10*(1-lin(zi-pc,1200,2500))+.5));return zi,pc,z,no,pk
WAR={'ocena':(0,.5),'z':(0,20),'no':(0,.02),'pc':(0,20),'T':(-45,.4),'td':(0,.15),'S':(0,4),'wi':(0,.2),'po':(0,.3),'w85':(0,.3),'nis':(0,.5),'wys':(0,.5),'op':(0,.1),'cape':(0,20)} # początek zakresu, krok zapisu
KP=[('temperature_2m',10),('dew_point_2m',10),('precipitation',10),('cloud_cover_low',1),('cloud_cover_mid',1),('cloud_cover_high',1),('shortwave_radiation',1),('wind_u_10m',10),('wind_v_10m',10),('wind_gusts_10m',10),('cape',1)]
KC=[(f'{v}_{p}hPa',s) for v,s,L in(('temperature',10,POZ),('geopotential_height',1,POZ),('relative_humidity',1,POZ),('wind_u',10,WP),('wind_v',10,WP)) for p in L]
ICN={'temperature':'T','geopotential_height':'FI','relative_humidity':'RELHUM','wind_u':'U','wind_v':'V'};PRO=[6,9,12,15,18] # godziny profili, UTC
KR=2;KN=10 # kafel: co drugi punkt mapy, 10 oczek i wspólny brzeg
def roz8(a):return np.diff(a.astype(np.uint8),axis=-1,prepend=np.uint8(0)).astype(np.uint8).tobytes()
def roz16(a):return np.diff(a.astype('<i2'),axis=-1,prepend=np.int16(0)).astype('<i2').tobytes()
def zestrony(wy,strona,S): # gotowe pliki z działającej strony
    with ThreadPoolExecutor(16) as e:
        for n,b in zip(S['pliki'],e.map(lambda n:pobierz(strona+n),S['pliki'])):open(f'{wy}/{n}','wb').write(b)
    json.dump(S,open(wy+'/spis.json','w'),separators=(',',':'));print('pobrane ze strony',S['przebieg'],len(S['pliki']))
def main(wy,strona=None):
    os.makedirs(wy,exist_ok=True);S=None
    if strona:
        try:S=json.loads(pobierz(strona+'spis.json',2));S=S if S.get('wersja')==1 else None
        except Exception as e:print('na stronie nie ma prognozy:',e)
    try:
        r=ostatni();print('przebieg',r)
        if S and S['przebieg']==f'{r:%Y-%m-%dT%HZ}':return zestrony(wy,strona,S)
        licz(wy,r)
    except (Exception,SystemExit) as e: # stara prognoza jest lepsza niż żadna; przeglądarka sama odrzuci starszą niż 36 godzin
        print('::warning::prognoza:',repr(e))
        if S:zestrony(wy,strona,S)
def licz(wy,r):
    d0=r.astimezone(PL).date()+dt.timedelta(days=int(r.hour>=12));D=[d0+dt.timedelta(days=i) for i in range(DNI)]
    FH=[[min(120,max(1,int((dt.datetime(d.year,d.month,d.day,g,tzinfo=PL)-r).total_seconds()//3600))) for g in GODZ] for d in D]
    PH=[[min(120,max(0,int((dt.datetime(d.year,d.month,d.day,h,tzinfo=UTC)-r).total_seconds()//3600))) for h in PRO] for d in D]
    trzy=lambda f:(f//3*3,min(120,-(-f//3)*3)) # na wysokościach wystarczą dane co trzy godziny
    pot={(v,x,None) for q in FH for f in q for v in POJ for x in(f,f-1 if v in SUMY else f,*trzy(f)) if x>0}
    PF={x for q in FH for f in q for x in trzy(f)}|{f for q in PH for f in q};pot|={(v,f,p) for f in PF for v,L in(('T',POZ),('FI',POZ),('RELHUM',POZ),('U',WP),('V',WP)) for p in L}
    siatka(r);hs=pole(nazwa(r,'HSURF',0));print('plików',len(pot),flush=True);t0=time.time();pot=sorted(pot,key=str)
    def moze(q):
        try:return pole(nazwa(r,*q))
        except urllib.error.HTTPError as e:
            if e.code!=404:raise
    with ThreadPoolExecutor(16) as e:P=dict(zip(pot,e.map(moze,pot)))
    for q in(br:=[q for q in pot if P[q] is None]): # godziny, których DWD nie podaje, liczymy z sąsiednich; sumy i średnie od początku prognozy przez przyrost
        v,f,p=q;F=[x for w,x,o in pot if (w,o)==(v,p) and P[w,x,o] is not None and (w,x,o) not in br];a=max((x for x in F if x<f),default=None);b=min((x for x in F if x>f),default=None);m=(lambda k:k) if v[:3]=='ASW' else (lambda k:1)
        if a is None and b is None or (b or f)-(a or f)>14:raise RuntimeError(f'brak danych {q}')
        P[q]=P[v,b,p] if a is None else P[v,a,p] if b is None else (P[v,a,p]*m(a)+(P[v,b,p]*m(b)-P[v,a,p]*m(a))*((f-a)/(b-a)))/m(f)
    print('brakujące',len(br),sorted({(v,f) for v,f,_ in br})[:40])
    print('pobrane',round(time.time()-t0),'s',flush=True);la,lo=np.meshgrid(Y0+np.arange(NY)*DY,X0+np.arange(NX)*DX,indexing='ij')
    def w(v,f,p=None):
        a,b=(f,f) if p is None else trzy(f);A=P[v,a,p];return A if a==b else A+(P[v,b,p]-A)*((f-a)/(b-a))
    def suma(v,f): # przyrost na godzinę; promieniowanie jest w plikach średnią od początku prognozy
        m=(lambda k:1) if v=='TOT_PREC' else (lambda k:k);return P[v,f,None]*m(f)-(P[v,f-1,None]*m(f-1) if f>1 else 0)
    pliki=[];KD={n:[] for n,_ in KP};KQ={n:[] for n,_ in KC}
    def zapisz(n,b):open(f'{wy}/{n}','wb').write(gzip.compress(b,9,mtime=0));pliki.append(n)
    for di in range(DNI):
        W={k:[] for k in WAR};K={'wi':[],'w85':[]}
        for f in FH[di]:
            T=w('T_2M',f)-273.15;Td=np.minimum(w('TD_2M',f)-273.15,T);u,v=w('U_10M',f),w('V_10M',f);wi=np.hypot(u,v);po=np.maximum(w('VMAX_10M',f),wi);op=np.maximum(0,suma('TOT_PREC',f));S=np.maximum(0,suma('ASWDIR_S',f)+suma('ASWDIFD_S',f));c=w('CAPE_ML',f).clip(0);nis,sr,gor=(w(q,f).clip(0,100) for q in('CLCL','CLCM','CLCH'))
            zi,pc,z,no,pk=warunki(T,Td,S,wi,po,op,c,nis,[w('T',f,p)-273.15 for p in POZ],[w('FI',f,p)/9.80665 for p in POZ],hs);u8,v8=w('U',f,850),w('V',f,850)
            for k,q in dict(ocena=pk,z=z,no=no,pc=pc,T=T,td=T-Td,S=S,wi=wi,po=po,w85=np.hypot(u8,v8),nis=nis,wys=np.maximum(sr,gor),op=op,cape=c).items():W[k].append(q)
            for k,a,b in(('wi',u,v),('w85',u8,v8)):K[k].append((np.degrees(np.arctan2(-a,-b))+360)%360)
            for (n,_),q in zip(KP,(T,Td,op,nis,sr,gor,S,u,v,po,c)):KD[n].append(q[::KR,::KR])
        for k,(a,s) in WAR.items():
            q=np.rint((np.stack(W[k])-a)/s).clip(0,254);zapisz(f'{k}-{di}.gz',roz8(np.concatenate([q,np.rint(np.stack(K[k])/2)%180]) if k in K else q))
        for f in PH[di]:
            for n,_ in KC:v,p=n.rsplit('_',1);a=P[ICN[v],f,int(p[:-3])];KQ[n].append((a-273.15 if v=='temperature' else a/9.80665 if v[0]=='g' else a)[::KR,::KR])
    e=hs[::KR,::KR];ny,nx=e.shape;kafle=[];A=[np.stack(KD[n])*s for n,s in KP]+[np.stack(KQ[n])*s for n,s in KC]
    for j in range(0,ny-1,KN):
        for i in range(0,nx-1,KN):
            J=np.minimum(np.arange(j,j+KN+1),ny-1);I=np.minimum(np.arange(i,i+KN+1),nx-1)
            if e[np.ix_(J,I)].max()<2:continue # samo morze
            zapisz(f'k{j//KN}-{i//KN}.gz',b''.join(roz16(np.rint(a[...,J,:][...,I]).clip(-32768,32767)) for a in[e]+A));kafle.append(f'{j//KN}-{i//KN}')
    json.dump(dict(wersja=1,przebieg=f'{r:%Y-%m-%dT%HZ}',czas=f'{dt.datetime.now(UTC):%Y-%m-%dT%H:%MZ}',dni=[str(d) for d in D],godz=GODZ,siatka=[Y0,X0,DY,DX,NY,NX],warstwy=WAR,kafel=[KR,KN],pojedyncze=KP,cisnienia=KC,profile=PRO,strefa=[int(dt.datetime(d.year,d.month,d.day,12,tzinfo=PL).utcoffset().total_seconds()//3600) for d in D],kafle=kafle,pliki=pliki),open(wy+'/spis.json','w'),separators=(',',':'))
    print('gotowe',len(pliki),'plików',sum(os.path.getsize(f'{wy}/{n}') for n in pliki)//1024,'kB, warstwy',sum(os.path.getsize(f'{wy}/{n}') for n in pliki if n[0]!='k')//1024,'kB')
if __name__=='__main__':main(*sys.argv[1:])

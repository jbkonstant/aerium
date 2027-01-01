# Prognoza dla pozostałych kontynentów z globalnego modelu ICON (DWD, CC BY 4.0). Ten sam format co icon.py, osobny katalog na region.
# python3 swiat.py KATALOG; jeśli katalog ma już najnowszy przebieg, nic nie robi. Godziny są miejscowe: każde oczko siatki ma swoją strefę czasową (swiat-strefy.npz).
import os,sys,json,time,shutil,datetime as dt
from concurrent.futures import ThreadPoolExecutor
from zoneinfo import ZoneInfo
import numpy as np,icon
icon.URL=os.environ.get('ICON_SWIAT_URL','https://opendata.dwd.de/weather/nwp/v1/m/icon/p/')
from icon import nazwa,GODZ,DNI,WAR,KP,WP,KR,KN,roz8,roz16,UTC
POZ=[950,925,900,850,800,700,600,500] # dwa poziomy więcej niż w Europie: nad wysoko położonymi pustyniami kominy sięgają 5 km n.p.m.
D=.25;REG={'apn':(-170,7,'America/Denver'),'apd':(-82,-56,'America/Sao_Paulo'),'afr':(-26,-36,'Africa/Cairo'),'azj':(26,-11,'Asia/Kolkata'),'oce':(110,-48,'Australia/Sydney')} # lewy dolny róg, strefa, od której liczymy dni
KROK=3;KON=129;PROF=[8,11,14,17,20] # co ile godzin bierzemy dane; godziny miejscowe profili
KC=[(f'{v}_{p}hPa',s) for v,s,L in(('temperature',10,POZ),('geopotential_height',1,POZ),('relative_humidity',1,POZ),('wind_u',10,WP),('wind_v',10,WP)) for p in L];ICN=icon.ICN
POJ=icon.POJ;S0=np.load(os.path.join(os.path.dirname(os.path.abspath(__file__)),'swiat-strefy.npz'));STR=[str(s) for s in S0['strefy']]
MA={r:S0[r]>0 for r in REG};TZ=np.concatenate([S0[r][MA[r]] for r in REG]).astype(int)-1;N=len(TZ)
WSP=np.concatenate([np.argwhere(MA[r])*D+np.array(REG[r][1::-1]) for r in REG]);LA,LO=WSP.T # wszystkie oczka z lądem w jednym ciągu
def oczka(la,lo): # które trójkąty modelu trafiają do którego oczka; puste oczka biorą najbliższy trójkąt
    from scipy.spatial import cKDTree
    k=57.29577951 if np.abs(la).max()<3.2 else 1.;la=la*k;lo=(lo*k+180)%360-180;assert len(la)>2e6 or 'PROBA' in os.environ,len(la)
    w=[];g=[];od=0
    for r,(x0,y0,_) in REG.items():
        m=MA[r];nr=np.full(m.shape,-1);nr[m]=od+np.arange(m.sum());od+=int(m.sum());j,i=np.rint((la-y0)/D).astype(int),np.rint((lo-x0)/D).astype(int);q=np.flatnonzero((j>=0)&(j<m.shape[0])&(i>=0)&(i<m.shape[1]));c=nr[j[q],i[q]];w.append(q[c>=0]);g.append(c[c>=0])
    w,g=np.concatenate(w),np.concatenate(g);n=np.bincount(g,minlength=N);p=np.flatnonzero(n==0);x=lambda a,o:np.stack([np.cos(np.radians(a))*np.cos(np.radians(o)),np.cos(np.radians(a))*np.sin(np.radians(o)),np.sin(np.radians(a))],1)
    bl=cKDTree(x(la,lo)).query(x(LA[p],LO[p]))[1];print('oczek',N,'pustych',len(p));return w,g,np.maximum(n,1),p,bl,len(la)
def ostatni():
    t=dt.datetime.now(UTC).replace(minute=0,second=0,microsecond=0);t-=dt.timedelta(hours=t.hour%12) # dwa przebiegi na dobę: każdy to kilka GB do pobrania
    for i in range(4):
        r=t-dt.timedelta(hours=12*i)
        if icon.jest(nazwa(r,'CAPE_ML',KON)) and icon.jest(nazwa(r,'V',KON,700)):return r
    raise SystemExit('brak przebiegu modelu')
def slonce(t): # kosinus odległości słońca od zenitu w każdym oczku; t to godziny UTC od przebiegu (osobno dla oczka)
    d=R0.timetuple().tm_yday-1+(R0.hour+t)/24;e=np.radians(-23.44*np.cos(2*np.pi*(d+10)/365.25));h=np.radians(((R0.hour+t)%24-12)*15+LO);a=np.radians(LA);return np.maximum(0,np.sin(a)*np.sin(e)+np.cos(a)*np.cos(e)*np.cos(h))
i16=lambda a:np.rint(a).clip(-32768,32767).astype(np.int16)
def main(wy):
    global R0
    r=R0=ostatni();cel=f'{r:%Y-%m-%dT%HZ}'
    try:
        if json.load(open(f'{wy}/oce/spis.json'))['przebieg']==cel:return print('bez zmian',cel)
    except (OSError,ValueError,KeyError):pass
    print('przebieg',cel,flush=True);t0=time.time();od=lambda v:icon.odczyt(icon.pobierz(nazwa(r,v,0))).astype(float);w,g,n,p,bl,NT=oczka(od('CLAT'),od('CLON'))
    def pole(q):
        a=icon.odczyt(icon.pobierz(nazwa(r,*q)));assert len(a)==NT,(q,len(a));o=np.bincount(g,a[w],N)/n;o[p]=a[bl];return o.astype(np.float32)
    hs=pole(('HSURF',0));K=range(0,KON+1,KROK);pot=[(v,f,l) for v,L in[(v,[None]) for v in POJ]+[(ICN[v],L) for v,L in(('temperature',POZ),('geopotential_height',POZ),('relative_humidity',POZ),('wind_u',WP),('wind_v',WP))] for l in L for f in K if f or v not in icon.SUMY|{'VMAX_10M'}]
    def moze(q):
        try:return pole(q)
        except Exception as e:print('::warning::brak pola',q,repr(e)[:80]);return None
    P={}
    with ThreadPoolExecutor(12) as e:
        for nr,((v,f,l),a) in enumerate(zip(pot,e.map(moze,pot))):
            if nr%200==0:print('pole',nr,'z',len(pot),round(time.time()-t0),'s',flush=True)
            T=P.setdefault((v,l),np.zeros((len(K),N),np.float32));i=f//KROK
            if a is None:
                if f<KROK*2:raise RuntimeError(f'brak danych {v,f,l}')
                T[i]=T[i-1]*((f-KROK)/f if v[:3]=='ASW' else 1) # pojedyncza dziura: stan z poprzednich trzech godzin, suma bez przyrostu
            else:T[i]=a
    P['VMAX_10M',None][0]=P['VMAX_10M',None][1];print('pobrane',len(pot),round(time.time()-t0),'s',flush=True);ix=np.arange(N)
    for v in icon.SUMY:
        T=P[v,None]
        if v!='TOT_PREC':T*=np.array(K,np.float32)[:,None] # średnia od początku prognozy na sumę
    SL=P['ASWDIR_S',None]+P['ASWDIFD_S',None];SP=np.maximum(0,np.diff(SL,axis=0))/KROK;mu=np.stack([sum(slonce(np.full(N,f+h)) for h in(.5,1.5,2.5))/3 for f in K[:-1]]);prz=np.where(mu>.03,np.minimum(SP/np.maximum(mu,.03),1300),0).astype(np.float32);del SL,SP,mu # ile słońca przepuszcza niebo w każdym trzygodzinnym kroku
    def w_(v,f,l=None):
        T=P[v,l];s=np.clip(f/KROK,0,len(K)-1);a=np.minimum(s.astype(int),len(K)-2);t=(s-a).astype(np.float32);return T[a,ix]*(1-t)+T[a+1,ix]*t
    def krok(T,f):return T[np.clip((f/KROK).astype(int),0,len(K)-2),ix]
    OP=np.maximum(0,np.diff(P['TOT_PREC',None],axis=0))/KROK
    dzien0={}
    for rg,(_,_,s) in REG.items(): # dane są gotowe około pięciu godzin po starcie modelu: pierwszy dzień to ten, który wtedy trwa
        l=(r+dt.timedelta(hours=5)).astimezone(ZoneInfo(s));dzien0[rg]=l.date()+dt.timedelta(days=int(l.hour>=20))
    RG=np.repeat(np.arange(len(REG)),[int(MA[q].sum()) for q in REG])
    def czas(d,godz): # godzina miejscowa na godziny od przebiegu
        o=np.zeros((len(REG),len(STR)),np.float32)
        for k,q in enumerate(REG):
            a=dzien0[q]+dt.timedelta(days=d)
            for m in np.unique(TZ[RG==k]):o[k,m]=(dt.datetime(a.year,a.month,a.day,godz,tzinfo=ZoneInfo(STR[m]))-r).total_seconds()/3600
        return np.clip(o[RG,TZ],0,KON)
    def zbior(f): # wszystkie pola dla godziny f
        T=w_('T_2M',f)-273.15;Td=np.minimum(w_('TD_2M',f)-273.15,T);u,v=w_('U_10M',f),w_('V_10M',f);wi=np.hypot(u,v);return T,Td,krok(OP,f-.5),*(w_(q,f).clip(0,100) for q in('CLCL','CLCM','CLCH')),krok(prz,f-.5)*slonce(f-.5),u,v,np.maximum(w_('VMAX_10M',f),wi),w_('CAPE_ML',f).clip(0)
    od_=np.cumsum([0]+[int(MA[q].sum()) for q in REG]);pliki={q:[] for q in REG};KD={n_:[] for n_,_ in KP};KQ={n_:[] for n_,_ in KC}
    cel_=wy;wy+='.nowe';shutil.rmtree(wy,True) # stara prognoza zostaje, dopóki nowa nie jest gotowa w całości
    for q in REG:os.makedirs(f'{wy}/{q}')
    def siatka(rg,a,puste):
        k=list(REG).index(rg);m=MA[rg];S=np.full((len(a),*m.shape),puste,a.dtype);S[:,m]=a[:,od_[k]:od_[k+1]];return S
    def zapisz(rg,n_,b):open(f'{wy}/{rg}/{n_}','wb').write(icon.gzip.compress(b,9,mtime=0));pliki[rg].append(n_)
    for d in range(DNI):
        W={k:[] for k in WAR};KI={'wi':[],'w85':[]}
        for h in GODZ:
            f=czas(d,h);Z=zbior(f);T,Td,op,nis,sr,gor,S,u,v,po,c=Z;wi=np.hypot(u,v);zi,pc,z,no,pk=icon.warunki(T,Td,S,wi,po,op,c,nis,[w_('T',f,l)-273.15 for l in POZ],[w_('FI',f,l)/9.80665 for l in POZ],hs);u8,v8=w_('U',f,850),w_('V',f,850)
            for k,q in dict(ocena=pk,z=z,no=no,pc=pc,T=T,td=T-Td,S=S,wi=wi,po=po,w85=np.hypot(u8,v8),nis=nis,wys=np.maximum(sr,gor),op=op,cape=c).items():W[k].append(q.astype(np.float32))
            for k,a,b in(('wi',u,v),('w85',u8,v8)):KI[k].append((np.degrees(np.arctan2(-a,-b))+360)%360)
            for (n_,s),q in zip(KP,Z):KD[n_].append(i16(q*s))
        for k,(a,s) in WAR.items():
            q=np.rint((np.stack(W[k])-a)/s).clip(0,254);q=np.concatenate([q,np.rint(np.stack(KI[k])/2)%180]) if k in KI else q
            for rg in REG:zapisz(rg,f'{k}-{d}.gz',roz8(siatka(rg,q.astype(np.uint8),255)))
        for h in PROF:
            f=czas(d,h)
            for n_,s in KC:v,l=n_.rsplit('_',1);a=w_(ICN[v],f,int(l[:-3]));KQ[n_].append(i16((a-273.15 if v=='temperature' else a/9.80665 if v[0]=='g' else a)*s))
    P.clear();del prz,OP;A=np.stack([i16(hs)]+[q for n_,_ in KP for q in KD[n_]]+[q for n_,_ in KC for q in KQ[n_]]+[i16(TZ+1)]);KD=KQ=None;suma=0
    for rg,(x0,y0,_) in REG.items():
        G=siatka(rg,A,np.int16(0))[:,::KR,::KR];_,ny,nx=G.shape;kafle=[]
        for j in range(0,ny-1,KN):
            for i in range(0,nx-1,KN):
                J=np.minimum(np.arange(j,j+KN+1),ny-1);I=np.minimum(np.arange(i,i+KN+1),nx-1);b=G[:,J][:,:,I]
                if b[-1].any():zapisz(rg,f'k{j//KN}-{i//KN}.gz',roz16(b));kafle.append(f'{j//KN}-{i//KN}')
        NY,NX=MA[rg].shape;json.dump(dict(wersja=1,przebieg=cel,czas=f'{dt.datetime.now(UTC):%Y-%m-%dT%H:%MZ}',dni=[str(dzien0[rg]+dt.timedelta(days=i)) for i in range(DNI)],godz=GODZ,siatka=[y0,x0,D,D,NY,NX],warstwy=WAR,kafel=[KR,KN],pojedyncze=KP,cisnienia=KC,profile=PROF,strefa=[0]*DNI,strefy=STR,kafle=kafle),open(f'{wy}/{rg}/spis.json','w'),separators=(',',':'))
        b=sum(os.path.getsize(f'{wy}/{rg}/{n_}') for n_ in pliki[rg]);wa=sum(os.path.getsize(f'{wy}/{rg}/{n_}') for n_ in pliki[rg] if n_[0]!='k');suma+=b;print(rg,len(pliki[rg]),'plików',b//1024,'kB, warstwy',wa//1024,'kB',flush=True)
    shutil.rmtree(cel_,True);os.rename(wy,cel_);print('gotowe',suma//2**20,'MB',round(time.time()-t0),'s')
if __name__=='__main__':main(*sys.argv[1:])

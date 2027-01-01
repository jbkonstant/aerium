# Próba swiat.py na sztucznym modelu: pola znane z wzoru, więc wynik w oczku można policzyć osobno. Uruchom: python3 swiat_test.py [katalog]
import os,sys,re,json,gzip,tempfile,datetime as dt
os.environ['PROBA']='1'
import numpy as np,icon,swiat
from zoneinfo import ZoneInfo
n=400000;k=np.arange(n)+.5;la=np.degrees(np.arcsin(1-2*k/n));lo=(k*180*(3-5**.5))%360-180;R=dt.datetime.now(icon.UTC).replace(hour=0,minute=0,second=0,microsecond=0);hs=np.maximum(0,300+300*np.sin(la/7)*np.cos(lo/9))
def mu(f):
    d=R.timetuple().tm_yday-1+f/24;e=np.radians(-23.44*np.cos(2*np.pi*(d+10)/365.25));h=np.radians((f%24-12)*15+lo);a=np.radians(la);return np.maximum(0,np.sin(a)*np.sin(e)+np.cos(a)*np.cos(e)*np.cos(h))
T2=lambda f:301-np.abs(la)*.45+7*np.cos(np.radians((f-14)*15+lo))
def dane(u):
    m=re.search(r'/p/(\w+)/(?:lvt1/100/lv1/(\d+)/)?r/.*PT(\d+)H',u);v,p,f=m[1],int(m[2] or 0)/100,int(m[3]);H=44330*(1-(p/1013.25)**.19) if p else 0
    return dict(CLAT=la,CLON=lo,HSURF=hs).get(v) if v in('CLAT','CLON','HSURF') else T2(14)-7-.0075*(H-hs) if v=='T' else H*9.80665+0*la if v=='FI' else 50+0*la if v=='RELHUM' else 273.15-20+0*la if False else {'T_2M':lambda:T2(f),'TD_2M':lambda:T2(14)-22,'TOT_PREC':lambda:f*.5*(np.sin(lo/11+la/8)>.93),'ASWDIR_S':lambda:sum(mu(h+.5) for h in range(f))/max(f,1)*700,'ASWDIFD_S':lambda:sum(mu(h+.5) for h in range(f))/max(f,1)*150,'CAPE_ML':lambda:200+0*la,'CLCL':lambda:30+0*la,'CLCM':lambda:20+0*la,'CLCH':lambda:10+0*la,'VMAX_10M':lambda:6+0*la,'U_10M':lambda:3+0*la,'V_10M':lambda:0*la,'U':lambda:8+0*la,'V':lambda:0*la}[v]()
icon.pobierz=lambda u,*a:u;icon.odczyt=lambda u:np.asarray(dane(u),np.float32);swiat.ostatni=lambda:R
wy=sys.argv[1] if len(sys.argv)>1 else tempfile.mkdtemp();swiat.main(wy)
S=json.load(open(wy+'/afr/spis.json'));Y0,X0,DY,DX,NY,NX=S['siatka']
def warstwa(w,d):a=np.frombuffer(gzip.open(f'{wy}/afr/{w}-{d}.gz').read(),np.uint8).reshape(-1,NY,NX);return np.cumsum(a,axis=2,dtype=np.uint8)
y,x=-23.5,15.;j,i=round((y-Y0)/DY),round((x-X0)/DX);z=ZoneInfo('Africa/Windhoek');t=warstwa('T',1)[:,j,i]*.4-45;d=dt.date.fromisoformat(S['dni'][1]);q=np.argmin((la-y)**2+(lo-x)**2)
for h in(8,14,19):
    f=(dt.datetime(d.year,d.month,d.day,h,tzinfo=z)-R).total_seconds()/3600;cel=T2(f)[q]-273.15;assert abs(t[h-8]-cel)<1,(h,t[h-8],cel) # temperatura o właściwej godzinie miejscowej
s=warstwa('S',1)[:,j,i]*4.;f=(dt.datetime(d.year,d.month,d.day,13,tzinfo=z)-R).total_seconds()/3600;assert abs(s[5]-850*mu(f-.5)[q])<40,(s[5],850*mu(f-.5)[q])
assert (warstwa('T',0)[:,round((-34-Y0)/DY),round((-20-X0)/DX)]==255).all() # otwarte morze jest puste
print('OK',t.round(1),s.round())

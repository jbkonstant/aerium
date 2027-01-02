# Archiwum prognozy dla Polski: bierze ze strony gotowe kafle przebiegu z 00 UTC i zapisuje je bez zmian w dni/RRRR-MM-DD.
# python3 archiwum.py         zapis dzisiejszego dnia; gotowego dnia nie rusza, braków z przeszłości nie uzupełnia
# python3 archiwum.py proba   sprawdza cały przebieg na tym, co jest teraz na stronie, i niczego nie zapisuje
import os,sys,json,gzip,hashlib,shutil,tempfile,time,datetime as dt,urllib.request as U
URL=os.environ.get('AERIUM_URL','https://aerium.com.pl/icon/');API=os.environ.get('API_URL','https://api.github.com/repos/jbkonstant/aerium/actions/workflows/strona.yml/runs?per_page=50&status=success')
PL=(49.0,54.9,14.1,24.2) # od południa do północy, od zachodu do wschodu
UTC=dt.timezone.utc;teraz=lambda:dt.datetime.now(UTC)
def pobierz(u,nag={}):
    for i in range(4):
        try:
            with U.urlopen(U.Request(u,headers={'User-Agent':'aerium-archiwum',**nag}),timeout=60) as o:return o.read()
        except Exception as e:
            if i==3:raise RuntimeError(f'nie pobrano {u}: {e}')
            time.sleep(5*(i+1))
def nad_polska(S):
    y,x,dy,dx=S['siatka'][:4];a=S['kafel'][0]*S['kafel'][1];W=[]
    for k in S['kafle']:
        j,i=map(int,k.split('-'));p,l=y+j*a*dy,x+i*a*dx
        if p+a*dy>PL[0] and p<PL[1] and l+a*dx>PL[2] and l<PL[3]:W.append(k)
    return W
def bajtow(S):return 2*(S['kafel'][1]+1)**2*(1+len(S['dni'])*(len(S['pojedyncze'])*len(S['godz'])+len(S['cisnienia'])*len(S['profile']))+('strefy' in S))
def commit(czas): # kod, który policzył prognozę: wdrożenie strony trwające w chwili jej powstania
    t=os.environ.get('GH_TOKEN');R=json.loads(pobierz(API,{'Authorization':'Bearer '+t} if t else {}))['workflow_runs'];c=czas[:16]
    for r in R:
        if r['run_started_at'][:16]<=c<=r['updated_at'][:16]:return r['head_sha']
    raise RuntimeError(f'nie znaleziono wdrożenia, które policzyło prognozę z {czas}')
def main(proba=False):
    d=f'{teraz():%Y-%m-%d}';cel=f'dni/{d}';T=int(time.time())
    if os.path.exists(cel) and not proba:return print('dzień już zapisany',d)
    b=pobierz(f'{URL}spis.json?t={T}');S=json.loads(b)
    if S['przebieg']!=d+'T00Z' and not proba:
        print('na stronie jest przebieg',S['przebieg'],'a potrzebny',d+'T00Z')
        if os.environ.get('OSTATNIA')=='1':raise SystemExit('::error::dzisiejszy przebieg z 00 UTC nie trafił do archiwum')
        return
    K=nad_polska(S);assert len(K)==16,('kafle nad Polską',K);ile=bajtow(S);P={'spis.json':b}
    for k in K:
        q=pobierz(f"{URL}k{k}.gz?p={S['przebieg']}&t={T}");n=len(gzip.decompress(q)) # gzip sam sprawdza sumę kontrolną
        if n!=ile:raise RuntimeError(f'kafel {k} ma {n} bajtów zamiast {ile}')
        P[f'k{k}.gz']=q
    if pobierz(f'{URL}spis.json?t={T}b')!=b:raise RuntimeError('prognoza na stronie zmieniła się w trakcie pobierania')
    O=dict(przebieg=S['przebieg'],policzono=S['czas'],zapisano=f'{teraz():%Y-%m-%dT%H:%MZ}',commit=commit(S['czas']),kod='https://github.com/jbkonstant/aerium',zrodlo='Deutscher Wetterdienst (DWD), model ICON-EU, https://opendata.dwd.de',licencja='CC BY 4.0, https://creativecommons.org/licenses/by/4.0/',zmiany='Aerium wybrało pola, uśredniło je do własnej siatki i zaokrągliło.',sha256={n:hashlib.sha256(q).hexdigest() for n,q in P.items()})
    P['opis.json']=json.dumps(O,ensure_ascii=False,indent=1).encode();t=tempfile.mkdtemp(dir='.')
    try:
        for n,q in P.items():open(f'{t}/{n}','wb').write(q)
        for n,s in O['sha256'].items():assert hashlib.sha256(open(f'{t}/{n}','rb').read()).hexdigest()==s,n
        print('przebieg',O['przebieg'],'commit',O['commit'][:7],'plików',len(P),sum(map(len,P.values()))//1000,'kB')
        if proba:return print('próba udana, nic nie zapisano')
        os.makedirs('dni',exist_ok=True);os.chmod(t,0o755);os.rename(t,cel);print('zapisano',cel) # cały dzień naraz albo wcale
    finally:shutil.rmtree(t,True)
if __name__=='__main__':main('proba' in sys.argv[1:])

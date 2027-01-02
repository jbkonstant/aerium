# Próba archiwum.py na sztucznej stronie: zapis, brak nadpisania, zły przebieg, uszkodzony kafel, podmiana w trakcie
import os,json,gzip,tempfile,threading,http.server,datetime as dt
T=tempfile.mkdtemp();h=None;ZLE={};n=[0]
d=f'{dt.datetime.now(dt.timezone.utc):%Y-%m-%d}';cz=d+'T04:30Z'
S=dict(przebieg=d+'T00Z',czas=cz,dni=['x'],godz=[1],siatka=[34.5,-11,.125,.1875,289,284],kafel=[2,10],pojedyncze=[1],cisnienia=[1],profile=[1],kafle=[f'{j}-{i}' for j in range(15) for i in range(15)])
class H(http.server.BaseHTTPRequestHandler):
    def log_message(*a):pass
    def do_GET(s):
        if 'runs' in s.path:b=json.dumps(dict(workflow_runs=[dict(run_started_at=d+'T04:25:00Z',updated_at=d+'T04:35:00Z',head_sha='abc1234')])).encode()
        elif 'spis' in s.path:n[0]+=1;b=json.dumps({**S,**ZLE.get('spis',{}),**({'czas':'inny'} if ZLE.get('podmiana') and n[0]%2==0 else {})}).encode()
        else:b=gzip.compress(bytes(2*121*3 if not ZLE.get('kafel') else 10))
        s.send_response(200);s.end_headers();s.wfile.write(b)
h=http.server.ThreadingHTTPServer(('127.0.0.1',0),H);threading.Thread(target=h.serve_forever,daemon=True).start();u=f'http://127.0.0.1:{h.server_port}/'
os.environ.update(AERIUM_URL=u,API_URL=u+'runs',NO_PROXY='127.0.0.1',no_proxy='127.0.0.1',OSTATNIA='0');import archiwum as A;os.chdir(T)
def blad(f):
    n[0]=0
    try:f()
    except (Exception,SystemExit) as e:assert not os.path.exists('dni'),'zapis mimo błędu';return str(e)
    raise AssertionError('brak błędu')
ZLE['kafel']=1;print('uszkodzony kafel:',blad(A.main));ZLE.clear()
ZLE['podmiana']=1;print('podmiana:',blad(A.main));ZLE.clear()
ZLE['spis']={'przebieg':d+'T06Z'};A.main();assert not os.path.exists('dni');os.environ['OSTATNIA']='1';print('zły przebieg:',blad(A.main));os.environ['OSTATNIA']='0';ZLE.clear()
A.main(True);assert not os.path.exists('dni');A.main();O=json.load(open(f'dni/{d}/opis.json'));assert O['commit']=='abc1234' and len(O['sha256'])==17 and len(os.listdir(f'dni/{d}'))==18
m=os.path.getmtime(f'dni/{d}/opis.json');A.main();assert os.path.getmtime(f'dni/{d}/opis.json')==m and os.listdir('.')==['dni'];print('OK')

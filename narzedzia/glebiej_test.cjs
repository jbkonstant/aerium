// node narzedzia/glebiej_test.cjs: liczby z przykładów w glebiej.js
const a=require('assert'),L=480*9.81,Cz=v=>L/(.5*1.225*(v/3.6)**2*16),jest=(x,y,d)=>a(Math.abs(x-y)<=d,x+' zamiast '+y);
jest(L,4700,20);jest(Cz(90),.77,.005);jest(Cz(130),.37,.005);jest(90*Math.sqrt(1.225/.909),105,1);jest(1-.909/1.225,.25,.02);console.log('ok');
// pozostałe rozdziały „Zasad lotu”
const Di=(v,b)=>L*L/(.5*1.225*(v/3.6)**2*Math.PI*b*b*.95),R=f=>625/9.81/Math.tan(f*Math.PI/180),mu=60/(1.225*.89*5.44),kg=.88*mu/(5.3+mu),n=v=>1+1.225*v/3.6*7*5.44*16/2/L*kg;
jest(Di(85,18),67,1);jest(Di(170,18),17,1);jest(Di(85,15),97,1);jest(R(30),110,1);jest(R(45),64,1);jest(2*Math.PI*R(30)/25,28,.5);jest(2**.25,1.19,.005);jest(9/89,.1,.005);jest(4/89,.045,.001);
jest(.5*6/22*180/Math.PI,7.8,.1);jest(Math.exp(4),55,1);jest(9.81*Math.tan(Math.PI/6)/25*180/Math.PI,13,.1);jest(kg,.58,.01);jest(n(120),2.5,.05);jest(n(200),3.5,.05);console.log('ok');

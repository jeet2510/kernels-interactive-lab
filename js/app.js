import {dot,nrm,cosS,dst,f2,K,phi} from './math.js';
import {CFG} from './config.js';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],cv=n=>getComputedStyle(document.documentElement).getPropertyValue('--'+n).trim();
// ---------- 1 shop
const FL=['Chocolate','Vanilla','Mango'];let cust,P,Q,mode;
function reset1(){cust={A:[1,0,0],B:[1,1,0],C:[0,0,1]};P='A';Q='B';mode='dot';$$('#ct input').forEach(i=>i.checked=!!cust[i.dataset.n][i.dataset.i]);r1()}
$('#ct').innerHTML='<tr><th></th>'+FL.map(f=>`<th>${f}</th>`).join('')+'<th>vector</th></tr>'+['A','B','C'].map(n=>`<tr><th>${n}</th>`+[0,1,2].map(i=>`<td><input type=checkbox data-n=${n} data-i=${i} aria-label="Customer ${n} buys ${FL[i]}"></td>`).join('')+`<td id="v${n}"></td></tr>`).join('');
$('#sp').innerHTML=$('#sq').innerHTML='<option>A</option><option>B</option><option>C</option>';
$('#ct').onchange=e=>{const i=e.target;cust[i.dataset.n][i.dataset.i]=i.checked?1:0;r1()};
$('#sp').onchange=e=>{P=e.target.value;r1()};$('#sq').onchange=e=>{Q=e.target.value;r1()};
$('#m1').onclick=()=>{mode='dot';r1()};$('#m2').onclick=()=>{mode='cos';r1()};
function r1(){const N=['A','B','C'];N.forEach(n=>$('#v'+n).textContent='('+cust[n]+')');$('#sp').value=P;$('#sq').value=Q;
$('#m1').setAttribute('aria-pressed',mode=='dot');$('#m2').setAttribute('aria-pressed',mode=='cos');
const u=cust[P],v=cust[Q],d=dot(u,v),c=cosS(u,v);
let note=d==0?'No shared flavour: the vectors are orthogonal.':(c>.999&&nrm(u)!=nrm(v)?'Same direction, different basket size: cosine says identical, the dot product does not.':'Shared flavours add to the score.');
$('#calc').innerHTML=`<p>K(${P},${Q}) = ${u.map((x,i)=>`(${x}×${v[i]})`).join(' + ')} = <b>${d}</b></p><p>cosine = ${d} / (${f2(nrm(u))} × ${f2(nrm(v))}) = <b>${f2(c)}</b></p><p>distance ‖${P}−${Q}‖ = <b>${f2(dst(u,v))}</b></p><p style="color:var(--mut)">${note}</p>`;
const val=(a,b)=>mode=='dot'?dot(cust[a],cust[b]):cosS(cust[a],cust[b]),mx=Math.max(1,...N.flatMap(a=>N.map(b=>val(a,b))));
$('#mx').innerHTML='<table><tr><th></th>'+N.map(n=>`<th>${n}</th>`).join('')+'</tr>'+N.map(a=>`<tr><th>${a}</th>`+N.map(b=>`<td class=cell tabindex=0 data-a=${a} data-b=${b} aria-selected=${a==P&&b==Q} style="background:color-mix(in srgb,var(--ac) ${Math.round(60*val(a,b)/mx)}%,var(--pan))">${f2(val(a,b))}</td>`).join('')+'</tr>').join('')+'</table>'}
$('#mx').onclick=e=>{const t=e.target.closest('.cell');if(t){P=t.dataset.a;Q=t.dataset.b;r1()}};
// ---------- 2 geometry
const gc=$('#gc'),gx=gc.getContext('2d'),GS=60;let U,V,drag=null;
const tp=v=>[240+v[0]*GS,180-v[1]*GS];
function reset2(){U=[2,1];V=[1,2];r2()}
function r2(){const c=gx,bg=cv('bg');c.fillStyle=cv('pan');c.fillRect(0,0,480,360);c.lineWidth=1;c.strokeStyle=cv('line');
for(let i=-4;i<=4;i++){c.beginPath();c.moveTo(240+i*GS,0);c.lineTo(240+i*GS,360);c.moveTo(0,180-i*GS);c.lineTo(480,180-i*GS);c.stroke()}
c.strokeStyle=cv('mut');c.beginPath();c.moveTo(0,180);c.lineTo(480,180);c.moveTo(240,0);c.lineTo(240,360);c.stroke();
const uu=dot(U,U),d=dot(U,V),pr=uu?U.map(x=>x*d/uu):[0,0],o=tp([0,0]);
c.setLineDash([5,4]);c.strokeStyle=cv('mut');c.beginPath();c.moveTo(...tp(V));c.lineTo(...tp(pr));c.stroke();c.setLineDash([]);
c.strokeStyle=cv('ac');c.globalAlpha=.4;c.lineWidth=9;c.beginPath();c.moveTo(...o);c.lineTo(...tp(pr));c.stroke();c.globalAlpha=1;
[[U,cv('a')],[V,cv('b')]].forEach(([v,col])=>{c.strokeStyle=c.fillStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(...o);c.lineTo(...tp(v));c.stroke();c.beginPath();c.arc(...tp(v),9,0,7);c.fill()});
const cs=cosS(U,V),th=Math.acos(Math.max(-1,Math.min(1,cs)))*180/Math.PI;
$('#gr').innerHTML=`<p><span class=A>u</span> = (${f2(U[0])}, ${f2(U[1])}), ‖u‖ = ${f2(nrm(U))}<br><span class=B>v</span> = (${f2(V[0])}, ${f2(V[1])}), ‖v‖ = ${f2(nrm(V))}</p><p>uᵀv = <b>${f2(d)}</b></p><p>cos θ = <b>${f2(cs)}</b>, θ = <b>${f2(th)}°</b></p><p>Check: ‖u‖‖v‖cos θ = ${f2(nrm(U)*nrm(V)*cs)}</p><p>Projection of v on u (blue bar) = (${f2(pr[0])}, ${f2(pr[1])})</p><p class=key>${Math.abs(d)<.05?'Perpendicular':''}</p>`}
const gp=e=>{const r=gc.getBoundingClientRect(),k=480/r.width;return[(e.clientX-r.left)*k,(e.clientY-r.top)*k]};
gc.onpointerdown=e=>{const p=gp(e);const ds=[U,V].map(v=>Math.hypot(...tp(v).map((x,i)=>x-p[i])));drag=ds[0]<ds[1]?(ds[0]<28?U:null):(ds[1]<28?V:null);if(drag)gc.setPointerCapture(e.pointerId)};
gc.onpointermove=e=>{if(!drag)return;const p=gp(e);drag[0]=Math.round((p[0]-240)/GS*20)/20;drag[1]=Math.round((180-p[1])/GS*20)/20;r2()};
gc.onpointerup=()=>drag=null;
$('#gp').onclick=()=>{U=[2,1];V=[-1,2];r2()};$('#gs').onclick=()=>{U=[1,.5];V=[3,1.5];r2()};
// ---------- 3 kernel lab
const rc=$('#rc'),rx=rc.getContext('2d');
function r3(){const x=[+$('#x1').value,+$('#x2').value],y=[+$('#y1').value,+$('#y2').value],p={d:+$('#kd').value,c:+$('#kc').value,g:+$('#kg').value};
$('#vd').textContent=p.d;$('#vc').textContent=p.c;$('#vg').textContent=p.g;const d=dot(x,y),D=dst(x,y);
$('#kout').innerHTML=`<p>Linear: xᵀy = ${f2(d)}</p><p>Polynomial: (xᵀy + ${p.c})^${p.d} = (${f2(d+p.c)})^${p.d} = <b>${f2(K.poly(x,y,p))}</b></p><p>RBF: exp(−${p.g}·${f2(D)}²) = exp(${f2(-p.g*D*D)}) = <b>${f2(K.rbf(x,y,p))}</b></p><p style="color:var(--mut)">Self-similarity K(x,x): linear ${f2(dot(x,x))}, RBF ${f2(K.rbf(x,x,p))}.</p>`;
const c=rx;c.fillStyle=cv('pan');c.fillRect(0,0,480,260);c.strokeStyle=cv('line');c.lineWidth=1;c.strokeRect(40,10,420,200);
[[p.g/4,.35],[p.g*4,.35],[p.g,1]].forEach(([g,a])=>{c.globalAlpha=a;c.strokeStyle=cv('ac');c.lineWidth=a==1?3:1.5;c.beginPath();for(let i=0;i<=100;i++){const r=i*.04,X=40+r/4*420,Y=210-Math.exp(-g*r*r)*200;i?c.lineTo(X,Y):c.moveTo(X,Y)}c.stroke()});c.globalAlpha=1;
c.fillStyle=cv('a');c.beginPath();c.arc(40+Math.min(D,4)/4*420,210-Math.exp(-p.g*D*D)*200,6,0,7);c.fill();c.fillStyle=cv('mut');c.font='13px sans-serif';c.fillText('distance ‖x−y‖ →',200,240);c.fillText('1',24,20);c.fillText('0',24,214);c.fillText('4',452,228)}
['x1','x2','y1','y2','kd','kc','kg'].forEach(i=>$('#'+i).oninput=r3);
// ---------- 4 XOR 3D
const XP=[[-1,-1,1],[-1,1,-1],[1,-1,-1],[1,1,1]],xc=$('#xc'),xx=xc.getContext('2d');let yaw=.7,pit=.45,tl=0,xd=false,lx=0,ly=0;
$('#xi').innerHTML=$('#xj').innerHTML=XP.map((p,i)=>`<option value=${i}>(${p[0]},${p[1]})</option>`).join('');$('#xj').value=1;
function pj(x,y,z){const X=x*Math.cos(yaw)-z*Math.sin(yaw),Z=x*Math.sin(yaw)+z*Math.cos(yaw),Y=y*Math.cos(pit)-Z*Math.sin(pit),D=y*Math.sin(pit)+Z*Math.cos(pit),s=120/(1+D*.08);return[240+X*s,200-Y*s,D]}
function r4(){const c=xx;c.fillStyle=cv('pan');c.fillRect(0,0,480,380);c.lineWidth=1.5;
if(tl>.5){c.globalAlpha=.18*tl;c.fillStyle=cv('ac');c.beginPath();[[-1.6,-1.6],[1.6,-1.6],[1.6,1.6],[-1.6,1.6]].forEach(([a,b],i)=>{const q=pj(a,0,b);i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.fill();c.globalAlpha=1}
c.strokeStyle=cv('mut');[[[1.7,0,0],'x₁'],[[0,1.7,0],'φ₃ = x₁x₂'],[[0,0,1.7],'x₂']].forEach(([e,l])=>{const a=pj(-e[0],-e[1],-e[2]),b=pj(...e);c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();c.fillStyle=cv('mut');c.font='13px sans-serif';c.fillText(l,b[0]+4,b[1])});
XP.map(p=>({p,q:pj(p[0],tl*p[0]*p[1],p[1]),b:pj(p[0],0,p[1])})).sort((a,b)=>b.q[2]-a.q[2]).forEach(({p,q,b})=>{c.setLineDash([3,3]);c.strokeStyle=cv('line');c.beginPath();c.moveTo(b[0],b[1]);c.lineTo(q[0],q[1]);c.stroke();c.setLineDash([]);c.fillStyle=p[2]>0?cv('a'):cv('b');c.beginPath();c.arc(q[0],q[1],11,0,7);c.fill();c.fillStyle='#fff';c.font='600 12px sans-serif';c.fillText(p[2]>0?'A':'B',q[0]-4,q[1]+4)});
const i=XP[$('#xi').value],j=XP[$('#xj').value],fa=phi(i),fb=phi(j),kd=i[0]*j[0]+i[1]*j[1]+i[0]*i[1]*j[0]*j[1];
$('#xo').innerHTML=`<p>φ = (${fa}) and (${fb})<br>φᵀφ = <b>${dot(fa,fb)}</b></p><p>Direct formula x₁y₁ + x₂y₂ + x₁x₂y₁y₂ = <b>${kd}</b></p><p style="color:var(--mut)">Same number, with no feature vector built. For the RBF kernel the feature space is infinite-dimensional, so only the direct formula is possible.</p>`}
xc.onpointerdown=e=>{xd=true;lx=e.clientX;ly=e.clientY;xc.setPointerCapture(e.pointerId)};xc.onpointerup=()=>xd=false;
xc.onpointermove=e=>{if(!xd)return;yaw+=(e.clientX-lx)*.01;pit=Math.max(-1.3,Math.min(1.3,pit+(e.clientY-ly)*.01));lx=e.clientX;ly=e.clientY;r4()};
$('#xt').oninput=e=>{tl=+e.target.value;r4()};$('#xi').onchange=$('#xj').onchange=r4;
function anim(f,ms=1200){const t0=performance.now();(function s(n){const k=Math.min(1,(n-t0)/ms);f(k);if(k<1)requestAnimationFrame(s)})(t0)}
// ---------- 5 SVM
const sc=$('#sc'),sx=sc.getContext('2d');let pts=[],pr5={d:2,c:1,g:1,C:10},kt='rbf',mdl;
const kf=(a,b)=>K[kt](a,b,pr5);
function train(){const n=pts.length,X=pts.map(p=>[p.x,p.y]),y=pts.map(p=>p.c);
if(n<2||new Set(y).size<2){mdl={X,y,a:Array(n).fill(0),b:0};return}
const G=X.map(a=>X.map(b=>kf(a,b))),a=Array(n).fill(0);let b=0,seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647,C=pr5.C,tol=1e-3;
const f=i=>{let s=b;for(let k=0;k<n;k++)if(a[k])s+=a[k]*y[k]*G[k][i];return s};
let pass=0,it=0;while(pass<8&&it<300){let ch=0;it++;
for(let i=0;i<n;i++){const Ei=f(i)-y[i];if((y[i]*Ei<-tol&&a[i]<C)||(y[i]*Ei>tol&&a[i]>0)){let j=Math.floor(rnd()*(n-1));if(j>=i)j++;const Ej=f(j)-y[j],ai=a[i],aj=a[j];let L,H;
if(y[i]!==y[j]){L=Math.max(0,aj-ai);H=Math.min(C,C+aj-ai)}else{L=Math.max(0,ai+aj-C);H=Math.min(C,ai+aj)}
if(L===H)continue;const eta=2*G[i][j]-G[i][i]-G[j][j];if(eta>=0)continue;let nj=Math.min(H,Math.max(L,aj-y[j]*(Ei-Ej)/eta));if(Math.abs(nj-aj)<1e-5)continue;
a[j]=nj;a[i]=ai+y[i]*y[j]*(aj-nj);const b1=b-Ei-y[i]*(a[i]-ai)*G[i][i]-y[j]*(a[j]-aj)*G[i][j],b2=b-Ej-y[i]*(a[i]-ai)*G[i][j]-y[j]*(a[j]-aj)*G[j][j];
b=a[i]>0&&a[i]<C?b1:a[j]>0&&a[j]<C?b2:(b1+b2)/2;ch++}}pass=ch?0:pass+1}
mdl={X,y,a,b}}
const dec=x=>{let s=mdl.b;mdl.X.forEach((p,k)=>{if(mdl.a[k]>1e-6)s+=mdl.a[k]*mdl.y[k]*kf(p,x)});return s};
const w2=px=>px/460*4-2,p2=v=>(v+2)/4*460;
function r5(){train();const c=sx;c.fillStyle=cv('pan');c.fillRect(0,0,460,460);const S=5;
for(let i=0;i<92;i++)for(let j=0;j<92;j++){const x=w2(i*S+S/2),y=2-(j*S+S/2)/460*4,v=dec([x,y]),av=Math.abs(v);
if(av<.05){c.fillStyle=cv('ink')}else if(Math.abs(av-1)<.06){c.fillStyle=cv('mut');c.globalAlpha=.5}else{c.fillStyle=v>0?cv('a'):cv('b');c.globalAlpha=.1+.12*Math.min(av,1)}
c.fillRect(i*S,j*S,S,S);c.globalAlpha=1}
let ok=0,sv=0;pts.forEach((p,k)=>{const q=[p2(p.x),460-p2(p.y)];if(dec([p.x,p.y])*p.c>0)ok++;c.fillStyle=p.c>0?cv('a'):cv('b');c.beginPath();c.arc(q[0],q[1],6,0,7);c.fill();if(mdl.a[k]>1e-4){sv++;c.strokeStyle=cv('ink');c.lineWidth=2;c.beginPath();c.arc(q[0],q[1],11,0,7);c.stroke()}});
$('#svd').textContent=pr5.d;$('#svc').textContent=pr5.c;$('#svg').textContent=pr5.g;$('#svC').textContent=pr5.C;
$('#sout').textContent=`${pts.length} points · ${sv} support vectors · training accuracy ${pts.length?Math.round(100*ok/pts.length):0}%`}
function load(t){pts=[];if(t=='x'){const j=[[.1,.15],[-.15,.1],[.12,-.2],[-.1,-.1]];XP.forEach(p=>j.forEach(d=>pts.push({x:p[0]*.9+d[0],y:p[1]*.9+d[1],c:p[2]})))}
if(t=='r')for(let i=0;i<14;i++){const a=i*2*Math.PI/14,b=a+.2;pts.push({x:.55*Math.cos(a),y:.55*Math.sin(a),c:1},{x:1.5*Math.cos(b),y:1.5*Math.sin(b),c:-1})}r5()}
sc.onpointerdown=e=>{const r=sc.getBoundingClientRect(),k=460/r.width,px=(e.clientX-r.left)*k,py=(e.clientY-r.top)*k;
if(e.shiftKey){let bi=-1,bd=20;pts.forEach((p,i)=>{const d=Math.hypot(p2(p.x)-px,460-p2(p.y)-py);if(d<bd){bd=d;bi=i}});if(bi>=0)pts.splice(bi,1)}
else pts.push({x:w2(px),y:w2(460-py),c:+$('#scl').value});r5()};
$('#skt').onchange=e=>{kt=e.target.value;r5()};
[['sd','d'],['sc2','c'],['sg','g']].forEach(([i,k])=>$('#'+i).oninput=e=>{pr5[k]=+e.target.value;r5()});$('#sC').oninput=e=>{pr5.C=Math.pow(10,+e.target.value);pr5.C=+pr5.C.toFixed(2);r5()};
$('#p1').onclick=()=>load('x');$('#p2').onclick=()=>load('r');$('#p3').onclick=()=>load('c');
// ---------- quizzes
const QZ=[['Customers A=(1,0,0) and B=(1,1,0): what is AᵀB?',['0','1','2'],1,'(1×1)+(0×1)+(0×0) = 1.'],
['u=(2,1) and v=(−1,2). What is uᵀv?',['0 (perpendicular)','4','5'],0,'−2 + 2 = 0, so the vectors are orthogonal.'],
['Increasing RBF γ makes two distant points…',['more similar','less similar','unchanged'],1,'exp(−γ‖x−y‖²) shrinks faster as γ grows.'],
['Why does adding x₁x₂ separate XOR?',['It deletes points','It rotates the data','Same-class points get the same sign of x₁x₂, so a plane splits them'],2,'A has x₁x₂ = +1 and B has −1.'],
['Which points define an SVM boundary?',['Support vectors','All points equally','Only the newest point'],0,'Points with non-zero α, on or inside the margin.']];
QZ.forEach((q,i)=>{const d=$('#q'+i);d.innerHTML=`<b>Checkpoint.</b> ${q[0]}<div class=opts>`+q[1].map((o,k)=>`<button data-k=${k}>${o}</button>`).join('')+'</div><p class=fb></p>';
d.onclick=e=>{const b=e.target.closest('button');if(b)d.querySelector('.fb').textContent=(+b.dataset.k===q[2]?'Correct. ':'Not quite. ')+q[3]}});
// ---------- tests
$('#tb').onclick=()=>{const A=[1,0,0],B=[1,1,0],C=[0,0,1],e=(a,b)=>Math.abs(a-b)<1e-9,x=[.3,-.7],y=[1.2,.4],ph=p=>[p[0]**2,Math.SQRT2*p[0]*p[1],p[1]**2];
const pts4=[[.5,1],[-1,2],[0,-1.5],[2,.3]],Gm=pts4.map(a=>pts4.map(b=>K.rbf(a,b,{g:.7})));let psd=true;
for(let t=0;t<300;t++){const v=pts4.map(()=>Math.random()*2-1);let s=0;v.forEach((a,i)=>v.forEach((b,j)=>s+=a*b*Gm[i][j]));if(s<-1e-9)psd=false}
const T=[['AᵀB = 1',dot(A,B)==1],['AᵀC = 0',dot(A,C)==0],['cos(A,B) = 1/√2',e(cosS(A,B),Math.SQRT1_2)],['dist(A,C) = √2',e(dst(A,C),Math.SQRT2)],
['RBF K(x,x) = 1',K.rbf(x,x,{g:2})==1],['RBF = exp(−γ‖x−y‖²)',e(K.rbf(x,y,{g:.5}),Math.exp(-.5*((x[0]-y[0])**2+(x[1]-y[1])**2)))],
['Poly d=2, c=0 equals ⟨φ(x),φ(y)⟩ with φ=(x₁²,√2x₁x₂,x₂²)',e(K.poly(x,y,{c:0,d:2}),dot(ph(x),ph(y)))],
['XOR map: φᵀφ = x₁y₁+x₂y₂+x₁x₂y₁y₂ for all pairs',XP.every(a=>XP.every(b=>dot(phi(a),phi(b))==a[0]*b[0]+a[1]*b[1]+a[0]*a[1]*b[0]*b[1]))],
['XOR separable: sign(x₁x₂) = class',XP.every(p=>Math.sign(p[0]*p[1])==p[2])],['Gram matrix symmetric',Gm.every((r,i)=>r.every((v,j)=>e(v,Gm[j][i])))],['Gram matrix PSD (300 random vᵀGv ≥ 0)',psd]];
$('#to').innerHTML=`<b>${T.filter(t=>t[1]).length} / ${T.length} passed</b>`+T.map(t=>`<p style="margin:2px 0">${t[1]?'✓':'✗'} ${t[0]}</p>`).join('')};
// ---------- navigation
const secs=$$('section');let idx=secs.map((s,i)=>i).filter(i=>CFG.sections[i]!==false);if(!idx.length)idx=[0];let cur=idx[0];
$('#tabs').innerHTML=idx.map(i=>`<button role=tab data-i=${i}>${secs[i].dataset.t}</button>`).join('');
function go(i){cur=i;secs.forEach((s,k)=>s.hidden=k!=cur);$$('#tabs button').forEach(b=>b.setAttribute('aria-current',+b.dataset.i==cur));$('#bar').style.width=(idx.indexOf(cur)+1)/idx.length*100+'%';scrollTo(0,0)}
const step=d=>{const p=idx.indexOf(cur)+d;if(p>=0&&p<idx.length)go(idx[p])};
$('#tabs').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)};$('#pv').onclick=()=>step(-1);$('#nx').onclick=()=>step(1);
$('#fs').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}};
addEventListener('keydown',e=>{if(/INPUT|SELECT/.test(e.target.tagName)&&e.target.type!='checkbox')return;if(e.key=='ArrowRight')step(1);if(e.key=='ArrowLeft')step(-1)});
const RS=[()=>reset1(),()=>reset2(),()=>{$('#x1').value=1;$('#x2').value=2;$('#y1').value=2;$('#y2').value=1;$('#kd').value=2;$('#kc').value=1;$('#kg').value=.5;r3()},()=>{tl=0;$('#xt').value=0;yaw=.7;pit=.45;r4()},()=>{$('#skt').value=kt='rbf';load('x')},()=>{}];
const RP=[()=>reset1(),()=>{const u=[...U],v=[...V];anim(k=>{U=u.map(x=>x*k);V=v.map(x=>x*k);r2()},900)},()=>RS[2](),()=>anim(k=>{tl=k;$('#xt').value=k;r4()}),()=>load('x'),()=>$('#tb').click()];
$('#rs').onclick=()=>RS[cur]();$('#rp').onclick=()=>RP[cur]();
reset1();reset2();r3();r4();load('x');go(idx[0]);
matchMedia('(prefers-color-scheme:dark)').onchange=()=>{r2();r3();r4();r5()};

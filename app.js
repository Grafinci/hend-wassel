(()=>{const lb=document.getElementById('lb');if(lb){document.querySelectorAll('.jr a').forEach(a=>a.onclick=e=>{e.preventDefault();const i=lb.querySelector('img');i.src=a.href;i.alt=a.firstChild.alt;lb.showModal()});lb.onclick=e=>{if(e.target==lb||e.target.matches('button'))lb.close()}}
const $=(q,e=document)=>[...e.querySelectorAll(q)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* selections and scenes start when seen */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const t=e.target;
 if(t.matches('.sel'))return t.classList.add('go');t.classList.add('on');
 const f=t.querySelector('.flip');if(f&&!still){const end=f.textContent;f.textContent=f.dataset.a;setTimeout(()=>{f.classList.add('a');f.textContent=end},1100)}
 const n=t.querySelector('[data-count]');if(n&&!still){const a=+n.dataset.from,b=+n.dataset.count,s=performance.now();(function k(m){const p=Math.min(1,(m-s)/1500),q=1-Math.pow(1-p,3);n.textContent=Math.round(a+(b-a)*q);p<1&&requestAnimationFrame(k)})(s)}
 $('.pill',t).forEach((p,i)=>i<1&&setTimeout(()=>p.classList.add('pop'),1000))}),{threshold:.55});
$('.sel,.stage').forEach(e=>io.observe(e));$('.pill').forEach(p=>p.onclick=()=>p.classList.toggle('pop'));
/* where am I */
const links=$('.top nav a'),ids=['work','more','about','contact'];if(document.getElementById('home')){const f=()=>{document.body.classList.toggle('past',scrollY>innerHeight*.85);let c='';ids.forEach(i=>{const e=document.getElementById(i);if(e&&e.getBoundingClientRect().top<innerHeight*.45)c=i});links.forEach(a=>{const on=a.hash=='#'+c;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})};addEventListener('scroll',f,{passive:true});f()}
/* accents */
const tb=$('[role=tab]'),show=i=>{tb.forEach((b,j)=>{b.setAttribute('aria-selected',i==j);b.tabIndex=i==j?0:-1;const p=document.getElementById('vp'+j);p.hidden=i!=j;const s=p.querySelector('.sel');s.classList.remove('go');if(i==j){void s.offsetWidth;s.classList.add('go')}})};
tb.forEach((b,i)=>{b.tabIndex=i?-1:0;b.onclick=()=>show(i);b.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const n=(i+d+tb.length)%tb.length;show(n);tb[n].focus()}}});
const mb=$('.more button');mb.forEach(b=>b.onclick=()=>{const o=b.getAttribute('aria-expanded')=='true';mb.forEach(x=>x.setAttribute('aria-expanded','false'));b.setAttribute('aria-expanded',!o)});
/* the missing word becomes the email subject */
const F=document.getElementById('f');if(F)F.onsubmit=e=>{e.preventDefault();const w=document.getElementById('w').value.trim();location.href='mailto:hendwassel8@gmail.com?subject='+encodeURIComponent(w?'The word is: '+w:'Hello Hend')};
/* falling letters: small circle physics */
const cv=document.querySelector('.hero canvas');if(!cv)return;const x=cv.getContext('2d'),L=[...'ABCDEGHKMNPRSTWYabdeghkmnprstuy&?'],A=[...'ابجدوسشصطعقكلمنيض'],col=['#3d1720','#f7892f','#ffffff'];let W,Hh,D,P=[],raf,seen=true,mx=-999,my=-999,vx=0,vy=0,calm=0;
function size(){const r=cv.getBoundingClientRect();D=Math.min(devicePixelRatio||1,2);W=r.width;Hh=r.height;cv.width=W*D;cv.height=Hh*D}
function make(){const s=Math.max(38,Math.min(92,W*.052)),n=Math.round(W*Hh*.2/(s*s*.62));P=Array.from({length:Math.min(n,130)},(_,i)=>{const f=s*(.75+Math.random()*.6),a=Math.random()<.5;return{c:a?A[i%A.length]:L[i%L.length],a,f,r:f*.36,x:Math.random()*W,y:-Math.random()*Hh*1.6-40,u:0,v:0,t:Math.random()*6,w:0,k:col[i%3]}})}
function step(){for(const p of P){p.v+=.55;p.u*=.985;p.x+=p.u;p.y+=p.v;p.t+=p.w;p.w*=.94;const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy),R=p.r+70;if(d<R&&d>0){const f=(R-d)/R;p.u+=dx/d*f*5+vx*.12*f;p.v+=dy/d*f*5+vy*.12*f}}
 for(let k=0;k<5;k++){for(let i=0;i<P.length;i++){const a=P[i];for(let j=i+1;j<P.length;j++){const b=P[j],dx=b.x-a.x,dy=b.y-a.y,m=a.r+b.r;if(Math.abs(dx)>m||Math.abs(dy)>m)continue;const d=Math.hypot(dx,dy)||1;if(d<m){const o=(m-d)/2,nx=dx/d,ny=dy/d;a.x-=nx*o;a.y-=ny*o;b.x+=nx*o;b.y+=ny*o;const q=(b.u-a.u)*nx+(b.v-a.v)*ny;if(q<0){const g=q*.56;a.u+=g*nx;a.v+=g*ny;b.u-=g*nx;b.v-=g*ny}}}
  if(a.y>Hh-a.r){a.y=Hh-a.r;a.v*=-.18;a.u*=.9;a.w=a.u/a.r*.6}if(a.x<a.r){a.x=a.r;a.u*=-.4}if(a.x>W-a.r){a.x=W-a.r;a.u*=-.4}}}vx*=.8;vy*=.8}
function draw(){x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,Hh);x.textAlign='center';x.textBaseline='middle';for(const p of P){x.save();x.translate(p.x,p.y);x.rotate(p.t);x.fillStyle=p.k;x.font=(p.a?'900 ':'800 ')+p.f+'px '+(p.a?'Som':'Bri');x.fillText(p.c,0,0);x.restore()}}
function loop(){if(!seen)return raf=0;step();let e=0;for(const p of P)e+=Math.abs(p.u)+Math.abs(p.v);calm=e/P.length<.9?calm+1:0;draw();raf=calm>50?0:requestAnimationFrame(loop)}
const wake=()=>{calm=0;if(!raf&&seen&&!still)raf=requestAnimationFrame(loop)};
document.fonts.load('900 40px Som','ض').then(()=>document.fonts.load('800 40px Bri')).then(()=>{size();make();if(still){for(let i=0;i<420;i++)step();draw()}else wake()});
const hero=cv.parentNode;hero.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top;if(mx>-900){vx=a-mx;vy=b-my}mx=a;my=b;wake()});hero.addEventListener('pointerleave',()=>{mx=my=-999});
new IntersectionObserver(e=>{seen=e[0].isIntersecting;wake()}).observe(cv);let w0=innerWidth;addEventListener('resize',()=>{if(innerWidth==w0)return;w0=innerWidth;size();make();wake();if(still){for(let i=0;i<420;i++)step();draw()}})})();

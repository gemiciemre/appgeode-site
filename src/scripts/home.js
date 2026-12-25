(()=>{const r=document.documentElement,$=s=>document.querySelector(s),sky=$('.sky'),tc=$('meta[name=theme-color]'),bar=$('.bar'),a=$('.a'),stu=$('.studio h2'),P=[...document.querySelectorAll('[data-p]')],mo=matchMedia('(prefers-reduced-motion:no-preference)');
const c=(v,x,y)=>Math.min(1,Math.max(0,(v-x)/(y-x))),set=(e,k,v)=>e.style.setProperty(k,v);let q=0,last=scrollY;
function f(){q=0;const v=innerHeight,y=scrollY,p=y/Math.max(1,sky.offsetHeight-v),A=1-c(p,.1,.34),t=bar.classList,past=y>sky.offsetHeight-300;set(r,'--n',c(p,.08,.58));set(r,'--a',A);set(r,'--b',c(p,.36,.56));a.style.visibility=A?'visible':'hidden';
const sand=past&&stu.getBoundingClientRect().top<140;t.toggle('past',past);t.toggle('sand',sand);t.toggle('on',p>.32&&!sand);const T=p>.32&&!sand?'#111422':'#E3D6C1';if(tc.content!=T){tc.content=T;document.body.style.backgroundColor=sky.style.backgroundColor=T}if(Math.abs(y-last)>6){t.toggle('show',y<last);last=y}
P.forEach(e=>{const b=e.parentNode.getBoundingClientRect();if(b.bottom>-200&&b.top<v+200)set(e,'--y',mo.matches?((c(v-b.top,0,v+b.height)-.5)*-110).toFixed(1)+'px':'0px')})}
const go=()=>q||(q=requestAnimationFrame(f));addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('load',go);f();
document.querySelectorAll('[data-soon]').forEach(e=>e.addEventListener('click',x=>x.preventDefault()))})();

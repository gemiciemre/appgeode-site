(()=>{const r=document.documentElement,$=s=>document.querySelector(s),bar=$('.bar'),st=$('.story'),L=st?[...st.querySelectorAll('li')]:[],D=st?[...st.querySelectorAll('.dots i')]:[],mo=matchMedia('(prefers-reduced-motion:no-preference)');
const mode=()=>r.classList.toggle('live',mo.matches);mode();mo.addEventListener('change',mode);let q=0,last=scrollY,cur=-1;
function f(){q=0;const v=innerHeight,y=scrollY,t=bar.classList;t.toggle('past',y>50);if(Math.abs(y-last)>6){t.toggle('show',y<last);last=y}
if(mo.matches){r.style.setProperty('--g',(Math.min(y,v)*.12).toFixed(1)+'px');if(!st)return;const p=(y-st.offsetTop)/Math.max(1,st.offsetHeight-v),i=Math.max(0,Math.min(L.length-1,Math.floor(p*L.length)));if(i!=cur){cur=i;L.forEach((e,k)=>e.classList.toggle('act',k==i));D.forEach((e,k)=>e.classList.toggle('on',k<=i))}}}
const go=()=>q||(q=requestAnimationFrame(f));addEventListener('scroll',go,{passive:true});addEventListener('resize',go);addEventListener('load',go);f();
const T=$('.test'),R=T.querySelector('.res'),end=ok=>{T.querySelector('.ans').textContent=ok?R.dataset.right:R.dataset.wrong;T.classList.add('done');if(ok)T.classList.add('won');setTimeout(()=>R.scrollIntoView({block:'nearest',behavior:mo.matches?'smooth':'auto'}),mo.matches?350:0)};
if(T.dataset.kind=='quiz'){const B=[...T.querySelectorAll('.opts button')];B.forEach(b=>b.addEventListener('click',()=>{if(T.classList.contains('done'))return;B.forEach(x=>{if(x.dataset.o=='1')x.dataset.hit='';x.setAttribute('aria-disabled','true')});end(b.dataset.o=='1')}))}
else{const F=T.querySelector('.fabric'),cols=+F.dataset.cols,C=[...F.querySelectorAll('i')],N=T.querySelector('.cnt b'),all=T.querySelector('[data-all]');let n=0;
const put=c=>{if(!c||c.tagName!='I'||c.classList.contains('on'))return;c.classList.add('on');N.textContent=++n;if(n==C.length){all.disabled=true;setTimeout(()=>end(true),200)}};
let grab=0;const near=e=>{const b=F.getBoundingClientRect(),w=b.width/cols;return n<C.length&&C.some(c=>!c.classList.contains('on')&&Math.hypot(b.left+c.offsetLeft+w/2-e.clientX,b.top+c.offsetTop+w/2-e.clientY)<w*2)};
const at=e=>{const b=F.getBoundingClientRect(),w=b.width/cols;for(const c of C)if(Math.hypot(b.left+c.offsetLeft+w/2-e.clientX,b.top+c.offsetTop+w/2-e.clientY)<w*.95)put(c)};
F.addEventListener('pointerdown',e=>{if(n<C.length)at(e)});F.addEventListener('pointermove',e=>{if(e.pointerType=='mouse'||e.buttons)at(e)});F.addEventListener('touchstart',e=>{grab=near(e.touches[0])},{passive:true});F.addEventListener('touchmove',e=>{if(grab&&e.cancelable)e.preventDefault()},{passive:false});
all.addEventListener('click',()=>{let k=0;const go=()=>{put(C.find(c=>!c.classList.contains('on')));if(n<C.length)setTimeout(go,mo.matches?28:0)};if(!k++)go()})}
})();

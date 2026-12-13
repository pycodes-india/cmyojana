const r=document.documentElement,g=k=>{try{return localStorage.getItem(k)}catch(e){}},s=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
let f=+g('fs')||16;const set=()=>r.style.setProperty('--fs',f+'px');set();
r.dataset.theme=g('ky-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
if(b.dataset.f){f=+b.dataset.f?Math.min(20,Math.max(14,f+ +b.dataset.f)):16;set();s('fs',f)}
if(b.id=='theme'){r.dataset.theme=r.dataset.theme=='dark'?'light':'dark';s('ky-theme',r.dataset.theme)}
if(b.id=='menu')b.setAttribute('aria-expanded',b.parentNode.classList.toggle('open'))});
const menu=document.querySelector('.menu'),nav=document.querySelector('.nav nav');
menu?.addEventListener('click',()=>nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const items=document.querySelectorAll('.section-index,.manifesto-body,.work-head,.work-card,.prize,.interests,.credential-columns article,.contact-inner,.socials,.hero-copy,.visual,.hero-top,.hero-bottom');
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1});
items.forEach(el=>{el.classList.add('reveal');io.observe(el)});
const glow=document.querySelector('.cursor-glow');
if(glow&&matchMedia('(pointer:fine)').matches){window.addEventListener('pointermove',e=>{glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px'},{passive:true})}

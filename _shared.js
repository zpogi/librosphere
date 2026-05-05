/* LibroSphere Shared JS */

/* Progress bar */
window.addEventListener('scroll',()=>{
  const el=document.documentElement;
  const prog=document.getElementById('progress');
  if(prog) prog.style.width=(el.scrollTop/(el.scrollHeight-el.clientHeight)*100)+'%';
  const st=document.getElementById('scrolltop');
  if(st) st.classList.toggle('show',el.scrollTop>400);
});

/* Cursor glow */
const cg=document.getElementById('cursor-glow');
if(cg) document.addEventListener('mousemove',e=>{cg.style.left=e.clientX+'px';cg.style.top=e.clientY+'px';});

/* Scroll reveal */
const obs=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible');});},{threshold:.08});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));

/* Toggle cards */
function tog(header){
  const body=header.nextElementSibling;
  const btn=header.querySelector('.tog');
  const hide=body.classList.toggle('hidden');
  btn.classList.toggle('closed',hide);
  btn.textContent=hide?'▸':'▾';
}

/* Active nav */
function setActiveNav(){
  const page=location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('nav a').forEach(a=>{
    const href=a.getAttribute('href');
    if(href===page||(page===''&&href==='index.html')) a.classList.add('active');
    else a.classList.remove('active');
  });
}
setActiveNav();

/* Copy code */
function cp(btn){
  const pre=btn.closest('.code-wrap').querySelector('pre');
  navigator.clipboard.writeText(pre.innerText).then(()=>{
    btn.textContent='Copied!';btn.classList.add('ok');
    setTimeout(()=>{btn.textContent='Copy';btn.classList.remove('ok');},2000);
  });
}

/* Scroll top */
const st=document.getElementById('scrolltop');
if(st) st.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

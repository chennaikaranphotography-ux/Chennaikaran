(function(){
  const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];

  // Loader
  window.addEventListener('load',()=>setTimeout(()=>$('#loader').classList.add('done'),700));

  // Header, progress, back-to-top, active link
  const header=$('#header'), prog=$('#progress'), totop=$('#totop');
  const links=$$('.nav a[href^="#"]:not(.btn)');
  const sections=links.map(a=>$(a.getAttribute('href'))).filter(Boolean);
  function onScroll(){
    const y=window.scrollY, h=document.documentElement.scrollHeight-innerHeight;
    header.classList.toggle('scrolled',y>40);
    prog.style.width=(y/h*100)+'%';
    totop.classList.toggle('show',y>600);
    let cur=sections[0];
    sections.forEach(s=>{if(s.getBoundingClientRect().top<innerHeight*.4)cur=s});
    links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+cur.id));
    // parallax
    const hi=$('.hero-img'); if(hi&&y<innerHeight) hi.style.translate='0 '+(y*.15)+'px';
  }
  window.addEventListener('scroll',onScroll,{passive:true}); onScroll();
  totop.onclick=()=>scrollTo({top:0,behavior:'smooth'});

  // Mobile menu
  const burger=$('#burger'), nav=$('#nav');
  burger.onclick=()=>{burger.classList.toggle('open');nav.classList.toggle('open')};
  $$('.nav a').forEach(a=>a.addEventListener('click',()=>{burger.classList.remove('open');nav.classList.remove('open')}));

  // Scroll reveal
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
  }),{threshold:.15});
  $$('.reveal,.reveal-left').forEach(el=>io.observe(el));

  // Counters
  const cio=new IntersectionObserver(es=>es.forEach(e=>{
    if(!e.isIntersecting)return;
    const el=e.target, to=+el.dataset.to, dec=+(el.dataset.dec||0), t0=performance.now(), dur=1800;
    (function tick(t){
      const p=Math.min((t-t0)/dur,1), v=to*(1-Math.pow(1-p,3));
      el.textContent=v.toFixed(dec);
      if(p<1)requestAnimationFrame(tick);
    })(t0);
    cio.unobserve(el);
  }),{threshold:.6});
  $$('.count').forEach(c=>cio.observe(c));

  // Gallery arrows
  const g=$('#gallery');
  const step=()=>g.firstElementChild.getBoundingClientRect().width+6;
  $('#gNext').onclick=()=>{
    if(g.scrollLeft+g.clientWidth>=g.scrollWidth-4) g.scrollTo({left:0,behavior:'smooth'});
    else g.scrollBy({left:step(),behavior:'smooth'});
  };
  $('#gPrev').onclick=()=>g.scrollBy({left:-step(),behavior:'smooth'});

  // Testimonials slider
  const slides=$$('.slide'), dots=$$('#tdots i'); let idx=0, timer;
  function show(i){
    idx=(i+slides.length)%slides.length;
    slides.forEach((s,n)=>s.classList.toggle('active',n===idx));
    dots.forEach((d,n)=>d.classList.toggle('on',n===idx));
  }
  function auto(){clearInterval(timer);timer=setInterval(()=>show(idx+1),5000)}
  $('#tNext').onclick=()=>{show(idx+1);auto()};
  $('#tPrev').onclick=()=>{show(idx-1);auto()};
  dots.forEach((d,n)=>d.onclick=()=>{show(n);auto()});
  auto();

  // Tilt effect on collage photos & gallery on mouse move
  $$('.collage>div').forEach(el=>{
    el.addEventListener('mousemove',e=>{
      const r=el.getBoundingClientRect(), x=(e.clientX-r.left)/r.width-.5, y=(e.clientY-r.top)/r.height-.5;
      el.style.transform=`perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg) scale(1.03)`;
    });
    el.addEventListener('mouseleave',()=>el.style.transform='');
  });

  $('#yr').textContent=new Date().getFullYear();
})();

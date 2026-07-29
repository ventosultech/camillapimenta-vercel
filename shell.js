// Chrome compartilhado: menu overlay, voltar ao topo, reveal, cursor, botões magnéticos
(function(){
  const menuBtn = document.getElementById('menuBtn');
  const overlay = document.getElementById('overlayMenu');
  if(menuBtn && overlay){
    const omPreview = document.getElementById('omPreview');
    const omLinks = overlay.querySelectorAll('.om-links a');
    const omStage = omPreview ? omPreview.parentElement : null;
    let menuOpen = false, omCur = '';
    function showPreview(src){
      if(!omStage || !src || src === omCur) return;
      omCur = src;
      const layer = document.createElement('div');
      layer.className = 'om-preview-img';
      layer.style.backgroundImage = "url('" + src + "')";
      omStage.appendChild(layer);
      omStage.querySelectorAll('.om-preview-img').forEach(el => {
        if(el === layer) return;
        el.classList.remove('show');
        if(el !== omPreview) setTimeout(() => el.remove(), 1200);
      });
      requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add('show')));
    }
    function resetPreview(){
      if(!omStage) return;
      omCur = '';
      omStage.querySelectorAll('.om-preview-img').forEach(el => {
        if(el === omPreview){ el.classList.remove('show'); el.style.backgroundImage = ''; }
        else el.remove();
      });
    }
    function setMenu(open){
      menuOpen = open;
      document.body.classList.toggle('menu-open', open);
      overlay.classList.toggle('open', open);
      overlay.setAttribute('aria-hidden', String(!open));
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.querySelector('.menu-label').textContent = open ? 'Fechar' : 'Menu';
      document.body.style.overflow = open ? 'hidden' : '';
      if(open){
        const cur = overlay.querySelector('.om-links a.current') || omLinks[0];
        if(cur) showPreview(cur.dataset.img);
      } else { resetPreview(); }
    }
    menuBtn.addEventListener('click', () => setMenu(!menuOpen));
    omLinks.forEach(a => a.addEventListener('mouseenter', () => showPreview(a.dataset.img)));
    document.addEventListener('keydown', e => { if(e.key === 'Escape' && menuOpen) setMenu(false); });
  }

  const toTop = document.getElementById('toTop');
  if(toTop) toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.16});
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  if (!matchMedia('(hover:none)').matches && window.innerWidth >= 900){
    const dot = document.createElement('div'); dot.className = 'cursor-dot';
    const ring = document.createElement('div'); ring.className = 'cursor-ring';
    document.body.append(dot, ring);
    let mx=innerWidth/2, my=innerHeight/2, rx=mx, ry=my;
    addEventListener('mousemove', e => { mx=e.clientX; my=e.clientY; dot.style.left=mx+'px'; dot.style.top=my+'px'; });
    (function loop(){ rx += (mx-rx)*0.18; ry += (my-ry)*0.18; ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(loop); })();
    document.querySelectorAll('a,button').forEach(el=>{
      el.addEventListener('mouseenter',()=>ring.classList.add('grow'));
      el.addEventListener('mouseleave',()=>ring.classList.remove('grow'));
    });
    addEventListener('mouseleave',()=>document.body.classList.add('no-cursor'));
    addEventListener('mouseenter',()=>document.body.classList.remove('no-cursor'));
    document.querySelectorAll('.btn').forEach(btn=>{
      btn.addEventListener('mousemove', e=>{
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX-(r.left+r.width/2))*0.22}px, ${(e.clientY-(r.top+r.height/2))*0.22}px)`;
      });
      btn.addEventListener('mouseleave', ()=>{ btn.style.transform=''; });
    });
  }
})();

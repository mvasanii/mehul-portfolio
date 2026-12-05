/* Mehul Vasani portfolio: interactions */
// Email is stored reversed and split so bots reading the HTML can't harvest it; it is rebuilt for real visitors.
(function(){
  var el = document.getElementById('email'); if (!el || !el.dataset.u) return;
  var r = function(s){ return s.split('').reverse().join(''); };
  var addr = r(el.dataset.u) + '\u0040' + r(el.dataset.d);
  el.textContent = addr;
  if (el.tagName === 'A') el.setAttribute('href', 'mailto:' + addr);
})();
// Mobile number is stored reversed for the same reason; rebuilt as text and a tap-to-call link.
(function(){
  var el = document.getElementById('phone'); if (!el || !el.dataset.p) return;
  var n = el.dataset.p.split('').reverse().join('');
  el.textContent = '+91 ' + n.slice(0,5) + ' ' + n.slice(5);
  el.setAttribute('href', 'tel:+91' + n);
})();
(function(){
  var IMP=[0.25,0.5,1,2,3];
  var items=[
    {n:"Bulk leave approval for managers",r:1200,i:3,c:80,e:2},
    {n:"Payroll export in bank format",r:600,i:4,c:90,e:4},
    {n:"Mobile check-in with geofence",r:3000,i:2,c:70,e:5},
    {n:"Offboarding asset checklist",r:400,i:2,c:100,e:1},
    {n:"Overtime policy rules engine",r:800,i:3,c:50,e:6}
  ];
  var body=document.getElementById('riceBody'), sel=document.getElementById('item');
  var f={reach:document.getElementById('reach'),impact:document.getElementById('impact'),conf:document.getElementById('conf'),effort:document.getElementById('effort')};
  var cur=0, last='';
  function score(x){return x.r*IMP[x.i]*(x.c/100)/x.e}
  function fmt(n){return Math.round(n).toLocaleString('en-IN')}
  items.forEach(function(x,k){var o=document.createElement('option');o.value=k;o.textContent=x.n;sel.appendChild(o)});
  function render(){
    var order=items.map(function(x,k){return k}).sort(function(a,b){return score(items[b])-score(items[a])});
    body.innerHTML=order.map(function(k,pos){var x=items[k];
      var cls=(pos===0?'top ':'')+(k===cur?'sel':'');
      return '<tr data-k="'+k+'" class="'+cls+'"><td><span class="rank">'+(pos+1)+'</span>'+x.n+'</td><td class="r">'+fmt(x.r)+'</td><td class="r">'+IMP[x.i]+'</td><td class="r">'+x.c+'%</td><td class="r">'+x.e+'</td><td class="score">'+fmt(score(x))+'</td></tr>'}).join('');
    var key=order.join(',');
    if(last && key!==last){var row=body.querySelector('tr[data-k="'+cur+'"]'); if(row){row.classList.add('flash'); setTimeout(function(){row.classList.remove('flash')},600)}}
    last=key;
  }
  function labels(){var x=items[cur]; document.getElementById('reachV').textContent=fmt(x.r); document.getElementById('impactV').textContent=IMP[x.i]; document.getElementById('confV').textContent=x.c+'%'; document.getElementById('effortV').textContent=x.e}
  function load(){var x=items[cur]; f.reach.value=x.r; f.impact.value=x.i; f.conf.value=x.c; f.effort.value=x.e; labels(); render()}
  sel.addEventListener('change',function(){cur=+sel.value; load()});
  Object.keys(f).forEach(function(key){f[key].addEventListener('input',function(){
    var x=items[cur], v=parseFloat(f[key].value);
    if(key==='reach')x.r=v; if(key==='impact')x.i=v; if(key==='conf')x.c=v; if(key==='effort')x.e=v;
    labels(); render();
  })});
  load();

  document.querySelectorAll('[data-copy]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var el=document.getElementById(btn.dataset.copy), t=el.textContent.trim();
      var done=function(){btn.textContent='Copied';setTimeout(function(){btn.textContent='Copy'},1600)};
      var fb=function(){var r=document.createRange();r.selectNodeContents(el);var s=getSelection();s.removeAllRanges();s.addRange(r);btn.textContent='Selected'};
      try{navigator.clipboard.writeText(t).then(done,fb)}catch(e){fb()}
    });
  });
})();

(function(){
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;
  // progress bar + active nav link
  var bar = document.querySelector('.progress');
  var links = Array.prototype.slice.call(document.querySelectorAll('nav ul a'));
  var secs = links.map(function(a){return document.querySelector(a.getAttribute('href'))}).filter(Boolean);
  function onScroll(){
    var h = root.scrollHeight - innerHeight;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
    var cur = null;
    secs.forEach(function(s){ if (s.getBoundingClientRect().top < innerHeight * .35) cur = s; });
    links.forEach(function(a){ a.classList.toggle('active', !!cur && a.getAttribute('href') === '#' + cur.id); });
  }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  var nav = document.querySelector('nav'), mb = document.getElementById('menuBtn');
  if (mb){ mb.addEventListener('click', function(){ var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); });
    links.forEach(function(a){ a.addEventListener('click', function(){ nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); }); }); }
  if (reduce || !('IntersectionObserver' in window)) return;
  // scroll reveals
  var targets = document.querySelectorAll('.sec-head, .case, .mini, .ai-card, .board, .pr, .ver, .grid3 > div, .cert, .contact, .about-copy, .about-me .onepager, .metrics, .shots');
  root.classList.add('js');
  var io = new IntersectionObserver(function(es){
    es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {rootMargin:'0px 0px -8% 0px', threshold:.08});
  Array.prototype.forEach.call(targets, function(el, i){
    el.classList.add('reveal');
    if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); else io.observe(el);
  });
  // count-up for impact numbers (final values are already in the HTML)
  var nums = document.querySelectorAll('.metric .num, .ai-stats b');
  var io2 = new IntersectionObserver(function(es){
    es.forEach(function(e){
      if (!e.isIntersecting) return; io2.unobserve(e.target);
      var el = e.target, node = el.firstChild;
      if (!node || node.nodeType !== 3) return;
      var m = node.nodeValue.match(/^(~?)(\d+(?:\.\d+)?)(.*)$/); if (!m) return;
      var end = parseFloat(m[2]), dec = (m[2].split('.')[1] || '').length, t0 = null;
      function step(ts){ if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / 1200), v = end * (1 - Math.pow(1 - p, 3));
        node.nodeValue = m[1] + v.toFixed(dec) + m[3]; if (p < 1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    });
  }, {threshold:.6});
  Array.prototype.forEach.call(nums, function(n){ io2.observe(n); });
})();

// section rail (desktop) and "you are here" bar (phones)
(function(){
  var names = {about:'About me', work:'Case studies', changelog:'Experience', ai:'mArtha', principles:'How I work', skills:'Toolkit', contact:'Contact'};
  var ids = Object.keys(names);
  var secs = ids.map(function(id){ return document.getElementById(id); });
  var rail = document.querySelector('.rail'), here = document.getElementById('here');
  var num = document.getElementById('hereNum'), nm = document.getElementById('hereName');
  var links = rail ? rail.querySelectorAll('a') : [];
  var last = '';
  function tick(){
    var cur = -1;
    secs.forEach(function(s, i){ if (s && s.getBoundingClientRect().top < innerHeight * .45) cur = i; });
    var show = cur >= 0 && (secs[secs.length-1].getBoundingClientRect().bottom > innerHeight * .4 || cur === secs.length-1);
    if (rail) rail.classList.toggle('show', show);
    if (here) here.classList.toggle('show', show && cur < secs.length - 1);
    if (cur < 0) return;
    var id = ids[cur]; if (id === last) return; last = id;
    Array.prototype.forEach.call(links, function(a){ a.classList.toggle('on', a.dataset.sec === id); if (a.dataset.sec === id) a.setAttribute('aria-current','true'); else a.removeAttribute('aria-current'); });
    if (num) num.textContent = ('0' + (cur + 1)).slice(-2);
    if (nm) nm.textContent = names[id];
  }
  addEventListener('scroll', tick, {passive:true}); addEventListener('resize', tick); tick();
})();

// custom cursor and magnetic buttons (desktop with a mouse, motion allowed)
(function(){
  var fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!fine || reduce) return;
  var c = document.querySelector('.cursor'); if (!c) return;
  var x = -100, y = -100, cx = -100, cy = -100;
  var first = true;
  addEventListener('mousemove', function(e){ x = e.clientX; y = e.clientY; if (first) { cx = x; cy = y; first = false; } if (x || y) c.classList.add('on'); }, {passive:true});
  document.addEventListener('mouseleave', function(){ c.classList.remove('on'); });
  (function loop(){ cx += (x - cx) * .2; cy += (y - cy) * .2; c.style.transform = 'translate3d(' + cx + 'px,' + cy + 'px,0)'; requestAnimationFrame(loop); })();
  document.addEventListener('mouseover', function(e){ if (e.target.closest('a, button, summary, select, input, .case')) c.classList.add('big'); });
  document.addEventListener('mouseout', function(e){ if (e.target.closest('a, button, summary, select, input, .case')) c.classList.remove('big'); });
  var mags = document.querySelectorAll('.pbtn, .navcta, .verify, .ai-cta a, .totop');
  Array.prototype.forEach.call(mags, function(m){
    m.classList.add('magnet');
    m.addEventListener('mousemove', function(e){ var b = m.getBoundingClientRect(); var dx = e.clientX - (b.left + b.width/2), dy = e.clientY - (b.top + b.height/2); m.style.transform = 'translate(' + dx*.25 + 'px,' + dy*.35 + 'px)'; });
    m.addEventListener('mouseleave', function(){ m.style.transform = ''; });
  });
})();

// liquid glass: a soft light follows the pointer across glass panels
(function(){
  if (!matchMedia('(hover:hover) and (pointer:fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener('pointermove', function(e){
    var g = e.target.closest && e.target.closest('.case, .mini, .onepager, .ai-card, .cert, .metrics, .ctrl'); if (!g) return;
    var b = g.getBoundingClientRect();
    g.style.setProperty('--mx', (e.clientX - b.left) + 'px'); g.style.setProperty('--my', (e.clientY - b.top) + 'px');
  }, {passive:true});
})();

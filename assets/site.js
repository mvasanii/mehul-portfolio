/* Mehul Vasani portfolio: interactions */
// Email is stored reversed and split so bots reading the HTML can't harvest it; it is rebuilt for real visitors.
(function(){
  var el = document.getElementById('email'); if (!el || !el.dataset.u) return;
  var r = function(s){ return s.split('').reverse().join(''); };
  el.textContent = r(el.dataset.u) + '\u0040' + r(el.dataset.d);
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
  // active nav link
  var links = Array.prototype.slice.call(document.querySelectorAll('nav ul a'));
  var secs = links.map(function(a){return document.querySelector(a.getAttribute('href'))}).filter(Boolean);
  function onScroll(){
    var cur = null;
    secs.forEach(function(s){ if (s.getBoundingClientRect().top < innerHeight * .35) cur = s; });
    links.forEach(function(a){ a.classList.toggle('active', !!cur && a.getAttribute('href') === '#' + cur.id); });
  }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  var nav = document.querySelector('nav'), mb = document.getElementById('menuBtn');
  if (mb){ mb.addEventListener('click', function(){ var o = nav.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); });
    links.forEach(function(a){ a.addEventListener('click', function(){ nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); }); }); }
})();

// section rail (desktop)
(function(){
  var names = {about:'About me', work:'Case studies', ai:'AI projects', rice:'How I prioritise', principles:'Principles', changelog:'Experience', skills:'Toolkit', contact:'Contact'};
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

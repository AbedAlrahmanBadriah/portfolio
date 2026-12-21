(function(){
'use strict';
var lang = document.documentElement.lang || 'ar';
function t(k){ return I18N[lang][k] || k; }
function el(tag, cls, text){
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text != null) e.textContent = text;
  return e;
}

/* ---------- project rows ---------- */
var list = document.getElementById('project-list');
var demoBodies = {};
PROJECTS.forEach(function(p){
  var row = el('article','project reveal');
  var text = el('div');
  text.appendChild(el('p','p-num', p.num + ' / 05'));
  var title = el('h3','p-title'); title.setAttribute('data-proj-title', p.id); text.appendChild(title);
  text.appendChild(el('p','p-fact', p.fact));
  var desc = el('p','p-desc'); desc.setAttribute('data-proj-desc', p.id); text.appendChild(desc);
  text.appendChild(el('p','p-stack', p.stack));
  var link = el('a','p-link');
  link.href = p.url; link.target = '_blank'; link.rel = 'noopener';
  link.setAttribute('data-i18n','srcLink');
  text.appendChild(link);
  row.appendChild(text);

  var demo = el('div','demo');
  var head = el('div','demo-head');
  var headL = el('span'); headL.innerHTML = '<span class="dot-live"></span>DEMO — ' + p.id.toUpperCase();
  var headR = el('span'); headR.setAttribute('data-i18n','demoTry');
  head.appendChild(headL); head.appendChild(headR);
  demo.appendChild(head);
  var body = el('div','demo-body');
  demo.appendChild(body);
  demoBodies[p.id] = body;
  row.appendChild(demo);
  list.appendChild(row);
});

/* ---------- demo 1: story passport stamps ---------- */
var PLACES = {
  ar:['باب الخليل','سوق القطانين','باب العامود','حارة النصارى','باب الحديد'],
  en:['Jaffa Gate','Souq al-Qattanin','Damascus Gate','Christian Quarter','Iron Gate'],
  he:['שער יפו','שוק הכותנה','שער שכם','הרובע הנוצרי','שער הברזל']
};
var suq = { stamped:[false,false,false,false,false] };
(function buildSuq(){
  var body = demoBodies.suq;
  var grid = el('div','stamps'); grid.id = 'suq-grid';
  for (var i=0;i<5;i++){
    (function(idx){
      var b = el('button','stamp-slot');
      b.setAttribute('data-place', idx);
      b.addEventListener('click', function(){
        if (suq.stamped[idx]) return;
        suq.stamped[idx] = true;
        renderSuq();
      });
      grid.appendChild(b);
    })(i);
  }
  body.appendChild(grid);
  var actions = el('div','demo-actions');
  var score = el('span','demo-score'); score.id = 'suq-score';
  var reset = el('button','demo-btn ghost'); reset.setAttribute('data-i18n','reset');
  reset.addEventListener('click', function(){ suq.stamped = [false,false,false,false,false]; renderSuq(); });
  actions.appendChild(score); actions.appendChild(reset);
  body.appendChild(actions);
  var msg = el('p','demo-msg'); msg.id = 'suq-msg';
  body.appendChild(msg);
})();
function renderSuq(){
  var count = suq.stamped.filter(Boolean).length;
  document.querySelectorAll('#suq-grid .stamp-slot').forEach(function(b){
    var idx = +b.getAttribute('data-place');
    b.textContent = PLACES[lang][idx];
    b.classList.toggle('stamped', suq.stamped[idx]);
  });
  document.getElementById('suq-score').innerHTML = 'POINTS <b>' + (count*10) + '</b> / 50';
  var msg = document.getElementById('suq-msg');
  if (count === 5){ msg.textContent = t('suqDone'); msg.classList.add('win'); }
  else { msg.textContent = t('suqHint'); msg.classList.remove('win'); }
}

/* ---------- demo 2: digger ---------- */
var DIG = { W:7, H:5, me:{x:0,y:4}, guard:{x:6,y:0},
            diamonds:{'2,0':1,'5,1':1,'1,2':1,'4,3':1,'6,4':1}, score:0, over:false };
function digReset(){
  DIG.me = {x:0,y:4}; DIG.guard = {x:6,y:0};
  DIG.diamonds = {'2,0':1,'5,1':1,'1,2':1,'4,3':1,'6,4':1};
  DIG.score = 0; DIG.over = false;
  renderDig(t('diggerHint'));
}
function renderDig(msg){
  var grid = document.getElementById('dig-grid');
  grid.innerHTML = '';
  for (var y=0;y<DIG.H;y++) for (var x=0;x<DIG.W;x++){
    var c = el('div','dcell');
    if (DIG.me.x===x && DIG.me.y===y) c.appendChild(el('span','me'));
    else if (DIG.guard.x===x && DIG.guard.y===y) c.appendChild(el('span','guard'));
    else if (DIG.diamonds[x+','+y]) c.textContent = '◆';
    grid.appendChild(c);
  }
  document.getElementById('dig-score').innerHTML = 'SCORE <b>' + DIG.score + '</b>';
  var m = document.getElementById('dig-msg');
  m.textContent = msg || '';
  m.classList.toggle('win', DIG.over);
}
function digMove(dx,dy){
  if (DIG.over) return;
  var nx = Math.min(DIG.W-1, Math.max(0, DIG.me.x+dx));
  var ny = Math.min(DIG.H-1, Math.max(0, DIG.me.y+dy));
  if (nx===DIG.me.x && ny===DIG.me.y) return;
  DIG.me = {x:nx,y:ny};
  var key = nx+','+ny;
  if (DIG.diamonds[key]){ delete DIG.diamonds[key]; DIG.score += 15; }
  if (Object.keys(DIG.diamonds).length === 0){
    DIG.over = true; renderDig(t('diggerWin')); return;
  }
  /* guard: greedy Manhattan step, like the real chase */
  var gx = DIG.guard.x, gy = DIG.guard.y;
  if (Math.abs(DIG.me.x-gx) >= Math.abs(DIG.me.y-gy)) gx += Math.sign(DIG.me.x-gx);
  else gy += Math.sign(DIG.me.y-gy);
  DIG.guard = {x:gx,y:gy};
  if (gx===DIG.me.x && gy===DIG.me.y){ DIG.over = true; renderDig(t('diggerCaught')); return; }
  renderDig(t('diggerHint'));
}
(function buildDig(){
  var body = demoBodies.digger;
  var wrap = el('div','digger-wrap');
  var grid = el('div','digger-grid'); grid.id = 'dig-grid';
  wrap.appendChild(grid);
  var pad = el('div','dpad');
  var layout = [null,[0,-1,'↑'],null,[-1,0,'←'],[0,1,'↓'],[1,0,'→']];
  layout.forEach(function(item){
    if (!item){ pad.appendChild(el('span','blank')); return; }
    var b = el('button', null, item[2]);
    b.setAttribute('aria-label','move');
    b.addEventListener('click', function(){ digMove(item[0], item[1]); });
    pad.appendChild(b);
  });
  wrap.appendChild(pad);
  body.appendChild(wrap);
  var actions = el('div','demo-actions');
  var score = el('span','demo-score'); score.id = 'dig-score';
  var reset = el('button','demo-btn ghost'); reset.setAttribute('data-i18n','reset');
  reset.addEventListener('click', digReset);
  actions.appendChild(score); actions.appendChild(reset);
  body.appendChild(actions);
  var msg = el('p','demo-msg'); msg.id = 'dig-msg';
  body.appendChild(msg);
})();

/* ---------- demo 3: guess server message cycle ---------- */
var GUESS_SCRIPT = [
  ['dim','[server] listening on TCP · select() loop, no threads'],
  ['srv','[server → P1] Welcome! You are player 1. Guess a number between 1 and 100.'],
  ['srv','[server → P2] Welcome! You are player 2. Guess a number between 1 and 100.'],
  ['','[P1 → server] 42'],
  ['srv','[server → all] Player 1 guessed 42 — too low.'],
  ['','[P2 → server] 77'],
  ['srv','[server → all] Player 2 guessed 77 — too high.'],
  ['','[P1 → server] 63'],
  ['srv','[server → all] Player 1 guessed 63 — too low.'],
  ['','[P2 → server] 68'],
  ['win-line','[server → all] Player 2 guessed 68 — correct! Player 2 wins.'],
  ['dim','[server] new round — a fresh number is ready.']
];
var guessStep = 0;
function renderGuess(){
  var log = document.getElementById('guess-log');
  log.innerHTML = '';
  for (var i=0;i<guessStep;i++){
    var line = el('div', GUESS_SCRIPT[i][0], GUESS_SCRIPT[i][1]);
    log.appendChild(line);
  }
  log.scrollTop = log.scrollHeight;
  document.getElementById('guess-btn').disabled = guessStep >= GUESS_SCRIPT.length;
  document.getElementById('guess-btn').style.opacity = guessStep >= GUESS_SCRIPT.length ? .45 : 1;
}
(function buildGuess(){
  var body = demoBodies.guess;
  var log = el('div','log'); log.id = 'guess-log';
  body.appendChild(log);
  var actions = el('div','demo-actions');
  var btn = el('button','demo-btn'); btn.id = 'guess-btn'; btn.setAttribute('data-i18n','guessBtn');
  btn.addEventListener('click', function(){
    if (guessStep < GUESS_SCRIPT.length){ guessStep++; renderGuess(); }
  });
  var reset = el('button','demo-btn ghost'); reset.setAttribute('data-i18n','reset');
  reset.addEventListener('click', function(){ guessStep = 0; renderGuess(); });
  actions.appendChild(btn); actions.appendChild(reset);
  body.appendChild(actions);
  var msg = el('p','demo-msg'); msg.setAttribute('data-i18n','guessHint');
  body.appendChild(msg);
})();

/* ---------- demo 4: markov generator ---------- */
var CORPUS = [
  'the old city wakes before the sun and the stones remember every footstep',
  'a packet leaves home and crosses the network hop by hop',
  'the server listens on the socket and waits for the next connection',
  'every thread takes a request from the queue and does its quiet work',
  'the market smells of coffee and cardamom in the morning light',
  'we built the app in one night and the city told us its stories',
  'the code runs close to the metal and the metal answers back',
  'a good route is a promise that the packet will arrive'
];
var markovModel = {};
CORPUS.forEach(function(sentence){
  var words = sentence.split(' ');
  words.forEach(function(w,i){
    if (!markovModel[w]) markovModel[w] = [];
    if (i+1 < words.length) markovModel[w].push(words[i+1]);
  });
});
function markovGenerate(){
  var starts = CORPUS.map(function(s){ return s.split(' ')[0]; });
  var word = starts[Math.floor(Math.random()*starts.length)];
  var out = [word];
  while (out.length < 20){
    var nexts = markovModel[word];
    if (!nexts || !nexts.length) break;
    word = nexts[Math.floor(Math.random()*nexts.length)];
    out.push(word);
    if (out.length >= 8 && Math.random() < 0.18) break;
  }
  var sentence = out.join(' ');
  sentence = sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
  document.getElementById('markov-out').textContent = sentence;
  document.getElementById('markov-count').innerHTML = 'WORDS <b>' + out.length + '</b> / 20';
}
(function buildMarkov(){
  var body = demoBodies.markov;
  var out = el('p','markov-out'); out.id = 'markov-out';
  body.appendChild(out);
  var actions = el('div','demo-actions');
  var btn = el('button','demo-btn'); btn.setAttribute('data-i18n','markovBtn');
  btn.addEventListener('click', markovGenerate);
  var count = el('span','demo-score'); count.id = 'markov-count';
  actions.appendChild(btn); actions.appendChild(count);
  body.appendChild(actions);
  var msg = el('p','demo-msg'); msg.setAttribute('data-i18n','markovHint');
  body.appendChild(msg);
})();

/* ---------- demo 5: http thread pool ---------- */
var HTTP_PATHS = [
  ['GET /index.html','200 OK'],['GET /style.css','200 OK'],['GET /about','302 Found'],
  ['GET /missing.png','404 Not Found'],['GET /private/','403 Forbidden'],
  ['POST /submit','501 Not Implemented'],['GET /projects.html','200 OK'],['GET /cv.pdf','200 OK']
];
var httpState = { threads:[null,null,null,null], queue:[], seq:0 };
function renderHttp(note){
  for (var i=0;i<4;i++){
    var box = document.getElementById('thread-'+i);
    var req = httpState.threads[i];
    box.classList.toggle('busy', !!req);
    box.querySelector('.t-req').textContent = req ? req.label : '— idle —';
  }
  document.getElementById('queue-fill').style.width = (httpState.queue.length/4*100) + '%';
  document.getElementById('queue-count').textContent = 'QUEUE ' + httpState.queue.length + ' / 4';
  var msg = document.getElementById('http-msg');
  msg.textContent = note || t('httpHint');
  msg.classList.toggle('win', !!note);
}
function httpLog(text, cls){
  var log = document.getElementById('http-log');
  log.appendChild(el('div', cls || '', text));
  while (log.children.length > 5) log.removeChild(log.firstChild);
  log.scrollTop = log.scrollHeight;
}
function httpAssign(req){
  for (var i=0;i<4;i++){
    if (!httpState.threads[i]){
      httpState.threads[i] = req;
      (function(idx, r){
        setTimeout(function(){
          httpState.threads[idx] = null;
          httpLog(r.label + '  →  ' + r.status, r.status.indexOf('200')===0 ? 'srv' : '');
          if (httpState.queue.length) httpAssign(httpState.queue.shift());
          renderHttp();
        }, 1400 + Math.random()*1400);
      })(i, req);
      renderHttp();
      return true;
    }
  }
  return false;
}
function httpSend(){
  var pick = HTTP_PATHS[httpState.seq % HTTP_PATHS.length];
  httpState.seq++;
  var req = { label: pick[0], status: pick[1] };
  if (httpAssign(req)) return;
  if (httpState.queue.length < 4){
    httpState.queue.push(req);
    renderHttp();
  } else {
    httpLog(req.label + '  →  queue full, refused', 'win-line');
    renderHttp(t('httpFull'));
  }
}
(function buildHttp(){
  var body = demoBodies.http;
  var threads = el('div','threads');
  for (var i=0;i<4;i++){
    var box = el('div','thread'); box.id = 'thread-'+i;
    box.appendChild(el('p','t-lab','THREAD ' + (i+1)));
    box.appendChild(el('p','t-req','— idle —'));
    threads.appendChild(box);
  }
  body.appendChild(threads);
  var q = el('div','queue-row');
  var bar = el('div','queue-bar');
  var fill = el('div','queue-fill'); fill.id = 'queue-fill';
  bar.appendChild(fill);
  var count = el('span'); count.id = 'queue-count'; count.textContent = 'QUEUE 0 / 4';
  q.appendChild(bar); q.appendChild(count);
  body.appendChild(q);
  var log = el('div','log'); log.id = 'http-log';
  log.style.minHeight = '96px'; log.style.marginTop = '16px';
  body.appendChild(log);
  var actions = el('div','demo-actions');
  var btn = el('button','demo-btn'); btn.setAttribute('data-i18n','httpBtn');
  btn.addEventListener('click', httpSend);
  actions.appendChild(btn);
  body.appendChild(actions);
  var msg = el('p','demo-msg'); msg.id = 'http-msg';
  body.appendChild(msg);
})();

/* ---------- i18n ---------- */
function applyLang(code){
  lang = code;
  try{ localStorage.setItem('abed_portfolio_lang', code); }catch(e){}
  var pi = document.getElementById('palette-input');
  if (pi) pi.placeholder = t('palettePlaceholder');
  document.documentElement.lang = code;
  document.documentElement.dir = I18N[code].dir;
  document.querySelectorAll('[data-i18n]').forEach(function(node){
    var key = node.getAttribute('data-i18n');
    if (I18N[code][key]) node.textContent = I18N[code][key];
  });
  PROJECTS.forEach(function(p){
    document.querySelector('[data-proj-title="'+p.id+'"]').textContent = p.title[code];
    document.querySelector('[data-proj-desc="'+p.id+'"]').textContent = p.desc[code];
  });
  document.querySelectorAll('.lang-btn').forEach(function(b){
    b.setAttribute('aria-pressed', b.getAttribute('data-lang') === code ? 'true' : 'false');
  });
  renderSuq();
  renderDig(DIG.over ? document.getElementById('dig-msg').textContent : t('diggerHint'));
  renderHttp();
}
document.querySelectorAll('.lang-btn').forEach(function(b){
  b.addEventListener('click', function(){ applyLang(b.getAttribute('data-lang')); });
});

/* ---------- theme ---------- */
var themeBtn = document.getElementById('theme-btn');
function setTheme(next){
  document.documentElement.setAttribute('data-theme', next);
  themeBtn.textContent = next === 'light' ? 'DARK' : 'LIGHT';
  var meta = document.getElementById('meta-theme-color');
  if (meta) meta.setAttribute('content', next === 'light' ? '#F6F1E7' : '#16181A');
  try{ localStorage.setItem('abed_portfolio_theme_v2', next); }catch(e){}
}
themeBtn.addEventListener('click', function(){
  setTheme(document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
});
themeBtn.textContent = document.documentElement.getAttribute('data-theme') === 'light' ? 'DARK' : 'LIGHT';

/* ---------- copy email ---------- */
var copyBtn = document.getElementById('copy-email');
copyBtn.addEventListener('click', function(){
  function done(){
    copyBtn.textContent = t('copied');
    setTimeout(function(){ copyBtn.textContent = t('copy'); }, 1800);
  }
  if (navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText('abedbadriah2002@gmail.com').then(done, done);
  } else { done(); }
});
document.getElementById('top-btn').addEventListener('click', function(){
  window.scrollTo({top:0, behavior:'smooth'});
});

/* ---------- reveal ---------- */
var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (reduced || !('IntersectionObserver' in window)){
  document.querySelectorAll('.reveal').forEach(function(n){ n.classList.add('is-visible'); });
} else {
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (en.isIntersecting){ en.target.classList.add('is-visible'); io.unobserve(en.target); }
    });
  }, {threshold:.05, rootMargin:'0px 0px 160px 0px'});
  document.querySelectorAll('.reveal').forEach(function(n){ io.observe(n); });
  /* safety: never leave content hidden if the observer misses */
  setTimeout(function(){
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(function(n){
      n.classList.add('is-visible');
    });
  }, 1200);
}


/* ---------- command palette (Ctrl+K) ---------- */
var paletteBackdrop = document.getElementById('palette-backdrop');
var paletteInput = document.getElementById('palette-input');
var paletteList = document.getElementById('palette-list');
var paletteItems = [];
var paletteActive = 0;
function paletteActions(){
  return [
    {label:t('navNow'), hint:'HOP 01', run:function(){ goTo('now'); }},
    {label:t('navProjects'), hint:'HOP 02', run:function(){ goTo('projects'); }},
    {label:t('navSkills'), hint:'HOP 03', run:function(){ goTo('skills'); }},
    {label:t('navPath'), hint:'HOP 04', run:function(){ goTo('path'); }},
    {label:t('navContact'), hint:'HOP 05', run:function(){ goTo('contact'); }},
    {label:t('palTheme'), hint:'THEME', run:function(){ themeBtn.click(); }},
    {label:t('palCv'), hint:'PDF', run:function(){ window.open('assets/Abed_Alrahman_Badriah_Resume.pdf','_blank'); }},
    {label:t('palGithub'), hint:'↗', run:function(){ window.open('https://github.com/AbedAlrahmanBadriah','_blank'); }},
    {label:t('palCopy'), hint:'EMAIL', run:function(){ copyBtn.click(); }}
  ];
}
function goTo(id){
  var n = document.getElementById(id);
  if (n) n.scrollIntoView({behavior: reduced ? 'auto' : 'smooth'});
}
function renderPalette(){
  var q = paletteInput.value.trim().toLowerCase();
  paletteItems = paletteActions().filter(function(a){
    return !q || a.label.toLowerCase().indexOf(q) !== -1 || a.hint.toLowerCase().indexOf(q) !== -1;
  });
  if (paletteActive >= paletteItems.length) paletteActive = 0;
  paletteList.innerHTML = '';
  paletteItems.forEach(function(a, i){
    var b = el('button', 'palette-item' + (i === paletteActive ? ' active' : ''));
    b.appendChild(el('span', null, a.label));
    b.appendChild(el('span', 'hint', a.hint));
    b.addEventListener('click', function(){ closePalette(); a.run(); });
    paletteList.appendChild(b);
  });
}
function openPalette(){
  paletteBackdrop.classList.add('open');
  paletteInput.value = '';
  paletteInput.placeholder = t('palettePlaceholder');
  paletteActive = 0;
  renderPalette();
  paletteInput.focus();
}
function closePalette(){ paletteBackdrop.classList.remove('open'); }
document.getElementById('palette-btn').addEventListener('click', openPalette);
paletteBackdrop.addEventListener('click', function(e){ if (e.target === paletteBackdrop) closePalette(); });
paletteInput.addEventListener('input', function(){ paletteActive = 0; renderPalette(); });
document.addEventListener('keydown', function(e){
  if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')){
    e.preventDefault();
    paletteBackdrop.classList.contains('open') ? closePalette() : openPalette();
  } else if (paletteBackdrop.classList.contains('open')){
    if (e.key === 'Escape') closePalette();
    else if (e.key === 'ArrowDown'){ e.preventDefault(); paletteActive = Math.min(paletteActive + 1, paletteItems.length - 1); renderPalette(); }
    else if (e.key === 'ArrowUp'){ e.preventDefault(); paletteActive = Math.max(paletteActive - 1, 0); renderPalette(); }
    else if (e.key === 'Enter' && paletteItems[paletteActive]){
      var a = paletteItems[paletteActive]; closePalette(); a.run();
    }
  }
});

/* ---------- init ---------- */
applyLang(lang);
renderGuess();
markovGenerate();
digReset();
})();

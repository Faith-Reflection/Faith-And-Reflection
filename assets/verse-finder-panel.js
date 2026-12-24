/* Verse Finder side panel — a compact "find a verse for how you feel"
   tab on the right edge, below Join the newsletter, so visitors can
   reach it from anywhere without scrolling. It searches the whole
   Bible — 31,103 verses (31,098 non-empty), World English Bible
   (public domain) — with Adam's 113 hand-taught feeling verses
   boosted first, via the shared assets/verse-finder-engine.js.
   The engine and Bible text load ONLY when the panel is first
   opened, so ordinary page loads are not slowed down. */
(function(){
"use strict";
if(document.getElementById('verseFinderTab'))return;
var style=document.createElement('style');
style.textContent=
'.vf-tab{position:fixed;right:0;top:min(calc(50% + 154px),calc(100dvh - 72px));transform:translateY(-50%);z-index:70;writing-mode:vertical-rl;background:var(--brown,#5a4632);color:var(--onbrown,#f7ecd7);border:1px solid var(--tan-line,#e3d5bd);border-right:0;border-radius:12px 0 0 12px;padding:14px 8px;font-family:inherit;font-size:12.5px;font-weight:700;letter-spacing:.05em;line-height:1;box-shadow:0 8px 24px rgba(60,45,10,.22);cursor:pointer}'+
'.vf-tab:hover,.vf-tab:focus-visible{background:#7a5c14;color:#fff;outline:none}'+
'.vf-backdrop{position:fixed;inset:0;z-index:75;background:rgba(20,16,5,.42);opacity:0;pointer-events:none;transition:opacity .25s ease}'+
'.vf-backdrop.open{opacity:1;pointer-events:auto}'+
'.vf-panel{position:fixed;top:0;right:0;z-index:85;width:min(340px,88vw);height:100%;height:100dvh;overflow-y:auto;background:var(--surface,#fffdf8);color:var(--ink,#3b2d1e);border-left:1px solid var(--line,#e3d5bd);box-shadow:-18px 0 44px rgba(60,45,10,.2);padding:26px 22px calc(22px + env(safe-area-inset-bottom,0px));transform:translateX(105%);visibility:hidden;transition:transform .28s ease,visibility 0s linear .28s;font-family:inherit}'+
'.vf-panel.open{transform:translateX(0);visibility:visible;transition:transform .28s ease}'+
'.vf-close{position:absolute;top:14px;right:14px;width:38px;height:38px;min-height:38px;border-radius:50%;border:1px solid var(--line,#e3d5bd);background:var(--surface2,#f7ecd7);color:var(--ink,#3b2d1e);font-size:20px;line-height:1;display:grid;place-items:center;padding:0;cursor:pointer}'+
'.vf-close:hover,.vf-close:focus-visible{border-color:var(--gold2,#b8862b);outline:none}'+
'.vf-panel h2{font-size:26px;line-height:1.15;margin:16px 0 6px}'+
'.vf-panel p{margin:0;font-size:14px;line-height:1.55;font-weight:600;color:var(--ink,#1e1a13)}'+
'.vf-form{display:flex;flex-direction:column;gap:10px;margin-top:18px}'+
'.vf-form label{font-size:12.5px;font-weight:700;color:var(--ink,#1e1a13)}'+
'.vf-form input{width:100%;min-height:44px;border:1px solid var(--line,#e3d5bd);border-radius:999px;padding:10px 14px;font-family:inherit;font-size:16px;background:var(--surface,#fffdf8);color:var(--ink,#3b2d1e);box-sizing:border-box}'+
'.vf-form input::placeholder{color:var(--ink2,#5c5344);opacity:1}'+
'.vf-form input:focus{outline:2px solid var(--gold2,#b8862b);outline-offset:2px}'+
'.vf-find{width:100%;min-height:44px;border-radius:999px;border:1px solid #7a5c14;background:#7a5c14;color:#fff;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer}'+
'.vf-find:hover,.vf-find:focus-visible{outline:2px solid var(--gold2,#b8862b);outline-offset:2px}'+
'.vf-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}'+
'.vf-chip{border-radius:999px;border:1px solid var(--line,#e3d5bd);background:var(--tan,#f0e4cf);color:var(--tan-ink,#2a2113);padding:7px 13px;font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer}'+
'.vf-result{margin-top:18px}'+
'.vf-verse{font-family:"Cormorant Garamond",Georgia,serif;font-size:21px;line-height:1.5;color:var(--ink,#3b2d1e)}'+
'.vf-ref{margin-top:8px;font-weight:700;color:#7a5c14;font-size:14.5px}'+
'.vf-more{margin-top:16px;font-size:13.5px}'+
'.vf-more a{color:#7a5c14;font-weight:700}'+
'@media (prefers-color-scheme: dark){.vf-ref,.vf-more a{color:#e8c87a}}'+
'@media(max-width:560px){.vf-tab{padding:12px 7px;font-size:12px}.vf-panel{padding-left:20px;padding-right:20px}}'+
'@media (prefers-reduced-motion: reduce){.vf-panel,.vf-backdrop{transition:none}}';
document.head.appendChild(style);

var tab=document.createElement('button');
tab.type='button';tab.className='vf-tab';tab.id='verseFinderTab';
tab.setAttribute('aria-haspopup','dialog');tab.setAttribute('aria-expanded','false');
tab.setAttribute('aria-controls','verseFinderPanel');tab.textContent='Verse Finder';
var backdrop=document.createElement('div');
backdrop.className='vf-backdrop';backdrop.id='verseFinderBackdrop';
var panel=document.createElement('aside');
panel.className='vf-panel';panel.id='verseFinderPanel';
panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
panel.setAttribute('aria-labelledby','verseFinderPanelTitle');panel.setAttribute('aria-hidden','true');
panel.innerHTML=
'<button type="button" class="vf-close" id="verseFinderClose" aria-label="Close Verse Finder panel">&times;</button>'+
'<div class="cross" aria-hidden="true">✝</div>'+
'<h2 id="verseFinderPanelTitle">Verse Finder</h2>'+
'<p>Tell it how you feel, in your own words, and find a verse for today — searching the whole Bible.</p>'+
'<form class="vf-form" id="verseFinderForm">'+
'<label for="verseFinderFeeling">How are you feeling?</label>'+
'<input id="verseFinderFeeling" type="text" placeholder="quiet and hopeful tonight…" autocomplete="off">'+
'<button class="vf-find" type="submit">Find a verse</button></form>'+
'<div class="vf-chips" aria-label="Examples">'+
'<button class="vf-chip" type="button">heartbroken</button>'+
'<button class="vf-chip" type="button">quiet and hopeful</button>'+
'<button class="vf-chip" type="button">stressed</button></div>'+
'<div class="vf-result" id="verseFinderResult" aria-live="polite"></div>'+
'<p class="vf-more"><a href="verse-finder.html">Open the full Verse Finder →</a></p>'+'<p style="margin-top:10px;font-size:11.5px">Scripture: World English Bible (WEB), public domain.</p>';
document.body.appendChild(tab);document.body.appendChild(backdrop);document.body.appendChild(panel);

var closeBtn=panel.querySelector('#verseFinderClose');
var input=panel.querySelector('#verseFinderFeeling');
var result=panel.querySelector('#verseFinderResult');
function openPanel(){
  panel.classList.add('open');backdrop.classList.add('open');
  panel.setAttribute('aria-hidden','false');tab.setAttribute('aria-expanded','true');
  document.body.style.overflow='hidden';
  window.setTimeout(function(){input.focus();},300);
  ensureEngine();
}
function closePanel(){
  if(!panel.classList.contains('open'))return;
  panel.classList.remove('open');backdrop.classList.remove('open');
  panel.setAttribute('aria-hidden','true');tab.setAttribute('aria-expanded','false');
  document.body.style.overflow='';tab.focus();
}
tab.addEventListener('click',openPanel);
closeBtn.addEventListener('click',closePanel);
backdrop.addEventListener('click',closePanel);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closePanel();});

/* --- search: shared whole-Bible engine, lazy-loaded on first open --- */
var engineLoading=null;
function ensureEngine(){
  if(window.VerseFinderEngine)return window.VerseFinderEngine.ensure();
  if(engineLoading)return engineLoading;
  engineLoading=new Promise(function(resolve,reject){
    var sc=document.createElement('script');
    sc.src='assets/verse-finder-engine.js';
    sc.onload=function(){window.VerseFinderEngine.ensure().then(resolve,reject);};
    sc.onerror=function(){
      var sc2=document.createElement('script');
      sc2.src='/assets/verse-finder-engine.js';
      sc2.onload=function(){window.VerseFinderEngine.ensure().then(resolve,reject);};
      sc2.onerror=reject;
      document.head.appendChild(sc2);
    };
    document.head.appendChild(sc);
  });
  engineLoading.catch(function(){engineLoading=null;});
  return engineLoading;
}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function find(){
  var q=input.value.trim();if(!q)return;
  result.innerHTML='<p>Searching the whole Bible…</p>';
  ensureEngine().then(function(){
    return window.VerseFinderEngine.search(q,1);
  }).then(function(top){
    if(!top.length){
      result.innerHTML='<p>No close match yet — try words like anxious, tired, grateful, hopeful, or quiet.</p>';
      return;
    }
    result.innerHTML='<p class="vf-verse">“'+esc(top[0].text)+'”</p>'+
      '<p class="vf-ref">— '+esc(top[0].ref)+'</p>'+
      '<p style="margin-top:8px;font-size:12.5px">Searched 31,098 verses — the whole Bible (WEB).</p>';
  }).catch(function(){
    result.innerHTML='<p>Sorry — the Verse Finder could not load just now. Please check your connection and try again.</p>';
  });
}
panel.querySelector('#verseFinderForm').addEventListener('submit',function(e){e.preventDefault();find();});
panel.querySelectorAll('.vf-chip').forEach(function(ch){
  ch.addEventListener('click',function(){input.value=ch.textContent;find();});
});
window.__verseFinderPanelSearch=function(q){
  return ensureEngine().then(function(){return window.VerseFinderEngine.search(q,3);});
};
})();

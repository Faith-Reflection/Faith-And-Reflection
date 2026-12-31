/* Verse Finder side panel — a compact "find a verse for how you feel"
   tab on the right edge, below A Quiet Word Each Morning, so visitors can
   reach it from anywhere without scrolling. It searches the whole
   Bible — 31,103 verses (31,098 non-empty), World English Bible
   (public domain) — with Adam's 331 hand-taught feeling verses
   boosted first, via the shared assets/verse-finder-engine.js.
   The engine and Bible text load ONLY when the panel is first
   opened, so ordinary page loads are not slowed down. */
(function(){
"use strict";
if(document.getElementById('verseFinderTab'))return;
var style=document.createElement('style');
style.textContent=
'.vf-tab{position:fixed;right:0;top:min(calc(50% + 190px),calc(100dvh - 72px));transform:translateY(-50%);z-index:70;writing-mode:vertical-rl;white-space:nowrap;background:#3b2f1e;color:#f7eecb;border:1px solid #c4ab72;border-right:0;border-radius:12px 0 0 12px;padding:16px 10px;font-family:inherit;font-size:13px;font-weight:700;letter-spacing:.05em;line-height:1;text-align:center;box-sizing:border-box;box-shadow:0 8px 24px rgba(60,45,10,.22);cursor:pointer}'+
'.vf-tab:hover,.vf-tab:focus-visible{background:#7a5c14;color:#fff;outline:2px solid #c5a253;outline-offset:-2px}'+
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
'.vf-voice-note{font-size:12.5px;font-weight:400;margin-top:10px}'+
'.vf-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}'+
'.vf-chip{border-radius:999px;border:1px solid var(--line,#e3d5bd);background:var(--tan,#f0e4cf);color:var(--tan-ink,#2a2113);padding:7px 13px;font-family:inherit;font-size:13.5px;font-weight:700;cursor:pointer}'+
'.vf-result{margin-top:18px}'+
'.vf-verse{font-family:"Cormorant Garamond",Georgia,serif;font-size:21px;line-height:1.5;color:var(--ink,#3b2d1e)}'+
'.vf-ref{margin-top:8px;font-weight:700;color:#7a5c14;font-size:14.5px}'+
'.vf-more{margin-top:16px;font-size:13.5px}'+
'.vf-more a{color:#7a5c14;font-weight:700}'+
'.vf-full{display:block;margin-top:14px;padding:12px 16px;border-radius:999px;border:2px solid #7a5c14;background:var(--tan,#f0e4cf);color:#3b2f1e;font-size:15px;font-weight:700;text-align:center;text-decoration:none}'+
'.vf-full:hover,.vf-full:focus-visible{background:#7a5c14;color:#fff;outline:2px solid var(--gold2,#b8862b);outline-offset:2px}'+
'.vf-crisis{margin-top:16px;padding:14px 16px;border:1px solid #b8862b;border-left:4px solid #b8862b;border-radius:12px;background:#fdf6e3;color:#3b2d1e;font-size:14px;line-height:1.55}'+
'.vf-crisis p{margin:0 0 8px;font-weight:400;color:#3b2d1e}'+
'.vf-crisis ul{margin:0 0 8px;padding-left:18px}'+
'.vf-crisis li{margin:4px 0}'+
'.vf-crisis a{color:#7a5c14;font-weight:700}'+
'.vf-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:12px}'+
'.vf-action-status{font-size:13px;font-weight:600;color:var(--ink,#3b2d1e)}'+
'.vf-ctx-btn{min-height:44px;border-radius:999px;border:1px solid var(--line,#e3d5bd);background:transparent;color:#7a5c14;font-family:inherit;font-size:13.5px;font-weight:700;padding:8px 16px;cursor:pointer}'+
'.vf-ctx-btn:hover,.vf-ctx-btn:focus-visible{outline:2px solid var(--gold2,#b8862b);outline-offset:2px}'+
'.vf-ctx-btn:disabled{opacity:.55;cursor:default}'+
'.vf-ctx{margin-top:12px;padding:14px 16px;border:1px solid var(--line,#e3d5bd);border-radius:12px;background:var(--tan,#f0e4cf);color:var(--ink,#3b2d1e);font-size:15px;line-height:1.6}'+
'.vf-ctx p{margin:0 0 8px;font-weight:400;color:var(--ink,#3b2d1e)}'+
'.vf-panel .vf-ctx-head{font-weight:700;color:#7a5c14}'+
'.vf-panel .vf-ctx-ch{font-weight:700;color:#7a5c14;margin-top:10px}'+
'.vf-ctx sup{color:#7a5c14;font-size:11px;font-weight:700}'+
'.vf-ctx-found{background:#f3dfae;color:#3b2d1e;border-radius:4px;padding:0 2px}'+
'.vf-favorites{margin-top:22px;border-top:1px solid var(--line,#e3d5bd);padding-top:16px}'+
'.vf-panel .vf-favorites h3{font-size:20px;margin:0 0 6px;color:var(--ink,#3b2d1e)}'+
'.vf-panel .vf-favorites-note{font-size:12.5px;font-weight:400;color:var(--ink,#3b2d1e)}'+
'.vf-fav-list{list-style:none;padding:0;margin:12px 0}.vf-fav-item{display:flex;gap:8px;align-items:stretch;margin:8px 0}'+
'.vf-fav-view{flex:1;min-height:44px;text-align:left;border:1px solid var(--line,#e3d5bd);border-radius:12px;background:var(--tan,#f0e4cf);color:var(--tan-ink,#2a2113);font-family:inherit;font-size:13.5px;line-height:1.45;padding:10px 12px;cursor:pointer}'+
'.vf-fav-remove{min-height:44px;border-radius:999px;border:1px solid var(--line,#e3d5bd);background:transparent;color:#7a5c14;font-family:inherit;font-size:13px;font-weight:700;padding:8px 12px;cursor:pointer}'+
'.vf-fav-view:hover,.vf-fav-view:focus-visible,.vf-fav-remove:hover,.vf-fav-remove:focus-visible{outline:2px solid var(--gold2,#b8862b);outline-offset:2px}'+
'@media (prefers-color-scheme: dark){.vf-ref,.vf-more a,.vf-fav-remove{color:#e8c87a}.vf-crisis{background:#2a2113;color:#f2e8d5;border-color:#e8c87a}.vf-crisis p{color:#f2e8d5}.vf-crisis a{color:#e8c87a}.vf-ctx-btn{color:#e8c87a}.vf-panel .vf-ctx-head,.vf-panel .vf-ctx-ch,.vf-ctx sup{color:#e8c87a}.vf-ctx-found{background:#5a4517;color:#f7ecd7}}'+
'@media(max-width:560px){.vf-tab{padding:14px 9px;font-size:12.5px}.vf-panel{padding-left:20px;padding-right:20px}}'+
'@media(max-height:520px){.vf-tab{padding:12px 8px;font-size:12px}}'+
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
'<a class="vf-full" href="verse-finder.html">Open the full Verse Finder →</a>'+
'<form class="vf-form" id="verseFinderForm">'+
'<label for="verseFinderFeeling">How are you feeling?</label>'+
'<input id="verseFinderFeeling" type="text" placeholder="quiet and hopeful tonight…" autocomplete="off">'+
'<button class="vf-find" type="submit">Find a verse</button>'+
'<button class="vf-ctx-btn" type="button" id="verseFinderVoice" aria-pressed="false" disabled>🎙 Say how you feel</button>'+
'<span class="vf-action-status" id="verseFinderVoiceStatus" aria-live="polite"></span></form>'+
'<p class="vf-voice-note">Prefer to speak? Your browser handles the listening; Faith and Reflection doesn’t record or upload your voice. Some browsers send speech to their own service to turn it into words.</p>'+
'<div class="vf-chips" aria-label="Examples">'+
'<button class="vf-chip" type="button">heartbroken</button>'+
'<button class="vf-chip" type="button">quiet and hopeful</button>'+
'<button class="vf-chip" type="button">stressed</button></div>'+
'<div class="vf-result" id="verseFinderResult" aria-live="polite"></div>'+
'<section class="vf-favorites" aria-labelledby="verseFinderFavoritesTitle">'+
'<h3 id="verseFinderFavoritesTitle" tabindex="-1">Your favorites</h3>'+
'<p class="vf-favorites-note">Favorites are private: they are saved only in this browser on this device. There is no account and nothing is sent to Faith and Reflection.</p>'+
'<p class="vf-action-status" id="verseFinderFavoritesStatus" aria-live="polite"></p>'+
'<div id="verseFinderFavorites"></div></section>'+
'<p class="vf-more"><a href="verse-finder.html">Open the full Verse Finder →</a></p>'+'<p style="margin-top:10px;font-size:11.5px">Scripture: World English Bible (WEB), public domain.</p>';
document.body.appendChild(tab);document.body.appendChild(backdrop);document.body.appendChild(panel);
/* Keep the two right-edge tabs clear of each other on every screen:
   A Quiet Word Each Morning sits a little above centre, and Verse
   Finder is placed a measured 18px below its bottom edge, so the
   long signup label can never run into Verse Finder — even on a
   phone with larger text. The pair is clamped inside the screen. */
function placeTabs(){
  /* Once prayer-finder-panel.js has loaded it coordinates every
     side tab (Quiet Word + Verse Finder centred on the right,
     Ten Commandments + Prayer Finder centred on the left) with
     measured heights; until then — or if it fails to load — the
     two-tab right-edge placement below still applies. */
  if(window.__placeSideTabs){window.__placeSideTabs();return;}
  var news=document.querySelector('.newsletter-tab');
  if(!news)return;
  var vh=window.innerHeight,gap=18,margin=12;
  var nh=news.getBoundingClientRect().height;
  var th=tab.getBoundingClientRect().height;
  var raise=window.innerWidth<=560?44:36;
  var groupTop=vh/2-raise-nh/2;
  var maxTop=vh-margin-(nh+gap+th);
  if(groupTop>maxTop)groupTop=maxTop;
  if(groupTop<margin)groupTop=margin;
  news.style.top=(groupTop+nh/2)+'px';
  tab.style.top=(groupTop+nh+gap+th/2)+'px';
}
placeTabs();
window.addEventListener('resize',placeTabs);
window.addEventListener('orientationchange',placeTabs);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(placeTabs);

var closeBtn=panel.querySelector('#verseFinderClose');
var input=panel.querySelector('#verseFinderFeeling');
var result=panel.querySelector('#verseFinderResult');
var favoritesBox=panel.querySelector('#verseFinderFavorites');
var favoritesStatus=panel.querySelector('#verseFinderFavoritesStatus');
var lastOpener=null;
function openPanel(opener){lastOpener=opener||tab;
  panel.classList.add('open');backdrop.classList.add('open');
  panel.setAttribute('aria-hidden','false');tab.setAttribute('aria-expanded','true');
  document.body.style.overflow='hidden';
  window.setTimeout(function(){input.focus();},300);
  ensureEngine();
  wireVoice();
  ensureFavorites().then(renderFavorites).catch(function(){
    favoritesBox.innerHTML='<p class="vf-favorites-note">Favorites could not load in this browser.</p>';
  });
}
function closePanel(){
  if(voice&&voice.isListening())voice.stop();
  if(window.VerseFinderEngine)window.VerseFinderEngine.stopReading();
  if(!panel.classList.contains('open'))return;
  panel.classList.remove('open');backdrop.classList.remove('open');
  panel.setAttribute('aria-hidden','true');tab.setAttribute('aria-expanded','false');
  document.body.style.overflow='';(lastOpener&&document.contains(lastOpener)?lastOpener:tab).focus();
}
tab.addEventListener('click',function(){openPanel(tab);});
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
var favoritesLoading=null;
function ensureFavorites(){
  if(window.VerseFinderFavorites)return Promise.resolve(window.VerseFinderFavorites);
  if(favoritesLoading)return favoritesLoading;
  favoritesLoading=new Promise(function(resolve,reject){
    var sc=document.createElement('script');
    sc.src='assets/verse-finder-favorites.js';
    sc.onload=function(){resolve(window.VerseFinderFavorites);};
    sc.onerror=function(){
      var sc2=document.createElement('script');
      sc2.src='/assets/verse-finder-favorites.js';
      sc2.onload=function(){resolve(window.VerseFinderFavorites);};
      sc2.onerror=reject;
      document.head.appendChild(sc2);
    };
    document.head.appendChild(sc);
  });
  favoritesLoading.catch(function(){favoritesLoading=null;});
  return favoritesLoading;
}
var imageLoading=null;
function ensureImage(){
  if(window.VerseFinderImage)return Promise.resolve(window.VerseFinderImage);
  if(imageLoading)return imageLoading;
  imageLoading=new Promise(function(resolve,reject){
    var sc=document.createElement('script');
    sc.src='assets/verse-finder-image.js';
    sc.onload=function(){resolve(window.VerseFinderImage);};
    sc.onerror=function(){
      var sc2=document.createElement('script');
      sc2.src='/assets/verse-finder-image.js';
      sc2.onload=function(){resolve(window.VerseFinderImage);};
      sc2.onerror=reject;
      document.head.appendChild(sc2);
    };
    document.head.appendChild(sc);
  });
  imageLoading.catch(function(){imageLoading=null;});
  return imageLoading;
}
/* By voice: shared speech-recognition wiring, lazy-loaded on
   first open like the engine. Spoken words fill the box and run
   this same search — crisis help included. Where recognition
   isn't offered the button rests disabled and typing is
   unchanged. */
var voiceLoading=null,voice=null,voiceWired=false;
function ensureVoice(){
  if(window.VerseFinderVoice)return Promise.resolve(window.VerseFinderVoice);
  if(voiceLoading)return voiceLoading;
  voiceLoading=new Promise(function(resolve,reject){
    var sc=document.createElement('script');
    sc.src='assets/verse-finder-voice.js';
    sc.onload=function(){resolve(window.VerseFinderVoice);};
    sc.onerror=function(){
      var sc2=document.createElement('script');
      sc2.src='/assets/verse-finder-voice.js';
      sc2.onload=function(){resolve(window.VerseFinderVoice);};
      sc2.onerror=reject;
      document.head.appendChild(sc2);
    };
    document.head.appendChild(sc);
  });
  voiceLoading.catch(function(){voiceLoading=null;});
  return voiceLoading;
}
function wireVoice(){
  if(voiceWired)return;
  voiceWired=true;
  ensureVoice().then(function(mod){
    voice=mod.wire({
      button:panel.querySelector('#verseFinderVoice'),
      status:panel.querySelector('#verseFinderVoiceStatus'),
      input:input,
      onStart:function(){
        if(window.VerseFinderEngine)window.VerseFinderEngine.stopReading();
      },
      onTranscript:function(){find();}
    });
  }).catch(function(){
    var btn=panel.querySelector('#verseFinderVoice');
    if(btn)btn.disabled=true;
    var st=panel.querySelector('#verseFinderVoiceStatus');
    if(st)st.textContent=
      "Voice search isn't available in this browser — typing works just the same.";
  });
}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var currentRef="",currentText="",currentFeeling="";
function renderFavorites(){
  if(!window.VerseFinderFavorites)return;
  var favs=window.VerseFinderFavorites.load().slice().reverse();
  favoritesBox.innerHTML=favs.length?'<ul class="vf-fav-list">'+favs.map(function(f){
    var meta=[f.feeling?'For “'+esc(f.feeling)+'”':'',f.date?'Saved '+esc(f.date):''].filter(Boolean).join(' · ');
    return '<li class="vf-fav-item"><button type="button" class="vf-fav-view" data-fav-ref="'+esc(f.ref)+'" aria-label="View favorite '+esc(f.ref)+'"><strong>'+esc(f.ref)+'</strong><br>“'+esc(f.text)+'”'+(meta?'<br>'+meta:'')+'</button>'+
    '<button type="button" class="vf-fav-remove" data-remove-ref="'+esc(f.ref)+'" aria-label="Remove '+esc(f.ref)+' from favorites">Remove</button></li>';
  }).join('')+'</ul>':'<p class="vf-favorites-note">No favorites yet. Find a verse, then choose “Save favorite.”</p>';
  var saveBtn=result.querySelector('#verseFinderSave');
  if(saveBtn&&currentRef){
    var saved=window.VerseFinderFavorites.isSaved(currentRef);
    saveBtn.disabled=saved;
    saveBtn.textContent=saved?'Saved favorite ✓':'Save favorite';
    saveBtn.setAttribute('aria-pressed',saved?'true':'false');
  }
}
function actionsHTML(){
  var saved=currentRef&&window.VerseFinderFavorites&&window.VerseFinderFavorites.isSaved(currentRef);
  var canRead=('speechSynthesis' in window)&&typeof SpeechSynthesisUtterance!=='undefined';
  return '<p class="vf-actions"><button type="button" class="vf-ctx-btn" id="verseFinderSave" aria-pressed="'+(saved?'true':'false')+'"'+(saved?' disabled':'')+'>'+(saved?'Saved favorite ✓':'Save favorite')+'</button>'+
  '<button type="button" class="vf-ctx-btn" id="verseFinderShare">Share verse</button>'+
  '<button type="button" class="vf-ctx-btn" id="verseFinderRead" aria-pressed="false"'+(canRead?'':' disabled')+'>'+(canRead?'Read aloud':'Read aloud unavailable')+'</button>'+
  '<button type="button" class="vf-ctx-btn" id="verseFinderMakeImage" aria-expanded="false" aria-controls="verseFinderImageBox">Make image</button>'+
  '<button type="button" class="vf-ctx-btn" id="verseFinderCtxToggle" aria-expanded="false" aria-controls="verseFinderCtxBox">Read around this verse</button>'+
  '<span class="vf-action-status" id="verseFinderActionStatus" aria-live="polite"></span></p>'+
  '<div id="verseFinderImageBox" class="vf-img-box" hidden></div>'+
  '<div id="verseFinderCtxBox" hidden></div>';
}
function showFavorite(fav){
  if(window.VerseFinderEngine)window.VerseFinderEngine.stopReading();
  currentRef=fav.ref;currentText=fav.text;currentFeeling=fav.feeling||'';
  result.innerHTML='<p style="font-size:12.5px">Saved favorite'+(fav.feeling?' for “'+esc(fav.feeling)+'”':'')+'</p>'+
  '<p class="vf-verse">“'+esc(fav.text)+'”</p><p class="vf-ref">— '+esc(fav.ref)+'</p>'+actionsHTML();
  result.scrollIntoView({behavior:'smooth',block:'nearest'});
}
/* Read around this verse: surrounding passage, filled on first open
   from the Bible data the search already loaded. */
result.addEventListener('click',function(e){
  if(e.target.id==='verseFinderSave'&&currentRef){
    ensureFavorites().then(function(store){
      var outcome=store.add({ref:currentRef,text:currentText,feeling:currentFeeling,date:new Date().toISOString().slice(0,10)});
      renderFavorites();
      var message=outcome.ok?'Saved in this browser.':outcome.reason==='duplicate'?'Already saved.':outcome.reason==='full'?'Your favorites are full (100). Remove one to save another.':'This browser would not save it.';
      var status=result.querySelector('#verseFinderActionStatus');
      if(status)status.textContent=message;
      favoritesStatus.textContent=message;
    }).catch(function(){favoritesStatus.textContent='Favorites could not load in this browser.';});
    return;
  }
  if(e.target.id==='verseFinderShare'&&currentRef){
    var status=result.querySelector('#verseFinderActionStatus');
    ensureEngine().then(function(){return window.VerseFinderEngine.shareVerse(currentRef,currentText);}).then(function(how){
      if(status)status.textContent=how==='shared'?'Shared.':how==='copied'?'Copied — ready to paste.':how==='cancelled'?'':'Copy did not work in this browser.';
    }).catch(function(){if(status)status.textContent='Sharing could not load just now.';});
    return;
  }
  if(e.target.id==='verseFinderRead'&&currentRef){
    var rbtn=e.target;
    if(window.VerseFinderEngine&&window.VerseFinderEngine.isReading()){window.VerseFinderEngine.stopReading();return;}
    ensureEngine().then(function(){
      window.VerseFinderEngine.readAloud(currentRef,currentText,function(on){
        rbtn.textContent=on?'Stop':'Read aloud';
        rbtn.setAttribute('aria-pressed',on?'true':'false');
      });
    });
    return;
  }
  if(e.target.id==='verseFinderMakeImage'&&currentRef){
    var imgBtn=e.target,imgBox=result.querySelector('#verseFinderImageBox');
    var imgStatus=result.querySelector('#verseFinderActionStatus');
    ensureImage().then(function(mod){
      return mod.toggle(imgBox,imgBtn,{ref:currentRef,text:currentText});
    }).catch(function(){
      if(imgStatus)imgStatus.textContent='The image maker could not load just now.';
    });
    return;
  }
  if(e.target.id!=='verseFinderCtxToggle'||!currentRef)return;
  var box=result.querySelector('#verseFinderCtxBox'),btn=e.target;
  var opening=box.hidden;
  box.hidden=!opening;
  btn.setAttribute('aria-expanded',opening?'true':'false');
  btn.textContent=opening?'Hide the surrounding verses'
                         :'Read around this verse';
  if(opening&&!box.innerHTML){
    box.innerHTML='<p>Loading the passage…</p>';
    ensureEngine().then(function(){return window.VerseFinderEngine.context(currentRef);}).then(function(ctx){
      box.innerHTML=ctx
        ?window.VerseFinderEngine.contextHTML(ctx,'vf-ctx')
        :'<p>Sorry — the surrounding verses could not be loaded.</p>';
    }).catch(function(){
      box.innerHTML='<p>Sorry — the surrounding verses could not be loaded.</p>';
    });
  }
});
function crisisHelp(q){
  return (window.VerseFinderEngine&&window.VerseFinderEngine.crisisIntent(q))
    ?window.VerseFinderEngine.crisisHelpHTML('vf-crisis'):'';
}
function find(){
  var q=input.value.trim();
  var btn=panel.querySelector('.vf-find');
  if(!q){result.innerHTML='<p>Tell it how you feel first — a word or two is plenty, like “tired” or “quiet and hopeful” — then tap Find a verse.</p>';input.focus();result.scrollIntoView({behavior:'smooth',block:'nearest'});return;}
  if(voice&&voice.isListening())voice.stop();
  if(window.VerseFinderEngine)window.VerseFinderEngine.stopReading();
  btn.disabled=true;btn.textContent='Searching…';
  result.innerHTML=crisisHelp(q)+'<p>Searching the whole Bible…</p>';
  result.scrollIntoView({behavior:'smooth',block:'nearest'});
  ensureEngine().then(function(){
    return window.VerseFinderEngine.search(q,1);
  }).then(function(top){
    if(!top.length){
      currentRef='';currentText='';currentFeeling='';
      result.innerHTML=crisisHelp(q)+'<p>No close match yet — try words like anxious, tired, grateful, hopeful, or quiet.</p>';
      return;
    }
    currentRef=top[0].ref;currentText=top[0].text;currentFeeling=q;
    result.innerHTML=crisisHelp(q)+'<p class="vf-verse">“'+esc(top[0].text)+'”</p>'+
      '<p class="vf-ref">— '+esc(top[0].ref)+'</p>'+actionsHTML()+
      '<p style="margin-top:8px;font-size:12.5px">Searched 31,098 verses — the whole Bible (WEB).</p>';
    ensureFavorites().then(renderFavorites).catch(function(){});
  }).catch(function(){
    result.innerHTML=crisisHelp(q)+'<p>Sorry — the Verse Finder could not load just now. Please check your connection and try again.</p>';
  }).finally(function(){
    btn.disabled=false;btn.textContent='Find a verse';
    result.scrollIntoView({behavior:'smooth',block:'start'});
  });
}
favoritesBox.addEventListener('click',function(e){
  var view=e.target.closest('[data-fav-ref]'),remove=e.target.closest('[data-remove-ref]');
  if(view&&window.VerseFinderFavorites){
    var fav=window.VerseFinderFavorites.load().filter(function(f){return f.ref===view.getAttribute('data-fav-ref')})[0];
    if(fav)showFavorite(fav);
    return;
  }
  if(remove&&window.VerseFinderFavorites){
    var ref=remove.getAttribute('data-remove-ref');
    var outcome=window.VerseFinderFavorites.remove(ref);
    renderFavorites();
    favoritesStatus.textContent=outcome.ok?'Removed '+ref+' from favorites.':'That favorite could not be removed in this browser.';
    var next=favoritesBox.querySelector('[data-remove-ref]')||panel.querySelector('#verseFinderFavoritesTitle');
    if(next)next.focus();
  }
});
window.addEventListener('storage',function(e){
  if(e.key==='verseFinderFavorites')renderFavorites();
});
panel.querySelector('#verseFinderForm').addEventListener('submit',function(e){e.preventDefault();find();});
panel.querySelectorAll('.vf-chip').forEach(function(ch){
  ch.addEventListener('click',function(){input.value=ch.textContent;find();});
});
window.__verseFinderPanelSearch=function(q){
  return ensureEngine().then(function(){return window.VerseFinderEngine.search(q,3);});
};
window.VerseFinderPanel={
  open:function(opener){openPanel(opener);},
  openWithQuery:function(q,opener){
    openPanel(opener);
    input.value=String(q||'').trim();
    if(input.value)find();
  }
};
})();

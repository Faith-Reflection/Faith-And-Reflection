/* Prayer Finder side panel — a compact "find a prayer for how you
   feel" tab on the LEFT edge, one line, stacked with Ten
   Commandments where that tab is present (Adam, Dec 24, 2026:
   three tabs crowded the right edge and pushed the group off
   centre; A Quiet Word Each Morning + Verse Finder stay on the
   right, centred as they were). Visitors can reach it from
   anywhere without scrolling.
   It searches the same 25 prayers as the Prayer Finder at the top
   of prayers.html, via the shared assets/prayer-finder.js. That
   prayer data loads ONLY when the panel is first opened (on
   prayers.html it is already loaded for the top-of-page finder and
   is reused), so ordinary page loads are not slowed down.
   Batched in the Muse copy — not pushed until Adam asks. */
(function(){
"use strict";
if(document.getElementById('prayerFinderTab'))return;
var style=document.createElement('style');
style.textContent=
/* Explicit colours, not page variables: this panel also sits on
   verse-finder.html and christmas-at-midnight.html, whose --ink /
   --brown variables mean different things there. */
'.prf-tab{position:fixed;left:0;top:50%;transform:translateY(-50%);z-index:70;writing-mode:vertical-rl;white-space:nowrap;background:#3b2f1e;color:#f7eecb;border:1px solid #c4ab72;border-left:0;border-radius:0 12px 12px 0;padding:16px 10px;font-family:inherit;font-size:13px;font-weight:700;letter-spacing:.05em;line-height:1;text-align:center;box-sizing:border-box;box-shadow:0 8px 24px rgba(60,45,10,.22);cursor:pointer}'+
'.prf-tab:hover,.prf-tab:focus-visible{background:#7a5c14;color:#fff;outline:2px solid #c5a253;outline-offset:-2px}'+
'.prf-backdrop{position:fixed;inset:0;z-index:75;background:rgba(20,16,5,.42);opacity:0;pointer-events:none;transition:opacity .25s ease}'+
'.prf-backdrop.open{opacity:1;pointer-events:auto}'+
'.prf-panel{position:fixed;top:0;left:0;z-index:86;width:min(360px,90vw);height:100%;height:100dvh;overflow-y:auto;background:#fffdf8;color:#3b2d1e;border-right:1px solid #e3d5bd;box-shadow:18px 0 44px rgba(60,45,10,.2);padding:26px 22px calc(22px + env(safe-area-inset-bottom,0px));transform:translateX(-105%);visibility:hidden;transition:transform .28s ease,visibility 0s linear .28s;font-family:inherit;box-sizing:border-box}'+
'.prf-panel.open{transform:translateX(0);visibility:visible;transition:transform .28s ease}'+
'.prf-close{position:absolute;top:14px;right:14px;width:44px;height:44px;min-height:44px;border-radius:50%;border:1px solid #e3d5bd;background:#f7ecd7;color:#3b2d1e;font-size:22px;line-height:1;display:grid;place-items:center;padding:0;cursor:pointer}'+
'.prf-close:hover,.prf-close:focus-visible{border-color:#b8862b;outline:2px solid #b8862b;outline-offset:2px}'+
'.prf-cross{width:36px;height:36px;border-radius:50%;background:#3b2f1e;color:#f7eecb;display:grid;place-items:center;font-family:"Cormorant Garamond",Georgia,serif;font-size:22px;line-height:1}'+
'.prf-panel h2{font-family:"Cormorant Garamond",Georgia,serif;font-size:30px;line-height:1.15;margin:16px 0 6px;font-weight:600}'+
'.prf-lede{margin:0;font-size:15px;line-height:1.55;color:#5c5344}'+
'.prf-form{display:flex;flex-direction:column;gap:10px;margin-top:18px}'+
'.prf-form label{font-size:14px;font-weight:700}'+
'.prf-form input{width:100%;min-height:52px;border:2px solid #c4ab72;border-radius:14px;padding:12px 16px;font-family:inherit;font-size:17px;background:#fff;color:#3b2d1e;box-sizing:border-box}'+
'.prf-form input::placeholder{color:#8a7f6d;opacity:1}'+
'.prf-form input:focus{outline:3px solid #c5a253;outline-offset:2px}'+
'.prf-find{width:100%;min-height:52px;border-radius:14px;border:1px solid #7a5c14;background:#7a5c14;color:#fff;font-family:inherit;font-size:17px;font-weight:700;cursor:pointer}'+
'.prf-find:hover,.prf-find:focus-visible{outline:3px solid #c5a253;outline-offset:2px}'+
'.prf-hint{margin:14px 0 0;font-size:13.5px;color:#5c5344}'+
'.prf-chips{display:flex;flex-wrap:wrap;gap:9px;margin:10px 0 0}'+
'.prf-chip{min-height:46px;border-radius:999px;border:1px solid #c4ab72;background:#f8f3e8;color:#3b2d1e;padding:10px 16px;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer}'+
'.prf-chip:hover,.prf-chip:focus-visible{background:#e3d2a8;outline:2px solid #b8862b;outline-offset:2px}'+
'.prf-result{margin-top:20px}'+
'.prf-card{padding:20px;border:1px solid #e7ddc8;border-radius:16px;background:#f8f3e8;margin-top:14px}'+
'.prf-card:first-child{margin-top:0}'+
'.prf-label{margin:0 0 4px;font-size:12px;letter-spacing:.16em;text-transform:uppercase;font-weight:800;color:#9a7b2e}'+
'.prf-title{font-family:"Cormorant Garamond",Georgia,serif;font-size:27px;line-height:1.15;margin:0 0 10px;font-weight:600}'+
'.prf-body{margin:0;font-family:"Cormorant Garamond",Georgia,serif;font-size:20px;line-height:1.55;white-space:pre-line}'+
'.prf-open{display:inline-flex;align-items:center;min-height:48px;margin-top:16px;padding:11px 20px;border-radius:999px;border:1px solid #7a5c14;background:transparent;color:#7a5c14;font-family:inherit;font-size:15px;font-weight:700;text-decoration:none;cursor:pointer}'+
'.prf-open:hover,.prf-open:focus-visible{background:#7a5c14;color:#fff;outline:2px solid #b8862b;outline-offset:2px}'+
'.prf-none{margin:0;font-size:15.5px;line-height:1.55;color:#5c5344}'+
'.prf-crisis,.prf-panel .pf-crisis{margin:0 0 16px;padding:16px 18px;border:1px solid #b8862b;border-left:5px solid #b8862b;border-radius:12px;background:#fdf6e3;color:#3b2d1e;font-size:15px;line-height:1.55}'+
'.prf-crisis p,.prf-panel .pf-crisis p{margin:0 0 8px}'+
'.prf-crisis ul,.prf-panel .pf-crisis ul{margin:0 0 8px;padding-left:20px}'+
'.prf-crisis li,.prf-panel .pf-crisis li{margin:5px 0}'+
'.prf-crisis a,.prf-panel .pf-crisis a{color:#7a5c14;font-weight:700}'+
'.prf-full{display:block;width:100%;margin-top:14px;padding:12px 16px;border-radius:999px;border:2px solid #7a5c14;background:var(--tan,#f0e4cf);color:#3b2f1e;font-family:inherit;font-size:15px;font-weight:700;text-align:center;text-decoration:none;cursor:pointer;box-sizing:border-box}'+
'.prf-full:hover,.prf-full:focus-visible{background:#7a5c14;color:#fff;outline:2px solid #b8862b;outline-offset:2px}'+
'.prf-more{margin:22px 0 0;font-size:15px}'+
'.prf-more a,.prf-more button{color:#7a5c14;font-weight:700;background:none;border:0;padding:0;font-family:inherit;font-size:15px;cursor:pointer;text-decoration:underline;min-height:44px}'+
/* Short screens: tall vertical tab pairs cannot fit a landscape
   phone without overlapping, so placeSideTabs() adds .fr-tabs-short
   and every side tab becomes a wide horizontal pill — bigger
   touch targets, stacked with measured gaps on its own edge.
   .fr-tabs-tiny is the next step down for very short windows. */
'html.fr-tabs-short .newsletter-tab,html.fr-tabs-short .vf-tab,html.fr-tabs-short .prf-tab,html.fr-tabs-short .commandments-tab{writing-mode:horizontal-tb;white-space:nowrap;min-height:48px;padding:12px 16px;font-size:13.5px;letter-spacing:.02em;text-align:center}'+
'html.fr-tabs-short .newsletter-tab,html.fr-tabs-short .vf-tab{border-radius:999px 0 0 999px}'+
'html.fr-tabs-short .prf-tab,html.fr-tabs-short .commandments-tab{border-radius:0 999px 999px 0}'+
'html.fr-tabs-tiny .newsletter-tab,html.fr-tabs-tiny .vf-tab,html.fr-tabs-tiny .prf-tab,html.fr-tabs-tiny .commandments-tab{min-height:40px;padding:9px 13px;font-size:12.5px}'+
'@media (prefers-color-scheme: dark){.prf-panel{background:#1e1b12;color:#f2ead6;border-right-color:#35301f}.prf-lede,.prf-hint,.prf-none{color:#c9bfa8}.prf-form input{background:#262114;color:#f2ead6;border-color:#b89d5e}.prf-form input::placeholder{color:#9a8f78}.prf-chip{background:#262114;color:#f2ead6;border-color:#b89d5e}.prf-chip:hover,.prf-chip:focus-visible{background:#35301f}.prf-card{background:#262114;border-color:#35301f}.prf-label{color:#d4af5a}.prf-open{color:#e8c87a;border-color:#e8c87a}.prf-open:hover,.prf-open:focus-visible{background:#7a5c14;color:#fff}.prf-more a,.prf-more button{color:#e8c87a}.prf-close{background:#262114;color:#f2ead6;border-color:#35301f}.prf-crisis,.prf-panel .pf-crisis{background:#2a2113;color:#f2e8d5;border-color:#e8c87a}.prf-crisis a,.prf-panel .pf-crisis a{color:#e8c87a}}'+
'@media(max-width:560px){.prf-tab{padding:14px 9px;font-size:12.5px}.prf-panel{padding-left:20px;padding-right:20px}}'+
'@media (prefers-reduced-motion: reduce){.prf-panel,.prf-backdrop{transition:none}}';
document.head.appendChild(style);

var onPrayersPage=!!document.querySelector('[data-prayer-article]');
var tab=document.createElement('button');
tab.type='button';tab.className='prf-tab';tab.id='prayerFinderTab';
tab.setAttribute('aria-haspopup','dialog');tab.setAttribute('aria-expanded','false');
tab.setAttribute('aria-controls','prayerFinderPanel');tab.textContent='Prayer Finder';
var backdrop=document.createElement('div');
backdrop.className='prf-backdrop';backdrop.id='prayerFinderBackdrop';
var panel=document.createElement('aside');
panel.className='prf-panel';panel.id='prayerFinderPanel';
panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');
panel.setAttribute('aria-labelledby','prayerFinderPanelTitle');panel.setAttribute('aria-hidden','true');
panel.innerHTML=
'<button type="button" class="prf-close" id="prayerFinderClose" aria-label="Close Prayer Finder panel">&times;</button>'+
'<div class="prf-cross" aria-hidden="true">✝</div>'+
'<h2 id="prayerFinderPanelTitle">Prayer Finder</h2>'+
'<p class="prf-lede">Tell it how you feel, in your own words, and find a prayer for today — from the 25 prayers on the Prayers page.</p>'+
(onPrayersPage
  ?'<button type="button" class="prf-full prf-see-all">See all 25 prayers on this page →</button>'
  :'<a class="prf-full" href="prayers.html">See all 25 prayers →</a>')+
'<form class="prf-form" id="prayerFinderPanelForm">'+
'<label for="prayerFinderPanelFeeling">How are you feeling?</label>'+
'<input id="prayerFinderPanelFeeling" type="text" placeholder="anxious, lonely, can\'t sleep…" autocomplete="off" aria-describedby="prayerFinderPanelHint">'+
'<button class="prf-find" type="submit">Find a prayer</button></form>'+
'<p class="prf-hint" id="prayerFinderPanelHint">A word or two is enough — or tap one of these:</p>'+
'<div class="prf-chips" role="group" aria-label="Common feelings">'+
'<button class="prf-chip" type="button" data-prf-chip="anxious">Anxious</button>'+
'<button class="prf-chip" type="button" data-prf-chip="grieving">Grieving</button>'+
'<button class="prf-chip" type="button" data-prf-chip="lonely">Lonely</button>'+
'<button class="prf-chip" type="button" data-prf-chip="can\'t sleep">Can\'t sleep</button>'+
'<button class="prf-chip" type="button" data-prf-chip="money is tight">Money is tight</button>'+
'<button class="prf-chip" type="button" data-prf-chip="healing">Need healing</button>'+
'<button class="prf-chip" type="button" data-prf-chip="grateful">Grateful</button>'+
'<button class="prf-chip" type="button" data-prf-chip="forgive">Need to forgive</button></div>'+
'<div class="prf-result" id="prayerFinderPanelResult" aria-live="polite"></div>'+
(onPrayersPage
  ?'<p class="prf-more"><button type="button" class="prf-see-all">See all 25 prayers on this page →</button></p>'
  :'<p class="prf-more"><a href="prayers.html">See all 25 prayers on the Prayers page →</a></p>');
document.body.appendChild(tab);document.body.appendChild(backdrop);document.body.appendChild(panel);

/* --- side-tab spacing ------------------------------------------
   Two centred groups, one per edge (Adam, Dec 24, 2026):
     right — A Quiet Word Each Morning above Verse Finder,
             centred as they were before Prayer Finder joined;
     left  — Ten Commandments above Prayer Finder, centred,
             each label on one line.
   Every tab is measured at its real rendered height (so larger
   text is accounted for), each group is centred with a measured
   gap and clamped inside the screen. If a tall vertical pair
   cannot fit the window height — a landscape phone, a short
   desktop window — all side tabs switch to horizontal pills
   (see .fr-tabs-short above) and are measured and stacked again,
   so they never overlap and never run off the top or bottom.
   Pages without some tabs simply centre what they have (e.g.
   Prayer Finder alone on the left of verse-finder.html).
   verse-finder-panel.js delegates its placeTabs() here once this
   file has loaded, so there is one coordinator for every tab. */
/* layout:start */
function computeSideTabLayout(vh,heights,gap,margin,raise){
  var total=0,i;
  for(i=0;i<heights.length;i++)total+=heights[i];
  if(heights.length>1)total+=gap*(heights.length-1);
  var fits=total<=vh-2*margin;
  /* Centre the group; `raise` lifts it a little above centre,
     matching the right pair's long-standing placement. */
  var groupTop=vh/2-(raise||0)-total/2;
  if(groupTop>vh-margin-total)groupTop=vh-margin-total;
  if(groupTop<margin)groupTop=margin;
  var centers=[],y=groupTop;
  for(i=0;i<heights.length;i++){
    centers.push(y+heights[i]/2);
    y+=heights[i]+gap;
  }
  return {total:total,groupTop:groupTop,centers:centers,fits:fits,gap:gap,margin:margin};
}
/* layout:end */
function rightTabs(){
  return [document.querySelector('.newsletter-tab'),
          document.getElementById('verseFinderTab')].filter(Boolean);
}
function leftTabs(){
  return [document.querySelector('.commandments-tab'),tab].filter(Boolean);
}
function placeSideTabs(){
  var right=rightTabs(),left=leftTabs();
  if(!right.length&&!left.length)return;
  var vh=window.innerHeight;
  var root=document.documentElement;
  function measure(tabs){return tabs.map(function(t){return t.getBoundingClientRect().height;});}
  /* The right pair keeps its earlier, slightly raised centre
     (36px, 44px on phones — the spacing Adam approved); the
     left pair sits dead centre. */
  var raise=window.innerWidth<=560?44:36;
  function layouts(gap,margin){
    var rh=measure(right);
    /* Restore the right pair's exact earlier placement: A Quiet
       Word's centre sat `raise`px above screen centre, Verse
       Finder a measured gap below it. Expressed as a group raise
       that is raise-(gap+verseHeight)/2. */
    var rightRaise=rh.length>1?raise-(gap+rh[1])/2:0;
    return {right:computeSideTabLayout(vh,rh,gap,margin,rightRaise),
            left:computeSideTabLayout(vh,measure(left),gap,margin,0)};
  }
  root.classList.remove('fr-tabs-short','fr-tabs-tiny');
  var lay=layouts(18,12);
  if(!lay.right.fits||!lay.left.fits){
    root.classList.add('fr-tabs-short');
    lay=layouts(12,10);
  }
  if(!lay.right.fits||!lay.left.fits){
    root.classList.add('fr-tabs-tiny');
    lay=layouts(8,8);
  }
  right.forEach(function(t,i){t.style.top=lay.right.centers[i]+'px';});
  left.forEach(function(t,i){t.style.top=lay.left.centers[i]+'px';});
  return lay;
}
window.__placeSideTabs=placeSideTabs;
window.__sideTabLayout=computeSideTabLayout;
placeSideTabs();
window.addEventListener('resize',placeSideTabs);
window.addEventListener('orientationchange',placeSideTabs);
if(window.visualViewport)window.visualViewport.addEventListener('resize',placeSideTabs);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(placeSideTabs);

var closeBtn=panel.querySelector('#prayerFinderClose');
var input=panel.querySelector('#prayerFinderPanelFeeling');
var result=panel.querySelector('#prayerFinderPanelResult');
var lastOpener=null;
function openPanel(opener){lastOpener=opener||tab;
  panel.classList.add('open');backdrop.classList.add('open');
  panel.setAttribute('aria-hidden','false');tab.setAttribute('aria-expanded','true');
  document.body.style.overflow='hidden';
  window.setTimeout(function(){input.focus();},300);
  ensurePrayerFinder().catch(function(){});
}
function closePanel(){
  if(!panel.classList.contains('open'))return;
  panel.classList.remove('open');backdrop.classList.remove('open');
  panel.setAttribute('aria-hidden','true');tab.setAttribute('aria-expanded','false');
  document.body.style.overflow='';
  (lastOpener&&document.contains(lastOpener)?lastOpener:tab).focus();
}
tab.addEventListener('click',function(){openPanel(tab);});
closeBtn.addEventListener('click',closePanel);
backdrop.addEventListener('click',closePanel);
document.addEventListener('keydown',function(e){if(e.key==='Escape')closePanel();});
/* Keep keyboard focus inside the open dialog. */
panel.addEventListener('keydown',function(e){
  if(e.key!=='Tab')return;
  var focusables=panel.querySelectorAll('button,a[href],input,[tabindex]:not([tabindex="-1"])');
  var list=Array.prototype.filter.call(focusables,function(el){return !el.disabled&&el.offsetParent!==null;});
  if(!list.length)return;
  var first=list[0],last=list[list.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
});
panel.querySelectorAll('.prf-see-all').forEach(function(seeAll){seeAll.addEventListener('click',function(){
  closePanel();
  var section=document.querySelector('.prayer-finder');
  if(section)section.scrollIntoView({behavior:'smooth',block:'start'});
});});

/* --- search: shared 25-prayer data, lazy-loaded on first open --- */
var prayerLoading=null;
function ensurePrayerFinder(){
  if(window.PrayerFinder)return Promise.resolve(window.PrayerFinder);
  if(prayerLoading)return prayerLoading;
  prayerLoading=new Promise(function(resolve,reject){
    var sc=document.createElement('script');
    sc.src='assets/prayer-finder.js';
    sc.onload=function(){window.PrayerFinder?resolve(window.PrayerFinder):reject(new Error('Prayer Finder did not load'));};
    sc.onerror=function(){
      var sc2=document.createElement('script');
      sc2.src='/assets/prayer-finder.js';
      sc2.onload=function(){window.PrayerFinder?resolve(window.PrayerFinder):reject(new Error('Prayer Finder did not load'));};
      sc2.onerror=reject;
      document.head.appendChild(sc2);
    };
    document.head.appendChild(sc);
  });
  prayerLoading.catch(function(){prayerLoading=null;});
  return prayerLoading;
}
/* Crisis care — the same careful phrases and numbers as
   assets/prayer-finder.js (keep the two in sync; the panel keeps
   its own copy so help shows at once, even before the prayer
   data has loaded or if it fails to load). Numbers verified
   Dec 24, 2026: 988 call or text 24/7, Crisis Text Line text
   HOME to 741741. */
var CRISIS_RE=/\b(?:suicid\w*|self[-\s]?harm\w*|self[-\s]?injur\w*|kill(?:ing)? myself|hurt(?:ing)? myself|harm(?:ing)? myself|end(?:ing)? my life|take my (?:own )?life|want(?:ing)? to die|want to end it(?: all)?|wish (?:i was|i were|i'm|i) dead|wish i (?:wasn't|weren't) alive|don'?t want to (?:live|be alive|exist)|do not want to live|no reason to live|better off dead|end(?:ing)? it all|cut(?:ting)? myself|overdose on purpose|hang myself)\b/i;
function crisisIntent(q){return CRISIS_RE.test(String(q||'').toLowerCase());}
function crisisHelpHTML(){
  return '<div class="prf-crisis" role="note" aria-label="Crisis help">'+
    '<p><strong>You matter, and you do not have to carry this alone.</strong> '+
    'If you are having thoughts of suicide or hurting yourself, please reach out right now — free, confidential, 24/7 in the US:</p><ul>'+
    '<li><a href="tel:988">Call 988</a> or <a href="sms:988">text 988</a> — 988 Suicide and Crisis Lifeline</li>'+
    '<li><a href="sms:741741?&amp;body=HOME">Text HOME to 741741</a> — Crisis Text Line</li>'+
    '<li>If you may act on these thoughts or are in immediate danger, <a href="tel:911">call 911</a>.</li></ul>'+
    '<p>Outside the US, please contact your local emergency number or a trusted person near you.</p></div>';
}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function cardHTML(r,label){
  var open=onPrayersPage
    ?'<button class="prf-open" type="button" data-prf-open="'+r.index+'">Open this prayer below</button>'
    :'<a class="prf-open" href="prayers.html#'+esc(r.prayer.id)+'">Open on the Prayers page →</a>';
  return '<article class="prf-card"><p class="prf-label">'+label+'</p>'+
    '<h3 class="prf-title">'+esc(r.prayer.title)+'</h3>'+
    '<div class="prf-body">'+esc(r.prayer.body)+'</div>'+open+'</article>';
}
function find(){
  var q=input.value.trim();
  var btn=panel.querySelector('.prf-find');
  if(!q){result.innerHTML='<p class="prf-none">Tell it what you need prayer for first — a word or two is plenty, like “anxious” or “grieving” — then tap Find a prayer.</p>';input.focus();result.scrollIntoView({behavior:'smooth',block:'nearest'});return;}
  var crisis=crisisIntent(q)?crisisHelpHTML():'';
  btn.disabled=true;btn.textContent='Finding…';
  result.innerHTML=crisis+'<p class="prf-none">Finding a prayer for you…</p>';
  result.scrollIntoView({behavior:'smooth',block:'nearest'});
  ensurePrayerFinder().then(function(api){
    var top=api.findPrayers(q).slice(0,2);
    if(!top.length){
      result.innerHTML=crisis+'<p class="prf-none">No close prayer yet for &ldquo;'+esc(q)+'&rdquo; — try words like anxious, grieving, lonely, tired, grateful, or healing. '+
        (onPrayersPage?'All 25 prayers are on this page, too.':'All 25 prayers are on the <a href="prayers.html">Prayers page</a>, too.')+'</p>';
      return;
    }
    result.innerHTML=crisis+cardHTML(top[0],'A prayer for you')+
      (top.length>1?cardHTML(top[1],'You might also pray'):'');
  }).catch(function(){
    result.innerHTML=crisis+'<p class="prf-none">Sorry — the Prayer Finder could not load just now. Please check your connection and try again, or read the prayers on the <a href="prayers.html">Prayers page</a>.</p>';
  }).finally(function(){
    btn.disabled=false;btn.textContent='Find a prayer';
    result.scrollIntoView({behavior:'smooth',block:'start'});
  });
}
result.addEventListener('click',function(e){
  var btn=e.target.closest?e.target.closest('[data-prf-open]'):null;
  if(!btn)return;
  var i=btn.getAttribute('data-prf-open');
  closePanel();
  var prayersTab=document.querySelector('[data-prayers-tab="well-known"]');
  if(prayersTab)prayersTab.click();
  var menuBtn=document.querySelector('[data-prayer="'+i+'"]');
  if(menuBtn)menuBtn.click();
  var art=document.querySelector('[data-prayer-article="'+i+'"]');
  if(art&&art.scrollIntoView)art.scrollIntoView({behavior:'smooth',block:'start'});
});
panel.querySelector('#prayerFinderPanelForm').addEventListener('submit',function(e){e.preventDefault();find();});
panel.querySelectorAll('[data-prf-chip]').forEach(function(ch){
  ch.addEventListener('click',function(){input.value=ch.getAttribute('data-prf-chip');find();});
});
window.__prayerFinderPanelSearch=function(q){
  return ensurePrayerFinder().then(function(api){
    return api.findPrayers(q).slice(0,2).map(function(r){return r.prayer.title;});
  });
};
window.PrayerFinderPanel={
  open:function(opener){openPanel(opener);},
  openWithQuery:function(q,opener){
    openPanel(opener);
    input.value=String(q||'').trim();
    if(input.value)find();
  }
};
})();

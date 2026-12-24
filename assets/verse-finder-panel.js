/* Verse Finder side panel — a compact "find a verse for how you feel"
   tab on the right edge, below Join the newsletter, so visitors can
   reach it from anywhere without scrolling. It searches the same
   368 verses as verse-finder.html (366 site verses in assets/data.js
   plus the 53 hand-taught feeling verses below, kept in sync with
   verse-finder.html and the Python program). The data file is only
   loaded when the panel is first opened (the home page already has
   it), so ordinary page loads are not slowed down. */
(function(){
"use strict";
if(document.getElementById('verseFinderTab'))return;
var CURATED=[{"ref": "Philippians 4:6-7", "kw": "anxious nervous worried worrying anxiety fear peace peaceful calm prayer", "text": "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus."}, {"ref": "Isaiah 41:10", "kw": "afraid scared fear alone lonely weak strength help courage", "text": ""}, {"ref": "Psalm 46:1", "kw": "trouble storm overwhelmed stressed refuge strength help", "text": ""}, {"ref": "John 3:16", "kw": "love loved God gave son believe life", "text": ""}, {"ref": "Jeremiah 29:11", "kw": "hope hopeful future plans purpose direction lost confused unsure", "text": ""}, {"ref": "Psalm 118:24", "kw": "grateful thankfulness thankful blessed today rejoice glad happy morning", "text": ""}, {"ref": "Matthew 11:28", "kw": "tired sleepy worn weary burden rest exhausted heavy", "text": ""}, {"ref": "Joshua 1:9", "kw": "courage brave strong afraid new beginning", "text": ""}, {"ref": "Romans 15:13", "kw": "hope hopeful joy happy peace peaceful trust filled overflowing", "text": ""}, {"ref": "Psalm 23:1", "kw": "shepherd cared for provided want safe", "text": ""}, {"ref": "Lamentations 3:22-23", "kw": "mercy morning new faithful compassion fail", "text": "Because of the Lord’s great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness."}, {"ref": "1 Thessalonians 5:18", "kw": "thanks grateful thankfulness blessed everything give thanks", "text": ""}, {"ref": "Psalm 34:18", "kw": "sad down blue sorrow brokenhearted heartbroken heartbreak crushed grief tears lonely", "text": ""}, {"ref": "Psalm 46:10", "kw": "quiet still waiting wait stillness calm rest tonight", "text": ""}, {"ref": "James 1:19", "kw": "angry anger mad frustrated frustration irritated temper furious upset", "text": ""}, {"ref": "1 John 1:9", "kw": "guilty guilt ashamed shame confess sin sins regret sorry", "text": ""}, {"ref": "Psalm 103:2–3", "kw": "sick illness pain hurting hurt disease diseases heal healing doctor hospital fever ache", "text": ""}, {"ref": "Philippians 4:19", "kw": "money bills bill rent broke debt finances financial afford needs", "text": ""}, {"ref": "Joshua 24:15", "kw": "family kids children child son daughter household home parenting parent", "text": ""}, {"ref": "Colossians 3:23", "kw": "work job boss coworker career labor working workplace", "text": ""}, {"ref": "1 Corinthians 10:13", "kw": "temptation tempted urge craving habit addiction", "text": ""}, {"ref": "Ephesians 4:32", "kw": "forgive forgiving forgiveness resentment bitter grudge offense", "text": ""}, {"ref": "Luke 2:10–11", "kw": "christmas joyful celebration celebrate born savior manger bethlehem holiday festive", "text": ""}, {"ref": "Revelation 21:4", "kw": "grief grieving death died loss lost loved mourning funeral heaven tears wiped", "text": ""}, {"ref": "Psalm 42:11", "kw": "depressed depression hopeless despair downcast soul discouraged gloom", "text": ""}, {"ref": "Isaiah 41:13", "kw": "panic panicking panicked trembling shaking hand held", "text": ""}, {"ref": "John 20:29", "kw": "doubt doubting doubts unbelief questioning faith struggling believe seen", "text": ""}, {"ref": "2 Corinthians 5:17", "kw": "recovery sober sobriety clean relapse alcohol drugs new creation", "text": ""}, {"ref": "Ecclesiastes 4:9–10", "kw": "marriage married spouse husband wife relationship partner together", "text": ""}, {"ref": "Psalm 27:14", "kw": "patience patient impatient waiting wait timing delay delays", "text": ""}, {"ref": "Isaiah 43:18–19", "kw": "starting over fresh start new beginning restart again past", "text": ""}, {"ref": "Psalm 121:8", "kw": "travel traveling trip journey protection safe safety coming going road", "text": ""}, {"ref": "Psalm 4:8", "kw": "insomnia sleep sleeping night awake bed restless sleepless", "text": ""}, {"ref": "Ephesians 2:10", "kw": "purpose calling called created workmanship meaning vocation", "text": ""}, {"ref": "Matthew 6:34", "kw": "tomorrow future worry worries anxious ahead uncertainty", "text": ""}, {"ref": "Numbers 6:24–26", "kw": "birthday blessing bless celebrate anniversary year years", "text": ""}, {"ref": "Isaiah 40:31", "kw": "strength renew renewed soar eagles endurance stamina faint", "text": ""}, {"ref": "James 1:5", "kw": "wisdom decision decisions decide choice choices guidance discernment", "text": ""}, {"ref": "Matthew 6:26", "kw": "provision food hungry groceries feed fed birds eat", "text": ""}, {"ref": "Matthew 5:44", "kw": "enemies enemy conflict persecute persecuted hate hated opponents", "text": ""}, {"ref": "1 Corinthians 13:4", "kw": "jealous jealousy envy envious comparing comparison resentful", "text": ""}, {"ref": "Micah 6:8", "kw": "pride proud humility humble arrogant ego justice mercy", "text": ""}, {"ref": "Philippians 4:11–12", "kw": "contentment content enough satisfied satisfaction plenty need", "text": ""}, {"ref": "Matthew 11:29–30", "kw": "sabbath rest resting yoke gentle humble soul refresh", "text": ""}, {"ref": "Psalm 130:5", "kw": "unanswered prayer praying wait waiting answer answers silence", "text": ""}, {"ref": "Matthew 18:20", "kw": "church community fellowship gathered gathering believers together worship", "text": ""}, {"ref": "Psalm 73:26", "kw": "aging old older elderly years body failing health", "text": ""}, {"ref": "1 Timothy 4:12", "kw": "youth young teenager teen example speech conduct purity", "text": ""}, {"ref": "Jeremiah 1:5", "kw": "pregnancy pregnant baby unborn womb conceived birth child", "text": ""}, {"ref": "Genesis 28:15", "kw": "moving move moved relocation relocate new home town leaving", "text": ""}, {"ref": "Ecclesiastes 3:1", "kw": "retirement retired retire season seasons time change chapter", "text": ""}, {"ref": "Isaiah 43:2", "kw": "storm storms flood floods fire waters river danger", "text": ""}, {"ref": "Matthew 9:37–38", "kw": "harvest crops farm farming field fields workers laborers", "text": ""}];
var style=document.createElement('style');
style.textContent=
'.vf-tab{position:fixed;right:0;top:min(calc(50% + 154px),calc(100dvh - 72px));transform:translateY(-50%);z-index:70;writing-mode:vertical-rl;background:var(--brown,#5a4632);color:var(--onbrown,#f7ecd7);border:1px solid var(--tan-line,#e3d5bd);border-right:0;border-radius:12px 0 0 12px;padding:14px 8px;font-family:inherit;font-size:12.5px;font-weight:700;letter-spacing:.05em;line-height:1;box-shadow:0 8px 24px rgba(60,45,10,.22);cursor:pointer}'+
'.vf-tab:hover,.vf-tab:focus-visible{background:var(--gold,#b8862b);color:#fff;outline:none}'+
'.vf-backdrop{position:fixed;inset:0;z-index:75;background:rgba(20,16,5,.42);opacity:0;pointer-events:none;transition:opacity .25s ease}'+
'.vf-backdrop.open{opacity:1;pointer-events:auto}'+
'.vf-panel{position:fixed;top:0;right:0;z-index:85;width:min(340px,88vw);height:100%;height:100dvh;overflow-y:auto;background:var(--surface,#fffdf8);color:var(--ink,#3b2d1e);border-left:1px solid var(--line,#e3d5bd);box-shadow:-18px 0 44px rgba(60,45,10,.2);padding:26px 22px calc(22px + env(safe-area-inset-bottom,0px));transform:translateX(105%);visibility:hidden;transition:transform .28s ease,visibility 0s linear .28s;font-family:inherit}'+
'.vf-panel.open{transform:translateX(0);visibility:visible;transition:transform .28s ease}'+
'.vf-close{position:absolute;top:14px;right:14px;width:38px;height:38px;min-height:38px;border-radius:50%;border:1px solid var(--line,#e3d5bd);background:var(--surface2,#f7ecd7);color:var(--ink,#3b2d1e);font-size:20px;line-height:1;display:grid;place-items:center;padding:0;cursor:pointer}'+
'.vf-close:hover,.vf-close:focus-visible{border-color:var(--gold2,#b8862b);outline:none}'+
'.vf-panel h2{font-size:26px;line-height:1.15;margin:16px 0 6px}'+
'.vf-panel p{margin:0;font-size:14px;line-height:1.55;color:var(--ink2,#5a4632)}'+
'.vf-form{display:flex;flex-direction:column;gap:10px;margin-top:18px}'+
'.vf-form label{font-size:12.5px;font-weight:700;color:var(--ink2,#5a4632)}'+
'.vf-form input{width:100%;min-height:44px;border:1px solid var(--line,#e3d5bd);border-radius:999px;padding:10px 14px;font-family:inherit;font-size:16px;background:var(--surface,#fffdf8);color:var(--ink,#3b2d1e);box-sizing:border-box}'+
'.vf-form input:focus{outline:2px solid var(--gold2,#b8862b);outline-offset:2px}'+
'.vf-find{width:100%;min-height:44px;border-radius:999px;border:1px solid var(--gold,#b8862b);background:var(--gold,#b8862b);color:#fff;font-family:inherit;font-size:15px;font-weight:700;cursor:pointer}'+
'.vf-find:hover,.vf-find:focus-visible{outline:2px solid var(--gold2,#b8862b);outline-offset:2px}'+
'.vf-chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}'+
'.vf-chip{border-radius:999px;border:1px solid var(--line,#e3d5bd);background:var(--tan,#f0e4cf);color:var(--brown,#5a4632);padding:7px 13px;font-family:inherit;font-size:13.5px;cursor:pointer}'+
'.vf-result{margin-top:18px}'+
'.vf-verse{font-family:"Cormorant Garamond",Georgia,serif;font-size:21px;line-height:1.5;color:var(--ink,#3b2d1e)}'+
'.vf-ref{margin-top:8px;font-weight:700;color:var(--gold,#b8862b);font-size:14.5px}'+
'.vf-more{margin-top:16px;font-size:13.5px}'+
'.vf-more a{color:var(--gold,#b8862b);font-weight:700}'+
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
'<p>Tell it how you feel, in your own words, and find a verse for today.</p>'+
'<form class="vf-form" id="verseFinderForm">'+
'<label for="verseFinderFeeling">How are you feeling?</label>'+
'<input id="verseFinderFeeling" type="text" placeholder="quiet and hopeful tonight…" autocomplete="off">'+
'<button class="vf-find" type="submit">Find a verse</button></form>'+
'<div class="vf-chips" aria-label="Examples">'+
'<button class="vf-chip" type="button">heartbroken</button>'+
'<button class="vf-chip" type="button">quiet and hopeful</button>'+
'<button class="vf-chip" type="button">stressed</button></div>'+
'<div class="vf-result" id="verseFinderResult" aria-live="polite"></div>'+
'<p class="vf-more"><a href="verse-finder.html">Open the full Verse Finder →</a></p>';
document.body.appendChild(tab);document.body.appendChild(backdrop);document.body.appendChild(panel);

var closeBtn=panel.querySelector('#verseFinderClose');
var input=panel.querySelector('#verseFinderFeeling');
var result=panel.querySelector('#verseFinderResult');
function openPanel(){
  panel.classList.add('open');backdrop.classList.add('open');
  panel.setAttribute('aria-hidden','false');tab.setAttribute('aria-expanded','true');
  document.body.style.overflow='hidden';
  window.setTimeout(function(){input.focus();},300);
  ensureData();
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

/* --- search: same scoring as verse-finder.html --- */
var STOP={};
"i am the a an and or of to in on for with is are was be will shall my me you your he his him they them it that this who all not no so very feel feeling as at by from have has do does".split(" ").forEach(function(w){STOP[w]=1});
function words(t){return (String(t).toLowerCase().match(/[a-z]+/g)||[]).filter(function(w){return !STOP[w]})}
var list=null,verseWords=null,rarity=null,loading=null;
function buildIndex(){
  var verses={},order=[];
  ((window.FAITH_DATA&&window.FAITH_DATA.dailyVerses)||[]).forEach(function(v){
    if(!verses[v.ref])order.push(v.ref);
    verses[v.ref]={ref:v.ref,text:v.text,kw:v.text};
  });
  CURATED.forEach(function(c){
    var boosted=(c.kw+" "+c.kw+" "+c.kw);
    if(verses[c.ref]){verses[c.ref].kw+=" "+boosted}
    else{order.push(c.ref);verses[c.ref]={ref:c.ref,text:c.text,kw:boosted}}
  });
  list=order.map(function(r){return verses[r]});
  verseWords=list.map(function(v){return words(v.kw)});
  var df={};
  verseWords.forEach(function(ws){
    Array.from(new Set(ws)).forEach(function(w){df[w]=(df[w]||0)+1});
  });
  rarity={};
  Object.keys(df).forEach(function(w){rarity[w]=Math.log((list.length+1)/(df[w]+1))+1});
}
function ensureData(){
  if(list)return Promise.resolve();
  if(window.FAITH_DATA&&window.FAITH_DATA.dailyVerses){buildIndex();return Promise.resolve();}
  if(loading)return loading;
  loading=new Promise(function(resolve){
    var s=document.createElement('script');
    s.src='assets/data.js';
    s.onload=function(){buildIndex();resolve();};
    s.onerror=function(){buildIndex();resolve();};
    document.head.appendChild(s);
  });
  return loading;
}
function search(feeling){
  var fw=words(feeling),weights={};
  fw.forEach(function(w){weights[w]=1});
  CURATED.forEach(function(c){
    var kw=words(c.kw);
    if(kw.some(function(w){return fw.indexOf(w)>=0})){
      kw.forEach(function(w){if(!(w in weights))weights[w]=0.25});
    }
  });
  return list.map(function(v,i){
    var counts={};
    verseWords[i].forEach(function(w){counts[w]=(counts[w]||0)+1});
    var score=0;
    Object.keys(weights).forEach(function(w){score+=(counts[w]||0)*(rarity[w]||0)*weights[w]});
    return {ref:v.ref,text:v.text,score:score};
  }).sort(function(a,b){return b.score-a.score});
}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function find(){
  var q=input.value.trim();if(!q)return;
  result.innerHTML='<p>Searching…</p>';
  ensureData().then(function(){
    var top=search(q).filter(function(r){return r.score>0&&r.text}).slice(0,1);
    if(!top.length){
      result.innerHTML='<p>No close match yet — try words like anxious, tired, grateful, hopeful, or quiet.</p>';
      return;
    }
    result.innerHTML='<p class="vf-verse">“'+esc(top[0].text)+'”</p>'+
      '<p class="vf-ref">— '+esc(top[0].ref)+'</p>'+
      '<p style="margin-top:8px;font-size:12.5px">Searched '+list.length+' verses.</p>';
  });
}
panel.querySelector('#verseFinderForm').addEventListener('submit',function(e){e.preventDefault();find();});
panel.querySelectorAll('.vf-chip').forEach(function(ch){
  ch.addEventListener('click',function(){input.value=ch.textContent;find();});
});
window.__verseFinderPanelSearch=function(q){return ensureData().then(function(){return search(q).slice(0,3)});};
})();

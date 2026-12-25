/* Devotion Finder — Faith and Reflection (Adam chose Today page +
   homepage card, Dec 24, 2026). Same engine as Verse/Prayer Finder:
   cleaned words, simple stemming, TF-IDF points, hand-taught keywords
   boosted x3, titles x2. Searches Adam's 90 devotions from
   assets/data.js (window.FAITH_DATA.devotions; texts unchanged).
   Batched in the Muse copy Dec 24, 2026 with Prayer Finder — not
   pushed until Adam asks. Copyright (c) 2026 Adam Rose. */
(function(){
"use strict";
var KEYWORDS = {
 "The Shepherd Who Stays Close": "shepherd lonely alone tired valley fear comfort cared",
 "Be Still, and Know": "still quiet anxious control noise rest calm waiting",
 "Do Not Fear, I Am With You": "fear afraid weak alone help courage strength",
 "The Peace That Guards": "anxious worry peace prayer stressed panic",
 "Rest for the Weary": "tired weary burden rest exhausted overwhelmed",
 "New Every Morning": "grief morning mercy new start faithfulness loss hope",
 "Trust With All Your Heart": "trust decision confused direction guidance unsure control",
 "His Peace, Left With You": "peace troubled afraid heart calm worry",
 "Working All Things Together": "suffering why hard purpose hope meaning pain",
 "The Keeper Who Does Not Sleep": "travel road night sleep watch protection journey help",
 "Strong and Courageous": "courage brave new beginning afraid strong move",
 "What the Lord Requires": "justice kindness humility mercy right living poor",
 "Not Fear, but Power and Love": "fear timid anxiety power love sound mind panic",
 "Under His Wings": "protection danger fear shelter refuge safety night",
 "Wait Upon the Lord": "waiting tired weary patience hope strength renew",
 "Plans to Give You Hope": "future hope plans purpose lost direction young",
 "Grace Is Enough": "weakness grace enough suffering pain inadequacy",
 "Remain in Me": "abide close distant dry spiritual fruit remain god",
 "Rejoice in the Lord Always": "joy rejoice happy gratitude glad celebrate",
 "Seek First the Kingdom": "worry money priorities anxiety kingdom provision seek",
 "The Lord Is My Light": "fear dark enemy light confidence afraid",
 "Forgive as You Were Forgiven": "forgive hurt resentment bitter enemy release",
 "Give Thanks in All Circumstances": "grateful thanks thanksgiving blessed gratitude circumstances",
 "In Humility, Value Others": "humility selfish pride others serving conflict",
 "Strength for Every Season": "strength hard season weakness endure can",
 "The Fruit of the Spirit": "fruit spirit patience kindness self-control anger character",
 "A Lamp for My Feet": "guidance decision direction lamp path confused bible",
 "Loved First": "love loved unloved worth belonging first",
 "Come Near to God": "distant far return close draw near repent god",
 "The God of Hope": "hope hopeless joy peace trust future",
 "The Lord Will Fight for You": "battle fight enemy overwhelmed defend still conflict",
 "Walk by Faith, Not by Sight": "faith uncertainty unseen trust doubt walk",
 "My Soul Finds Rest in God": "rest soul quiet waiting salvation shaken calm",
 "A Fortified Tower": "safety refuge danger fear tower protection run",
 "Cast Your Cares on Him": "cares burden anxiety cast worry betrayed friend",
 "Do Everything in Love": "love work everything kindness daily serving",
 "His Love Endures Forever": "love grateful thanks forever mercy worship",
 "Delight Yourself in the Lord": "delight desires longing heart wants joy",
 "A Cheerful Heart": "cheerful joy laughter medicine sad heart glad",
 "God Is at Work in You": "purpose change growth working transformation will god",
 "Do Not Grow Weary": "weary give up tired doing good harvest perseverance quit",
 "Close to the Brokenhearted": "brokenhearted grief sad heartbroken crushed close",
 "The Good Shepherd": "shepherd sacrifice love jesus care lost",
 "Your Father Knows": "worry provision money needs father knows anxiety food",
 "Always Pray, and Not Give Up": "pray prayer give up persistent waiting unanswered",
 "God Is Faithful in Temptation": "temptation addiction craving escape faithful resist",
 "Be Strong in the Lord": "strong spiritual warfare armor battle weak stand",
 "Let Your Light Shine": "light witness shine purpose good deeds example",
 "Walk in the Way of Love": "love walk kindness forgiveness daily imitate",
 "God So Loved the World": "love salvation gospel believe eternal life jesus",
 "Jesus Wept": "grief weeping tears loss death wept sorrow jesus",
 "Making Everything New": "new heaven hope renewal broken world future",
 "A Place Prepared for You": "heaven home death place prepared eternity comfort",
 "Watch and Pray": "temptation watch pray weak flesh alert",
 "The Word Became Flesh": "christmas incarnation jesus word flesh wonder",
 "Immanuel, God With Us": "christmas immanuel with alone presence god",
 "The Prince of Peace": "christmas prince peace child born hope",
 "By His Wounds We Are Healed": "healing wounds suffering pain healed cross",
 "He Has Risen": "easter risen resurrection hope death victory tomb",
 "The Advocate Who Teaches": "holy spirit teach guide advocate help remember",
 "Hope, Spoken to a Heavy Soul": "downcast depressed heavy soul hope sad discouraged",
 "When Flesh and Heart Fail": "weak body failing heart strength portion sick",
 "Through the Waters, Not Alone": "waters fire flood trial through alone danger",
 "He Delights in You With Singing": "delight loved singing rejoice worth shame",
 "Blessed Are Those Who Mourn": "mourn grief comfort blessed tears loss",
 "While He Was Still Far Off": "prodigal return far father welcome home repent",
 "Nothing Can Separate Us": "separate love death fear nothing secure",
 "Never Will I Leave You": "alone abandoned leave forsake money content",
 "He Cares for You": "anxiety cares cast humble worry care",
 "Fearfully and Wonderfully Made": "made worth body identity fearfully wonderfully shame",
 "What God Meant for Good": "harm meant good betrayal family forgive purpose",
 "He Goes Before You": "ahead future change move afraid before leave",
 "After the Night of Weeping": "weeping night morning joy grief sorrow",
 "A Heart of Wisdom": "days number wisdom time mortality teach",
 "In Its Own Season": "season time waiting change purpose timing",
 "Strength Given to the Weary": "weary weak strength tired power faint",
 "Rooted by the Water": "rooted drought trust tree water heat anxious",
 "Though I Sit in Darkness": "darkness fall rise light enemy shame",
 "Yet I Will Rejoice": "rejoice loss empty fields yet praise hard",
 "Enough for Today": "tomorrow worry today enough anxiety trouble",
 "When It Cannot Be Done": "impossible cannot god possible stuck helpless",
 "Peace in the Middle of Trouble": "trouble peace overcome world heartache pressure",
 "Power for an Ordinary Witness": "witness power spirit shy speak testimony",
 "Joyful, Patient, Faithful": "joyful patient faithful prayer affliction hope",
 "Renewed Day by Day": "renewed wasting aging decay unseen eternal",
 "More Than We Ask or Imagine": "imagine ask more power prayer impossible",
 "Strength to Endure with Patience": "endure patience strength trials long suffering",
 "Sure of What We Cannot See": "faith unseen sure confidence doubt believe",
 "Let Perseverance Finish": "trials perseverance maturity testing suffering grow",
 "The Knock at the Door": "knock door open jesus invite close distant"
};
function devotions(){
  var list = (typeof window!=="undefined" && window.FAITH_DATA &&
    window.FAITH_DATA.devotions) || [];
  return list;
}
var STOP = {"the":1,"a":1,"an":1,"and":1,"or":1,"of":1,"to":1,"in":1,"i":1,"you":1,"me":1,"my":1,"is":1,"are":1,"for":1,"with":1,"on":1,"be":1,"am":1,"it":1,"this":1,"that":1,"feel":1,"feeling":1,"feels":1};
var EXC = {"grieving":"grief","grieve":"grief","loneliness":"lonely","anxiety":"anxious","sleeping":"sleep","sleepless":"sleep","forgiving":"forgive","forgiveness":"forgive","healing":"heal","worried":"worry","worrying":"worry","heartbroken":"brokenhearted","heartbreak":"brokenhearted","tiredness":"tired","exhaustion":"exhausted","hopelessness":"hopeless","thankful":"thanks","grateful":"thanks","gratitude":"thanks","afraid":"fear","scared":"fear","fearful":"fear","sadness":"sad","weeping":"weep","tears":"weep","crying":"weep","tempted":"temptation","addicted":"addiction","waiting":"wait","patience":"wait","decisions":"decision","guidance":"guide","direction":"guide"};
function stem(w){
  w = w.toLowerCase();
  if (EXC[w]) return EXC[w];
  var rules = [["ies","y"],["ing",""],["edly",""],["ed",""],["es",""],["s",""]];
  for (var i=0;i<rules.length;i++){
    if (w.length>4 && w.slice(-rules[i][0].length)===rules[i][0])
      return w.slice(0,-rules[i][0].length)+rules[i][1];
  }
  return w;
}
function plain(t){
  return String(t||"").replace(/<[^>]*>/g," ").replace(/\{\d+\}/g," ");
}
function words(t){
  return (plain(t).toLowerCase().match(/[a-z']+/g)||[])
    .filter(function(w){return !STOP[w];}).map(stem);
}
var _docs=null,_df=null,_list=null;
function index(){
  var list=devotions();
  if(_list===list && _docs) return;
  _list=list;
  _docs=list.map(function(d){
    var k=words(KEYWORDS[d.title]||"");
    return k.concat(k,k,words(d.title),words(d.title),words(d.passage),
      words(d.scripture),words((d.body||[]).join(" ")));
  });
  _df={};
  _docs.forEach(function(doc){
    var seen={};
    doc.forEach(function(w){ if(!seen[w]){seen[w]=1;_df[w]=(_df[w]||0)+1;} });
  });
}
function findDevotions(feeling){
  index();
  var q=words(feeling), list=_list;
  return list.map(function(d,i){
    var counts={},score=0;
    _docs[i].forEach(function(w){counts[w]=(counts[w]||0)+1;});
    q.forEach(function(w){
      if(counts[w]) score+=(1+Math.log(counts[w]))*Math.log(1+list.length/(1+(_df[w]||0)));
    });
    return {devotion:d,index:i,score:score};
  }).filter(function(r){return r.score>0;})
    .sort(function(a,b){return b.score-a.score||a.index-b.index;});
}
/* Crisis care — same pattern as Verse/Prayer Finder (Adam approved
   Dec 24, 2026): careful phrases only, so "kill time" never triggers.
   Numbers verified Dec 24, 2026: 988, Crisis Text Line 741741. */
var CRISIS_RE = /\b(?:suicid\w*|self[-\s]?harm\w*|self[-\s]?injur\w*|kill(?:ing)? myself|hurt(?:ing)? myself|harm(?:ing)? myself|end(?:ing)? my life|take my (?:own )?life|want(?:ing)? to die|want to end it(?: all)?|wish (?:i was|i were|i'm|i) dead|wish i (?:wasn't|weren't) alive|don'?t want to (?:live|be alive|exist)|do not want to live|no reason to live|better off dead|end(?:ing)? it all|cut(?:ting)? myself|overdose on purpose|hang myself)\b/i;
function crisisIntent(q){ return CRISIS_RE.test(String(q||"").toLowerCase()); }
function crisisHelpHTML(){
  return '<div class="df-crisis" role="note" aria-label="Crisis help">' +
    '<p><strong>You matter, and you do not have to carry this alone.</strong> ' +
    'If you are having thoughts of suicide or hurting yourself, please reach out right now — free, confidential, 24/7 in the US:</p><ul>' +
    '<li><a href="tel:988">Call 988</a> or <a href="sms:988">text 988</a> — 988 Suicide and Crisis Lifeline</li>' +
    '<li><a href="sms:741741?&amp;body=HOME">Text HOME to 741741</a> — Crisis Text Line</li>' +
    '<li>If you may act on these thoughts or are in immediate danger, <a href="tel:911">call 911</a>.</li></ul>' +
    '<p>Outside the US, please contact your local emergency number or a trusted person near you.</p></div>';
}
function esc(t){return String(t==null?"":t).replace(/[&<>\"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function bodyHTML(d){
  return (d.body||[]).map(function(p){
    var refs=d.inlineRefs||[],i=0;
    var html=String(p).replace(/\{\d+\}/g,function(){
      var r=refs[i++]; return r?esc(r.ref):"";});
    /* body copy is Adam's own site text (strong/em only); keep those,
       escape everything else by rebuilding from text nodes is overkill —
       strip any tag that is not strong/em. */
    return "<p>"+html.replace(/<(?!\/?(?:strong|em)\b)[^>]*>/gi,"")+"</p>";
  }).join("");
}
function fullHTML(r,label){
  var d=r.devotion;
  return '<article class="df-result"><p class="df-result-label">'+label+'</p>' +
    '<h3 class="df-result-title">'+esc(d.title)+'</h3>' +
    '<p class="date-line">Based on '+esc(d.passage)+'</p>' +
    '<div class="scripture-box"><p>&ldquo;'+esc(d.scripture)+'&rdquo;</p>' +
    '<cite>'+esc(d.scriptureRef||d.passage)+'</cite></div>' +
    bodyHTML(d) +
    '<div class="reflect-q"><b>Reflect today</b><p style="margin:6px 0 0">'+esc(d.reflect)+'</p></div>' +
    '<p style="margin-top:16px"><strong>Prayer:</strong> <em>'+esc(d.prayer)+'</em></p></article>';
}
function compactHTML(r){
  var d=r.devotion;
  return '<article class="df-result df-compact"><p class="df-result-label">A devotion for you</p>' +
    '<h3 class="df-result-title">'+esc(d.title)+'</h3>' +
    '<p class="date-line">Based on '+esc(d.passage)+'</p>' +
    '<div class="scripture-box"><p>&ldquo;'+esc(d.scripture)+'&rdquo;</p>' +
    '<cite>'+esc(d.scriptureRef||d.passage)+'</cite></div>' +
    '<p><strong>Prayer:</strong> <em>'+esc(d.prayer)+'</em></p>' +
    '<button class="btn gold df-read" type="button" data-df-read="'+esc(d.title)+'">Read this devotion on Today &rarr;</button></article>';
}
function wire(root,compact){
  var form=root.querySelector("form"), input=root.querySelector("input"),
      out=root.querySelector(".df-out");
  if(!form||!input||!out) return;
  function show(list,label){
    out.innerHTML=list;
    out.querySelectorAll("[data-df-show]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var i=+btn.getAttribute("data-df-show");
        var r={devotion:devotions()[i],index:i};
        out.innerHTML=(compact?compactHTML(r):fullHTML(r,"A devotion for you"));
        wireOut();
        var h=out.querySelector(".df-result-title");
        if(h){h.setAttribute("tabindex","-1");h.focus();}
      });
    });
    wireOut();
  }
  function wireOut(){
    out.querySelectorAll("[data-df-read]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var title=btn.getAttribute("data-df-read");
        var nav=document.querySelector('[data-nav="today"]');
        if(nav) nav.click();
        var t=document.getElementById("devotionFinder");
        if(t){
          var ti=t.querySelector("input");
          if(ti){ti.value=title;}
          t.dispatchEvent(new CustomEvent("df:search",{detail:title}));
          t.scrollIntoView({behavior:"smooth",block:"start"});
        }
      });
    });
  }
  function search(q){
    q=String(q||"").trim();
    if(!q){out.innerHTML='<p class="df-none">Tell me how you are feeling — a word or two is enough.</p>';return;}
    var crisis=crisisIntent(q)?crisisHelpHTML():"";
    var top=findDevotions(q).slice(0,3);
    if(!top.length){
      out.innerHTML=crisis+'<p class="df-none">No close devotion yet for &ldquo;'+esc(q)+'&rdquo; — try words like anxious, heartbroken, grateful, tired, lonely, or waiting. Today&rsquo;s devotion is below, too.</p>';
      return;
    }
    var html=crisis+(compact?compactHTML(top[0]):fullHTML(top[0],"A devotion for you"));
    if(top.length>1){
      html+='<p class="df-runners-label">You might also read</p><div class="df-runners">' +
        top.slice(1).map(function(r){
          return '<button class="btn secondary" type="button" data-df-show="'+r.index+'">'+esc(r.devotion.title)+'</button>';
        }).join("")+"</div>";
    }
    show(html);
  }
  form.addEventListener("submit",function(e){e.preventDefault();search(input.value);});
  root.querySelectorAll("[data-df-chip]").forEach(function(chip){
    chip.addEventListener("click",function(){
      input.value=chip.getAttribute("data-df-chip");search(input.value);
    });
  });
  root.addEventListener("df:search",function(e){search(e.detail);});
}
function init(){
  var t=document.getElementById("devotionFinder");
  if(t) wire(t,false);
  var h=document.getElementById("homeDevotionFinder");
  if(h) wire(h,true);
}
var api={KEYWORDS:KEYWORDS,devotions:devotions,findDevotions:findDevotions,
  crisisIntent:crisisIntent,crisisHelpHTML:crisisHelpHTML};
if(typeof window!=="undefined"){
  window.DevotionFinder=api;
  if(typeof document!=="undefined"){
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
  }
}
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})();

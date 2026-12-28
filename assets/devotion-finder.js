/* Devotion Finder — Faith and Reflection (Adam chose Today page +
   homepage card, Dec 24, 2026). Same engine as Verse/Prayer Finder:
   cleaned words, simple stemming, TF-IDF points, hand-taught keywords
   boosted x3, titles x2. Searches Adam's 90 devotions from
   assets/data.js (window.FAITH_DATA.devotions; texts unchanged).
   Batched in the Muse copy Dec 24, 2026 with Prayer Finder — not
   pushed until Adam asks. Dec 28, 2026 (roadmap 7, batched, not
   pushed): PHRASES teaches one everyday phrasing per devotion
   (90 new, no repeats) — an exact phrase match earns a strong
   boost on top of the word points, so plain-word searches rank
   exactly as before. Copyright (c) 2026 Adam Rose. */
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
/* Everyday phrasings (roadmap 7): how someone might actually type
   it, one per devotion, hand-taught. Keep in exact sync with the
   Python program — its build.py reads KEYWORDS and PHRASES from
   this file, so the two can never drift apart. */
var PHRASES = {
 "The Shepherd Who Stays Close": ["i feel alone in this"],
 "Be Still, and Know": ["my mind won't slow down"],
 "Do Not Fear, I Am With You": ["i'm scared of what comes next"],
 "The Peace That Guards": ["my thoughts won't stop racing"],
 "Rest for the Weary": ["i'm worn out from carrying this"],
 "New Every Morning": ["i need a fresh start today"],
 "Trust With All Your Heart": ["i don't know which way to turn"],
 "His Peace, Left With You": ["i need peace in my heart"],
 "Working All Things Together": ["why is this happening to me"],
 "The Keeper Who Does Not Sleep": ["i can't sleep at night"],
 "Strong and Courageous": ["starting something new and i'm nervous"],
 "What the Lord Requires": ["i want to do what's right"],
 "Not Fear, but Power and Love": ["i feel too timid to speak up"],
 "Under His Wings": ["i don't feel safe right now"],
 "Wait Upon the Lord": ["i'm tired of waiting for an answer"],
 "Plans to Give You Hope": ["i don't know what my future holds"],
 "Grace Is Enough": ["i don't feel like i'm enough"],
 "Remain in Me": ["god feels far away from me"],
 "Rejoice in the Lord Always": ["i need a reason to smile today"],
 "Seek First the Kingdom": ["i'm worried about money and bills"],
 "The Lord Is My Light": ["everything feels dark around me"],
 "Forgive as You Were Forgiven": ["i can't let go of what they did"],
 "Give Thanks in All Circumstances": ["i want to be thankful even now"],
 "In Humility, Value Others": ["i keep putting myself first"],
 "Strength for Every Season": ["i need strength to get through today"],
 "The Fruit of the Spirit": ["i keep losing my temper"],
 "A Lamp for My Feet": ["show me the next step"],
 "Loved First": ["i don't feel loved by anyone"],
 "Come Near to God": ["i want to come back to god"],
 "The God of Hope": ["i've lost hope that things will change"],
 "The Lord Will Fight for You": ["i can't fight this battle myself"],
 "Walk by Faith, Not by Sight": ["i can't see how this will work out"],
 "My Soul Finds Rest in God": ["my soul feels restless tonight"],
 "A Fortified Tower": ["i need somewhere safe to run"],
 "Cast Your Cares on Him": ["a friend let me down"],
 "Do Everything in Love": ["help me be kind at work"],
 "His Love Endures Forever": ["does god still love me"],
 "Delight Yourself in the Lord": ["my heart longs for something more"],
 "A Cheerful Heart": ["i could use a good laugh"],
 "God Is at Work in You": ["is god still working on me"],
 "Do Not Grow Weary": ["i want to quit doing good"],
 "Close to the Brokenhearted": ["my heart is broken in pieces"],
 "The Good Shepherd": ["i feel like a lost sheep"],
 "Your Father Knows": ["i don't know how my needs will be met"],
 "Always Pray, and Not Give Up": ["my prayers feel unanswered"],
 "God Is Faithful in Temptation": ["i keep giving in to temptation"],
 "Be Strong in the Lord": ["i feel weak in this spiritual battle"],
 "Let Your Light Shine": ["how can i shine for jesus"],
 "Walk in the Way of Love": ["help me love people like jesus"],
 "God So Loved the World": ["does god love the whole world"],
 "Jesus Wept": ["i lost someone i love"],
 "Making Everything New": ["will god make this broken world new"],
 "A Place Prepared for You": ["what will heaven be like"],
 "Watch and Pray": ["my spirit is willing but i'm weak"],
 "The Word Became Flesh": ["what does christmas really mean"],
 "Immanuel, God With Us": ["is god really with us"],
 "The Prince of Peace": ["we need peace this christmas"],
 "By His Wounds We Are Healed": ["i'm hurting and need healing"],
 "He Has Risen": ["did jesus really rise again"],
 "The Advocate Who Teaches": ["i need the holy spirit to teach me"],
 "Hope, Spoken to a Heavy Soul": ["my soul feels heavy and down"],
 "When Flesh and Heart Fail": ["my body is failing me"],
 "Through the Waters, Not Alone": ["i'm going through deep waters"],
 "He Delights in You With Singing": ["i feel ashamed of who i am"],
 "Blessed Are Those Who Mourn": ["i'm mourning and need comfort"],
 "While He Was Still Far Off": ["i've wandered too far from god"],
 "Nothing Can Separate Us": ["can anything separate me from god's love"],
 "Never Will I Leave You": ["i feel abandoned and forgotten"],
 "He Cares for You": ["does god care what i'm going through"],
 "Fearfully and Wonderfully Made": ["i don't like how i was made"],
 "What God Meant for Good": ["my family hurt me deeply"],
 "He Goes Before You": ["i'm facing a big change ahead"],
 "After the Night of Weeping": ["i cried all night long"],
 "A Heart of Wisdom": ["teach me to use my days well"],
 "In Its Own Season": ["is this just a season i'm in"],
 "Strength Given to the Weary": ["i have no strength left"],
 "Rooted by the Water": ["i feel dry and worn down"],
 "Though I Sit in Darkness": ["i fell and can't get back up"],
 "Yet I Will Rejoice": ["everything feels empty right now"],
 "Enough for Today": ["i'm worried about tomorrow"],
 "When It Cannot Be Done": ["this feels impossible for me"],
 "Peace in the Middle of Trouble": ["i need peace in this trouble"],
 "Power for an Ordinary Witness": ["i'm too shy to talk about jesus"],
 "Joyful, Patient, Faithful": ["help me stay patient in hard times"],
 "Renewed Day by Day": ["i feel like i'm wasting away"],
 "More Than We Ask or Imagine": ["i'm praying for something big"],
 "Strength to Endure with Patience": ["this trial has gone on so long"],
 "Sure of What We Cannot See": ["i have doubts about my faith"],
 "Let Perseverance Finish": ["why do trials make us grow"],
 "The Knock at the Door": ["jesus is knocking at my door"]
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
/* Phrase match: punctuation, curly apostrophes and a dropped
   opening "I / I'm / I've / my" still count ("can't sleep at
   night" finds "i can't sleep at night"). */
function normalizePhrase(t){
  return " "+String(t||"").toLowerCase().replace(/[\u2018\u2019]/g,"'")
    .replace(/[^a-z0-9']+/g," ").replace(/\s+/g," ").trim()+" ";
}
function phraseMatches(feeling,title){
  var q=normalizePhrase(feeling), list=PHRASES[title]||[];
  for(var i=0;i<list.length;i++){
    var p=normalizePhrase(list[i]).trim();
    if(q.indexOf(" "+p+" ")>-1) return true;
    var core=p.replace(/^(?:i'm|i've|i|my) /,"");
    if(core!==p&&q.indexOf(" "+core+" ")>-1) return true;
  }
  return false;
}
var PHRASE_BOOST=18;
function findDevotions(feeling){
  index();
  var q=words(feeling), list=_list;
  return list.map(function(d,i){
    var counts={},score=0;
    _docs[i].forEach(function(w){counts[w]=(counts[w]||0)+1;});
    q.forEach(function(w){
      if(counts[w]) score+=(1+Math.log(counts[w]))*Math.log(1+list.length/(1+(_df[w]||0)));
    });
    if(phraseMatches(feeling,d.title)) score+=PHRASE_BOOST;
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
  /* Search Everything links here as ?devotion=<title>#today so a
     devotion result opens that devotion, not just today's. */
  try{
    var wanted=new URLSearchParams(window.location.search).get("devotion");
    if(wanted&&t){
      var ti=t.querySelector("input");
      if(ti)ti.value=wanted;
      t.dispatchEvent(new CustomEvent("df:search",{detail:wanted}));
    }
  }catch(e){}
}
var api={KEYWORDS:KEYWORDS,PHRASES:PHRASES,PHRASE_BOOST:PHRASE_BOOST,
  phraseMatches:phraseMatches,normalizePhrase:normalizePhrase,devotions:devotions,findDevotions:findDevotions,
  crisisIntent:crisisIntent,crisisHelpHTML:crisisHelpHTML};
if(typeof window!=="undefined"){
  window.DevotionFinder=api;
  if(typeof document!=="undefined"){
    if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
  }
}
if(typeof module!=="undefined"&&module.exports)module.exports=api;
})();

/* Prayer Finder — Faith and Reflection (Adam approved Dec 24, 2026).
   Same engine idea as Verse Finder / prayer_finder.py: cleaned words,
   simple stemming, TF-IDF points, hand-taught keywords boosted x3,
   titles x2. Searches all 25 prayers on prayers.html. Batched in the
   Muse copy Dec 24, 2026 — not pushed until Adam asks.
   Copyright (c) 2026 Adam Rose. */
(function(){
"use strict";
var PRAYERS = [
 {
  "title": "The Lord's Prayer",
  "id": "lords-prayer",
  "keywords": "daily bread forgive temptation kingdom provision needs today money",
  "body": "Our Father in heaven,\nhallowed be your name,\nyour kingdom come,\nyour will be done,\non earth as it is in heaven.\nGive us today our daily bread.\nAnd forgive us our debts,\nas we also have forgiven our debtors.\nAnd lead us not into temptation,\nbut deliver us from the evil one.\nFor yours is the kingdom and the power\nand the glory forever. Amen."
 },
 {
  "title": "Psalm 23 — The Lord Is My Shepherd",
  "id": "psalm-23",
  "keywords": "grief death valley afraid comfort shepherd loss dying funeral",
  "body": "The Lord is my shepherd, I lack nothing.\nHe makes me lie down in green pastures,\nhe leads me beside quiet waters,\nhe refreshes my soul.\nHe guides me along the right paths for his name's sake.\nEven though I walk through the darkest valley,\nI will fear no evil, for you are with me;\nyour rod and your staff, they comfort me.\nYou prepare a table before me in the presence of my enemies.\nYou anoint my head with oil; my cup overflows.\nSurely your goodness and love will follow me\nall the days of my life,\nand I will dwell in the house of the Lord forever."
 },
 {
  "title": "The Serenity Prayer",
  "id": "serenity-prayer",
  "keywords": "control accept cannot change addiction recovery surrender courage wisdom hardship",
  "body": "God, grant me the serenity\nto accept the things I cannot change,\ncourage to change the things I can,\nand wisdom to know the difference.\n\nLiving one day at a time,\nenjoying one moment at a time,\naccepting hardships as the pathway to peace;\ntaking, as He did, this sinful world as it is,\nnot as I would have it;\ntrusting that He will make all things right\nif I surrender to His will;\nthat I may be reasonably happy in this life\nand supremely happy with Him forever in the next. Amen."
 },
 {
  "title": "Prayer of St. Francis",
  "id": "prayer-of-st-francis",
  "keywords": "peace conflict hatred anger angry division peacemaker forgive enemy sad sorrow",
  "body": "Lord, make me an instrument of your peace.\nWhere there is hatred, let me sow love;\nwhere there is injury, pardon;\nwhere there is doubt, faith;\nwhere there is despair, hope;\nwhere there is darkness, light;\nand where there is sadness, joy.\n\nO Divine Master, grant that I may not so much seek\nto be consoled as to console;\nto be understood as to understand;\nto be loved as to love.\nFor it is in giving that we receive;\nit is in pardoning that we are pardoned;\nand it is in dying that we are born to eternal life. Amen."
 },
 {
  "title": "A Morning Prayer",
  "id": "morning-prayer",
  "keywords": "morning begin day work guidance new day sunrise angry",
  "body": "Lord, thank You for this new morning\nand for mercies that are new with it.\nGreat is Your faithfulness.\n\nGuide my steps, guard my words,\nand give me a heart quick to love and slow to anger.\nHelp me to work faithfully, rest trustingly,\nand notice Your goodness in ordinary things.\nGo before me today, Jesus — I will follow. Amen."
 },
 {
  "title": "The Jesus Prayer",
  "id": "jesus-prayer",
  "keywords": "mercy sinner repent guilt shame short simple repeat",
  "body": "Lord Jesus Christ, Son of God,\nhave mercy on me, a sinner.\n\nLord Jesus Christ, Son of God,\nhave mercy on me, a sinner.\n\nLord Jesus Christ, Son of God,\nhave mercy on me, a sinner. Amen."
 },
 {
  "title": "An Evening Prayer",
  "id": "evening-prayer",
  "keywords": "evening night sleep rest end day forgive today bedtime tired",
  "body": "Lord, thank You for this day —\nfor every good gift in it,\nand for carrying me through all it held.\n\nForgive me for the ways I fell short today:\nthe unkind word, the kindness I missed,\nthe moments I forgot You.\nWash it clean in Your mercy.\n\nNow I lie down to sleep in peace,\nfor You alone, Lord, make me dwell in safety.\nWatch over those I love tonight,\nand give us all rest in You. Amen."
 },
 {
  "title": "A Prayer of Thanksgiving",
  "id": "prayer-of-thanksgiving",
  "keywords": "grateful thankful gratitude blessed thanks gift",
  "body": "Father, I thank You —\nnot only for what You have given,\nbut for who You are.\n\nThank You for life and breath,\nfor food and home and people to love,\nfor work for my hands and rest for my body.\nThank You for mercies I noticed today,\nand for a thousand I did not.\n\nAbove all, thank You for Jesus —\nfor forgiveness, for hope,\nand for a love that endures forever.\nMake my whole life a thank-you. Amen."
 },
 {
  "title": "Christ Be With Me",
  "id": "christ-be-with-me",
  "keywords": "protection travel journey danger safety alone presence lonely",
  "body": "Christ with me, Christ before me,\nChrist behind me, Christ in me,\nChrist beneath me, Christ above me,\nChrist on my right, Christ on my left,\nChrist when I lie down, Christ when I sit down,\nChrist when I arise.\n\nChrist in the heart of everyone who thinks of me,\nChrist in the mouth of everyone who speaks of me,\nChrist in every eye that sees me,\nChrist in every ear that hears me.\n\nI arise today through a mighty strength —\nthe invocation of the Trinity,\nthrough belief in the Threeness,\nthrough confession of the Oneness\nof the Creator of creation. Amen."
 },
 {
  "title": "A Prayer of Surrender",
  "id": "prayer-of-surrender",
  "keywords": "surrender control let go trust future plans yielding",
  "body": "I am no longer my own, but Yours.\nPut me to what You will, rank me with whom You will.\nPut me to doing, put me to suffering.\nLet me be employed for You or laid aside for You,\nexalted for You or brought low for You.\nLet me be full, let me be empty.\nLet me have all things, let me have nothing.\nI freely and heartily yield all things\nto Your pleasure and disposal.\n\nAnd now, O glorious and blessed God,\nFather, Son, and Holy Spirit,\nYou are mine, and I am Yours.\nSo be it.\nAnd the covenant which I have made on earth,\nlet it be ratified in heaven. Amen."
 },
 {
  "title": "A Prayer for Healing",
  "id": "prayer-for-healing",
  "keywords": "healing sick illness pain hospital surgery recovery body",
  "body": "Lord Jesus, Great Physician,\nYou healed the sick and comforted the suffering\nwhile You walked this earth,\nand You have not changed.\n\nI bring You my body, my pain, and my fear.\nTouch what is hurting, mend what is broken,\nand give me strength for today.\nBless the hands of those who care for me,\nand work through every treatment for my good.\n\nWhen I am anxious in the night, be near.\nWhen I am weary, carry me.\nHeal me, Lord, in body, mind, and spirit,\nand let me rest in Your love. Amen."
 },
 {
  "title": "A Prayer When Anxious",
  "id": "prayer-when-anxious",
  "keywords": "anxious anxiety worry worried fear panic stressed thoughts overwhelmed",
  "body": "Lord, my heart is anxious,\nand my thoughts will not be still.\nYou tell me not to be anxious about anything,\nbut to bring everything to You in prayer —\nso here it is, all of it, by name.\n\nI give You my worries about tomorrow,\nmy fears for those I love,\nand the things I cannot control or fix.\nThank You that You hear me,\nand that You have carried me through every day so far.\n\nNow let Your peace —\nthe peace that passes all understanding —\nguard my heart and my mind in Christ Jesus.\nQuiet me, Lord, and help me trust You\nwith what I cannot see. Amen."
 },
 {
  "title": "Grace Before Meals",
  "id": "grace-before-meals",
  "keywords": "meal food table eating dinner blessing hungry grateful thankful",
  "body": "Bless us, O Lord, and these Your gifts\nwhich we are about to receive from Your bounty,\nthrough Christ our Lord. Amen.\n\nThank You for this food,\nand for the hands that grew it, prepared it,\nand brought it to our table.\nRemember those who are hungry today,\nand make us as generous in sharing\nas You have been generous to us. Amen."
 },
 {
  "title": "A Prayer in Grief",
  "id": "a-prayer-in-grief",
  "keywords": "grief loss died death mourning heartbroken missing loved one funeral sad sorrow",
  "body": "Lord, someone I love is gone, and the quiet they left behind is heavy. You are near to the brokenhearted, so be near to me now. Hold my memories gently, carry me through the days that ambush me, and remind me that love is not ended by death. Until we meet again in Your light, keep me. Amen."
 },
 {
  "title": "A Prayer When Lonely",
  "id": "a-prayer-when-lonely",
  "keywords": "lonely loneliness alone unseen forgotten isolated nobody",
  "body": "Lord, I feel alone even among people. You promised never to leave me, and I am holding You to Your word tonight. Sit with me in this quiet room. Send one kind connection my way, and teach my heart to feel Your presence until it does. Amen."
 },
 {
  "title": "A Prayer for Strength at Work",
  "id": "a-prayer-for-strength-at-work",
  "keywords": "work job tired strength exhausted boss coworker labor shift stressed overwhelmed",
  "body": "Lord, my hands are tired and the work is not done. Give me strength for the next hour, patience with difficult people, and honesty in every task. Let my work serve someone today, and let me rest without guilt when it is finished. Amen."
 },
 {
  "title": "A Prayer to Forgive",
  "id": "a-prayer-to-forgive",
  "keywords": "forgive forgiveness hurt betrayed resentment bitter enemy release",
  "body": "Lord, I was hurt, and I keep carrying it. I cannot forgive by my own strength, so lend me Yours. Loosen my grip on this wound, bless the one who caused it, and set my heart free to love again. Amen."
 },
 {
  "title": "A Prayer for Guidance",
  "id": "a-prayer-for-guidance",
  "keywords": "guidance decision choice direction confused unsure which path wisdom",
  "body": "Lord, I stand at a fork and cannot see ahead. You know the way. Quiet the noise in me, close the wrong doors gently, and make the next right step clear. I will take one step at a time, trusting You with the rest. Amen."
 },
 {
  "title": "A Prayer for Protection on the Road",
  "id": "a-prayer-for-protection-on-the-road",
  "keywords": "travel road driving trip journey safety protect car flight",
  "body": "Lord, watch over this journey. Guard the road ahead and behind, keep my mind alert and my heart calm, and bring me and everyone traveling today safely home. Amen."
 },
 {
  "title": "A Prayer for My Family",
  "id": "a-prayer-for-my-family",
  "keywords": "family children kids spouse marriage home parent protect loved ones",
  "body": "Lord, bless my family. Protect my children, soften our words to one another, and heal the small cracks before they grow. Make our home a place of patience, laughter, and Your peace. Amen."
 },
 {
  "title": "A Prayer When Money Is Tight",
  "id": "a-prayer-when-money-is-tight",
  "keywords": "money bills debt finances poor rent paycheck worry provision",
  "body": "Lord, the numbers do not add up and I am afraid. You are my provider. Show me what to do today, open a door I cannot see, and give me peace while I wait. Keep me generous even in a lean season. Amen."
 },
 {
  "title": "A Prayer When I Cannot Sleep",
  "id": "a-prayer-when-i-cannot-sleep",
  "keywords": "sleep insomnia awake night sleepless racing mind rest",
  "body": "Lord, the night is long and my mind will not rest. I hand You every worry circling in the dark. Slow my breathing, quiet my thoughts, and let me sleep in Your keeping, for You neither slumber nor sleep. Amen."
 },
 {
  "title": "A Prayer While Waiting",
  "id": "a-prayer-while-waiting",
  "keywords": "waiting patience delay hope timing unanswered long",
  "body": "Lord, I have prayed and waited, and still I wait. Teach me that delay is not denial. Grow hope in me like a seed in dark soil, and let me trust Your timing more than my own. Amen."
 },
 {
  "title": "A Prayer in Recovery",
  "id": "a-prayer-in-recovery",
  "keywords": "addiction recovery sober craving temptation relapse drinking drugs freedom",
  "body": "Lord, I need You one day at a time — sometimes one hour at a time. Break the pull of this craving, surround me with people who help me stand, and remind me who I am becoming in You. Today, keep me free. Amen."
 },
 {
  "title": "A Prayer for a New Beginning",
  "id": "a-prayer-for-a-new-beginning",
  "keywords": "new beginning start over fresh change moving second chance",
  "body": "Lord, thank You that Your mercies are new every morning. I leave what is behind in Your hands and step into what is ahead holding Yours. Make this beginning gentle, and make me brave. Amen."
 }
];
var STOP = {"the":1,"a":1,"an":1,"and":1,"or":1,"of":1,"to":1,"in":1,"i":1,"you":1,"me":1,"my":1,"is":1,"are":1,"for":1,"with":1,"on":1,"be":1,"am":1,"it":1,"this":1,"that":1};
var EXC = {"grieving":"grief","grieve":"grief","loneliness":"lonely","anxiety":"anxious","sleeping":"sleep","sleepless":"sleep","forgiving":"forgive","forgiveness":"forgive","healing":"heal","worried":"worry","worrying":"worry"};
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
function words(t){
  return (String(t||"").toLowerCase().match(/[a-z']+/g)||[])
    .filter(function(w){return !STOP[w];}).map(stem);
}
var DOCS = PRAYERS.map(function(p){
  return words(p.keywords).concat(words(p.keywords),words(p.keywords),
    words(p.title),words(p.title),words(p.body));
});
var DF = {};
DOCS.forEach(function(d){
  var seen={}; d.forEach(function(w){ if(!seen[w]){seen[w]=1;DF[w]=(DF[w]||0)+1;} });
});
function findPrayers(feeling){
  var q = words(feeling);
  return PRAYERS.map(function(p,i){
    var d = DOCS[i], counts = {}, score = 0;
    d.forEach(function(w){ counts[w]=(counts[w]||0)+1; });
    q.forEach(function(w){
      if (counts[w]) score += (1+Math.log(counts[w]))*Math.log(1+PRAYERS.length/(1+(DF[w]||0)));
    });
    return {prayer:p, index:i, score:score};
  }).filter(function(r){return r.score>0;})
    .sort(function(a,b){return b.score-a.score || a.index-b.index;});
}
/* Crisis care — same pattern as Verse Finder (Adam approved Dec 24, 2026):
   careful phrases only, so "kill time" / "dead tired" never trigger it.
   Numbers verified Dec 24, 2026: 988 call or text 24/7, Crisis Text
   Line text HOME to 741741. */
var CRISIS_RE = /\b(?:suicid\w*|self[-\s]?harm\w*|self[-\s]?injur\w*|kill(?:ing)? myself|hurt(?:ing)? myself|harm(?:ing)? myself|end(?:ing)? my life|take my (?:own )?life|want(?:ing)? to die|want to end it(?: all)?|wish (?:i was|i were|i'm|i) dead|wish i (?:wasn't|weren't) alive|don'?t want to (?:live|be alive|exist)|do not want to live|no reason to live|better off dead|end(?:ing)? it all|cut(?:ting)? myself|overdose on purpose|hang myself)\b/i;
function crisisIntent(q){ return CRISIS_RE.test(String(q||"").toLowerCase()); }
function crisisHelpHTML(){
  return '<div class="pf-crisis" role="note" aria-label="Crisis help">' +
    '<p><strong>You matter, and you do not have to carry this alone.</strong> ' +
    'If you are having thoughts of suicide or hurting yourself, please reach out right now — free, confidential, 24/7 in the US:</p><ul>' +
    '<li><a href="tel:988">Call 988</a> or <a href="sms:988">text 988</a> — 988 Suicide and Crisis Lifeline</li>' +
    '<li><a href="sms:741741?&amp;body=HOME">Text HOME to 741741</a> — Crisis Text Line</li>' +
    '<li>If you may act on these thoughts or are in immediate danger, <a href="tel:911">call 911</a>.</li></ul>' +
    '<p>Outside the US, please contact your local emergency number or a trusted person near you.</p></div>';
}
function esc(t){return String(t).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function resultHTML(r,label){
  return '<article class="pf-result"><p class="pf-result-label">'+label+'</p>' +
    '<h3 class="pf-result-title">'+esc(r.prayer.title)+'</h3>' +
    '<div class="prayer-text pf-result-body">'+esc(r.prayer.body)+'</div>' +
    '<button class="btn secondary pf-open" type="button" data-pf-open="'+r.index+'">Open this prayer below</button></article>';
}
function init(){
  var form=document.getElementById("prayerFinderForm");
  if(!form) return;
  var input=document.getElementById("prayerFinderInput");
  var out=document.getElementById("prayerFinderResult");
  function search(q){
    q=String(q||"").trim();
    if(!q){ out.innerHTML='<p class="pf-none">Tell me how you are feeling — a word or two is enough.</p>'; return; }
    var crisis = crisisIntent(q) ? crisisHelpHTML() : "";
    var top = findPrayers(q).slice(0,2);
    if(!top.length){
      out.innerHTML = crisis + '<p class="pf-none">No close prayer yet for &ldquo;'+esc(q)+'&rdquo; — try words like anxious, grieving, lonely, tired, grateful, or healing. All 25 prayers are listed below, too.</p>';
      return;
    }
    out.innerHTML = crisis + resultHTML(top[0],"A prayer for you") +
      (top.length>1 ? resultHTML(top[1],"You might also pray") : "");
    out.querySelectorAll("[data-pf-open]").forEach(function(btn){
      btn.addEventListener("click",function(){
        var i=btn.getAttribute("data-pf-open");
        var tab=document.querySelector('[data-prayers-tab="well-known"]');
        if(tab) tab.click();
        var menuBtn=document.querySelector('[data-prayer="'+i+'"]');
        if(menuBtn) menuBtn.click();
        var art=document.querySelector('[data-prayer-article="'+i+'"]');
        if(art&&art.scrollIntoView) art.scrollIntoView({behavior:"smooth",block:"start"});
      });
    });
  }
  form.addEventListener("submit",function(e){ e.preventDefault(); search(input.value); });
  document.querySelectorAll("[data-pf-chip]").forEach(function(chip){
    chip.addEventListener("click",function(){
      input.value=chip.getAttribute("data-pf-chip"); search(input.value);
    });
  });
}
var api={PRAYERS:PRAYERS,findPrayers:findPrayers,crisisIntent:crisisIntent,crisisHelpHTML:crisisHelpHTML};
if (typeof window!=="undefined"){
  window.PrayerFinder=api;
  if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",init); else init();
}
if (typeof module!=="undefined" && module.exports) module.exports=api;
})();

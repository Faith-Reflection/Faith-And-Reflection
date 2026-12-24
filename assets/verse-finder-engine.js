/* Verse Finder engine — searches the whole Bible: 31,103 verses
   (31,098 non-empty) in the World English Bible (WEB), public domain,
   text unchanged from eBible.org, with Adam's 113 hand-taught feeling
   verses boosted so they rank first. TF-IDF scoring with a
   genealogy/list penalty, same as the tested private prototype.
   The Bible text (assets/bible-web.txt, ~4.4 MB, ~1.3 MB gzipped by
   GitHub Pages) is fetched ONLY when ensure() is called — when the
   side panel is opened or the Verse Finder page is used — so other
   pages are not slowed. Rollback: revert the commit that added this
   file; the old 398-verse logic is in git history. */
"use strict";
/* JS port of whole_bible_finder.py — keep constants and scoring in sync.
   test_js_parity.js verifies both give the same top-5 results. */
var WholeBibleFinder = (function () {
  var STOP = {};
  ("i am the a an and or of to in on for with is are was be will shall " +
   "my me you your he his him they them it that this who all not no so " +
   "very feel feeling as at by from have has do does").split(" ")
    .forEach(function (w) { STOP[w] = 1; });
  var CURATED_BOOST = 3, EXPANSION_WEIGHT = 0.25, LENGTH_NORM_EXP = 0.25;
  var CURATED = [{"ref": "Philippians 4:6-7", "kw": "anxious nervous worried worrying anxiety fear peace peaceful calm prayer"}, {"ref": "Isaiah 41:10", "kw": "afraid scared fear alone lonely weak strength help courage"}, {"ref": "Psalm 46:1", "kw": "trouble storm overwhelmed stressed refuge strength help"}, {"ref": "John 3:16", "kw": "love loved God gave son believe life"}, {"ref": "Jeremiah 29:11", "kw": "hope hopeful future plans purpose direction lost confused unsure"}, {"ref": "Psalm 118:24", "kw": "grateful thankfulness thankful blessed today rejoice glad happy morning"}, {"ref": "Matthew 11:28", "kw": "tired sleepy worn weary burden rest exhausted heavy"}, {"ref": "Joshua 1:9", "kw": "courage brave strong afraid new beginning"}, {"ref": "Romans 15:13", "kw": "hope hopeful joy happy peace peaceful trust filled overflowing"}, {"ref": "Psalm 23:1", "kw": "shepherd cared for provided want safe"}, {"ref": "Lamentations 3:22-23", "kw": "mercy morning new faithful compassion fail"}, {"ref": "1 Thessalonians 5:18", "kw": "thanks grateful thankfulness blessed everything give thanks"}, {"ref": "Psalm 34:18", "kw": "sad down blue sorrow brokenhearted heartbroken heartbreak crushed grief tears lonely"}, {"ref": "Psalm 46:10", "kw": "quiet still waiting wait stillness calm rest tonight"}, {"ref": "James 1:19", "kw": "angry anger mad frustrated frustration irritated temper furious upset"}, {"ref": "1 John 1:9", "kw": "guilty guilt ashamed shame confess sin sins regret sorry"}, {"ref": "Psalm 103:2–3", "kw": "sick illness pain hurting hurt disease diseases heal healing doctor hospital fever ache"}, {"ref": "Philippians 4:19", "kw": "money bills bill rent broke debt finances financial afford needs"}, {"ref": "Joshua 24:15", "kw": "family kids children child son daughter household home parenting parent"}, {"ref": "Colossians 3:23", "kw": "work job boss coworker career labor working workplace"}, {"ref": "1 Corinthians 10:13", "kw": "temptation tempted urge craving habit addiction"}, {"ref": "Ephesians 4:32", "kw": "forgive forgiving forgiveness resentment bitter grudge offense"}, {"ref": "Luke 2:10–11", "kw": "christmas joyful celebration celebrate born savior manger bethlehem holiday festive"}, {"ref": "Revelation 21:4", "kw": "grief grieving death died loss lost loved mourning funeral heaven tears wiped"}, {"ref": "Psalm 42:11", "kw": "depressed depression hopeless despair downcast soul discouraged gloom"}, {"ref": "Isaiah 41:13", "kw": "panic panicking panicked trembling shaking hand held"}, {"ref": "John 20:29", "kw": "doubt doubting doubts unbelief questioning faith struggling believe seen"}, {"ref": "2 Corinthians 5:17", "kw": "recovery sober sobriety clean relapse alcohol drugs new creation"}, {"ref": "Ecclesiastes 4:9–10", "kw": "marriage married spouse husband wife relationship partner together"}, {"ref": "Psalm 27:14", "kw": "patience patient impatient waiting wait timing delay delays"}, {"ref": "Isaiah 43:18–19", "kw": "starting over fresh start new beginning restart again past"}, {"ref": "Psalm 121:8", "kw": "travel traveling trip journey protection safe safety coming going road"}, {"ref": "Psalm 4:8", "kw": "insomnia sleep sleeping night awake bed restless sleepless"}, {"ref": "Ephesians 2:10", "kw": "purpose calling called created workmanship meaning vocation"}, {"ref": "Matthew 6:34", "kw": "tomorrow future worry worries anxious ahead uncertainty"}, {"ref": "Numbers 6:24–26", "kw": "birthday blessing bless celebrate anniversary year years"}, {"ref": "Isaiah 40:31", "kw": "strength renew renewed soar eagles endurance stamina faint"}, {"ref": "James 1:5", "kw": "wisdom decision decisions decide choice choices guidance discernment"}, {"ref": "Matthew 6:26", "kw": "provision food hungry groceries feed fed birds eat"}, {"ref": "Matthew 5:44", "kw": "enemies enemy conflict persecute persecuted hate hated opponents"}, {"ref": "1 Corinthians 13:4", "kw": "jealous jealousy envy envious comparing comparison resentful"}, {"ref": "Micah 6:8", "kw": "pride proud humility humble arrogant ego justice mercy"}, {"ref": "Philippians 4:11–12", "kw": "contentment content enough satisfied satisfaction plenty need"}, {"ref": "Matthew 11:29–30", "kw": "sabbath rest resting yoke gentle humble soul refresh"}, {"ref": "Psalm 130:5", "kw": "unanswered prayer praying wait waiting answer answers silence"}, {"ref": "Matthew 18:20", "kw": "church community fellowship gathered gathering believers together worship"}, {"ref": "Psalm 73:26", "kw": "aging old older elderly years body failing health"}, {"ref": "1 Timothy 4:12", "kw": "youth young teenager teen example speech conduct purity"}, {"ref": "Jeremiah 1:5", "kw": "pregnancy pregnant baby unborn womb conceived birth child"}, {"ref": "Genesis 28:15", "kw": "moving move moved relocation relocate new home town leaving"}, {"ref": "Ecclesiastes 3:1", "kw": "retirement retired retire season seasons time change chapter"}, {"ref": "Isaiah 43:2", "kw": "storm storms flood floods fire waters river danger"}, {"ref": "Matthew 9:37–38", "kw": "harvest crops farm farming field fields workers laborers"}, {"ref": "Psalm 41:9", "kw": "betrayal betrayed betray friend trusted backstabbed deceived"}, {"ref": "Isaiah 54:17", "kw": "bullying bullied bully picked teased mocked harassed weapon formed"}, {"ref": "Isaiah 54:5", "kw": "divorce divorced separating separation spouse left abandoned marriage ended"}, {"ref": "Psalm 37:25", "kw": "job loss lost unemployed fired jobless unemployment laid fired workless income"}, {"ref": "Proverbs 22:7", "kw": "debt debts owing owe loan loans credit borrower lender collectors"}, {"ref": "Psalm 68:6", "kw": "lonely holidays christmas alone holiday family lonely thanksgiving"}, {"ref": "Psalm 92:14", "kw": "empty nest children grown kids moved quiet house aging parents"}, {"ref": "Galatians 6:2", "kw": "caregiving caregiver caring parent spouse burden burdens carry help"}, {"ref": "Lamentations 3:31–33", "kw": "chronic pain suffering affliction long illness enduring hardship compassion"}, {"ref": "Exodus 4:11", "kw": "disability disabled handicap limitation body different made"}, {"ref": "Psalm 113:9", "kw": "infertility infertile childless conceive baby waiting womb barren"}, {"ref": "Psalm 56:8", "kw": "miscarriage miscarriage miscarried baby loss grief grieving tears remembered"}, {"ref": "Jeremiah 31:17", "kw": "prodigal child son daughter wayward wandered return home children"}, {"ref": "Daniel 1:17", "kw": "exam test exams studying school knowledge understanding learn grades"}, {"ref": "Exodus 4:12", "kw": "public speaking speech speaking talk presentation words mouth teach"}, {"ref": "Psalm 140:12", "kw": "court legal lawsuit judge justice poor needy case lawyer"}, {"ref": "Hebrews 13:3", "kw": "prison prisoner prisoners jail incarcerated locked cell"}, {"ref": "Deuteronomy 20:4", "kw": "military deployment soldier soldiers war battle army deployed service"}, {"ref": "Psalm 91:11", "kw": "first responder responders police firefighter paramedic nurse danger guard angels"}, {"ref": "James 5:7", "kw": "farmer farming crops rain weather field patience harvest waiting soil"}, {"ref": "Deuteronomy 8:18", "kw": "business owner entrepreneur company shop store wealth work success"}, {"ref": "Psalm 146:9", "kw": "homeless homelessness shelter street housing foreigner widow orphan"}, {"ref": "Isaiah 58:10", "kw": "hunger hungry hungry food poor starving needy starving empty stomach"}, {"ref": "Proverbs 24:16", "kw": "failure failed failing fall fallen mistake mistakes rise again"}, {"ref": "Psalm 121:3–4", "kw": "night shift working nights awake watch guard sleep slumber"}, {"ref": "Psalm 91:5", "kw": "nightmares nightmare dreams dream terror night fear dark"}, {"ref": "Hebrews 12:15", "kw": "bitterness bitter resentment root unforgiveness grace falling short"}, {"ref": "Proverbs 18:21", "kw": "gossip slander rumors rumours tongue words speaking death life"}, {"ref": "Ephesians 4:25", "kw": "lying lies honesty honest truth falsehood deceit liar"}, {"ref": "1 Timothy 6:10", "kw": "greed greedy money wealth riches coveting wanting more"}, {"ref": "Psalm 27:10", "kw": "rejection rejected unwanted forsaken abandoned left out excluded"}, {"ref": "Galatians 6:9", "kw": "burnout burned exhausted weary doing good give up quitting ministry tired"}, {"ref": "Joel 2:25", "kw": "regret regrets wasted years second chance restore lost time mistakes"}, {"ref": "Micah 7:7", "kw": "waiting god watch hope salvation delayed answer trusting"}, {"ref": "Jeremiah 32:27", "kw": "miracle miracles impossible nothing hard power wonder"}, {"ref": "Proverbs 16:3", "kw": "new job promotion promoted career plans commit work success interview"}, {"ref": "Genesis 2:18", "kw": "single dating alone partner companion spouse someday relationship"}, {"ref": "Ephesians 1:5", "kw": "adoption adopted adopt child chosen family belonging"}, {"ref": "Psalm 139:13-14", "kw": "special needs child wonderfully made fearfully knit womb unique"}, {"ref": "Isaiah 46:4", "kw": "dementia alzheimers memory forgetting elderly parent carry old age"}, {"ref": "Jeremiah 30:17", "kw": "cancer tumor chemotherapy treatment heal wounds restore health diagnosis"}, {"ref": "Psalm 41:3", "kw": "surgery operation hospital recovery sickbed restore procedure surgeon"}, {"ref": "Titus 2:12", "kw": "quit smoking drinking cigarettes alcohol ungodliness say no habits"}, {"ref": "2 Timothy 1:7", "kw": "self control discipline disciplined fear timid power love sound mind"}, {"ref": "1 Peter 5:2", "kw": "ministry pastor shepherd flock preaching serving church leader"}, {"ref": "Psalm 55:12-14", "kw": "church hurt wounded congregation fellowship betrayed believers pain"}, {"ref": "2 Corinthians 5:18", "kw": "reconciliation reconcile reconciled restored relationship peace making amends"}, {"ref": "Proverbs 4:23", "kw": "boundaries toxic relationship guard heart unhealthy people limits"}, {"ref": "Psalm 72:14", "kw": "abuse abused domestic violence oppressed rescue safety harm victim"}, {"ref": "Matthew 5:10-12", "kw": "persecution persecuted mocked insulted faith suffering righteousness"}, {"ref": "Leviticus 19:34", "kw": "refugees refugee stranger foreigner displaced welcome immigrant war fleeing"}, {"ref": "Psalm 46:2-3", "kw": "earthquake earthquakes shaking ground disaster fear mountains sea"}, {"ref": "Jeremiah 17:7-8", "kw": "drought dry heat water tree planted trust hard times"}, {"ref": "John 11:25", "kw": "easter resurrection risen tomb life death believe sunday"}, {"ref": "Psalm 100:4", "kw": "thanksgiving grateful thanks gates courts praise bless holiday"}, {"ref": "Philippians 3:13-14", "kw": "new year fresh goals forgetting past press forward resolution ahead"}, {"ref": "Joel 2:12-13", "kw": "lent fasting repent repentance return weeping mourning heart"}, {"ref": "1 Peter 3:15", "kw": "witness atheist family unbelieving friend share faith answer hope gentle"}, {"ref": "James 1:27", "kw": "foster fostering orphans widows children care visit affliction"}, {"ref": "Exodus 20:12", "kw": "elderly parent parents honor father mother aging mom dad care"}];
  var NUMBER_WORDS = {};
  ("one two three four five six seven eight nine ten eleven twelve " +
   "thirteen fourteen fifteen sixteen seventeen eighteen nineteen " +
   "twenty thirty forty fifty sixty seventy eighty ninety hundred " +
   "thousand").split(" ").forEach(function (w) { NUMBER_WORDS[w] = 1; });
  var CENSUS_PHRASES = [
    "by their families", "fathers’ houses", "fathers' houses",
    "according to the number of the names", "years old and upward",
    "able to go out to war", "according to their generations",
    "these are the generations", "these are the names of",
    "all the days of", "were numbered", "was numbered"];
  var CAPS_EXEMPT = {God:1, Lord:1, Jesus:1, Christ:1, Spirit:1, I:1};

  function words(text) {
    return (String(text).toLowerCase().match(/[a-z]+/g) || [])
      .filter(function (w) { return !STOP[w]; });
  }
  function countOccurrences(haystack, needle) {
    return haystack.split(needle).length - 1;
  }
  function properNameStats(text) {
    var re = /[A-Za-z][A-Za-z'’]*/g, m, caps = 0, ntok = 0;
    while ((m = re.exec(text)) !== null) {
      ntok++;
      var w = m[0];
      if (w[0] < "A" || w[0] > "Z" || w === w.toUpperCase() ||
          CAPS_EXEMPT[w]) continue;
      var j = m.index - 1;
      while (j >= 0 && " \t\"”’".indexOf(text[j]) >= 0) j--;
      if (j < 0 || ".?!“".indexOf(text[j]) >= 0) continue;
      caps++;
    }
    return [caps, ntok];
  }
  function listPenalty(text, tokenWords) {
    var lower = text.toLowerCase(), points = 0, reasons = [], m;
    var fathers = countOccurrences(lower, "became the father of");
    if (lower.indexOf("begat") >= 0)
      fathers += (lower.match(/\bbegat\b/g) || []).length;
    if (fathers) { points += 1.1 * fathers;
      reasons.push("father-of chain x" + fathers); }
    var sonOf = 0;
    if (lower.indexOf("son of") >= 0)
      sonOf = (lower.match(/\bson of\b/g) || []).length -
              (lower.match(/\bson of (?:man|god)\b/g) || []).length;
    if (sonOf >= 2) { points += 0.45 * (sonOf - 1);
      reasons.push("'son of' chain x" + sonOf); }
    var hisSon = countOccurrences(lower, "his son");
    if (hisSon >= 2) { points += 0.5 * (hisSon - 1);
      reasons.push("'his son' chain x" + hisSon); }
    if (text.indexOf(":") >= 0 &&
        /\b(?:sons|children|daughters) of [a-z'’ -]+?:/.test(lower)) {
      points += 0.7; reasons.push("'sons/children of X:' list"); }
    CENSUS_PHRASES.forEach(function (phrase) {
      if (lower.indexOf(phrase) >= 0) { points += 0.8;
        reasons.push("census phrase '" + phrase + "'"); } });
    if (lower.indexOf("lived") >= 0 &&
        /\blived [^.]*\byears\b/.test(lower)) {
      points += 0.7; reasons.push("'lived ... years'"); }
    var stats = properNameStats(text), caps = stats[0], ntok = stats[1];
    var density = ntok ? caps / ntok : 0;
    if (caps >= 4 && density > 0.22) {
      points += Math.min(1.8, (density - 0.22) * 5);
      reasons.push("name density " + density.toFixed(2) +
                   " (" + caps + " names)"); }
    var punct = countOccurrences(text, ",") + countOccurrences(text, ";");
    if (punct >= 6) { points += Math.min(0.9, (punct - 5) * 0.15);
      reasons.push(punct + " commas/semicolons"); }
    var nums = 0;
    tokenWords.forEach(function (t) { if (NUMBER_WORDS[t]) nums++; });
    if (nums >= 4) { points += Math.min(1.0, (nums - 3) * 0.2);
      reasons.push(nums + " spelled-out numbers"); }
    var trimmed = text.replace(/\s+$/, "");
    if (trimmed.endsWith(",") || trimmed.endsWith(";")) {
      points += caps >= 3 ? 0.55 : 0.3;
      reasons.push("list fragment (ends , or ;)"); }
    if (countOccurrences(lower, "by weight") >= 2) {
      points += 0.6; reasons.push("repeated 'by weight' inventory"); }
    var measures = countOccurrences(lower, "shekel") +
                   countOccurrences(lower, "cubit") +
                   countOccurrences(lower, "talent");
    if (measures >= 3) { points += 0.4;
      reasons.push(measures + " measurement words"); }
    return [Math.max(0.04, Math.exp(-points)), reasons];
  }
  function curatedRefs(ref) {
    var m = /^(.+?) (\d+):(\d+)(?:[-–](\d+))?$/.exec(ref);
    var book = m[1] === "Psalm" ? "Psalms" : m[1];
    var v1 = parseInt(m[3], 10), v2 = m[4] ? parseInt(m[4], 10) : v1;
    var refs = [];
    for (var v = v1; v <= v2; v++) refs.push(book + " " + m[2] + ":" + v);
    return [v1 === v2 ? refs[0] : book + " " + m[2] + ":" + v1 + "-" + v2,
            refs];
  }
  function displayRef(ref) { return ref.replace(/^Psalms /, "Psalm "); }

  function buildIndex(verses) {  /* verses: [[reference, text], ...] */
    var byRef = {}, curatedFirst = {}, removed = {};
    verses.forEach(function (v) { byRef[v[0]] = v[1]; });
    CURATED.forEach(function (entry) {
      var cr = curatedRefs(entry.ref);
      curatedFirst[cr[1][0]] = [entry, cr[0], cr[1]];
      cr[1].slice(1).forEach(function (r) { removed[r] = 1; });
    });
    var docs = [];
    verses.forEach(function (v) {
      if (removed[v[0]]) return;
      if (curatedFirst[v[0]]) {
        var c = curatedFirst[v[0]];
        docs.push({ref: c[1],
                   text: c[2].map(function (r) { return byRef[r]; })
                             .join(" "),
                   kw: c[0].kw, curated: true});
      } else {
        docs.push({ref: v[0], text: v[1], kw: "", curated: false});
      }
    });
    var postAll = new Map(), postNatural = new Map(), df = new Map();
    function addPost(map, w, i, c) {
      var list = map.get(w);
      if (!list) { list = []; map.set(w, list); }
      list.push([i, c]);
    }
    docs.forEach(function (doc, i) {
      var natural = words(doc.text);
      doc.nwords = Math.max(natural.length, 1);
      if (doc.curated) { doc.penalty = 1; doc.reasons = []; }
      else {
        var p = listPenalty(doc.text, natural);
        doc.penalty = p[0]; doc.reasons = p[1];
      }
      var boosted = natural.slice(), kw = words(doc.kw);
      for (var b = 0; b < CURATED_BOOST; b++)
        boosted = boosted.concat(kw);
      var counts = new Map();
      boosted.forEach(function (w) {
        counts.set(w, (counts.get(w) || 0) + 1); });
      counts.forEach(function (c, w) {
        addPost(postAll, w, i, c);
        df.set(w, (df.get(w) || 0) + 1);
      });
      var ncounts = new Map();
      natural.forEach(function (w) {
        ncounts.set(w, (ncounts.get(w) || 0) + 1); });
      ncounts.forEach(function (c, w) { addPost(postNatural, w, i, c); });
    });
    var idf = new Map(), n = docs.length;
    df.forEach(function (d, w) {
      idf.set(w, Math.log((n + 1) / (d + 1)) + 1); });
    return {docs: docs, postAll: postAll, postNatural: postNatural,
            idf: idf,
            curatedKw: CURATED.map(function (e) { return words(e.kw); })};
  }

  function search(index, query, top) {
    top = top || 5;
    var queryWords = words(query);
    if (!queryWords.length) return [];
    var direct = {}, expansion = {}, qset = {};
    queryWords.forEach(function (w) { direct[w] = 1; qset[w] = 1; });
    index.curatedKw.forEach(function (kw) {
      if (kw.some(function (w) { return qset[w]; }))
        kw.forEach(function (w) {
          if (!(w in direct)) expansion[w] = EXPANSION_WEIGHT; });
    });
    var scores = new Map();
    function accumulate(postings, weights) {
      Object.keys(weights).forEach(function (w) {
        var idf = index.idf.get(w) || 0;
        (postings.get(w) || []).forEach(function (pair) {
          scores.set(pair[0], (scores.get(pair[0]) || 0) +
                     Math.sqrt(pair[1]) * idf * weights[w]);
        });
      });
    }
    accumulate(index.postAll, direct);
    accumulate(index.postNatural, expansion);
    var ranked = [];
    scores.forEach(function (score, i) {
      var doc = index.docs[i];
      var final = score * doc.penalty /
                  Math.pow(doc.nwords / 20, LENGTH_NORM_EXP);
      if (final > 0) ranked.push([final, i]);
    });
    ranked.sort(function (a, b) { return b[0] - a[0] || a[1] - b[1]; });
    return ranked.slice(0, top).map(function (pair) {
      var doc = index.docs[pair[1]];
      return {ref: displayRef(doc.ref), text: doc.text, score: pair[0],
              curated: doc.curated, penalty: doc.penalty,
              reasons: doc.reasons};
    });
  }
  return {buildIndex: buildIndex, search: search, CURATED: CURATED};
})();
if (typeof module !== "undefined" && module.exports)
  module.exports = WholeBibleFinder;

/* Lazy loader + public API */
(function(){
"use strict";
var index=null,loading=null;
function parse(text){
  return text.split("\n").filter(Boolean).map(function(line){
    var tab=line.indexOf("\t");
    return [line.slice(0,tab),line.slice(tab+1)];
  });
}
function ensure(){
  if(index)return Promise.resolve(index);
  if(loading)return loading;
  loading=fetch("assets/bible-web.txt").then(function(r){
    if(!r.ok)throw new Error("bible load "+r.status);
    return r.text();
  }).catch(function(){
    return fetch("/assets/bible-web.txt").then(function(r){
      if(!r.ok)throw new Error("bible load "+r.status);
      return r.text();
    });
  }).then(function(text){
    return new Promise(function(resolve){
      setTimeout(function(){ /* let the panel/page paint first */
        index=WholeBibleFinder.buildIndex(parse(text));
        resolve(index);
      },30);
    });
  });
  loading.catch(function(){loading=null;});
  return loading;
}
window.VerseFinderEngine={
  ensure:ensure,
  search:function(q,top){return ensure().then(function(idx){
    return WholeBibleFinder.search(idx,q,top||3);});},
  verseCount:31098,totalVerses:31103,curatedCount:113,
  ready:function(){return !!index;}
};
})();

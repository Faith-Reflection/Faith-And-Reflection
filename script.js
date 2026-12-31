
// Page routing — each section is its own page. Tapping a page name switches
// pages directly on the click itself, not only via the URL hash: in embedded
// app webviews a hash change can be swallowed (or the history API restricted),
// which left the nav links looking dead. The hash is still updated, best
// effort and guarded, so deep links and back/forward keep working.
(function(){
  var pages=['home','today','prophecies','timeline','rapture','jesus','scripture','questions','about'];
  var titles={home:'Faith and Reflection — Daily Christian Devotion & Bible Verses',today:'Daily Christian Devotion — Faith and Reflection',prophecies:'Bible Prophecies Fulfilled in Jesus — Faith and Reflection',timeline:"Bible Timeline: God's Prophetic Story — Faith and Reflection",rapture:'The Rapture Before the Tribulation — Faith and Reflection',jesus:'Teachings of Jesus — Faith and Reflection',scripture:'Bible Verses for Hope, Peace & Strength — Faith and Reflection',questions:'Questions of Faith — Faith and Reflection',about:'About This Christian Devotion — Faith and Reflection'};
  // A short, honest description for each page, kept in step with the title so
  // search results, bookmarks, and shared links describe the page being viewed.
  var descriptions={
    home:'Daily Christian devotion and Bible verse, teachings of Jesus, prayers, prophecies and Scripture for hope, peace and strength — a quiet place to rest in God’s love.',
    today:'A short daily Christian devotion with a Bible passage, a reflection, and a prayer — a new reading takes its place each morning.',
    prophecies:'Bible prophecies spoken centuries before Jesus — His birth, suffering, and kingdom — each paired with where it came true, plus short videos.',
    timeline:"God's one story from Genesis to Revelation: creation, the covenants, the prophets, Jesus, and the kingdom still to come.",
    rapture:'The pre-tribulation rapture in Scripture — caught up to meet the Lord before the Tribulation: ten arguments, answers to post-tribulation objections, a timeline, and the blessed hope.',
    jesus:'The teachings of Jesus in His own words — the Beatitudes, loving your neighbour, forgiveness, and the way of the kingdom.',
    scripture:'Bible verses for what you are carrying — hope, peace, strength, love, faith, comfort, wisdom, forgiveness, and gratitude — to read, hear aloud, and carry with you.',
    questions:'Honest answers to common questions about Jesus, prayer, suffering, forgiveness and following God — grounded in Scripture, with passages to read for yourself.',
    about:'A little about Faith and Reflection and the heart behind this Christian devotion site, and how to receive A Quiet Word Each Morning by email.'
  };
  function setMeta(selector,attr,value){
    var el=document.querySelector(selector);
    if(el) el.setAttribute(attr,value);
  }
  function isPage(n){ return pages.indexOf(n)!==-1; }
  function fromHash(){
    var h=(window.location.hash||'').replace('#','');
    if(h==='contact') return 'about';
    if(h==='podcast') return 'home';
    return isPage(h)?h:'home';
  }
  // Prayers has its own page now; older #prayers and #quiet links to this
  // page forward straight to it (Quiet Prayer keeps its #quiet anchor).
  function forwardPrayers(){
    var h=(window.location.hash||'').replace('#','');
    if(h==='longest-night'||h==='longest-night-draft'){
      window.location.replace('longest-night.html');
      return true;
    }
    if(h!=='prayers'&&h!=='quiet') return false;
    window.location.replace('prayers.html'+(h==='quiet'?'#quiet':''));
    return true;
  }
  // GoatCounter counts the first load itself (snippet before </body>), so
  // remember that page and only count later switches between main pages.
  var countedPage=null;
  function render(cur){
    var all=document.querySelectorAll('.page');
    for(var i=0;i<all.length;i++){ all[i].classList.toggle('active',all[i].getAttribute('data-page')===cur); }
    var links=document.querySelectorAll('.nav a');
    for(var j=0;j<links.length;j++){ var on=links[j].getAttribute('data-nav')===cur; links[j].classList.toggle('active',on); if(on){links[j].setAttribute('aria-current','page');}else{links[j].removeAttribute('aria-current');} }
    document.title=titles[cur]||titles.home;
    var desc=descriptions[cur]||descriptions.home;
    setMeta('meta[name="description"]','content',desc);
    setMeta('meta[property="og:title"]','content',document.title);
    setMeta('meta[property="og:description"]','content',desc);
    setMeta('meta[property="og:url"]','content','https://faithandreflection.com/'+(cur==='home'?'':'#'+cur));
    setMeta('meta[name="twitter:title"]','content',document.title);
    setMeta('meta[name="twitter:description"]','content',desc);
    if(cur!=='home'){ var audio=document.querySelector('.podcast-player'); if(audio&&!audio.paused) audio.pause(); }
    if(countedPage===null){
      countedPage=cur;
    }else if(cur!==countedPage){
      countedPage=cur;
      try{
        if(window.goatcounter&&typeof window.goatcounter.count==='function'){
          window.goatcounter.count({path:'/'+(cur==='home'?'':'#'+cur),title:document.title});
        }
      }catch(e){}
    }
    window.scrollTo(0,0);
  }
  function go(cur){
    if(!isPage(cur)) cur='home';
    render(cur);
    try{ window.history.replaceState(null,'','#'+cur); }
    catch(e){ try{ window.location.hash=cur; }catch(e2){} }
  }
  var navLinks=document.querySelectorAll('[data-nav]');
  for(var k=0;k<navLinks.length;k++){
    navLinks[k].addEventListener('click',function(e){
      var target=this.getAttribute('data-nav');
      if(!isPage(target)) return;
      e.preventDefault();
      go(target);
    });
  }
  window.addEventListener('hashchange',function(){ if(!forwardPrayers()) render(fromHash()); });
  if(!forwardPrayers()) render(fromHash());
})();


// Scripture page explorer — 45 themed verses, five each for hope, peace,
// strength, love, gratitude, faith, comfort, wisdom and forgiveness.
// The first 16 also open the Verse of the Day rotation below; the rest
// belong to the Scripture page only, so adding to this list never shifts
// the daily rotation. There is no "all verses" view any more — with nine
// themes it would be one very long list, so the page opens on Hope and
// each theme keeps its own quiet five. The Scripture page shows these
// verses from real HTML panels above (so search engines can read them);
// this list feeds the Verse of the Day, and the two copies must match.
var verses=[
 {text:"For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",ref:"John 3:16",theme:"love"},
 {text:"Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",ref:"Joshua 1:9",theme:"strength"},
 {text:"The Lord is my shepherd, I lack nothing.",ref:"Psalm 23:1",theme:"peace"},
 {text:"I can do all this through him who gives me strength.",ref:"Philippians 4:13",theme:"strength"},
 {text:"May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.",ref:"Romans 15:13",theme:"hope"},
 {text:"Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.",ref:"John 14:27",theme:"peace"},
 {text:"Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",ref:"Proverbs 3:5–6",theme:"hope"},
 {text:"This is the day the Lord has made; let us rejoice and be glad in it.",ref:"Psalm 118:24",theme:"gratitude"},
 {text:"Give thanks in all circumstances; for this is God's will for you in Christ Jesus.",ref:"1 Thessalonians 5:18",theme:"gratitude"},
 {text:"And now these three remain: faith, hope and love. But the greatest of these is love.",ref:"1 Corinthians 13:13",theme:"love"},
 {text:"Fear not, for I am with you; be not dismayed, for I am your God. I will strengthen you and help you.",ref:"Isaiah 41:10",theme:"strength"},
 {text:"Come to me, all you who are weary and burdened, and I will give you rest.",ref:"Matthew 11:28",theme:"peace"},
 {text:"Because of the Lord's great love we are not consumed, for his compassions never fail. They are new every morning: great is your faithfulness.",ref:"Lamentations 3:22–23",theme:"hope"},
 {text:"Love is patient, love is kind. It does not envy, it does not boast, it is not proud.",ref:"1 Corinthians 13:4",theme:"love"},
 {text:"Your word is a lamp for my feet, a light on my path.",ref:"Psalm 119:105",theme:"hope"},
 {text:"Rejoice in the Lord always. I will say it again: Rejoice!",ref:"Philippians 4:4",theme:"gratitude"},
 {text:"For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",ref:"Jeremiah 29:11",theme:"hope"},
 {text:"You will keep in perfect peace those whose minds are steadfast, because they trust in you.",ref:"Isaiah 26:3",theme:"peace"},
 {text:"But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",ref:"Isaiah 40:31",theme:"strength"},
 {text:"For I am convinced that neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God that is in Christ Jesus our Lord.",ref:"Romans 8:38–39",theme:"love"},
 {text:"Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name. For the Lord is good and his love endures forever; his faithfulness continues through all generations.",ref:"Psalm 100:4–5",theme:"gratitude"},
 {text:"Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",ref:"Philippians 4:6–7",theme:"peace"},
 {text:"God is our refuge and strength, an ever-present help in trouble.",ref:"Psalm 46:1",theme:"strength"},
 {text:"Greater love has no one than this: to lay down one's life for one's friends.",ref:"John 15:13",theme:"love"},
 {text:"And whatever you do, whether in word or deed, do it all in the name of the Lord Jesus, giving thanks to God the Father through him.",ref:"Colossians 3:17",theme:"gratitude"},
 {text:"Now faith is confidence in what we hope for and assurance about what we do not see.",ref:"Hebrews 11:1",theme:"faith"},
 {text:"For we live by faith, not by sight.",ref:"2 Corinthians 5:7",theme:"faith"},
 {text:"If you have faith as small as a mustard seed, you can say to this mountain, “Move from here to there,” and it will move. Nothing will be impossible for you.",ref:"Matthew 17:20",theme:"faith"},
 {text:"Because you have seen me, you have believed; blessed are those who have not seen and yet have believed.",ref:"John 20:29",theme:"faith"},
 {text:"For it is by grace you have been saved, through faith — and this is not from yourselves, it is the gift of God — not by works, so that no one can boast.",ref:"Ephesians 2:8–9",theme:"faith"},
 {text:"The Lord is close to the brokenhearted and saves those who are crushed in spirit.",ref:"Psalm 34:18",theme:"comfort"},
 {text:"Blessed are those who mourn, for they will be comforted.",ref:"Matthew 5:4",theme:"comfort"},
 {text:"Cast all your anxiety on him because he cares for you.",ref:"1 Peter 5:7",theme:"comfort"},
 {text:"Praise be to the God and Father of our Lord Jesus Christ, the Father of compassion and the God of all comfort, who comforts us in all our troubles, so that we can comfort those in any trouble with the comfort we ourselves receive from God.",ref:"2 Corinthians 1:3–4",theme:"comfort"},
 {text:"He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain, for the old order of things has passed away.",ref:"Revelation 21:4",theme:"comfort"},
 {text:"If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.",ref:"James 1:5",theme:"wisdom"},
 {text:"For the Lord gives wisdom; from his mouth come knowledge and understanding.",ref:"Proverbs 2:6",theme:"wisdom"},
 {text:"I will instruct you and teach you in the way you should go; I will counsel you with my loving eye on you.",ref:"Psalm 32:8",theme:"wisdom"},
 {text:"Teach us to number our days, that we may gain a heart of wisdom.",ref:"Psalm 90:12",theme:"wisdom"},
 {text:"Commit to the Lord whatever you do, and he will establish your plans.",ref:"Proverbs 16:3",theme:"wisdom"},
 {text:"If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.",ref:"1 John 1:9",theme:"forgiveness"},
 {text:"Praise the Lord, my soul, and forget not all his benefits — who forgives all your sins and heals all your diseases.",ref:"Psalm 103:2–3",theme:"forgiveness"},
 {text:"In him we have redemption through his blood, the forgiveness of sins, in accordance with the riches of God's grace.",ref:"Ephesians 1:7",theme:"forgiveness"},
 {text:"Father, forgive them, for they do not know what they are doing.",ref:"Luke 23:34",theme:"forgiveness"},
 {text:"Bear with each other and forgive one another if any of you has a grievance against someone. Forgive as the Lord forgave you.",ref:"Colossians 3:13",theme:"forgiveness"}
];
// Verse of the Day — a full year: the first 16 verses above, then 350 more
// that journey through the Bible from Genesis to Revelation. 366 in all, so
// every day of the year (leap years included) has its own verse. Only those
// first 16 join the rotation — the extra Scripture-page verses above
// stay on the Scripture page, so the daily order never shifts.
var dailyVerses=verses.slice(0,16).concat([
 {text:"In the beginning God created the heavens and the earth.",ref:"Genesis 1:1"},
 {text:"So God created mankind in his own image, in the image of God he created them; male and female he created them.",ref:"Genesis 1:27"},
 {text:"Then the Lord God formed a man from the dust of the ground and breathed into his nostrils the breath of life, and the man became a living being.",ref:"Genesis 2:7"},
 {text:"I will make you into a great nation, and I will bless you; I will make your name great, and you will be a blessing.",ref:"Genesis 12:2"},
 {text:"I am with you and will watch over you wherever you go, and I will bring you back to this land. I will not leave you until I have done what I have promised you.",ref:"Genesis 28:15"},
 {text:"You intended to harm me, but God intended it for good to accomplish what is now being done, the saving of many lives.",ref:"Genesis 50:20"},
 {text:"The Lord will fight for you; you need only to be still.",ref:"Exodus 14:14"},
 {text:"The Lord is my strength and my defense; he has become my salvation. He is my God, and I will praise him, my father's God, and I will exalt him.",ref:"Exodus 15:2"},
 {text:"You shall have no other gods before me.",ref:"Exodus 20:3"},
 {text:"My Presence will go with you, and I will give you rest.",ref:"Exodus 33:14"},
 {text:"Do not seek revenge or bear a grudge against anyone among your people, but love your neighbor as yourself. I am the Lord.",ref:"Leviticus 19:18"},
 {text:"The Lord bless you and keep you; the Lord make his face shine on you and be gracious to you; the Lord turn his face toward you and give you peace.",ref:"Numbers 6:24–26"},
 {text:"God is not human, that he should lie, not a human being, that he should change his mind. Does he speak and then not act? Does he promise and not fulfill?",ref:"Numbers 23:19"},
 {text:"Hear, O Israel: The Lord our God, the Lord is one. Love the Lord your God with all your heart and with all your soul and with all your strength.",ref:"Deuteronomy 6:4–5"},
 {text:"Know therefore that the Lord your God is God; he is the faithful God, keeping his covenant of love to a thousand generations of those who love him and keep his commandments.",ref:"Deuteronomy 7:9"},
 {text:"Man does not live on bread alone but on every word that comes from the mouth of the Lord.",ref:"Deuteronomy 8:3"},
 {text:"Be strong and courageous. Do not be afraid or terrified because of them, for the Lord your God goes with you; he will never leave you nor forsake you.",ref:"Deuteronomy 31:6"},
 {text:"The Lord himself goes before you and will be with you; he will never leave you nor forsake you. Do not be afraid; do not be discouraged.",ref:"Deuteronomy 31:8"},
 {text:"Keep this Book of the Law always on your lips; meditate on it day and night, so that you may be careful to do everything written in it. Then you will be prosperous and successful.",ref:"Joshua 1:8"},
 {text:"But as for me and my household, we will serve the Lord.",ref:"Joshua 24:15"},
 {text:"Where you go I will go, and where you stay I will stay. Your people will be my people and your God my God.",ref:"Ruth 1:16"},
 {text:"People look at the outward appearance, but the Lord looks at the heart.",ref:"1 Samuel 16:7"},
 {text:"For the battle is the Lord's, and he will give all of you into our hands.",ref:"1 Samuel 17:47"},
 {text:"As for God, his way is perfect: The Lord's word is flawless; he shields all who take refuge in him.",ref:"2 Samuel 22:31"},
 {text:"Praise be to the Lord, who has given rest to his people Israel just as he promised. Not one word has failed of all the good promises he gave through his servant Moses.",ref:"1 Kings 8:56"},
 {text:"Blessed is the one who does not walk in step with the wicked... but whose delight is in the law of the Lord, and who meditates on his law day and night.",ref:"Psalm 1:1–2"},
 {text:"In peace I will lie down and sleep, for you alone, Lord, make me dwell in safety.",ref:"Psalm 4:8"},
 {text:"When I consider your heavens, the work of your fingers, the moon and the stars, which you have set in place, what is mankind that you are mindful of them, human beings that you care for them?",ref:"Psalm 8:3–4"},
 {text:"You make known to me the path of life; you will fill me with joy in your presence, with eternal pleasures at your right hand.",ref:"Psalm 16:11"},
 {text:"The Lord is my rock, my fortress and my deliverer; my God is my rock, in whom I take refuge, my shield and the horn of my salvation, my stronghold.",ref:"Psalm 18:2"},
 {text:"The heavens declare the glory of God; the skies proclaim the work of his hands.",ref:"Psalm 19:1"},
 {text:"May these words of my mouth and this meditation of my heart be pleasing in your sight, Lord, my Rock and my Redeemer.",ref:"Psalm 19:14"},
 {text:"Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.",ref:"Psalm 23:4"},
 {text:"Surely your goodness and love will follow me all the days of my life, and I will dwell in the house of the Lord forever.",ref:"Psalm 23:6"},
 {text:"The Lord is my light and my salvation — whom shall I fear? The Lord is the stronghold of my life — of whom shall I be afraid?",ref:"Psalm 27:1"},
 {text:"Wait for the Lord; be strong and take heart and wait for the Lord.",ref:"Psalm 27:14"},
 {text:"The Lord is my strength and my shield; my heart trusts in him, and he helps me. My heart leaps for joy, and with my song I praise him.",ref:"Psalm 28:7"},
 {text:"For his anger lasts only a moment, but his favor lasts a lifetime; weeping may stay for the night, but rejoicing comes in the morning.",ref:"Psalm 30:5"},
 {text:"Be strong and take heart, all you who hope in the Lord.",ref:"Psalm 31:24"},
 {text:"I will instruct you and teach you in the way you should go; I will counsel you with my loving eye on you.",ref:"Psalm 32:8"},
 {text:"Taste and see that the Lord is good; blessed is the one who takes refuge in him.",ref:"Psalm 34:8"},
 {text:"The Lord is close to the brokenhearted and saves those who are crushed in spirit.",ref:"Psalm 34:18"},
 {text:"Take delight in the Lord, and he will give you the desires of your heart.",ref:"Psalm 37:4"},
 {text:"Commit your way to the Lord; trust in him and he will do this.",ref:"Psalm 37:5"},
 {text:"I waited patiently for the Lord; he turned to me and heard my cry.",ref:"Psalm 40:1"},
 {text:"Why, my soul, are you downcast? Why so disturbed within me? Put your hope in God, for I will yet praise him, my Savior and my God.",ref:"Psalm 42:11"},
 {text:"God is our refuge and strength, an ever-present help in trouble.",ref:"Psalm 46:1"},
 {text:"Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth.",ref:"Psalm 46:10"},
 {text:"Create in me a pure heart, O God, and renew a steadfast spirit within me.",ref:"Psalm 51:10"},
 {text:"Cast your cares on the Lord and he will sustain you; he will never let the righteous be shaken.",ref:"Psalm 55:22"},
 {text:"Truly my soul finds rest in God; my salvation comes from him. Truly he is my rock and my salvation; he is my fortress, I will never be shaken.",ref:"Psalm 62:1–2"},
 {text:"Because your love is better than life, my lips will glorify you.",ref:"Psalm 63:3"},
 {text:"My flesh and my heart may fail, but God is the strength of my heart and my portion forever.",ref:"Psalm 73:26"},
 {text:"For the Lord God is a sun and shield; the Lord bestows favor and honor; no good thing does he withhold from those whose walk is blameless.",ref:"Psalm 84:11"},
 {text:"Teach us to number our days, that we may gain a heart of wisdom.",ref:"Psalm 90:12"},
 {text:"Whoever dwells in the shelter of the Most High will rest in the shadow of the Almighty. I will say of the Lord, “He is my refuge and my fortress, my God, in whom I trust.”",ref:"Psalm 91:1–2"},
 {text:"He will cover you with his feathers, and under his wings you will find refuge; his faithfulness will be your shield and rampart.",ref:"Psalm 91:4"},
 {text:"When anxiety was great within me, your consolation brought me joy.",ref:"Psalm 94:19"},
 {text:"Know that the Lord is God. It is he who made us, and we are his; we are his people, the sheep of his pasture.",ref:"Psalm 100:3"},
 {text:"Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name. For the Lord is good and his love endures forever; his faithfulness continues through all generations.",ref:"Psalm 100:4–5"},
 {text:"Praise the Lord, my soul, and forget not all his benefits — who forgives all your sins and heals all your diseases.",ref:"Psalm 103:2–3"},
 {text:"The Lord is compassionate and gracious, slow to anger, abounding in love.",ref:"Psalm 103:8"},
 {text:"Give praise to the Lord, proclaim his name; make known among the nations what he has done.",ref:"Psalm 105:1"},
 {text:"Give thanks to the Lord, for he is good; his love endures forever.",ref:"Psalm 107:1"},
 {text:"The Lord is with me; I will not be afraid. What can mere mortals do to me?",ref:"Psalm 118:6"},
 {text:"I have hidden your word in my heart that I might not sin against you.",ref:"Psalm 119:11"},
 {text:"Open my eyes that I may see wonderful things in your law.",ref:"Psalm 119:18"},
 {text:"You are my refuge and my shield; I have put my hope in your word.",ref:"Psalm 119:114"},
 {text:"I lift up my eyes to the mountains — where does my help come from? My help comes from the Lord, the Maker of heaven and earth.",ref:"Psalm 121:1–2"},
 {text:"The Lord will watch over your coming and going both now and forevermore.",ref:"Psalm 121:8"},
 {text:"Those who sow with tears will reap with songs of joy.",ref:"Psalm 126:5"},
 {text:"I wait for the Lord, my whole being waits, and in his word I put my hope.",ref:"Psalm 130:5"},
 {text:"For you created my inmost being; you knit me together in my mother's womb. I praise you because I am fearfully and wonderfully made.",ref:"Psalm 139:13–14"},
 {text:"Search me, God, and know my heart; test me and know my anxious thoughts. See if there is any offensive way in me, and lead me in the way everlasting.",ref:"Psalm 139:23–24"},
 {text:"Let the morning bring me word of your unfailing love, for I have put my trust in you. Show me the way I should go, for to you I entrust my life.",ref:"Psalm 143:8"},
 {text:"The Lord is near to all who call on him, to all who call on him in truth.",ref:"Psalm 145:18"},
 {text:"He heals the brokenhearted and binds up their wounds.",ref:"Psalm 147:3"},
 {text:"Let everything that has breath praise the Lord. Praise the Lord.",ref:"Psalm 150:6"},
 {text:"The fear of the Lord is the beginning of knowledge, but fools despise wisdom and instruction.",ref:"Proverbs 1:7"},
 {text:"For the Lord gives wisdom; from his mouth come knowledge and understanding.",ref:"Proverbs 2:6"},
 {text:"My son, do not despise the Lord's discipline, and do not resent his rebuke, because the Lord disciplines those he loves, as a father the son he delights in.",ref:"Proverbs 3:11–12"},
 {text:"Above all else, guard your heart, for everything you do flows from it.",ref:"Proverbs 4:23"},
 {text:"Hatred stirs up conflict, but love covers over all wrongs.",ref:"Proverbs 10:12"},
 {text:"A generous person will prosper; whoever refreshes others will be refreshed.",ref:"Proverbs 11:25"},
 {text:"Anxiety weighs down the heart, but a kind word cheers it up.",ref:"Proverbs 12:25"},
 {text:"A gentle answer turns away wrath, but a harsh word stirs up anger.",ref:"Proverbs 15:1"},
 {text:"Commit to the Lord whatever you do, and he will establish your plans.",ref:"Proverbs 16:3"},
 {text:"In their hearts humans plan their course, but the Lord establishes their steps.",ref:"Proverbs 16:9"},
 {text:"A friend loves at all times, and a brother is born for a time of adversity.",ref:"Proverbs 17:17"},
 {text:"The name of the Lord is a fortified tower; the righteous run to it and are safe.",ref:"Proverbs 18:10"},
 {text:"Many are the plans in a person's heart, but it is the Lord's purpose that prevails.",ref:"Proverbs 19:21"},
 {text:"Start children off on the way they should go, and even when they are old they will not turn from it.",ref:"Proverbs 22:6"},
 {text:"As iron sharpens iron, so one person sharpens another.",ref:"Proverbs 27:17"},
 {text:"There is a time for everything, and a season for every activity under the heavens.",ref:"Ecclesiastes 3:1"},
 {text:"He has made everything beautiful in its time. He has also set eternity in the human heart.",ref:"Ecclesiastes 3:11"},
 {text:"Two are better than one, because they have a good return for their labor: If either of them falls down, one can help the other up.",ref:"Ecclesiastes 4:9–10"},
 {text:"Fear God and keep his commandments, for this is the duty of all mankind.",ref:"Ecclesiastes 12:13"},
 {text:"My beloved is mine and I am his.",ref:"Song of Songs 2:16"},
 {text:"Then I heard the voice of the Lord saying, “Whom shall I send? And who will go for us?” And I said, “Here am I. Send me!”",ref:"Isaiah 6:8"},
 {text:"For to us a child is born, to us a son is given, and the government will be on his shoulders. And he will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.",ref:"Isaiah 9:6"},
 {text:"Surely God is my salvation; I will trust and not be afraid. The Lord, the Lord himself, is my strength and my defense; he has become my salvation.",ref:"Isaiah 12:2"},
 {text:"Lord, you are my God; I will exalt you and praise your name, for in perfect faithfulness you have done wonderful things, things planned long ago.",ref:"Isaiah 25:1"},
 {text:"You will keep in perfect peace those whose minds are steadfast, because they trust in you.",ref:"Isaiah 26:3"},
 {text:"In repentance and rest is your salvation, in quietness and trust is your strength.",ref:"Isaiah 30:15"},
 {text:"The Lord is the everlasting God, the Creator of the ends of the earth. He will not grow tired or weary, and his understanding no one can fathom.",ref:"Isaiah 40:28"},
 {text:"He gives strength to the weary and increases the power of the weak.",ref:"Isaiah 40:29"},
 {text:"But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",ref:"Isaiah 40:31"},
 {text:"For I am the Lord your God who takes hold of your right hand and says to you, Do not fear; I will help you.",ref:"Isaiah 41:13"},
 {text:"Do not fear, for I have redeemed you; I have summoned you by name; you are mine.",ref:"Isaiah 43:1"},
 {text:"When you pass through the waters, I will be with you; and when you pass through the rivers, they will not sweep over you. When you walk through the fire, you will not be burned.",ref:"Isaiah 43:2"},
 {text:"Forget the former things; do not dwell on the past. See, I am doing a new thing! Now it springs up; do you not perceive it? I am making a way in the wilderness and streams in the wasteland.",ref:"Isaiah 43:18–19"},
 {text:"Can a mother forget the baby at her breast and have no compassion on the child she has borne? Though she may forget, I will not forget you! See, I have engraved you on the palms of my hands.",ref:"Isaiah 49:15–16"},
 {text:"But he was pierced for our transgressions, he was crushed for our iniquities; the punishment that brought us peace was on him, and by his wounds we are healed.",ref:"Isaiah 53:5"},
 {text:"We all, like sheep, have gone astray, each of us has turned to our own way; and the Lord has laid on him the iniquity of us all.",ref:"Isaiah 53:6"},
 {text:"Though the mountains be shaken and the hills be removed, yet my unfailing love for you will not be shaken nor my covenant of peace be removed, says the Lord, who has compassion on you.",ref:"Isaiah 54:10"},
 {text:"Seek the Lord while he may be found; call on him while he is near.",ref:"Isaiah 55:6"},
 {text:"For my thoughts are not your thoughts, neither are your ways my ways, declares the Lord. As the heavens are higher than the earth, so are my ways higher than your ways and my thoughts than your thoughts.",ref:"Isaiah 55:8–9"},
 {text:"The Lord will guide you always; he will satisfy your needs in a sun-scorched land and will strengthen your frame. You will be like a well-watered garden, like a spring whose waters never fail.",ref:"Isaiah 58:11"},
 {text:"The Spirit of the Sovereign Lord is on me, because the Lord has anointed me to proclaim good news to the poor. He has sent me to bind up the brokenhearted, to proclaim freedom for the captives.",ref:"Isaiah 61:1"},
 {text:"Yet you, Lord, are our Father. We are the clay, you are the potter; we are all the work of your hand.",ref:"Isaiah 64:8"},
 {text:"Before I formed you in the womb I knew you, before you were born I set you apart.",ref:"Jeremiah 1:5"},
 {text:"But blessed is the one who trusts in the Lord, whose confidence is in him. They will be like a tree planted by the water that sends out its roots by the stream.",ref:"Jeremiah 17:7–8"},
 {text:"For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",ref:"Jeremiah 29:11"},
 {text:"You will seek me and find me when you seek me with all your heart.",ref:"Jeremiah 29:13"},
 {text:"I have loved you with an everlasting love; I have drawn you with unfailing kindness.",ref:"Jeremiah 31:3"},
 {text:"The days are coming, declares the Lord, when I will make a new covenant with the people of Israel and with the people of Judah.",ref:"Jeremiah 31:31"},
 {text:"I am the Lord, the God of all mankind. Is anything too hard for me?",ref:"Jeremiah 32:27"},
 {text:"Call to me and I will answer you and tell you great and unsearchable things you do not know.",ref:"Jeremiah 33:3"},
 {text:"I say to myself, “The Lord is my portion; therefore I will wait for him.”",ref:"Lamentations 3:24"},
 {text:"I will give you a new heart and put a new spirit in you; I will remove from you your heart of stone and give you a heart of flesh.",ref:"Ezekiel 36:26"},
 {text:"Praise be to the name of God for ever and ever; wisdom and power are his.",ref:"Daniel 2:20"},
 {text:"There before me was one like a son of man, coming with the clouds of heaven... He was given authority, glory and sovereign power; all nations and peoples of every language worshiped him.",ref:"Daniel 7:13–14"},
 {text:"For I desire mercy, not sacrifice, and acknowledgment of God rather than burnt offerings.",ref:"Hosea 6:6"},
 {text:"Rend your heart and not your garments. Return to the Lord your God, for he is gracious and compassionate, slow to anger and abounding in love.",ref:"Joel 2:13"},
 {text:"But let justice roll on like a river, righteousness like a never-failing stream!",ref:"Amos 5:24"},
 {text:"Salvation comes from the Lord.",ref:"Jonah 2:9"},
 {text:"But you, Bethlehem Ephrathah, though you are small among the clans of Judah, out of you will come for me one who will be ruler over Israel, whose origins are from of old, from ancient times.",ref:"Micah 5:2"},
 {text:"He has shown you, O mortal, what is good. And what does the Lord require of you? To act justly and to love mercy and to walk humbly with your God.",ref:"Micah 6:8"},
 {text:"The Lord is good, a refuge in times of trouble. He cares for those who trust in him.",ref:"Nahum 1:7"},
 {text:"The Sovereign Lord is my strength; he makes my feet like the feet of a deer, he enables me to tread on the heights.",ref:"Habakkuk 3:19"},
 {text:"The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing.",ref:"Zephaniah 3:17"},
 {text:"Not by might nor by power, but by my Spirit, says the Lord Almighty.",ref:"Zechariah 4:6"},
 {text:"See, your king comes to you, righteous and victorious, lowly and riding on a donkey, on a colt, the foal of a donkey.",ref:"Zechariah 9:9"},
 {text:"Bring the whole tithe into the storehouse... Test me in this, says the Lord Almighty, and see if I will not throw open the floodgates of heaven and pour out so much blessing that there will not be room enough to store it.",ref:"Malachi 3:10"},
 {text:"The virgin will conceive and give birth to a son, and they will call him Immanuel — which means “God with us.”",ref:"Matthew 1:23"},
 {text:"And a voice from heaven said, “This is my Son, whom I love; with him I am well pleased.”",ref:"Matthew 3:17"},
 {text:"Man shall not live on bread alone, but on every word that comes from the mouth of God.",ref:"Matthew 4:4"},
 {text:"Come, follow me, and I will send you out to fish for people.",ref:"Matthew 4:19"},
 {text:"Blessed are the poor in spirit, for theirs is the kingdom of heaven.",ref:"Matthew 5:3"},
 {text:"Blessed are those who mourn, for they will be comforted.",ref:"Matthew 5:4"},
 {text:"Blessed are those who hunger and thirst for righteousness, for they will be filled.",ref:"Matthew 5:6"},
 {text:"Blessed are the merciful, for they will be shown mercy.",ref:"Matthew 5:7"},
 {text:"Blessed are the pure in heart, for they will see God.",ref:"Matthew 5:8"},
 {text:"Blessed are the peacemakers, for they will be called children of God.",ref:"Matthew 5:9"},
 {text:"You are the light of the world. A town built on a hill cannot be hidden.",ref:"Matthew 5:14"},
 {text:"Let your light shine before others, that they may see your good deeds and glorify your Father in heaven.",ref:"Matthew 5:16"},
 {text:"Love your enemies and pray for those who persecute you.",ref:"Matthew 5:44"},
 {text:"Our Father in heaven, hallowed be your name, your kingdom come, your will be done, on earth as it is in heaven.",ref:"Matthew 6:9–10"},
 {text:"Give us today our daily bread. And forgive us our debts, as we also have forgiven our debtors.",ref:"Matthew 6:11–12"},
 {text:"For where your treasure is, there your heart will be also.",ref:"Matthew 6:21"},
 {text:"Look at the birds of the air; they do not sow or reap or store away in barns, and yet your heavenly Father feeds them. Are you not much more valuable than they?",ref:"Matthew 6:26"},
 {text:"But seek first his kingdom and his righteousness, and all these things will be given to you as well.",ref:"Matthew 6:33"},
 {text:"Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.",ref:"Matthew 6:34"},
 {text:"Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.",ref:"Matthew 7:7"},
 {text:"So in everything, do to others what you would have them do to you, for this sums up the Law and the Prophets.",ref:"Matthew 7:12"},
 {text:"The harvest is plentiful but the workers are few. Ask the Lord of the harvest, therefore, to send out workers into his harvest field.",ref:"Matthew 9:37–38"},
 {text:"Are not two sparrows sold for a penny? Yet not one of them will fall to the ground outside your Father's care. And even the very hairs of your head are all numbered. So don't be afraid; you are worth more than many sparrows.",ref:"Matthew 10:29–31"},
 {text:"Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls. For my yoke is easy and my burden is light.",ref:"Matthew 11:29–30"},
 {text:"Whoever wants to be my disciple must deny themselves and take up their cross and follow me.",ref:"Matthew 16:24"},
 {text:"If you have faith as small as a mustard seed, you can say to this mountain, “Move from here to there,” and it will move. Nothing will be impossible for you.",ref:"Matthew 17:20"},
 {text:"For where two or three gather in my name, there am I with them.",ref:"Matthew 18:20"},
 {text:"With man this is impossible, but with God all things are possible.",ref:"Matthew 19:26"},
 {text:"Just as the Son of Man did not come to be served, but to serve, and to give his life as a ransom for many.",ref:"Matthew 20:28"},
 {text:"Love the Lord your God with all your heart and with all your soul and with all your mind. This is the first and greatest commandment. And the second is like it: Love your neighbor as yourself.",ref:"Matthew 22:37–39"},
 {text:"Truly I tell you, whatever you did for one of the least of these brothers and sisters of mine, you did for me.",ref:"Matthew 25:40"},
 {text:"Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit, and teaching them to obey everything I have commanded you. And surely I am with you always, to the very end of the age.",ref:"Matthew 28:19–20"},
 {text:"The time has come. The kingdom of God has come near. Repent and believe the good news!",ref:"Mark 1:15"},
 {text:"Everything is possible for one who believes.",ref:"Mark 9:23"},
 {text:"Love the Lord your God with all your heart and with all your soul and with all your mind and with all your strength. The second is this: Love your neighbor as yourself. There is no commandment greater than these.",ref:"Mark 12:30–31"},
 {text:"Therefore I tell you, whatever you ask for in prayer, believe that you have received it, and it will be yours.",ref:"Mark 11:24"},
 {text:"For no word from God will ever fail.",ref:"Luke 1:37"},
 {text:"My soul glorifies the Lord and my spirit rejoices in God my Savior.",ref:"Luke 1:46–47"},
 {text:"I bring you good news that will cause great joy for all the people. Today in the town of David a Savior has been born to you; he is the Messiah, the Lord.",ref:"Luke 2:10–11"},
 {text:"Glory to God in the highest heaven, and on earth peace to those on whom his favor rests.",ref:"Luke 2:14"},
 {text:"Give, and it will be given to you. A good measure, pressed down, shaken together and running over, will be poured into your lap.",ref:"Luke 6:38"},
 {text:"Martha, Martha, you are worried and upset about many things, but few things are needed — or indeed only one. Mary has chosen what is better, and it will not be taken away from her.",ref:"Luke 10:41–42"},
 {text:"Do not be afraid, little flock, for your Father has been pleased to give you the kingdom.",ref:"Luke 12:32"},
 {text:"There will be more rejoicing in heaven over one sinner who repents than over ninety-nine righteous persons who do not need to repent.",ref:"Luke 15:7"},
 {text:"But while he was still a long way off, his father saw him and was filled with compassion for him; he ran to his son, threw his arms around him and kissed him.",ref:"Luke 15:20"},
 {text:"God, have mercy on me, a sinner.",ref:"Luke 18:13"},
 {text:"For the Son of Man came to seek and to save the lost.",ref:"Luke 19:10"},
 {text:"Father, forgive them, for they do not know what they are doing.",ref:"Luke 23:34"},
 {text:"He is not here; he has risen!",ref:"Luke 24:6"},
 {text:"In the beginning was the Word, and the Word was with God, and the Word was God.",ref:"John 1:1"},
 {text:"The Word became flesh and made his dwelling among us. We have seen his glory, the glory of the one and only Son, who came from the Father, full of grace and truth.",ref:"John 1:14"},
 {text:"Look, the Lamb of God, who takes away the sin of the world!",ref:"John 1:29"},
 {text:"For God did not send his Son into the world to condemn the world, but to save the world through him.",ref:"John 3:17"},
 {text:"God is spirit, and his worshipers must worship in the Spirit and in truth.",ref:"John 4:24"},
 {text:"Very truly I tell you, whoever hears my word and believes him who sent me has eternal life and will not be judged but has crossed over from death to life.",ref:"John 5:24"},
 {text:"I am the bread of life. Whoever comes to me will never go hungry, and whoever believes in me will never be thirsty.",ref:"John 6:35"},
 {text:"Lord, to whom shall we go? You have the words of eternal life.",ref:"John 6:68"},
 {text:"Let anyone who is thirsty come to me and drink. Whoever believes in me, as Scripture has said, rivers of living water will flow from within them.",ref:"John 7:37–38"},
 {text:"I am the light of the world. Whoever follows me will never walk in darkness, but will have the light of life.",ref:"John 8:12"},
 {text:"Then you will know the truth, and the truth will set you free.",ref:"John 8:32"},
 {text:"The thief comes only to steal and kill and destroy; I have come that they may have life, and have it to the full.",ref:"John 10:10"},
 {text:"I am the good shepherd. The good shepherd lays down his life for the sheep.",ref:"John 10:11"},
 {text:"My sheep listen to my voice; I know them, and they follow me. I give them eternal life, and they shall never perish; no one will snatch them out of my hand.",ref:"John 10:27–28"},
 {text:"I am the resurrection and the life. The one who believes in me will live, even though they die; and whoever lives by believing in me will never die.",ref:"John 11:25–26"},
 {text:"A new command I give you: Love one another. As I have loved you, so you must love one another.",ref:"John 13:34"},
 {text:"By this everyone will know that you are my disciples, if you love one another.",ref:"John 13:35"},
 {text:"Do not let your hearts be troubled. You believe in God; believe also in me.",ref:"John 14:1"},
 {text:"I am the way and the truth and the life. No one comes to the Father except through me.",ref:"John 14:6"},
 {text:"If you love me, keep my commands.",ref:"John 14:15"},
 {text:"I am the vine; you are the branches. If you remain in me and I in you, you will bear much fruit; apart from me you can do nothing.",ref:"John 15:5"},
 {text:"As the Father has loved me, so have I loved you. Now remain in my love.",ref:"John 15:9"},
 {text:"Greater love has no one than this: to lay down one's life for one's friends.",ref:"John 15:13"},
 {text:"I have told you these things, so that in me you may have peace. In this world you will have trouble. But take heart! I have overcome the world.",ref:"John 16:33"},
 {text:"Now this is eternal life: that they know you, the only true God, and Jesus Christ, whom you have sent.",ref:"John 17:3"},
 {text:"Because you have seen me, you have believed; blessed are those who have not seen and yet have believed.",ref:"John 20:29"},
 {text:"But you will receive power when the Holy Spirit comes on you; and you will be my witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth.",ref:"Acts 1:8"},
 {text:"Repent and be baptized, every one of you, in the name of Jesus Christ for the forgiveness of your sins. And you will receive the gift of the Holy Spirit.",ref:"Acts 2:38"},
 {text:"They devoted themselves to the apostles' teaching and to fellowship, to the breaking of bread and to prayer.",ref:"Acts 2:42"},
 {text:"Repent, then, and turn to God, so that your sins may be wiped out, that times of refreshing may come from the Lord.",ref:"Acts 3:19"},
 {text:"Salvation is found in no one else, for there is no other name under heaven given to mankind by which we must be saved.",ref:"Acts 4:12"},
 {text:"Believe in the Lord Jesus, and you will be saved — you and your household.",ref:"Acts 16:31"},
 {text:"For in him we live and move and have our being. As some of your own poets have said, “We are his offspring.”",ref:"Acts 17:28"},
 {text:"It is more blessed to give than to receive.",ref:"Acts 20:35"},
 {text:"For I am not ashamed of the gospel, because it is the power of God that brings salvation to everyone who believes.",ref:"Romans 1:16"},
 {text:"For all have sinned and fall short of the glory of God.",ref:"Romans 3:23"},
 {text:"Therefore, since we have been justified through faith, we have peace with God through our Lord Jesus Christ.",ref:"Romans 5:1"},
 {text:"But God demonstrates his own love for us in this: While we were still sinners, Christ died for us.",ref:"Romans 5:8"},
 {text:"For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.",ref:"Romans 6:23"},
 {text:"Therefore, there is now no condemnation for those who are in Christ Jesus.",ref:"Romans 8:1"},
 {text:"And if the Spirit of him who raised Jesus from the dead is living in you, he who raised Christ from the dead will also give life to your mortal bodies because of his Spirit who lives in you.",ref:"Romans 8:11"},
 {text:"I consider that our present sufferings are not worth comparing with the glory that will be revealed in us.",ref:"Romans 8:18"},
 {text:"The Spirit helps us in our weakness. We do not know what we ought to pray for, but the Spirit himself intercedes for us through wordless groans.",ref:"Romans 8:26"},
 {text:"And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",ref:"Romans 8:28"},
 {text:"If God is for us, who can be against us?",ref:"Romans 8:31"},
 {text:"For I am convinced that neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God that is in Christ Jesus our Lord.",ref:"Romans 8:38–39"},
 {text:"If you declare with your mouth, “Jesus is Lord,” and believe in your heart that God raised him from the dead, you will be saved.",ref:"Romans 10:9"},
 {text:"Everyone who calls on the name of the Lord will be saved.",ref:"Romans 10:13"},
 {text:"Therefore, I urge you, brothers and sisters, in view of God's mercy, to offer your bodies as a living sacrifice, holy and pleasing to God — this is your true and proper worship.",ref:"Romans 12:1"},
 {text:"Do not conform to the pattern of this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what God's will is — his good, pleasing and perfect will.",ref:"Romans 12:2"},
 {text:"Be devoted to one another in love. Honor one another above yourselves.",ref:"Romans 12:10"},
 {text:"Be joyful in hope, patient in affliction, faithful in prayer.",ref:"Romans 12:12"},
 {text:"If it is possible, as far as it depends on you, live at peace with everyone.",ref:"Romans 12:18"},
 {text:"Do not be overcome by evil, but overcome evil with good.",ref:"Romans 12:21"},
 {text:"Love does no harm to a neighbor. Therefore love is the fulfillment of the law.",ref:"Romans 13:10"},
 {text:"May the God who gives endurance and encouragement give you the same attitude of mind toward each other that Christ Jesus had, so that with one mind and one voice you may glorify the God and Father of our Lord Jesus Christ.",ref:"Romans 15:5–6"},
 {text:"Accept one another, then, just as Christ accepted you, in order to bring praise to God.",ref:"Romans 15:7"},
 {text:"No eye has seen, no ear has heard, and no human mind has conceived the things God has prepared for those who love him.",ref:"1 Corinthians 2:9"},
 {text:"Don't you know that you yourselves are God's temple and that God's Spirit dwells in your midst?",ref:"1 Corinthians 3:16"},
 {text:"Do you not know that your bodies are temples of the Holy Spirit, who is in you, whom you have received from God? You are not your own; you were bought at a price. Therefore honor God with your bodies.",ref:"1 Corinthians 6:19–20"},
 {text:"No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear. But when you are tempted, he will also provide a way out so that you can endure it.",ref:"1 Corinthians 10:13"},
 {text:"So whether you eat or drink or whatever you do, do it all for the glory of God.",ref:"1 Corinthians 10:31"},
 {text:"Now you are the body of Christ, and each one of you is a part of it.",ref:"1 Corinthians 12:27"},
 {text:"It always protects, always trusts, always hopes, always perseveres.",ref:"1 Corinthians 13:7"},
 {text:"Love never fails.",ref:"1 Corinthians 13:8"},
 {text:"Christ died for our sins according to the Scriptures, that he was buried, that he was raised on the third day according to the Scriptures.",ref:"1 Corinthians 15:3–4"},
 {text:"But Christ has indeed been raised from the dead, the firstfruits of those who have fallen asleep.",ref:"1 Corinthians 15:20"},
 {text:"Therefore, my dear brothers and sisters, stand firm. Let nothing move you. Always give yourselves fully to the work of the Lord, because you know that your labor in the Lord is not in vain.",ref:"1 Corinthians 15:58"},
 {text:"Do everything in love.",ref:"1 Corinthians 16:14"},
 {text:"Praise be to the God and Father of our Lord Jesus Christ, the Father of compassion and the God of all comfort, who comforts us in all our troubles, so that we can comfort those in any trouble with the comfort we ourselves receive from God.",ref:"2 Corinthians 1:3–4"},
 {text:"Though outwardly we are wasting away, yet inwardly we are being renewed day by day. For our light and momentary troubles are achieving for us an eternal glory that far outweighs them all.",ref:"2 Corinthians 4:16–17"},
 {text:"So we fix our eyes not on what is seen, but on what is unseen, since what is seen is temporary, but what is unseen is eternal.",ref:"2 Corinthians 4:18"},
 {text:"For we live by faith, not by sight.",ref:"2 Corinthians 5:7"},
 {text:"Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!",ref:"2 Corinthians 5:17"},
 {text:"God made him who had no sin to be sin for us, so that in him we might become the righteousness of God.",ref:"2 Corinthians 5:21"},
 {text:"Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.",ref:"2 Corinthians 9:7"},
 {text:"My grace is sufficient for you, for my power is made perfect in weakness.",ref:"2 Corinthians 12:9"},
 {text:"I have been crucified with Christ and I no longer live, but Christ lives in me. The life I now live in the body, I live by faith in the Son of God, who loved me and gave himself for me.",ref:"Galatians 2:20"},
 {text:"There is neither Jew nor Gentile, neither slave nor free, nor is there male and female, for you are all one in Christ Jesus.",ref:"Galatians 3:28"},
 {text:"You, my brothers and sisters, were called to be free. But do not use your freedom to indulge the flesh; rather, serve one another humbly in love.",ref:"Galatians 5:13"},
 {text:"But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control.",ref:"Galatians 5:22–23"},
 {text:"Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.",ref:"Galatians 6:9"},
 {text:"In him we have redemption through his blood, the forgiveness of sins, in accordance with the riches of God's grace.",ref:"Ephesians 1:7"},
 {text:"For it is by grace you have been saved, through faith — and this is not from yourselves, it is the gift of God — not by works, so that no one can boast.",ref:"Ephesians 2:8–9"},
 {text:"For we are God's handiwork, created in Christ Jesus to do good works, which God prepared in advance for us to do.",ref:"Ephesians 2:10"},
 {text:"Now to him who is able to do immeasurably more than all we ask or imagine, according to his power that is at work within us.",ref:"Ephesians 3:20"},
 {text:"Be completely humble and gentle; be patient, bearing with one another in love.",ref:"Ephesians 4:2"},
 {text:"Be kind and compassionate to one another, forgiving each other, just as in Christ God forgave you.",ref:"Ephesians 4:32"},
 {text:"Follow God's example, therefore, as dearly loved children and walk in the way of love, just as Christ loved us and gave himself up for us.",ref:"Ephesians 5:1–2"},
 {text:"Finally, be strong in the Lord and in his mighty power. Put on the full armor of God, so that you can take your stand against the devil's schemes.",ref:"Ephesians 6:10–11"},
 {text:"He who began a good work in you will carry it on to completion until the day of Christ Jesus.",ref:"Philippians 1:6"},
 {text:"For to me, to live is Christ and to die is gain.",ref:"Philippians 1:21"},
 {text:"Do nothing out of selfish ambition or vain conceit. Rather, in humility value others above yourselves, not looking to your own interests but each of you to the interests of the others.",ref:"Philippians 2:3–4"},
 {text:"Therefore God exalted him to the highest place and gave him the name that is above every name, that at the name of Jesus every knee should bow... and every tongue acknowledge that Jesus Christ is Lord, to the glory of God the Father.",ref:"Philippians 2:9–11"},
 {text:"Forgetting what is behind and straining toward what is ahead, I press on toward the goal to win the prize for which God has called me heavenward in Christ Jesus.",ref:"Philippians 3:13–14"},
 {text:"Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",ref:"Philippians 4:6–7"},
 {text:"Whatever is true, whatever is noble, whatever is right, whatever is pure, whatever is lovely, whatever is admirable — if anything is excellent or praiseworthy — think about these things.",ref:"Philippians 4:8"},
 {text:"I have learned to be content whatever the circumstances. I know what it is to be in need, and I know what it is to have plenty. I have learned the secret of being content in any and every situation.",ref:"Philippians 4:11–12"},
 {text:"And my God will meet all your needs according to the riches of his glory in Christ Jesus.",ref:"Philippians 4:19"},
 {text:"For in him all things were created: things in heaven and on earth, visible and invisible... all things have been created through him and for him. He is before all things, and in him all things hold together.",ref:"Colossians 1:16–17"},
 {text:"Therefore, as God's chosen people, holy and dearly loved, clothe yourselves with compassion, kindness, humility, gentleness and patience.",ref:"Colossians 3:12"},
 {text:"Bear with each other and forgive one another if any of you has a grievance against someone. Forgive as the Lord forgave you.",ref:"Colossians 3:13"},
 {text:"Let the message of Christ dwell among you richly as you teach and admonish one another with all wisdom through psalms, hymns, and songs from the Spirit, singing to God with gratitude in your hearts.",ref:"Colossians 3:16"},
 {text:"And whatever you do, whether in word or deed, do it all in the name of the Lord Jesus, giving thanks to God the Father through him.",ref:"Colossians 3:17"},
 {text:"Whatever you do, work at it with all your heart, as working for the Lord, not for human masters.",ref:"Colossians 3:23"},
 {text:"May God himself, the God of peace, sanctify you through and through. May your whole spirit, soul and body be kept blameless at the coming of our Lord Jesus Christ. The one who calls you is faithful, and he will do it.",ref:"1 Thessalonians 5:23–24"},
 {text:"Rejoice always, pray continually.",ref:"1 Thessalonians 5:16–17"},
 {text:"But the Lord is faithful, and he will strengthen you and protect you from the evil one.",ref:"2 Thessalonians 3:3"},
 {text:"Set an example for the believers in speech, in conduct, in love, in faith and in purity.",ref:"1 Timothy 4:12"},
 {text:"For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline.",ref:"2 Timothy 1:7"},
 {text:"Do your best to present yourself to God as one approved, a worker who does not need to be ashamed and who correctly handles the word of truth.",ref:"2 Timothy 2:15"},
 {text:"All Scripture is God-breathed and is useful for teaching, rebuking, correcting and training in righteousness, so that the servant of God may be thoroughly equipped for every good work.",ref:"2 Timothy 3:16–17"},
 {text:"I have fought the good fight, I have finished the race, I have kept the faith.",ref:"2 Timothy 4:7"},
 {text:"For the grace of God has appeared that offers salvation to all people.",ref:"Titus 2:11"},
 {text:"He saved us, not because of righteous things we had done, but because of his mercy. He saved us through the washing of rebirth and renewal by the Holy Spirit.",ref:"Titus 3:5"},
 {text:"For the word of God is alive and active. Sharper than any double-edged sword, it penetrates even to dividing soul and spirit, joints and marrow; it judges the thoughts and attitudes of the heart.",ref:"Hebrews 4:12"},
 {text:"For we do not have a high priest who is unable to empathize with our weaknesses, but we have one who has been tempted in every way, just as we are — yet he did not sin. Let us then approach God's throne of grace with confidence, so that we may receive mercy and find grace to help us in our time of need.",ref:"Hebrews 4:15–16"},
 {text:"We have this hope as an anchor for the soul, firm and secure.",ref:"Hebrews 6:19"},
 {text:"Let us hold unswervingly to the hope we profess, for he who promised is faithful.",ref:"Hebrews 10:23"},
 {text:"Now faith is confidence in what we hope for and assurance about what we do not see.",ref:"Hebrews 11:1"},
 {text:"And without faith it is impossible to please God, because anyone who comes to him must believe that he exists and that he rewards those who earnestly seek him.",ref:"Hebrews 11:6"},
 {text:"Fixing our eyes on Jesus, the pioneer and perfecter of faith. For the joy set before him he endured the cross, scorning its shame, and sat down at the right hand of the throne of God.",ref:"Hebrews 12:2"},
 {text:"Never will I leave you; never will I forsake you.",ref:"Hebrews 13:5"},
 {text:"Jesus Christ is the same yesterday and today and forever.",ref:"Hebrews 13:8"},
 {text:"Consider it pure joy, my brothers and sisters, whenever you face trials of many kinds, because you know that the testing of your faith produces perseverance.",ref:"James 1:2–3"},
 {text:"If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.",ref:"James 1:5"},
 {text:"Every good and perfect gift is from above, coming down from the Father of the heavenly lights, who does not change like shifting shadows.",ref:"James 1:17"},
 {text:"Everyone should be quick to listen, slow to speak and slow to become angry.",ref:"James 1:19"},
 {text:"Faith by itself, if it is not accompanied by action, is dead.",ref:"James 2:17"},
 {text:"Submit yourselves, then, to God. Resist the devil, and he will flee from you.",ref:"James 4:7"},
 {text:"Come near to God and he will come near to you.",ref:"James 4:8"},
 {text:"The prayer of a righteous person is powerful and effective.",ref:"James 5:16"},
 {text:"Praise be to the God and Father of our Lord Jesus Christ! In his great mercy he has given us new birth into a living hope through the resurrection of Jesus Christ from the dead.",ref:"1 Peter 1:3"},
 {text:"But in your hearts revere Christ as Lord. Always be prepared to give an answer to everyone who asks you to give the reason for the hope that you have. But do this with gentleness and respect.",ref:"1 Peter 3:15"},
 {text:"Be alert and of sober mind. Your enemy the devil prowls around like a roaring lion looking for someone to devour.",ref:"1 Peter 5:8"},
 {text:"Cast all your anxiety on him because he cares for you.",ref:"1 Peter 5:7"},
 {text:"For prophecy never had its origin in the human will, but prophets, though human, spoke from God as they were carried along by the Holy Spirit.",ref:"2 Peter 1:21"},
 {text:"The Lord is not slow in keeping his promise, as some understand slowness. Instead he is patient with you, not wanting anyone to perish, but everyone to come to repentance.",ref:"2 Peter 3:9"},
 {text:"If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.",ref:"1 John 1:9"},
 {text:"See what great love the Father has lavished on us, that we should be called children of God! And that is what we are!",ref:"1 John 3:1"},
 {text:"This is how we know what love is: Jesus Christ laid down his life for us. And we ought to lay down our lives for our brothers and sisters.",ref:"1 John 3:16"},
 {text:"Dear children, let us not love with words or speech but with actions and in truth.",ref:"1 John 3:18"},
 {text:"Dear friends, let us love one another, for love comes from God. Everyone who loves has been born of God and knows God.",ref:"1 John 4:7"},
 {text:"Whoever does not love does not know God, because God is love.",ref:"1 John 4:8"},
 {text:"There is no fear in love. But perfect love drives out fear, because fear has to do with punishment.",ref:"1 John 4:18"},
 {text:"We love because he first loved us.",ref:"1 John 4:19"},
 {text:"This is the confidence we have in approaching God: that if we ask anything according to his will, he hears us.",ref:"1 John 5:14"},
 {text:"To him who is able to keep you from stumbling and to present you before his glorious presence without fault and with great joy — to the only God our Savior be glory, majesty, power and authority, through Jesus Christ our Lord.",ref:"Jude 24–25"},
 {text:"I am the Alpha and the Omega, says the Lord God, who is, and who was, and who is to come, the Almighty.",ref:"Revelation 1:8"},
 {text:"Here I am! I stand at the door and knock. If anyone hears my voice and opens the door, I will come in and eat with that person, and they with me.",ref:"Revelation 3:20"},
 {text:"For the Lamb at the center of the throne will be their shepherd; he will lead them to springs of living water. And God will wipe away every tear from their eyes.",ref:"Revelation 7:17"},
 {text:"He will wipe every tear from their eyes. There will be no more death or mourning or crying or pain, for the old order of things has passed away.",ref:"Revelation 21:4"},
 {text:"I am making everything new! Write this down, for these words are trustworthy and true.",ref:"Revelation 21:5"},
 {text:"Look, I am coming soon! My reward is with me, and I will give to each person according to what they have done. I am the Alpha and the Omega, the First and the Last, the Beginning and the End.",ref:"Revelation 22:12–13"},
 {text:"The Spirit and the bride say, “Come!” And let the one who hears say, “Come!” Let the one who is thirsty come; and let the one who wishes take the free gift of the water of life.",ref:"Revelation 22:17"},
 {text:"Yes, I am coming soon. Amen. Come, Lord Jesus.",ref:"Revelation 22:20"},
 {text:"The grace of the Lord Jesus be with God's people. Amen.",ref:"Revelation 22:21"}
]);
var teachings=[
 {quote:"“Blessed are the poor in spirit, for theirs is the kingdom of heaven.\nBlessed are those who mourn, for they will be comforted.\nBlessed are the meek, for they will inherit the earth.\nBlessed are those who hunger and thirst for righteousness, for they will be filled.\nBlessed are the merciful, for they will be shown mercy.\nBlessed are the pure in heart, for they will see God.\nBlessed are the peacemakers, for they will be called children of God.\nBlessed are those who are persecuted because of righteousness, for theirs is the kingdom of heaven.\nBlessed are you when people insult you, persecute you and falsely say all kinds of evil against you because of me. Rejoice and be glad, because great is your reward in heaven, for in the same way they persecuted the prophets who were before you.”",ref:"Matthew 5:3–12 — Sermon on the Mount",body:"<strong>Jesus begins His most famous sermon by blessing people the world overlooks</strong> — the humble, the grieving, the gentle, the merciful, the peacemakers, even the persecuted. The Beatitudes turn our values upside down: in God's kingdom, blessing is not first about wealth or status, but about a heart open to God.",apply:"<strong>Living it:</strong> Start today by naming one Beatitude you need most. If you are mourning, hear Jesus call you blessed — not forgotten. If you are meek, trust that gentleness is strength under God's control."},
 {quote:"“'Love the Lord your God with all your heart and with all your soul and with all your mind.' This is the first and greatest commandment. And the second is like it: 'Love your neighbour as yourself.'”",ref:"Matthew 22:37–39",body:"<strong>When asked what matters most, Jesus sums up the whole Law in two loves</strong> — love for God and love for neighbour. Christianity is never only private belief; it always moves outward into care for people.",apply:"<strong>Living it:</strong> Who is your 'neighbour' today in the most practical sense — a family member, a co-worker, someone who is hard to love? Do one concrete, kind thing for them without expecting anything back."},
 {quote:"“A man was going down from Jerusalem to Jericho, when he was attacked by robbers… But a Samaritan, as he travelled, came where the man was; and when he saw him, he took pity on him.”",ref:"Luke 10:30, 33 — Parable of the Good Samaritan",body:"<strong>Jesus tells this story to answer 'Who is my neighbour?'</strong> The hero is not the religious passer-by, but the outsider who stops, binds wounds, and pays the cost. Neighbour-love crosses boundaries and gets involved.",apply:"<strong>Living it:</strong> Don't walk past need today if you can help — a lift, a meal, a phone call, a few unhurried minutes. Mercy is love that stops."},
 {quote:"“Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls.”",ref:"Matthew 11:28–29",body:"<strong>This is one of Jesus' most tender invitations.</strong> He does not say 'try harder' to the weary — He says 'come to me.' Rest is not found in having no burdens, but in carrying them with Him, learning His gentleness.",apply:"<strong>Living it:</strong> Name your heaviest burden out loud to Jesus in prayer. Picture handing it to Him, not just worrying about it near Him. Then take one small step He shows you — and leave the rest with Him tonight."},
 {quote:"“For if you forgive other people when they sin against you, your heavenly Father will also forgive you.” — and He taught us to pray, 'Forgive us our debts, as we also have forgiven our debtors.'",ref:"Matthew 6:14; 6:12",body:"<strong>Jesus links receiving forgiveness and giving it.</strong> Forgiveness in His teaching is not pretending it didn't hurt — it is releasing the debt to God instead of carrying revenge or bitterness ourselves. It is hard, and it is freeing.",apply:"<strong>Living it:</strong> Is there a name that still tightens your chest? Start not with a feeling, but with a prayer: 'Lord, I release them to You. Help my heart catch up.' Repeat it as often as you need to."}
];
// The thirteen well-known prayers and the Quiet Prayer prompts live in
// the Prayers page itself (prayers.html), written into its HTML.

// Date handling
var now=new Date();
var niceDate=now.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'});
document.getElementById('heroDate').textContent=niceDate;
document.getElementById('votdDate').textContent=niceDate;
// Daily devotions — rotates by day of year, the same way the Verse of the Day does,
// except Christmas Eve and Christmas Day, which are pinned (see the Christmas
// pin beside renderDevotion below).
// Body paragraphs may contain {0}, {1}… placeholders, replaced with tappable verse
// references from inlineRefs so they use the same pop-up / BibleGateway behaviour.
var devotions=[
 {title:"The Shepherd Who Stays Close",passage:"Psalm 23:1–4",scriptureRef:"Psalm 23:1–3",scripture:"The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul.",
  body:["<strong>David does not say the Lord is <em>a</em> shepherd — he says <em>my</em> shepherd.</strong> That small word changes everything. Faith, for David, is not only believing God exists. It is trusting that God knows him, leads him, and stays close to him personally.",
  "Notice what the Shepherd does: He makes us lie down. He leads us beside quiet waters. He refreshes the soul. God does not only rescue us in the valley — He restores us in the ordinary, tired places of life. If you feel worn down today, you do not need to strive your way back to God. The Shepherd is already near.",
  "Even in {0} — <em>“Even though I walk through the darkest valley, I will fear no evil, for you are with me”</em> — the promise is not that we avoid every valley. The promise is that we never walk through one alone."],
  inlineRefs:[{ref:"Psalm 23:4",tip:"Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me."}],
  reflect:"Where do you most need to be led beside “quiet waters” right now? Name that place honestly in prayer, and thank God that He is with you there — not only when you come out of it.",
  prayer:"Lord, You are my Shepherd. Quiet my anxious thoughts, lead me where You know I need to go, and refresh my soul today. I trust Your rod and Your staff — Your guidance and Your protection. Amen."},
 {title:"Be Still, and Know",passage:"Psalm 46:10",scriptureRef:"Psalm 46:10",scripture:"Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth.",
  body:["<strong>God does not say, “Try harder, and know that I am God.” He says, “Be still.”</strong> Stillness comes first. Before we understand, before anything is fixed, God invites us to stop striving and remember who He is — and who we are not.",
  "Psalm 46 was written for people in turmoil — nations raging, mountains falling into the sea. Into that noise God speaks a quiet command. Being still is not doing nothing; it is trusting Someone. It is loosening our grip on the things we cannot control and resting them in hands far stronger than ours.",
  "The same psalm opens with a promise worth carrying alongside the command: {0} — “God is our refuge and strength, an ever-present help in trouble.” Stillness is safe because of who is with us in it. You do not have to quiet the whole world today. You only have to be still in one small moment — and know."],
  inlineRefs:[{ref:"Psalm 46:1",tip:"God is our refuge and strength, an ever-present help in trouble."}],
  reflect:"What is one thing you keep rehearsing or trying to control? Hold it before God now, open your hands, and practice being still about it for the rest of today.",
  prayer:"Lord, I am often noisy inside even when I am quiet outside. Teach me to be still. Help me to know — not just believe, but know — that You are God, and that You are enough. Amen."},
 {title:"Do Not Fear, I Am With You",passage:"Isaiah 41:10",scriptureRef:"Isaiah 41:10",scripture:"So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",
  body:["<strong>God gives five promises in a single verse, and every one of them rests on who He is.</strong> I am with you. I am your God. I will strengthen you. I will help you. I will uphold you. Fear shrinks when we count what God has actually said.",
  "Notice that God does not promise to remove everything frightening. He promises His presence in the middle of it — and not a distant presence. He speaks of His right hand, the hand of strength and nearness, holding us up when our own strength runs out.",
  "Isaiah says it again a few verses later, in {0}: God takes hold of your right hand and says, “Do not fear; I will help you.” The grip that matters most today is not yours on God, but God's on you. You are held, even now."],
  inlineRefs:[{ref:"Isaiah 41:13",tip:"For I am the Lord your God who takes hold of your right hand and says to you, Do not fear; I will help you."}],
  reflect:"Which of the five promises in this verse do you most need today? Write it down, say it out loud, and return to it each time fear speaks up.",
  prayer:"Father, thank You that I do not face today alone. Strengthen me where I am weak, help me where I am stuck, and uphold me where I feel I am falling. I rest in Your right hand. Amen."},
 {title:"The Peace That Guards",passage:"Philippians 4:6–7",scriptureRef:"Philippians 4:6–7",scripture:"Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",
  body:["<strong>Paul does not simply say, “Do not be anxious.” He gives us something to do with our anxiety:</strong> carry it to God in prayer — in every situation, with thanksgiving mixed in. Anxiety is often a sign that we are carrying alone what was meant to be handed over.",
  "Notice the promise that follows. God does not always promise to explain everything or fix everything immediately. He promises peace — a peace that “transcends all understanding,” a peace that does not depend on the circumstances making sense. And this peace stands guard, like a sentry, over heart and mind.",
  "Paul wrote these words from prison. If peace could guard him there, it can guard you where you are. As {0} puts it, we can cast all our anxiety on Him because He cares for us — and casting is not a gentle placing; it is a throwing. He can take the weight."],
  inlineRefs:[{ref:"1 Peter 5:7",tip:"Cast all your anxiety on him because he cares for you."}],
  reflect:"What is the one worry you return to most? Pray it out loud now, specifically, with one thanksgiving added. Then notice what happens in your heart as you hand it over.",
  prayer:"Lord, here is what is weighing on me — I give it to You by name. Thank You for hearing me and for all You have already done. Let Your peace, which I cannot explain, guard my heart and mind today. Amen."},
 {title:"Rest for the Weary",passage:"Matthew 11:28–30",scriptureRef:"Matthew 11:28–30",scripture:"Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls. For my yoke is easy and my burden is light.",
  body:["<strong>Jesus does not say, “Come to me when you have it together.” He says, “Come to me, all you who are weary.”</strong> Weariness is not a disqualification here — it is the invitation. The only requirement is to come.",
  "A yoke joins two together to pull a load. Jesus is not offering a life with no work; He is offering to share the work, walking beside us at His pace, not the frantic pace of everyone around us. And He describes Himself as gentle and humble in heart — the One we come to is kind.",
  "God had promised this rest long before, through {0}: “Ask for the ancient paths… walk in it, and you will find rest for your souls.” Rest for the soul is deeper than rest for the body. Today, come as you are. He is not disappointed in your tiredness."],
  inlineRefs:[{ref:"Jeremiah 6:16",tip:"Stand at the crossroads and look; ask for the ancient paths, ask where the good way is, and walk in it, and you will find rest for your souls."}],
  reflect:"What burden feels heaviest right now? Picture yourself handing it to Jesus as you pray, and ask Him what one gentle step He would have you take today — and what you can leave with Him.",
  prayer:"Jesus, I come to You weary, just as You invited. Teach me Your gentle, unhurried way. I take Your yoke and leave my heavy load with You. Give my soul rest today. Amen."},
 {title:"New Every Morning",passage:"Lamentations 3:22–23",scriptureRef:"Lamentations 3:22–23",scripture:"Because of the Lord's great love we are not consumed, for his compassions never fail. They are new every morning: great is your faithfulness.",
  body:["<strong>These may be the most surprising words in the Bible — because of where they were written.</strong> Jeremiah wrote them sitting in the ruins of his city, surrounded by loss. “Great is Your faithfulness” was not a slogan for good times. It was a confession wrung out of grief.",
  "He says God's compassions are new every morning. Not recycled, not running low — new. Yesterday's mercy was for yesterday. This morning arrived with its own supply, measured out by a faithful God who knew exactly what today would hold.",
  "If you woke up feeling you had used up all of God's patience yesterday, hear this: you did not. His love is not a ration you can exhaust. As {0} says, weeping may stay for the night, but rejoicing comes in the morning. Night is real — but it is not the end of the sentence."],
  inlineRefs:[{ref:"Psalm 30:5",tip:"For his anger lasts only a moment, but his favor lasts a lifetime; weeping may stay for the night, but rejoicing comes in the morning."}],
  reflect:"What mercy — large or small — has God already put into this morning? Name it, and let it be your evidence today that He is still faithful.",
  prayer:"Faithful God, thank You that Your compassions never fail and never run dry. Meet me today with mercies made for today. Great is Your faithfulness — I say it with Jeremiah, and I mean it. Amen."},
 {title:"Trust With All Your Heart",passage:"Proverbs 3:5–6",scriptureRef:"Proverbs 3:5–6",scripture:"Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.",
  body:["<strong>To lean on something is to put your weight on it.</strong> This proverb tells us where not to lean: on our own understanding — the partial picture, the worried rehearsal, the need to figure everything out before we can rest.",
  "Trusting “with all your heart” does not mean we never have questions. It means we bring the questions to God instead of letting them steer. {0} says the same: “Commit your way to the Lord; trust in him and he will do this.” In all our ways — not just the big decisions, but the ordinary ones — we acknowledge Him, and He takes responsibility for the direction.",
  "A straight path is not always a short or easy one. It is a path that gets us where God intends, without the dead ends of our own frantic detours. You do not need to see the whole road today. You need only trust the One who does."],
  inlineRefs:[{ref:"Psalm 37:5",tip:"Commit your way to the Lord; trust in him and he will do this."}],
  reflect:"Where are you leaning hardest on your own understanding right now? What would it look like, practically, to lean on the Lord there instead — today, in one small way?",
  prayer:"Lord, I confess I lean on my own understanding more than I trust You. Today I submit my ways to You — the plans, the worries, the unknowns. Make my path straight, in Your time and Your way. Amen."},
 {title:"His Peace, Left With You",passage:"John 14:27",scriptureRef:"John 14:27",scripture:"Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.",
  body:["<strong>Jesus spoke these words on the hardest night of His disciples' lives</strong> — hours before the cross, in a room full of confusion and fear. Peace, in His mouth, is not the absence of trouble. It is a gift given right in the middle of it.",
  "Notice the words: “My peace I give you.” Not a peace we manufacture by controlling circumstances, but His own peace, handed over like an inheritance. The world gives peace that depends on everything going well. Jesus gives a peace that holds when things are not going well at all.",
  "Later that same night He said it plainly, in {0}: “In this world you will have trouble. But take heart! I have overcome the world.” Trouble is expected — and so is His victory. “Do not let your hearts be troubled” is not a scolding; it is an invitation to receive what is already given."],
  inlineRefs:[{ref:"John 16:33",tip:"I have told you these things, so that in me you may have peace. In this world you will have trouble. But take heart! I have overcome the world."}],
  reflect:"Where does your heart feel most troubled today? Speak Jesus' words over that exact place, slowly: “My peace I give you.” Receive it as a gift, not a goal.",
  prayer:"Jesus, thank You for leaving me Your peace. When my heart is troubled and afraid, remind me what You have already given. Let Your peace settle over the places in me that will not settle themselves. Amen."},
 {title:"Working All Things Together",passage:"Romans 8:28",scriptureRef:"Romans 8:28",scripture:"And we know that in all things God works for the good of those who love him, who have been called according to his purpose.",
  body:["<strong>This verse does not say that all things are good. It says God works in all things for good</strong> — a very different, and much stronger, promise. Some things that happen to us are genuinely hard and sad. God does not call them good. He works within them, toward good.",
  "The promise belongs to a chapter full of groaning — creation groaning, believers groaning, even the Spirit interceding with groans too deep for words. Paul's confidence was not in the circumstances but in the Worker: God is at work in the whole of a life, weaving threads we would never choose into a pattern we cannot yet see.",
  "Joseph said something like it at the end of his long, hard story, in {0}: “You intended to harm me, but God intended it for good.” It took decades to see it — and it was true the whole time. Your story is not finished either, and the One writing it has promised the ending is good."],
  inlineRefs:[{ref:"Genesis 50:20",tip:"You intended to harm me, but God intended it for good to accomplish what is now being done, the saving of many lives."}],
  reflect:"Looking back, where can you already see God working good out of something that was not good? Let that memory be your anchor for the thing you cannot yet understand.",
  prayer:"God, I cannot see how all of this fits together, but I trust the One who is working in it. Hold me in the parts I do not understand, and help me believe the promise until I can see it. Amen."},
 {title:"The Keeper Who Does Not Sleep",passage:"Psalm 121",scriptureRef:"Psalm 121:1–3",scripture:"I lift up my eyes to the mountains — where does my help come from? My help comes from the Lord, the Maker of heaven and earth. He will not let your foot slip — he who watches over you will not slumber.",
  body:["<strong>Psalm 121 was sung by travellers on a dangerous road, looking up at the hills ahead.</strong> The question is honest: where does my help come from? And the answer comes back strong and personal: my help comes from the Lord — the Maker of heaven and earth.",
  "The psalm returns to one idea again and again: the Lord watches over you — He keeps you. He does not slumber or sleep. While you rest, He remains on watch. While you travel through places you cannot control, His attention does not wander for a moment.",
  "The psalm ends with the promise of {0}: the Lord watches over your coming and going, both now and forevermore. There is no stretch of road outside His keeping. Whatever road you are on today, lift up your eyes — your help has a name."],
  inlineRefs:[{ref:"Psalm 121:8",tip:"The Lord will watch over your coming and going both now and forevermore."}],
  reflect:"What “road” are you travelling right now where you most need to know you are watched over? Tell God about it, and picture His keeping over every step of it.",
  prayer:"Lord, Maker of heaven and earth, my help comes from You. Watch over my coming and going today. When I sleep tonight, You will still be awake — and I will rest in that. Amen."},
 {title:"Strong and Courageous",passage:"Joshua 1:9",scriptureRef:"Joshua 1:9",scripture:"Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.",
  body:["<strong>Joshua had impossible shoes to fill.</strong> Moses was gone, a nation was waiting, and a promised land full of giants lay ahead. God's word to him was not a strategy or a pep talk. It was a presence: I will be with you wherever you go.",
  "Notice that courage here is a command, not a feeling. God does not tell Joshua to wait until he feels brave. He tells him the ground on which bravery stands: the Lord your God will be with you. Courage is not the absence of fear — it is obedience that trusts the company it keeps.",
  "It is the promise Moses had given Joshua first, in {0}: the Lord Himself goes before you; He will never leave you nor forsake you. God repeated it because we need to hear it more than once. Whatever stands in front of you today, you do not go into it alone — and you never have."],
  inlineRefs:[{ref:"Deuteronomy 31:8",tip:"The Lord himself goes before you and will be with you; he will never leave you nor forsake you. Do not be afraid; do not be discouraged."}],
  reflect:"What is the next thing in front of you that requires courage? Name it, then name the promise out loud: “The Lord my God will be with me there.”",
  prayer:"Lord, I do not feel strong, but You have not asked me to feel it — You have promised to be with me. Make me courageous today, step by step, because I am not going anywhere alone. Amen."},
 {title:"What the Lord Requires",passage:"Micah 6:8",scriptureRef:"Micah 6:8",scripture:"He has shown you, O mortal, what is good. And what does the Lord require of you? To act justly and to love mercy and to walk humbly with your God.",
  body:["<strong>When faith starts to feel complicated, Micah makes it beautifully plain.</strong> God's people were offering more sacrifices, more noise, more religion — and God answered with three simple things: act justly, love mercy, walk humbly with your God.",
  "Act justly: do right by people, especially those with no power to repay you. Love mercy: not just show it occasionally, but delight in it — the way God delights in showing it to us. God had said it before, through {0}: “I desire mercy, not sacrifice.” What He wants most is a heart like His, not a performance for Him.",
  "Walk humbly: stay close to God, aware that every step depends on His grace. This is not a ladder to climb to reach God; it is a description of life with a God who is Himself just, merciful, and near. Today asks only for the next just act, the next merciful word, the next humble step."],
  inlineRefs:[{ref:"Hosea 6:6",tip:"For I desire mercy, not sacrifice, and acknowledgment of God rather than burnt offerings."}],
  reflect:"Of the three — justice, mercy, humility — which one is God putting His finger on for you today? What is one small, concrete way to practice it before the day ends?",
  prayer:"Lord, show me again what is good. Help me to act justly, to love mercy the way You do, and to walk humbly with You — close, dependent, and glad. Keep my faith simple and real. Amen."},
 {title:"Not Fear, but Power and Love",passage:"2 Timothy 1:7",scriptureRef:"2 Timothy 1:7",scripture:"For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline.",
  body:["<strong>Paul wrote this to a young pastor who was, by every sign, feeling afraid</strong> — tempted to shrink back and stay quiet. Paul does not shame him for it. He reminds him what kind of Spirit lives in him: not a spirit of fear, but of power, love, and a sound mind.",
  "Fear often tells us it is just “how we are.” Paul says otherwise: timidity is not the gift God gave. The Spirit's gifts are the opposite — power when we feel weak, love when fear makes us self-protective, and self-discipline, a steady and clear mind, when our thoughts race. John says the same from the other side, in {0}: perfect love drives out fear.",
  "This is not a call to pretend you are unafraid. It is an invitation to fan into flame what God has already placed in you, and to let the Spirit — not fear — set the tone of your day."],
  inlineRefs:[{ref:"1 John 4:18",tip:"There is no fear in love. But perfect love drives out fear, because fear has to do with punishment. The one who fears is not made perfect in love."}],
  reflect:"Where has fear been setting the tone for you lately? Ask the Holy Spirit for the specific gift you need today — power, love, or a steady mind — and take one small step in it.",
  prayer:"Holy Spirit, thank You that You do not make me timid. Fill me today with Your power, Your love, and a calm, steady mind. Let Your voice be louder in me than fear's. Amen."},
 {title:"Under His Wings",passage:"Psalm 91",scriptureRef:"Psalm 91:1–2",scripture:"Whoever dwells in the shelter of the Most High will rest in the shadow of the Almighty. I will say of the Lord, “He is my refuge and my fortress, my God, in whom I trust.”",
  body:["<strong>Psalm 91 begins with an address: the shelter of the Most High.</strong> It does not describe people who visit God occasionally, but people who dwell there — who make their home in His presence. And where they dwell, they rest, even in His very shadow.",
  "The psalm is honest about danger: snares, plagues, terror by night and arrows by day. It never pretends the world is safe. It says something better — that in the middle of an unsafe world there is a refuge, and the refuge is a Person. “He is my refuge and my fortress, my God, in whom I trust.”",
  "The psalm paints it tenderly in {0}: He will cover you with His feathers, and under His wings you will find refuge. The God of fortresses is also the God of feathers. To dwell is a daily choice, made in prayer and trust — and whatever today holds, you are invited to live it from inside the shelter."],
  inlineRefs:[{ref:"Psalm 91:4",tip:"He will cover you with his feathers, and under his wings you will find refuge; his faithfulness will be your shield and rampart."}],
  reflect:"What would it mean for you to “dwell” today rather than just visit — one habit, one prayer, one moment of returning to God through the day? Choose it now.",
  prayer:"Most High God, I make my dwelling in You today. Be my refuge and my fortress. Cover me under Your wings, quiet my fears, and let me rest in Your shadow, close to You. Amen."},
 {title:"Wait Upon the Lord",passage:"Isaiah 40:31",scriptureRef:"Isaiah 40:31",scripture:"But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.",
  body:["<strong>Waiting on God is not wasted time — it is where strength is renewed.</strong> Isaiah wrote to people who felt forgotten and worn down, and his answer was not to push harder. It was to hope in the Lord, and let Him do the renewing.",
  "Notice the order of the promise: soaring, running, then walking. We love the soaring, but most of life is the walking — one ordinary step after another. God promises strength for that too. You will walk and not faint. The same God who lifts eagles sustains tired people on plain ground.",
  "David knew this waiting from the inside, and he left us the words for it in {0}: wait for the Lord; be strong and take heart. If today feels slow, you are not behind. You are being renewed in the waiting, whether you can feel it yet or not."],
  inlineRefs:[{ref:"Psalm 27:14",tip:"Wait for the Lord; be strong and take heart and wait for the Lord."}],
  reflect:"Where are you waiting right now, and finding it hard? Bring that wait to God by name, and ask Him to renew your strength in it rather than only asking Him to end it.",
  prayer:"Lord, I am waiting, and some days I am weary of it. Renew my strength as I hope in You. Help me to walk today without fainting, trusting that You are at work in the waiting. Amen."},
 {title:"Plans to Give You Hope",passage:"Jeremiah 29:11",scriptureRef:"Jeremiah 29:11",scripture:"For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.",
  body:["<strong>God spoke these words to people in exile</strong> — far from home, with a long wait ahead of them. This was not a promise that everything would turn around by next week. It was something deeper: even here, even now, God had plans, and the plans were good.",
  "Notice who holds the plan: “I know the plans I have for you.” We do not have to know them all for them to be real. Our part is to trust the Planner. {0} says many are the plans in a person's heart, but it is the Lord's purpose that prevails — and His purpose for His people ends in hope, not harm.",
  "If your life feels like a long exile from where you hoped to be, hear this gently: God has not misplaced you. The future He speaks of is still ahead, and He is already there. Hope is not wishful thinking when it rests on the character of God."],
  inlineRefs:[{ref:"Proverbs 19:21",tip:"Many are the plans in a person's heart, but it is the Lord's purpose that prevails."}],
  reflect:"What part of your future do you most struggle to trust God with? Name it, and then say His words back to Him over it: plans to give me hope and a future.",
  prayer:"Father, thank You that You know the plans, even when I cannot see them. Quiet my fear about the future. Help me to trust that Your purpose for me is good, and to rest in hope today. Amen."},
 {title:"Grace Is Enough",passage:"2 Corinthians 12:9",scriptureRef:"2 Corinthians 12:9",scripture:"But he said to me, My grace is sufficient for you, for my power is made perfect in weakness. Therefore I will boast all the more gladly about my weaknesses, so that Christ's power may rest on me.",
  body:["<strong>Paul prayed three times for his thorn to be taken away, and God answered — just not the way Paul asked.</strong> Instead of removal, God gave a promise: My grace is sufficient for you. Sometimes God's answer to our hardest prayer is not escape, but enough.",
  "Sufficient means it covers the need. Not barely, not almost — enough, today and again tomorrow. And there is a mystery in it: God's power shows up most clearly not where we are strong, but where we are weak and know it. Weakness admitted becomes a place where Christ's power can rest.",
  "We are invited to come and collect this grace, as {0} puts it, approaching God's throne of grace with confidence to find help in our time of need. Whatever your thorn is, you do not carry it on your own supply. His grace is enough for this day."],
  inlineRefs:[{ref:"Hebrews 4:16",tip:"Let us then approach God's throne of grace with confidence, so that we may receive mercy and find grace to help us in our time of need."}],
  reflect:"Where do you feel weakest right now? Instead of hiding it, bring it to God and ask Him to meet you there with grace that is enough for today.",
  prayer:"Lord, You know the places where I am weak and where I have prayed for relief. Thank You that Your grace is sufficient. Let Your power rest on me today, right in the weakness. Amen."},
 {title:"Remain in Me",passage:"John 15:5",scriptureRef:"John 15:5",scripture:"I am the vine; you are the branches. If you remain in me and I in you, you will bear much fruit; apart from me you can do nothing.",
  body:["<strong>A branch does not strain to produce fruit. It simply stays connected.</strong> Jesus chose this picture on purpose: the life flows from the vine, and the branch's whole work is to remain — to abide, to stay close, to not wander off on its own.",
  "We often reverse this, trying to produce a fruitful life first and hoping closeness to Jesus will follow. Jesus says it works the other way. Apart from Him we can do nothing that lasts; remaining in Him, fruit grows almost as a by-product of the connection.",
  "And remaining is not cold or dutiful. A few verses later, in {0}, Jesus ties it to love: as the Father has loved me, so have I loved you — now remain in my love. Today, you do not need to strive. Stay near. The life is His, and He gladly shares it."],
  inlineRefs:[{ref:"John 15:9",tip:"As the Father has loved me, so have I loved you. Now remain in my love."}],
  reflect:"What helps you stay connected to Jesus — a prayer, a verse, a quiet moment? And what tends to pull you away? Choose one small way to remain in Him today.",
  prayer:"Jesus, You are the vine and I am only a branch. Keep me close to You today. Let Your life flow through me, and let the fruit be Yours, grown in Your time. Amen."},
 {title:"Rejoice in the Lord Always",passage:"Philippians 4:4",scriptureRef:"Philippians 4:4",scripture:"Rejoice in the Lord always. I will say it again: Rejoice!",
  body:["<strong>Paul says it twice, as if he knows we will need to hear it twice.</strong> Rejoice in the Lord always. And he wrote it from prison, which tells us this joy is not based on circumstances going well. It is based on the Lord — on who He is, which does not change with our situation.",
  "Rejoicing is something we practice, not only something we feel. It is turning our attention, again and again, to what is true: God is near, God is good, God has not left us. Joy practiced this way becomes strength, as Nehemiah told a weeping people in {0}: the joy of the Lord is your strength.",
  "This does not mean pretending to be happy about hard things. It means that even in hard things, there is Someone to rejoice in. Today, find one true thing about God and rejoice in it on purpose. Then, like Paul, say it again."],
  inlineRefs:[{ref:"Nehemiah 8:10",tip:"Do not grieve, for the joy of the Lord is your strength."}],
  reflect:"What is one thing about the Lord — not your circumstances — that you can rejoice in today? Say it out loud, thank Him for it, and return to it when the day presses in.",
  prayer:"Lord, teach me to rejoice in You, not only in good days. When my feelings lag behind, help me to choose joy in who You are. Let Your joy be my strength today. Amen."},
 {title:"Seek First the Kingdom",passage:"Matthew 6:33",scriptureRef:"Matthew 6:33",scripture:"But seek first his kingdom and his righteousness, and all these things will be given to you as well.",
  body:["<strong>Jesus spoke these words to people worried about food, drink, and clothing</strong> — the ordinary needs of ordinary life. He did not dismiss those needs. He reordered them: seek first the kingdom, and trust your Father with the rest.",
  "Seeking first is about what gets our first attention and our deepest trust. Worry seeks the provision first and hopes God will fit around it. Faith seeks God first and discovers that provision follows. As {0} promises, those who seek the Lord lack no good thing.",
  "Your heavenly Father knows what you need — Jesus said so in the very same teaching. You are not an orphan scrambling to survive; you are a child of a Father who provides. Put Him first today, in one deliberate way, and let the rest find its place behind Him."],
  inlineRefs:[{ref:"Psalm 34:10",tip:"The lions may grow weak and hungry, but those who seek the Lord lack no good thing."}],
  reflect:"What worry has been seeking first place in your thoughts? What would it look like today to seek God's kingdom first — one prayer, one act of obedience — and leave the rest with Him?",
  prayer:"Father, You know what I need before I ask. Help me to seek Your kingdom and Your righteousness first today, and to trust You with everything else. Quiet my worry with Your care. Amen."},
 {title:"The Lord Is My Light",passage:"Psalm 27:1",scriptureRef:"Psalm 27:1",scripture:"The Lord is my light and my salvation — whom shall I fear? The Lord is the stronghold of my life — of whom shall I be afraid?",
  body:["<strong>David asks two questions in this verse, and both answer themselves.</strong> If the Lord is my light, whom shall I fear? If He is the stronghold of my life, of whom shall I be afraid? Fear loses its footing when we say out loud who God is.",
  "Light means we are not left guessing in the dark; God shows the way. Salvation means we are not left to rescue ourselves. Stronghold means there is a safe place to run to, built by Someone stronger than whatever is chasing us. David knew real enemies — and still sang this.",
  "Jesus took up David's words and made them His own in {0}: I am the light of the world. Whoever follows Him will never walk in darkness. Whatever shadows you face today, you face them in the light, and you do not face them alone."],
  inlineRefs:[{ref:"John 8:12",tip:"I am the light of the world. Whoever follows me will never walk in darkness, but will have the light of life."}],
  reflect:"What fear has been loudest in you lately? Answer it the way David did — by naming who the Lord is. Say the verse slowly, and let the questions settle your heart.",
  prayer:"Lord, You are my light and my salvation, the stronghold of my life. When fear speaks, remind me who You are. Lead me in Your light today, and keep me safe in You. Amen."},
 {title:"Forgive as You Were Forgiven",passage:"Colossians 3:13",scriptureRef:"Colossians 3:13",scripture:"Bear with each other and forgive one another if any of you has a grievance against someone. Forgive as the Lord forgave you.",
  body:["<strong>Forgiveness is hard because the hurt is usually real.</strong> Paul does not pretend otherwise — he speaks of grievances, actual wrongs done. And then he gives the reason we forgive anyway: forgive as the Lord forgave you. We pass on what we have received.",
  "To bear with each other is to make room for imperfect people, knowing we are imperfect ourselves. Forgiveness does not mean the wrong did not matter, or that trust is instantly restored. It means we release the debt into God's hands instead of carrying it as our own burden, day after day.",
  "Jesus put it plainly in {0}: if you forgive other people, your heavenly Father will also forgive you. The forgiven become forgivers. If there is a name that comes to mind as you read, that may be exactly where God wants to set you free today."],
  inlineRefs:[{ref:"Matthew 6:14",tip:"For if you forgive other people when they sin against you, your heavenly Father will also forgive you."}],
  reflect:"Is there someone you need to forgive, or someone whose forgiveness you need to ask? What is one first step — a prayer, a message, a conversation — you could take today?",
  prayer:"Lord, thank You for forgiving me so freely. Help me to forgive as I have been forgiven. Loosen my grip on old hurts, and set my heart free from carrying them. Amen."},
 {title:"Give Thanks in All Circumstances",passage:"1 Thessalonians 5:18",scriptureRef:"1 Thessalonians 5:18",scripture:"Give thanks in all circumstances; for this is God's will for you in Christ Jesus.",
  body:["<strong>Paul does not say give thanks <em>for</em> all circumstances. He says <em>in</em> all circumstances.</strong> That small word carries a lot of mercy. We are not asked to call hard things good. We are invited to find, even in hard things, reasons to thank a good God.",
  "Gratitude changes what we see. A thankful heart notices the mercies that a complaining heart walks straight past — the meal, the friend, the morning, the God who has not left. {0} gives us the foundation: give thanks to the Lord, for He is good; His love endures forever. His goodness is the constant; circumstances are the variable.",
  "Paul calls this God's will for us, which means gratitude is not a mood to wait for but a practice to choose. Start small today. One thanksgiving, spoken honestly, can change the light in a whole day."],
  inlineRefs:[{ref:"Psalm 107:1",tip:"Give thanks to the Lord, for he is good; his love endures forever."}],
  reflect:"Name three things you can thank God for right now, in your actual circumstances — not the ones you wish for. Say them out loud, slowly, one by one.",
  prayer:"Lord, You are good, and Your love endures forever. Teach me to give thanks in all circumstances. Open my eyes today to the mercies I usually walk past. Amen."},
 {title:"In Humility, Value Others",passage:"Philippians 2:3–4",scriptureRef:"Philippians 2:3–4",scripture:"Do nothing out of selfish ambition or vain conceit. Rather, in humility value others above yourselves, not looking to your own interests but each of you to the interests of the others.",
  body:["<strong>Humility is not thinking less of yourself; it is thinking of yourself less.</strong> Paul describes a way of living that looks outward — valuing others, noticing their interests, making room. It is the opposite of the scramble to be first, noticed, and served.",
  "This is not a call to disappear. It is a call to follow the pattern of Jesus Himself, who said in {0} that He came not to be served, but to serve. The King of heaven took the towel and the basin. When we value others, we are simply walking the road He walked first.",
  "Humility also frees us. When we stop defending our importance, we can actually enjoy people. Today, look for one person whose interests you can put ahead of your own — a small, quiet act nobody may notice. God notices, and it looks like His Son."],
  inlineRefs:[{ref:"Matthew 20:28",tip:"Just as the Son of Man did not come to be served, but to serve, and to give his life as a ransom for many."}],
  reflect:"Who around you could use to be valued today — listened to, helped, encouraged? What is one humble, concrete way you can look to their interests before your own?",
  prayer:"Jesus, You came not to be served but to serve. Make me humble like You. Help me to value others today, and to find joy in putting their good ahead of my own. Amen."},
 {title:"Strength for Every Season",passage:"Philippians 4:13",scriptureRef:"Philippians 4:13",scripture:"I can do all this through him who gives me strength.",
  body:["<strong>This famous verse is often read as a promise of achievement, but Paul meant something steadier.</strong> Read the verse before it: he had learned to be content in plenty and in want, well fed and hungry. “All this” is every season of life — and Christ gave him strength for each one.",
  "That is actually a bigger promise. Not only strength to win, but strength to endure. Not only strength for the mountaintop, but strength for the valley, the waiting room, the lean month, the hard conversation. In {0} Paul calls contentment a secret he learned — learned, slowly, through every kind of circumstance.",
  "Whatever season you are in today, the strength for it does not have to come from you. It comes through Him. You can do this day — this actual day, with its actual weight — through Christ who strengthens you."],
  inlineRefs:[{ref:"Philippians 4:12",tip:"I know what it is to be in need, and I know what it is to have plenty. I have learned the secret of being content in any and every situation, whether well fed or hungry, whether living in plenty or in want."}],
  reflect:"What season are you in right now — plenty or want, ease or strain? Ask Christ for His strength for this season specifically, and for contentment within it.",
  prayer:"Lord Jesus, thank You that Your strength is enough for every season. Teach me contentment where I am, and give me strength for what today actually holds. Amen."},
 {title:"The Fruit of the Spirit",passage:"Galatians 5:22–23",scriptureRef:"Galatians 5:22–23",scripture:"But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control. Against such things there is no law.",
  body:["<strong>Paul calls it fruit, not achievement — and fruit grows; it is not manufactured.</strong> Love, joy, peace, patience, kindness: these are not qualities we grit our teeth to produce. They are what the Holy Spirit grows in a life that stays close to Jesus.",
  "Notice it is one fruit with many flavours, a whole character being formed, not a checklist to complete. Some days we see more of one than another, and that is all right. The Gardener is patient. Our part is to keep in step with the Spirit, as Paul says next — to walk where He leads, at His pace.",
  "Jesus said in {0} that bearing much fruit shows we are His disciples and brings glory to the Father. So do not be discouraged by slow growth. Stay connected, stay yielded, and trust the Spirit to do in you what you could never do by effort alone."],
  inlineRefs:[{ref:"John 15:8",tip:"This is to my Father's glory, that you bear much fruit, showing yourselves to be my disciples."}],
  reflect:"Which part of the fruit do you most want the Spirit to grow in you right now? Ask Him for it by name, and watch for one small opportunity to practice it today.",
  prayer:"Holy Spirit, grow Your fruit in me — love, joy, peace, and all the rest. I cannot manufacture these on my own. Keep me in step with You today, and make my life fruitful for the Father's glory. Amen."},
 {title:"A Lamp for My Feet",passage:"Psalm 119:105",scriptureRef:"Psalm 119:105",scripture:"Your word is a lamp for my feet, a light on my path.",
  body:["<strong>A lamp does not light the whole road. It lights the next step.</strong> In the psalmist's world, a small oil lamp showed just enough ground to walk safely, one step at a time. God's word often works the same way — not a floodlight over the whole future, but light for the step in front of us.",
  "That can frustrate us when we want the full map. But step-by-step light keeps us close to the One carrying the lamp. We walk with God, not ahead of Him. And each step taken in His light reveals the next stretch of path.",
  "The psalmist prayed for exactly this in {0}: send me your light and your faithful care, let them lead me. If you are facing a decision today, open the Scripture, ask for light, and take the step you can see. It is enough. It always has been."],
  inlineRefs:[{ref:"Psalm 43:3",tip:"Send me your light and your faithful care, let them lead me; let them bring me to your holy mountain, to the place where you dwell."}],
  reflect:"What is the next step in front of you — the one you can actually see? Ask God to light it through His word, and take that step today without demanding the whole road.",
  prayer:"Lord, Your word is a lamp for my feet. Light my next step today, and keep me walking close to You. I trust You with the parts of the road I cannot yet see. Amen."},
 {title:"Loved First",passage:"1 John 4:19",scriptureRef:"1 John 4:19",scripture:"We love because he first loved us.",
  body:["<strong>Five words of order that change everything: He first loved us.</strong> Our love for God is not the starting point; it is the response. Before we sought Him, before we cleaned ourselves up, before we even knew to ask — He loved us first.",
  "John explains how we know this love in {0}: while we were still sinners, Christ died for us. God did not wait for us to become lovable. His love moved toward us at our worst, which means it will not abandon us on our bad days now.",
  "This is also where our love for others comes from. We love because we have been loved — the supply flows from Him through us. If you feel empty of love today, for God or for people, come back to the source. Sit a while in the love that came first, and let it fill you again."],
  inlineRefs:[{ref:"Romans 5:8",tip:"But God demonstrates his own love for us in this: While we were still sinners, Christ died for us."}],
  reflect:"When did God's love first become real to you? Remember it today with thanks, and ask Him to let that first love overflow to one person around you.",
  prayer:"Father, thank You for loving me first — before I deserved it, before I even knew. Fill me again with Your love today, and let it flow through me to others. Amen."},
 {title:"Come Near to God",passage:"James 4:8",scriptureRef:"James 4:8",scripture:"Come near to God and he will come near to you.",
  body:["<strong>It may be the simplest promise in the Bible: come near to God, and He will come near to you.</strong> No long journey, no earning your way back. The distance between us and God is crossed the moment we turn toward Him — because He is already moving toward us.",
  "James wrote to people who had drifted, whose hearts were divided. His remedy was not shame but nearness. Wash your hands, purify your hearts — yes, honesty about sin belongs here — but the doorway is an invitation, not a threat. God wants us close more than we want to be close.",
  "The writer of Hebrews says the same in {0}: let us draw near to God with a sincere heart and full assurance. Sincere, not perfect. If you have felt far from God lately, this is your verse. Take one step toward Him in prayer right now, and trust His promise to meet you in it."],
  inlineRefs:[{ref:"Hebrews 10:22",tip:"Let us draw near to God with a sincere heart and with the full assurance that faith brings, having our hearts sprinkled to cleanse us from a guilty conscience and having our bodies washed with pure water."}],
  reflect:"What has been keeping you at a distance from God — busyness, shame, distraction? Bring it honestly to Him now, and take one step nearer today.",
  prayer:"Lord, I come near to You now, just as I am. Thank You for Your promise to come near to me. Cleanse my heart, quiet my distractions, and let me feel Your nearness today. Amen."},
 {title:"The God of Hope",passage:"Romans 15:13",scriptureRef:"Romans 15:13",scripture:"May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.",
  body:["<strong>Paul does not call Him the God of explanations, or the God of easy circumstances. He calls Him the God of hope.</strong> Hope is not something we work up; it is something He fills us with, as we trust in Him — joy and peace arriving together, like guests He brings.",
  "Notice the direction of it: filled, then overflowing. God does not fill us merely to the brim for ourselves. Hope in a believer is meant to spill over onto the people around us — family, friends, strangers having a hard day. The Holy Spirit is the power behind the overflow.",
  "The psalmist preached this hope to his own downcast soul in {0}: put your hope in God, for I will yet praise Him. Some days we say it to ourselves before we feel it. Trust Him today, and let the God of hope do the filling."],
  inlineRefs:[{ref:"Psalm 42:11",tip:"Why, my soul, are you downcast? Why so disturbed within me? Put your hope in God, for I will yet praise him, my Savior and my God."}],
  reflect:"Where do you most need hope right now? Bring that place to the God of hope, trust Him with it, and ask Him to fill you until it overflows to someone else.",
  prayer:"God of hope, fill me with all joy and peace as I trust in You. By the power of Your Holy Spirit, let me overflow with hope today — for my own heart, and for everyone I meet. Amen."},
 {title:"The Lord Will Fight for You",passage:"Exodus 14:14",scriptureRef:"Exodus 14:14",scripture:"The Lord will fight for you; you need only to be still.",
  body:["<strong>Israel stood trapped — the sea in front, Pharaoh's army behind.</strong> There was no strategy left, no strength to fight with. Into that impossible place Moses spoke one of the most restful sentences in Scripture: the Lord will fight for you; you need only to be still.",
  "Being still is not giving up. It is recognising whose battle it is. Some fights were never ours to win by striving — the ones where we have done all we can and the outcome rests beyond our reach. God does not ask us to be strong enough. He asks us to trust that He is.",
  "Centuries later, facing another vast army, God's people heard it again in {0}: the battle is not yours, but God's. Whatever stands against you today, you are not the only one in the fight. Be still, and watch what your God can do."],
  inlineRefs:[{ref:"2 Chronicles 20:15",tip:"This is what the Lord says to you: Do not be afraid or discouraged because of this vast army. For the battle is not yours, but God's."}],
  reflect:"What battle have you been trying to fight in your own strength? Hand it to God by name today, and practice being still about it — trusting Him to fight for you.",
  prayer:"Lord, this battle is too big for me, and You never asked me to fight it alone. I will be still and trust You to fight for me. Show me Your deliverance, in Your time. Amen."},
 {title:"Walk by Faith, Not by Sight",passage:"2 Corinthians 5:7",scriptureRef:"2 Corinthians 5:7",scripture:"For we live by faith, not by sight.",
  body:["<strong>Sight tells us what is; faith tells us what God has promised.</strong> Paul sums up the whole Christian life in seven words. We do not deny what we see — the diagnosis, the bank balance, the broken relationship. We simply refuse to let sight have the final word.",
  "Faith is not pretending. {0} defines it as confidence in what we hope for and assurance about what we do not see. It rests on the character of God, who has a long record of keeping His word when circumstances said otherwise — Abraham, Joseph, and an empty tomb on the third day.",
  "Walking by faith usually means one step at a time, without seeing where the road bends. That is not a flaw in the design; it is how trust grows. Today, take the step faith can see, even if sight cannot yet see the outcome."],
  inlineRefs:[{ref:"Hebrews 11:1",tip:"Now faith is confidence in what we hope for and assurance about what we do not see."}],
  reflect:"Where is sight telling you one story and faith another? Which will you walk by today? Name one step of faith you can take before the day ends.",
  prayer:"Lord, I confess I often live by what I can see. Teach me to walk by faith — trusting Your promises over my circumstances. Give me courage for the next step. Amen."},
 {title:"My Soul Finds Rest in God",passage:"Psalm 62:1–2",scriptureRef:"Psalm 62:1–2",scripture:"Truly my soul finds rest in God; my salvation comes from him. Truly he is my rock and my salvation; he is my fortress, I will never be shaken.",
  body:["<strong>David repeats himself here — “Truly… Truly…” — as if talking his own soul into rest.</strong> He does not say his circumstances are calm. He says his soul finds rest in God, in the middle of people who were plotting against him. Rest, for David, had an address, and it was a Person.",
  "Rock, salvation, fortress: three pictures of something that does not move. Everything else in life shifts — health, money, people's opinions — but God does not. A soul resting on Him can be troubled without being shaken loose.",
  "God had said it through Isaiah, in {0}: in quietness and trust is your strength. Quietness is not weakness; it is strength that has stopped panicking. Today, let your soul practice what David practiced. Say it until you believe it: truly, my soul finds rest in God."],
  inlineRefs:[{ref:"Isaiah 30:15",tip:"In repentance and rest is your salvation, in quietness and trust is your strength."}],
  reflect:"What has been shaking you lately? Speak David's words over it slowly, and let your soul rest on the Rock that does not move.",
  prayer:"God, You are my rock, my salvation, and my fortress. My soul finds rest in You alone. Quiet my inner noise today, and keep me unshaken in Your care. Amen."},
 {title:"A Fortified Tower",passage:"Proverbs 18:10",scriptureRef:"Proverbs 18:10",scripture:"The name of the Lord is a fortified tower; the righteous run to it and are safe.",
  body:["<strong>In the ancient world, a fortified tower was where you ran when the enemy came</strong> — thick walls, high ground, safety. This proverb says the name of the Lord is that tower. Not a place, but a Person; not walls of stone, but the character of God Himself, revealed in His name.",
  "Notice the verb: the righteous <em>run</em> to it. Safety is not found by standing still and hoping trouble passes. It is found by running — in prayer, in trust, in calling on His name — to the One who is safe. Running to God is never running away; it is running home.",
  "David sang the same truth in {0}: You have been my refuge, a strong tower against the foe. Whatever is pressing on you today — fear, temptation, trouble — you have somewhere to run, and Someone who will not turn you away."],
  inlineRefs:[{ref:"Psalm 61:3",tip:"For you have been my refuge, a strong tower against the foe."}],
  reflect:"When trouble comes, where do you usually run first? What would it look like today to run to the name of the Lord — to pray before you panic?",
  prayer:"Lord, Your name is my fortified tower. I run to You now with everything that threatens my peace. Keep me safe in You, high above the reach of fear. Amen."},
 {title:"Cast Your Cares on Him",passage:"Psalm 55:22",scriptureRef:"Psalm 55:22",scripture:"Cast your cares on the Lord and he will sustain you; he will never let the righteous be shaken.",
  body:["<strong>David wrote this psalm betrayed by a close friend, wanting to fly away like a dove.</strong> His heart was in anguish, and he did not hide it from God. But the psalm lands here: cast your cares on the Lord. The pain is real, and so is the place to put it.",
  "To cast is to throw — to get the weight off your own shoulders and onto stronger ones. And the promise attached is not that God will instantly remove every care, but that He will sustain <em>you</em>: hold you up, keep you from being shaken loose, carry you through what He does not immediately take away.",
  "Another psalmist knew the inside of this comfort, in {0}: when anxiety was great within me, Your consolation brought me joy. God's nearness can bring joy even before circumstances change. Throw your cares, one by one, and let Him sustain you today."],
  inlineRefs:[{ref:"Psalm 94:19",tip:"When anxiety was great within me, your consolation brought me joy."}],
  reflect:"What care are you carrying that you were never meant to carry alone? Name it, cast it on the Lord in prayer, and thank Him that He will sustain you.",
  prayer:"Lord, here are my cares — I cast them on You, one by one. Sustain me today as You promised. Do not let me be shaken, and let Your consolation bring me joy. Amen."},
 {title:"Do Everything in Love",passage:"1 Corinthians 16:14",scriptureRef:"1 Corinthians 16:14",scripture:"Do everything in love.",
  body:["<strong>Four words that cover the whole of life: do everything in love.</strong> Not only the big, visible things — everything. The email, the errand, the difficult conversation, the unseen chore. Paul ends a long, practical letter with this single filter for all of it.",
  "Love here is not a feeling we wait for but a way we choose to act — patiently, kindly, seeking the other person's good. {0} calls love the garment over all the other virtues, binding them together. Without love, even good deeds can turn cold; with love, even small deeds carry heaven's warmth.",
  "This is a verse to carry into ordinary moments. Before you speak, send, decide, or react today, run it through the filter: can I do this in love? It will change more of your day than you expect — and more of the people around you, too."],
  inlineRefs:[{ref:"Colossians 3:14",tip:"And over all these virtues put on love, which binds them all together in perfect unity."}],
  reflect:"What is one ordinary thing on your plate today that you could deliberately do in love? Picture the person it touches, and ask God to fill the act with His love.",
  prayer:"Lord, teach me to do everything in love today — the seen and the unseen, the easy and the hard. Let Your love be the motive behind my words and my work. Amen."},
 {title:"His Love Endures Forever",passage:"Psalm 136:1",scriptureRef:"Psalm 136:1",scripture:"Give thanks to the Lord, for he is good. His love endures forever.",
  body:["<strong>Psalm 136 repeats one line twenty-six times: His love endures forever.</strong> Through creation, through the exodus, through every rescue and every low place, the refrain never changes. It is as if the psalmist wants the truth worn into us by repetition, the way water shapes stone.",
  "Endures means it outlasts. It outlasts our moods, our failures, our seasons of distance, even our lifetimes. {0} says His faithfulness continues through all generations — the love that held your grandparents in faith is the same love holding you, and it will hold those who come after you.",
  "Some days we need a refrain more than an argument. When feelings fluctuate and circumstances argue otherwise, answer with the psalm: His love endures forever. Say it over your past, your present, and your future. It is true of all three."],
  inlineRefs:[{ref:"Psalm 100:5",tip:"For the Lord is good and his love endures forever; his faithfulness continues through all generations."}],
  reflect:"Where in your story can you already see that His love has endured? Thank Him for it specifically, and trust the same love for the chapter you are in now.",
  prayer:"Lord, You are good, and Your love endures forever. Thank You that it has never failed me and never will. Let that refrain steady my heart today. Amen."},
 {title:"Delight Yourself in the Lord",passage:"Psalm 37:4",scriptureRef:"Psalm 37:4",scripture:"Take delight in the Lord, and he will give you the desires of your heart.",
  body:["<strong>This promise is often read backwards, as if God were a means to get what we want.</strong> David puts delight first: take delight in the Lord — in Him, not only in His gifts — and watch what happens to your desires. They begin to change, to align with His heart, and then He delights to fulfil them.",
  "To delight in God is to enjoy Him: His presence, His word, His goodness, the way you enjoy a beloved friend. {0} describes that joy — filled with joy in His presence, eternal pleasures at His right hand. God is not a duty to endure but a delight to discover.",
  "As we delight in Him, He quietly reshapes what we long for, until His desires and ours are one. Bring your heart's desires to Him honestly today — and first, simply enjoy Him. He is better than everything we ask Him for."],
  inlineRefs:[{ref:"Psalm 16:11",tip:"You make known to me the path of life; you will fill me with joy in your presence, with eternal pleasures at your right hand."}],
  reflect:"What do you most desire right now? Bring it to God honestly — and before asking, spend a moment simply delighting in who He is.",
  prayer:"Lord, teach me to delight in You above Your gifts. Shape the desires of my heart to match Yours, and fulfil them in Your good time and way. Amen."},
 {title:"A Cheerful Heart",passage:"Proverbs 17:22",scriptureRef:"Proverbs 17:22",scripture:"A cheerful heart is good medicine, but a crushed spirit dries up the bones.",
  body:["<strong>Long before modern medicine, Solomon knew the heart and body are connected.</strong> A cheerful heart does us good like medicine; a crushed spirit drains the very bones. God cares about our inner life, not as an afterthought, but because He made us whole people.",
  "This is not a command to fake cheerfulness, and it is never a reason to shame a crushed spirit — God draws near to the crushed, as we read elsewhere. It is an invitation to tend the heart: with gratitude, with laughter, with good company, with the word of God. {0} observes that a happy heart even shows on the face.",
  "Small things are medicine here. A walk, a song, a thank-you, a verse carried through the day. Ask God today for a cheerful heart — not denial of trouble, but the deep gladness that can live alongside it, because He is near."],
  inlineRefs:[{ref:"Proverbs 15:13",tip:"A happy heart makes the face cheerful, but heartache crushes the spirit."}],
  reflect:"What simple thing reliably lifts your heart — music, nature, a friend, a favourite verse? Make room for it today, and receive it as God's good medicine.",
  prayer:"Lord, You know the state of my heart better than I do. Where it is crushed, comfort me; where it can be cheerful, awaken gladness. Be my good medicine today. Amen."},
 {title:"God Is at Work in You",passage:"Philippians 2:13",scriptureRef:"Philippians 2:13",scripture:"For it is God who works in you to will and to act in order to fulfill his good purpose.",
  body:["<strong>You are not a self-improvement project. You are God's work in progress — and He is the worker.</strong> Paul says God works in us both to will and to act: He shapes even our desires, then empowers the doing. The Christian life is not us straining for God, but God working in us as we yield.",
  "This takes the pressure off in the best way. The change we long for — patience, purity, courage, love — is not manufactured by willpower. {0} calls us God's handiwork, created in Christ Jesus for good works He prepared in advance. He designed the work and He supplies the power.",
  "Our part is cooperation: staying close, saying yes, taking the next step He prompts. If you feel stuck today, remember the Worker has not stopped. He who began the work is still in the workshop, and His purpose for you is good."],
  inlineRefs:[{ref:"Ephesians 2:10",tip:"For we are God's handiwork, created in Christ Jesus to do good works, which God prepared in advance for us to do."}],
  reflect:"Where do you most want God to work in you — a desire to change, a step to take? Yield that place to Him today and take one cooperative step.",
  prayer:"Father, thank You that You are at work in me, shaping my will and empowering my actions. I yield to Your good purpose today. Finish what You have begun in me. Amen."},
 {title:"Do Not Grow Weary",passage:"Galatians 6:9",scriptureRef:"Galatians 6:9",scripture:"Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up.",
  body:["<strong>Doing good can be tiring, especially when nobody notices and nothing seems to change.</strong> Paul knew that weariness, and he does not scold it. He points past it: at the proper time we will reap a harvest. Seeds do their work underground, in the dark, long before anything green appears.",
  "The proper time is God's time, not ours, and that is the hard part. We want the harvest on our schedule. But a farmer who digs up the seed to check on it ruins the crop. Faith keeps sowing — kindness, prayer, integrity, love — and trusts the God of the harvest with the timing.",
  "When weariness tempts you to quit, {0} gives the remedy: consider Jesus, who endured such opposition, so that you will not grow weary and lose heart. Look at Him, then take the next small step of good. The harvest is coming."],
  inlineRefs:[{ref:"Hebrews 12:3",tip:"Consider him who endured such opposition from sinners, so that you will not grow weary and lose heart."}],
  reflect:"Where have you grown weary in doing good? Bring that weariness to Jesus, and ask Him for strength to sow one more seed today.",
  prayer:"Lord, I am weary in places, and tempted to give up. Renew my heart as I consider Jesus. Help me to keep doing good, trusting You for the harvest in Your proper time. Amen."},
 {title:"Close to the Brokenhearted",passage:"Psalm 34:18",scriptureRef:"Psalm 34:18",scripture:"The Lord is close to the brokenhearted and saves those who are crushed in spirit.",
  body:["<strong>When our hearts break, we often assume God has moved away. This verse says the opposite:</strong> the Lord is close to the brokenhearted. Not distant, not disappointed — close. Brokenness, in God's economy, is not a barrier to His presence. It is almost an invitation to it.",
  "David wrote this psalm after a season of fear and humiliation, fleeing for his life. He knew what crushed in spirit felt like from the inside. And he testified that God saves such people — not by scolding them to cheer up, but by drawing near and lifting them gently.",
  "{0} paints the same tenderness: He heals the brokenhearted and binds up their wounds. Binding a wound is slow, careful, hands-on work. That is how God treats your heart today — not roughly, not hurriedly, but with a healer's patience. You are not alone in the breaking."],
  inlineRefs:[{ref:"Psalm 147:3",tip:"He heals the brokenhearted and binds up their wounds."}],
  reflect:"Where is your heart broken or your spirit crushed today? Tell God plainly, and let Him be close to you there — no need to tidy up first.",
  prayer:"Lord, thank You that You are close to the brokenhearted. Be close to me today. Bind up my wounds with Your gentle hands, and save me in Your kindness. Amen."},
 {title:"The Good Shepherd",passage:"John 10:11",scriptureRef:"John 10:11",scripture:"I am the good shepherd. The good shepherd lays down his life for the sheep.",
  body:["<strong>Jesus does not call Himself a shepherd, or even a great one. He says, “I am the good shepherd”</strong> — and then defines the goodness: He lays down His life for the sheep. A hired hand runs when the wolf comes. The Good Shepherd stays, and pays the price Himself.",
  "That means your safety does not depend on the strength of your grip on Him, but on the depth of His commitment to you. He has already proven, at the cross, how far He will go for His sheep. There is no wolf, no valley, no night that can make Him abandon what He died to keep.",
  "And His sheep know His voice, as He says in {0}: My sheep listen to my voice; I know them, and they follow me. Known by name, led by voice, kept by love. Today, listen for the Shepherd. He is nearer than the danger."],
  inlineRefs:[{ref:"John 10:27",tip:"My sheep listen to my voice; I know them, and they follow me."}],
  reflect:"Where do you need to hear the Shepherd's voice today above the noise of fear? Quiet yourself, open His word, and listen for the One who knows your name.",
  prayer:"Jesus, my Good Shepherd, thank You for laying down Your life for me. Lead me today, keep me close, and let me know Your voice above every other. Amen."},
 {title:"Your Father Knows",passage:"Matthew 6:32",scriptureRef:"Matthew 6:32",scripture:"For the pagans run after all these things, and your heavenly Father knows that you need them.",
  body:["<strong>Running after things is exhausting — and Jesus says it is also unnecessary.</strong> Your heavenly Father knows that you need them. Before you ask, before you worry, before you even find the words, your needs are already known by Someone who loves you.",
  "Known is not the same as ignored. A good father who knows his child's need acts on it. Jesus presses the point in {0}: if flawed human parents give good gifts to their children, how much more will your Father in heaven give good gifts to those who ask Him. God's knowledge of your need is matched by His generosity.",
  "So prayer is not informing God of something He missed. It is a child coming to a Father who already knows and already cares. Bring your needs today without anxiety and without shame. You are known, and you are provided for."],
  inlineRefs:[{ref:"Matthew 7:11",tip:"If you, then, though you are evil, know how to give good gifts to your children, how much more will your Father in heaven give good gifts to those who ask him!"}],
  reflect:"What need have you been running after anxiously? Bring it to your Father now, remembering He already knows — and He loves to give good gifts.",
  prayer:"Father, thank You that You know what I need before I ask. Free me from anxious running. I bring my needs to You today and trust Your generous care. Amen."},
 {title:"Always Pray, and Not Give Up",passage:"Luke 18:1",scriptureRef:"Luke 18:1",scripture:"Then Jesus told his disciples a parable to show them that they should always pray and not give up.",
  body:["<strong>Jesus told a story about a widow who kept coming back to an unjust judge</strong> — and He told it for one stated reason: that we should always pray and not give up. If persistence moves an unjust judge, how much more will it move a loving Father who delights to answer?",
  "Giving up in prayer usually happens quietly. We pray for a while, see nothing change, and slowly stop bringing it to God. Jesus anticipated that discouragement and answered it in advance: keep praying. Delay is not denial, and silence is not absence. God is at work in ways the waiting does not show us.",
  "He backs the invitation with a promise in {0}: ask and it will be given to you; seek and you will find; knock and the door will be opened. Whatever you have stopped praying about, bring it back today. The door is still there, and so is the Father behind it."],
  inlineRefs:[{ref:"Matthew 7:7",tip:"Ask and it will be given to you; seek and you will find; knock and the door will be opened to you."}],
  reflect:"What prayer have you quietly given up on? Bring it to God again today, and commit to keep bringing it — always pray, and not give up.",
  prayer:"Father, forgive me for the prayers I have abandoned. I bring them back to You today. Teach me to always pray and not give up, trusting Your love and Your timing. Amen."},
 {title:"God Is Faithful in Temptation",passage:"1 Corinthians 10:13",scriptureRef:"1 Corinthians 10:13",scripture:"No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear. But when you are tempted, he will also provide a way out so that you can endure it.",
  body:["<strong>Temptation often whispers that we are uniquely weak, uniquely flawed.</strong> Paul answers: what has overtaken you is common to mankind. You are not a special case of failure. Every believer who ever lived has stood where you stand, and God has been faithful to every one of them.",
  "The promise has two parts. God sets a limit — He will not let you be tempted beyond what you can bear — and He provides a way out. The way out may be a door to walk through, a phone call to make, a verse to hold, a place to leave. Our part is to look for it and take it, rather than negotiating with the temptation.",
  "{0} adds that the Lord will strengthen and protect you from the evil one. You are not left to white-knuckle your way through. Lean on His faithfulness today; it has never once failed."],
  inlineRefs:[{ref:"2 Thessalonians 3:3",tip:"But the Lord is faithful, and he will strengthen you and protect you from the evil one."}],
  reflect:"Where are you most tempted right now? Ask God to show you the way out He has provided — and take it today, before the moment of pressure comes.",
  prayer:"Faithful God, thank You that temptation never exceeds Your care for me. Show me the way out, strengthen me to take it, and protect me from the evil one. Amen."},
 {title:"Be Strong in the Lord",passage:"Ephesians 6:10",scriptureRef:"Ephesians 6:10",scripture:"Finally, be strong in the Lord and in his mighty power.",
  body:["<strong>Paul does not say be strong in yourself. He says be strong in the Lord</strong> — and in His mighty power. The strength for the Christian life is borrowed strength, drawn from a source that never runs dry. Weak people with a mighty God are stronger than they look.",
  "This verse opens Paul's teaching on spiritual armour, and the order matters: before the armour, the source. We do not fight to become strong; we stand in a strength already given. {0} says it from another angle: be strong in the grace that is in Christ Jesus. Grace, not grit, is the supply line.",
  "If you feel weak today — in body, in spirit, in resolve — you are exactly the kind of person this verse was written for. Stop measuring your own strength. Draw on His. In the Lord, and in His mighty power, you have enough for this day."],
  inlineRefs:[{ref:"2 Timothy 2:1",tip:"You then, my son, be strong in the grace that is in Christ Jesus."}],
  reflect:"Where do you feel weakest right now? Instead of trying harder, ask the Lord for His mighty power there, and rest in grace that is stronger than you.",
  prayer:"Lord, I am weak, but You are mighty. Make me strong in You and in Your power today. Let Your grace be my strength in every place I fall short. Amen."},
 {title:"Let Your Light Shine",passage:"Matthew 5:16",scriptureRef:"Matthew 5:16",scripture:"In the same way, let your light shine before others, that they may see your good deeds and glorify your Father in heaven.",
  body:["<strong>Jesus calls His followers the light of the world — and then tells them not to hide it.</strong> A lamp under a bowl helps no one. The light He has put in us is meant to be seen, not for our applause, but so that others glorify our Father in heaven.",
  "Notice how the light shines: through good deeds. Ordinary kindness, honesty, generosity, patience — these are the visible glow of an invisible grace. People may argue with our words, but a life of quiet goodness is hard to dismiss. {0} says we shine among our generation like stars in the sky — simply by being where God placed us, lit by Him.",
  "You do not need a platform to shine. You need a kitchen table, a workplace, a neighbour, a friend. Let the light out today in one good deed done for someone who cannot repay you, and let the glory go where Jesus said it should."],
  inlineRefs:[{ref:"Philippians 2:15",tip:"So that you may become blameless and pure, children of God without fault in a warped and crooked generation. Then you will shine among them like stars in the sky."}],
  reflect:"Who around you is walking in a dark place right now? What is one good deed — small, practical, kind — that could let your light shine for them today?",
  prayer:"Father, thank You for the light of Christ in me. Help me not to hide it. Show me one good deed to do today, and let the glory be Yours. Amen."},
 {title:"Walk in the Way of Love",passage:"Ephesians 5:2",scriptureRef:"Ephesians 5:2",scripture:"And walk in the way of love, just as Christ loved us and gave himself up for us as a fragrant offering and sacrifice to God.",
  body:["<strong>Love, in the Bible, is a way to walk — a daily path, not an occasional feeling.</strong> Paul points us to the pattern: just as Christ loved us and gave Himself up for us. His love was costly, deliberate, and directed at people who had done nothing to earn it. That is the road we are invited onto.",
  "Walking in love will look ordinary most days: forgiving quickly, listening well, giving generously, speaking gently, showing up. It is the accumulation of small self-givings that, Paul says, rises to God like a fragrant offering. Heaven notices what earth overlooks.",
  "Jesus made it a command in {0}: love one another; as I have loved you, so you must love one another. The standard is His love; the supply is also His love, poured into us. Take one step on that road today, toward one person, and trust Him for the strength to walk it."],
  inlineRefs:[{ref:"John 13:34",tip:"A new command I give you: Love one another. As I have loved you, so you must love one another."}],
  reflect:"Toward whom is God asking you to walk in love today — especially where it costs you something? Take one concrete step in that direction.",
  prayer:"Jesus, You loved me and gave Yourself for me. Teach me to walk in the way of love today — costly, kind, and glad. Let my life be a fragrant offering to God. Amen."},
 {title:"God So Loved the World",passage:"John 3:16",scriptureRef:"John 3:16",scripture:"For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.",
  body:["<strong>It is the most famous verse in the Bible, and it still has not been exhausted.</strong> God so loved the world — not the deserving, not the religious, the world — that He gave. Love, in God's hands, is not a sentiment. It gives, and what it gave was His one and only Son.",
  "Notice the wide-open door: whoever believes in Him. Whoever includes you, on your best day and your worst. The promise is not perish, but eternal life — life that begins now, in knowing God, and never ends. This is the centre of the Christian faith in a single sentence.",
  "The next verse guards us from misunderstanding God's heart, in {0}: He did not send His Son to condemn the world, but to save it. If you have pictured God as eager to condemn you, let this verse correct the picture. He came to save, because He so loved."],
  inlineRefs:[{ref:"John 3:17",tip:"For God did not send his Son into the world to condemn the world, but to save the world through him."}],
  reflect:"Read the verse slowly, putting your own name in place of “the world.” What does it stir in you? Thank God today for a love that gave so much.",
  prayer:"Father, thank You for so loving the world — and for loving me — that You gave Your Son. I believe in Him today. Let eternal life fill my ordinary life with hope. Amen."},
 {title:"Jesus Wept",passage:"John 11:33–35",scriptureRef:"John 11:33–35",scripture:"When Jesus saw her weeping, and the Jews who had come along with her also weeping, he was deeply moved in spirit and troubled. “Where have you laid him?” he asked. “Come and see, Lord,” they replied. Jesus wept.",
  body:["<strong>“Jesus wept” — the shortest verse in the Bible — may be one of the most comforting.</strong> Standing at the grave of His friend Lazarus, knowing He was about to raise him, Jesus still wept. He did not skip the sorrow because He knew the ending. He entered it, fully, with tears.",
  "This tells us something essential about God: He is not embarrassed by our grief, and He does not rush us through it. The Son of God cried at a graveside. Our tears are not a failure of faith; they are part of being human in a world where death still stings — and Jesus honoured them with His own.",
  "{0} says we have a high priest who empathises with our weaknesses, tempted in every way as we are. The God we pray to understands sorrow from the inside. Whatever you are grieving today, you grieve with company. Jesus weeps with you — and He also holds the resurrection in His hands."],
  inlineRefs:[{ref:"Hebrews 4:15",tip:"For we do not have a high priest who is unable to empathize with our weaknesses, but we have one who has been tempted in every way, just as we are — yet he did not sin."}],
  reflect:"What sorrow have you been carrying, perhaps quietly? Bring it to Jesus today, who weeps with you, and let Him comfort you in it.",
  prayer:"Jesus, thank You that You wept at a grave and that You understand my sorrow. Be near to me in my grief today, and hold me in the hope of resurrection. Amen."},
 {title:"Making Everything New",passage:"Revelation 21:5",scriptureRef:"Revelation 21:5",scripture:"He who was seated on the throne said, I am making everything new! Then he said, Write this down, for these words are trustworthy and true.",
  body:["<strong>The Bible ends not with everything ending, but with everything being made new.</strong> From the throne itself comes the announcement: I am making everything new. Not discarding the old world, but renewing it — heaven and earth, tears wiped away, death itself undone.",
  "And notice: God insists it be written down, because these words are trustworthy and true. He knows how hard it is to believe, standing where we stand, among broken things. So He signs His name to the promise. The future of God's people is not decay but renewal.",
  "He had been saying it for centuries. In {0} He promised a new thing springing up, a way in the wilderness, streams in the wasteland. If your life has wasteland places today, they are not beyond His making-new. The God on the throne has already announced the ending, and it is good."],
  inlineRefs:[{ref:"Isaiah 43:19",tip:"See, I am doing a new thing! Now it springs up; do you not perceive it? I am making a way in the wilderness and streams in the wasteland."}],
  reflect:"What broken or worn-out place in your life do you most long for God to make new? Bring it to Him today, trusting His trustworthy and true words.",
  prayer:"Lord, thank You that You are making everything new. Renew the worn places in my life, and keep my hope fixed on the day when all things are made new. Amen."},
 {title:"A Place Prepared for You",passage:"John 14:2–3",scriptureRef:"John 14:2–3",scripture:"My Father's house has many rooms; if that were not so, would I have told you that I am going there to prepare a place for you? And if I go and prepare a place for you, I will come back and take you to be with me that you also may be where I am.",
  body:["<strong>Jesus spoke these words to frightened friends on the night before the cross.</strong> Their world was about to fall apart, and His comfort was not denial — it was a destination. My Father's house has many rooms. I am going to prepare a place for you. I will come back and take you to be with me.",
  "Heaven, in Jesus' telling, is first of all a home and a Person: where I am, there you will be also. The rooms matter because He prepared them; the welcome matters because it is His. We are not hoping for a vague somewhere. We are expected, by name, in the Father's house.",
  "Paul marvelled at it in {0}: what no eye has seen and no ear has heard — the things God has prepared for those who love Him. If today feels like exile, remember: a place is being prepared, and the One preparing it is coming back for you."],
  inlineRefs:[{ref:"1 Corinthians 2:9",tip:"However, as it is written: What no eye has seen, what no ear has heard, and what no human mind has conceived — the things God has prepared for those who love him."}],
  reflect:"How does it change today to know a place is being prepared for you, and that Jesus Himself will come for you? Let that hope steady one fear you are carrying.",
  prayer:"Jesus, thank You for preparing a place for me in the Father's house. Keep my heart untroubled as I wait for You. I long to be where You are. Amen."},
 {title:"Watch and Pray",passage:"Matthew 26:41",scriptureRef:"Matthew 26:41",scripture:"Watch and pray so that you will not fall into temptation. The spirit is willing, but the flesh is weak.",
  body:["<strong>In Gethsemane, Jesus found His disciples asleep when He had asked them to watch.</strong> His response was not anger but a kind diagnosis: the spirit is willing, but the flesh is weak. He knows our frame. He knows the gap between what we intend and what we manage.",
  "His remedy is watchfulness joined to prayer. Watch — stay awake to where temptation finds you, to the tired hours and familiar triggers. Pray — because awareness alone is not strength. We bring our weak flesh to a strong Father, before the moment of testing, not only during it.",
  "{0} adds the sober warning that our enemy prowls like a roaring lion. That is not meant to frighten us into hiding, but to wake us into prayer. Today, name your weak place honestly, watch over it, and pray about it first — Jesus' own prescription, given with love."],
  inlineRefs:[{ref:"1 Peter 5:8",tip:"Be alert and of sober mind. Your enemy the devil prowls around like a roaring lion looking for someone to devour."}],
  reflect:"Where is your flesh weakest — what time, place, or mood? Watch over it today, and pray about it now, before temptation comes knocking.",
  prayer:"Lord, my spirit is willing but my flesh is weak, and You understand. Teach me to watch and pray. Keep me awake, alert, and dependent on You today. Amen."},
 {title:"The Word Became Flesh",passage:"John 1:14",scriptureRef:"John 1:14",scripture:"The Word became flesh and made his dwelling among us. We have seen his glory, the glory of the one and only Son, who came from the Father, full of grace and truth.",
  body:["<strong>God did not shout His love from a distance. He moved into the neighbourhood.</strong> The Word became flesh — real flesh, with hunger and tiredness and tears — and made His dwelling among us. The eternal God took on a human life so that we could know Him face to face.",
  "John says we have seen His glory, and then describes it in two words: grace and truth. Not grace without truth, which would be soft; not truth without grace, which would crush. In Jesus, the two meet perfectly. Every word He spoke and every person He touched carried both.",
  "It began, John says in {0}, before time itself: in the beginning was the Word, and the Word was God. The baby in the manger was the Maker of the stars. If you ever wonder whether God understands human life, remember: He lived one. He is not far from you today."],
  inlineRefs:[{ref:"John 1:1",tip:"In the beginning was the Word, and the Word was with God, and the Word was God."}],
  reflect:"What does it mean to you that God made His dwelling among us — that He understands your life from the inside? Thank Him today for coming so near.",
  prayer:"Lord Jesus, thank You for becoming flesh and dwelling among us, full of grace and truth. Make Your dwelling in my heart today, and let me know You more nearly. Amen."},
 {title:"Immanuel, God With Us",passage:"Isaiah 7:14",scriptureRef:"Isaiah 7:14",scripture:"Therefore the Lord himself will give you a sign: The virgin will conceive and give birth to a son, and will call him Immanuel.",
  body:["<strong>Seven centuries before Bethlehem, God gave a sign and a name: Immanuel — God with us.</strong> The promise was spoken to a frightened king, but its reach was far wider. God was announcing His intention for the whole human story: not God against us, not God far from us, but God with us.",
  "Matthew tells us the sign came true in Jesus, quoting Isaiah directly in {0}: they will call Him Immanuel, which means God with us. In Christ, the with-ness of God became flesh and blood — eating with sinners, touching lepers, weeping at graves, dying on a cross, rising again.",
  "That name is still true today. In the hospital room, the quiet house, the long night, the ordinary Tuesday — God with us. You do not have to summon His presence by being good enough. Immanuel is who He is. Rest in the with-ness of God today."],
  inlineRefs:[{ref:"Matthew 1:23",tip:"The virgin will conceive and give birth to a son, and they will call him Immanuel (which means God with us)."}],
  reflect:"Where do you most need to know that God is with you right now? Speak His name over that place: Immanuel, God with us — God with me.",
  prayer:"Immanuel, thank You for being God with us, and God with me. In every place I go today, remind me that I never go alone. Stay near, Lord. Amen."},
 {title:"The Prince of Peace",passage:"Isaiah 9:6",scriptureRef:"Isaiah 9:6",scripture:"For to us a child is born, to us a son is given, and the government will be on his shoulders. And he will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.",
  body:["<strong>Isaiah piles up names for the coming child, and every one of them is good news.</strong> Wonderful Counselor for our confusion. Mighty God for our weakness. Everlasting Father for our orphaned hearts. Prince of Peace for our wars — the wars around us and the wars within us.",
  "Peace, in the Bible, is more than the absence of conflict. It is wholeness, things set right, life as it was meant to be. And it comes not as a programme but as a Person, a Prince whose government rests on His shoulders — shoulders that would one day carry a cross.",
  "Paul says it plainly in {0}: He Himself is our peace. Not merely the giver of peace, but peace itself, in person. Whatever is at war in you today, bring it to the Prince. His reign is gentle, and His peace is real."],
  inlineRefs:[{ref:"Ephesians 2:14",tip:"For he himself is our peace, who has made the two groups one and has destroyed the barrier, the dividing wall of hostility."}],
  reflect:"Which of His names do you most need today — Counselor, Mighty God, Everlasting Father, or Prince of Peace? Call on Him by that name in prayer.",
  prayer:"Prince of Peace, reign in my heart today. Be my Wonderful Counselor in confusion and my Mighty God in weakness. Let Your peace settle every war within me. Amen."},
 {title:"By His Wounds We Are Healed",passage:"Isaiah 53:5",scriptureRef:"Isaiah 53:5",scripture:"But he was pierced for our transgressions, he was crushed for our iniquities; the punishment that brought us peace was on him, and by his wounds we are healed.",
  body:["<strong>Isaiah saw the cross seven hundred years early, and he saw it personally:</strong> pierced for our transgressions, crushed for our iniquities. Not for His own — He had none. The punishment that brought us peace was on Him. Peace with God was purchased, and the price was His wounds.",
  "This is the heart of the gospel: substitution. He took what we deserved so that we could receive what He deserved — forgiveness, peace, healing of the deepest kind. {0} echoes Isaiah word for word: by His wounds you have been healed. The healing begins with our sin-sick souls, and one day it will reach everything.",
  "If guilt has been accusing you, come back to this verse. The punishment has already fallen — on Him. You do not need to punish yourself into God's favour. Receive the peace His wounds bought, and walk today as someone healed and forgiven."],
  inlineRefs:[{ref:"1 Peter 2:24",tip:"He himself bore our sins in his body on the cross, so that we might die to sins and live for righteousness; by his wounds you have been healed."}],
  reflect:"What guilt or shame have you been carrying that Jesus already carried? Lay it at the cross today, and receive the peace His wounds purchased for you.",
  prayer:"Jesus, thank You for being pierced for my transgressions and crushed for my iniquities. By Your wounds I am healed. Let Your peace rule in my heart today. Amen."},
 {title:"He Has Risen",passage:"Matthew 28:6",scriptureRef:"Matthew 28:6",scripture:"He is not here; he has risen, just as he said. Come and see the place where he lay.",
  body:["<strong>The angel's announcement at the tomb is the hinge of history: He is not here; He has risen, just as He said.</strong> The women came expecting a corpse and found an empty grave and a promise kept. Jesus had told them this would happen. Death could not hold the Author of life.",
  "Just as He said — those four words carry the whole credibility of our faith. The resurrection was not an accident or a legend added later; it was predicted, promised, and then witnessed. Because He rose, every other promise He made stands on solid ground, including the promise of our own resurrection.",
  "Jesus had declared it beforehand in {0}: I am the resurrection and the life; the one who believes in me will live, even though they die. Whatever looks dead in your life today — hope, health, a relationship, a dream — the risen Christ is still in the business of empty tombs."],
  inlineRefs:[{ref:"John 11:25",tip:"Jesus said to her, I am the resurrection and the life. The one who believes in me will live, even though they die."}],
  reflect:"Where do you need resurrection hope today? Bring that dead-looking place to the risen Jesus, and trust the One who keeps His word.",
  prayer:"Risen Lord, thank You that the tomb is empty and Your promises are true. Breathe resurrection life into the dead places of my life today. I trust You. Amen."},
 {title:"The Advocate Who Teaches",passage:"John 14:26",scriptureRef:"John 14:26",scripture:"But the Advocate, the Holy Spirit, whom the Father will send in my name, will teach you all things and will remind you of everything I have said to you.",
  body:["<strong>Jesus promised His friends they would not be left as orphans.</strong> The Father would send the Advocate — the Holy Spirit, the Helper who comes alongside — to teach them all things and remind them of everything Jesus said. The Christian life was never meant to be lived on memory and effort alone.",
  "Notice the Spirit's gentle work: teaching and reminding. He brings the right verse to mind at the right moment, nudges the conscience, comforts the heart, and makes the words of Jesus living and personal. When a Scripture suddenly speaks to your exact situation, that is often the Advocate at work.",
  "He also empowers, as Jesus promised in {0}: you will receive power when the Holy Spirit comes on you. Teacher, reminder, comforter, power — all in one Person, given to every believer. You are not alone in your faith today. The Advocate is with you, and in you."],
  inlineRefs:[{ref:"Acts 1:8",tip:"But you will receive power when the Holy Spirit comes on you; and you will be my witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth."}],
  reflect:"Where do you need the Holy Spirit's help today — to teach you, remind you, comfort you, or empower you? Ask Him specifically, and listen for His gentle leading.",
  prayer:"Holy Spirit, my Advocate and Helper, teach me today and remind me of the words of Jesus. Comfort my heart and fill me with Your power. Thank You for never leaving me alone. Amen."},
 {title:"Hope, Spoken to a Heavy Soul",passage:"Psalm 42:11",scriptureRef:"Psalm 42:11",scripture:"Why, my soul, are you downcast? Why so disturbed within me? Put your hope in God, for I will yet praise him, my Savior and my God.",
  body:["<strong>The psalmist does not pretend his soul is fine — he speaks to it honestly.</strong> He asks the question many of us are afraid to ask out loud: Why am I so downcast? Why is there this heaviness I cannot shake? Scripture makes room for that question. Bringing it to God is not a lack of faith; it is often where faith begins again.",
  "Notice he does not wait until he feels better before he hopes. He tells his soul where to look: “Put your hope in God.” Feelings are real, but they are not the whole truth. The psalmist cannot yet see how God will lift him, so he borrows hope from what he knows of God’s character — “my Savior and my God.” Some days, that is enough to hold on to.",
  "He says, “I will <em>yet</em> praise him,” and that little word <em>yet</em> carries a promise. It looks ahead to a day he cannot see. The same hope is spoken in {0} — <em>“Wait for the Lord; be strong and take heart and wait for the Lord.”</em> If your soul is heavy today, you do not have to force a song. You can quietly tell your soul the truth, and wait."],
  inlineRefs:[{ref:"Psalm 27:14",tip:"Wait for the Lord; be strong and take heart and wait for the Lord."}],
  reflect:"What would you say honestly to your own soul today? Name the heaviness before God, then finish the sentence: “I will yet praise Him, because…”",
  prayer:"Lord, my soul feels downcast, and I bring that to You without hiding it. Teach me to put my hope in You, my Savior and my God, even before I can see the change. I will yet praise You. Amen."},
 {title:"When Flesh and Heart Fail",passage:"Psalm 73:26",scriptureRef:"Psalm 73:26",scripture:"My flesh and my heart may fail, but God is the strength of my heart and my portion forever.",
  body:["<strong>There is a quiet honesty in this verse: flesh fails, and hearts fail too.</strong> Bodies grow tired. Strength runs out. Courage that felt steady yesterday can feel thin today. The psalmist does not deny any of that. He simply refuses to let it be the last word about his life.",
  "“But God…” — those two words turn the whole verse. When our own strength is not enough, God becomes the strength of our heart. And He is our “portion,” the word used for an inheritance, the share that is truly ours. Other things can be lost, spent, or taken. God cannot. What He gives of Himself, He gives forever.",
  "That is why we can rest even in weakness, as {0} reminds us — <em>“He gives strength to the weary and increases the power of the weak.”</em> You do not have to be strong enough for everything today. You only need the God who is strong, and who has made Himself your portion."],
  inlineRefs:[{ref:"Isaiah 40:29",tip:"He gives strength to the weary and increases the power of the weak."}],
  reflect:"Where do you feel your own strength failing right now? What would it look like to receive God, rather than your own effort, as your portion there?",
  prayer:"Lord, my flesh and my heart may fail, but You do not. Be the strength of my heart today, and remind me that You are my portion forever. I rest in what cannot be taken from me. Amen."},
 {title:"Through the Waters, Not Alone",passage:"Isaiah 43:2",scriptureRef:"Isaiah 43:2",scripture:"When you pass through the waters, I will be with you; and when you pass through the rivers, they will not sweep over you. When you walk through the fire, you will not be burned; the flames will not set you ablaze.",
  body:["<strong>God does not say <em>if</em> you pass through the waters. He says <em>when</em>.</strong> Trouble is not a sign that God has left us, and deep water is not proof that we have taken a wrong turn. Some seasons are simply deep. The promise is not that we will be kept from every river, but that we will not go through it alone.",
  "Listen to how personal the promise is: “I will be with you.” Not an angel sent in His place, not strength from a distance — God Himself, present in the water and in the fire. The rivers will not sweep over you. The flames will not have the final say. What surrounds you does not get to decide how your story ends.",
  "God’s people learned this at the sea long before Isaiah spoke, in {0} — <em>“The Israelites went through the sea on dry ground, with a wall of water on their right and on their left.”</em> Whatever you are passing through today, you are passing <em>through</em> it. And you are not passing through it by yourself."],
  inlineRefs:[{ref:"Exodus 14:22",tip:"The Israelites went through the sea on dry ground, with a wall of water on their right and on their left."}],
  reflect:"What waters or fire are you passing through right now? How does it change things to hear God say, “I will be with you,” rather than, “I will keep you from it”?",
  prayer:"Lord, You know the waters I am in. Thank You that I do not pass through them alone. Keep me from being swept away, and let Your presence be my peace in the middle of it. Amen."},
 {title:"He Delights in You With Singing",passage:"Zephaniah 3:17",scriptureRef:"Zephaniah 3:17",scripture:"The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing.",
  body:["<strong>It is one thing to believe God tolerates us. It is another to hear that He delights in us.</strong> Zephaniah says the Lord rejoices over His people with singing. The God who made the stars sings over the people He has saved. Let that settle for a moment: heaven’s joy is not only something we feel toward God — it is something God feels toward us.",
  "He is also “the Mighty Warrior who saves,” so His delight is not weak or sentimental. The same God who fights for His people rests in love over them. In His love He no longer rebukes; the striving, the shame, the fear of never being enough — He quiets all of it. We do not have to earn a song He is already singing.",
  "This is the same love Jesus spoke of in {0} — <em>“As the Father has loved me, so have I loved you. Now remain in my love.”</em> Today, instead of trying harder to be worthy of God’s attention, try resting in it. You are with Him, and He is with you, and there is singing."],
  inlineRefs:[{ref:"John 15:9",tip:"As the Father has loved me, so have I loved you. Now remain in my love."}],
  reflect:"Do you picture God delighting in you, or mostly disappointed in you? What would change today if you believed He rejoices over you with singing?",
  prayer:"Lord, thank You that You are with me and that You delight in me. Quiet my shame with Your love, and teach me to rest in the song You sing over Your people. Amen."},
 {title:"Blessed Are Those Who Mourn",passage:"Matthew 5:4",scriptureRef:"Matthew 5:4",scripture:"Blessed are those who mourn, for they will be comforted.",
  body:["<strong>Jesus calls mourners blessed — not because grief is good, but because comfort is coming.</strong> He does not rush past sorrow or tell hurting people to cheer up. On the hillside, among ordinary people carrying ordinary losses, Jesus looked at the ones with tears and spoke a blessing over them.",
  "Grief can make us feel far from God, as if our tears were a problem to hide. Jesus says the opposite. Mourning is a place where God draws near with comfort. The promise is in the future — “they <em>will be</em> comforted” — which means it is all right if comfort has not fully arrived yet. Hope can be true before it is felt.",
  "Paul gives God a tender name in {0} — <em>“Praise be to the God and Father of our Lord Jesus Christ, the Father of compassion and the God of all comfort.”</em> If you are mourning today, you are not outside the blessing. You are exactly who Jesus was talking about, and comfort is on its way."],
  inlineRefs:[{ref:"2 Corinthians 1:3",tip:"Praise be to the God and Father of our Lord Jesus Christ, the Father of compassion and the God of all comfort."}],
  reflect:"What loss are you carrying quietly right now? Bring it to Jesus by name, and ask Him for the comfort He promised to those who mourn.",
  prayer:"Lord Jesus, You see my grief and You do not turn away from it. Comfort me in the places that still ache, and hold me with the hope that sorrow will not last forever. Amen."},
 {title:"While He Was Still Far Off",passage:"Luke 15:20",scriptureRef:"Luke 15:20",scripture:"So he got up and went to his father. But while he was still a long way off, his father saw him and was filled with compassion for him; he ran to his son, threw his arms around him and embraced him.",
  body:["<strong>The father saw his son while he was still a long way off — which means he had been watching.</strong> Every day, perhaps, he looked down that road. The son had wasted everything and rehearsed a speech about being unworthy. But before a word of it could be spoken, the father ran.",
  "In that culture, a dignified father did not run. He waited to be approached. This father gathered up his robes and hurried toward the child who had shamed him, and embraced him before the apology was finished. That is the heart of God toward people who turn for home: compassion moves first, and it moves quickly.",
  "It is the same welcome promised in {0} — <em>“Come near to God and he will come near to you.”</em> You do not have to clean yourself up before you come, or finish the whole journey before you are loved. Turn toward home, even from a long way off, and you will find the Father already coming to meet you."],
  inlineRefs:[{ref:"James 4:8",tip:"Come near to God and he will come near to you."}],
  reflect:"Is there a place where you feel “a long way off” from God? What is one small step toward home you could take today, trusting He is already watching for you?",
  prayer:"Father, thank You that You see me even when I feel far away, and that Your compassion runs to meet me. I turn toward home today. Hold me in Your embrace and make me new. Amen."},
 {title:"Nothing Can Separate Us",passage:"Romans 8:38-39",scriptureRef:"Romans 8:38-39",scripture:"For I am convinced that neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God that is in Christ Jesus our Lord.",
  body:["<strong>Paul makes a list of everything that might separate us from God’s love — and then closes every door.</strong> Death and life. The present and the future. Height and depth. Powers seen and unseen. He searches the whole of creation for something stronger than the love of God, and he comes back empty-handed.",
  "This matters on the days we feel separated. Feelings can whisper that we have gone too far, failed too often, or waited too long. Paul answers with conviction, not mood: “I am convinced.” God’s love for us in Christ is not held together by our grip on Him, but by His hold on us.",
  "Jesus said the same of His sheep in {0} — <em>“I give them eternal life, and they shall never perish; no one will snatch them out of my hand.”</em> Whatever today holds — whatever the present brings or the future threatens — it cannot do the one thing you fear most. It cannot separate you from His love."],
  inlineRefs:[{ref:"John 10:28",tip:"I give them eternal life, and they shall never perish; no one will snatch them out of my hand."}],
  reflect:"Which item on Paul’s list worries you most — the present, the future, something in your past? Read the verse again with that fear in mind, and let it answer you.",
  prayer:"Lord, thank You that nothing in all creation can separate me from Your love in Christ Jesus. When I feel far away, remind me that I am held, and that Your hold does not fail. Amen."},
 {title:"Never Will I Leave You",passage:"Hebrews 13:5",scriptureRef:"Hebrews 13:5",scripture:"Keep your lives free from the love of money and be content with what you have, because God has said, “Never will I leave you; never will I forsake you.”",
  body:["<strong>Contentment grows where we believe we are not alone.</strong> The writer of Hebrews links the two together: we can loosen our grip on money and on having more, because God has promised never to leave us. Much of our grasping comes from a quiet fear that we will be left with nothing. God answers that fear with His presence.",
  "Notice the promise is doubled: “Never will I leave you; never will I forsake you.” In the original language it is stronger still — never, never, never. God repeats Himself because we are slow to believe it. People leave. Circumstances change. Resources run low. God does not.",
  "He spoke these same words to Joshua in {0} — <em>“I will never leave you nor forsake you.”</em> Whatever you have or do not have today, you have Him. And a life that has Him, even in a season of little, is never truly empty."],
  inlineRefs:[{ref:"Joshua 1:5",tip:"No one will be able to stand against you all the days of your life. As I was with Moses, so I will be with you; I will never leave you nor forsake you."}],
  reflect:"Where does the fear of not having enough show up in your life? How might God’s promise never to leave you make contentment possible there?",
  prayer:"Lord, thank You for promising never to leave me and never to forsake me. Teach my heart contentment, and free me from grasping after more out of fear. You are with me, and that is enough. Amen."},
 {title:"He Cares for You",passage:"1 Peter 5:7",scriptureRef:"1 Peter 5:7",scripture:"Cast all your anxiety on him because he cares for you.",
  body:["<strong>Peter does not say cast <em>some</em> of your anxiety on Him. He says <em>all</em> of it.</strong> The big fears and the small, nagging ones. The worry you can explain and the one you cannot. Nothing is too heavy for God to carry, and nothing is too small for Him to care about.",
  "The reason given is beautifully simple: “because he cares for you.” We do not cast our anxiety on a distant God who might be bothered by it. We cast it on a Father who cares — personally, tenderly, about you. Casting is an act of trust, like throwing a weight onto shoulders stronger than ours and letting go.",
  "Jesus invited the same trust in {0} — <em>“Come to me, all you who are weary and burdened, and I will give you rest.”</em> You were not made to carry everything by yourself. Name the anxiety, hand it over, and let the God who cares for you do the carrying."],
  inlineRefs:[{ref:"Matthew 11:28",tip:"Come to me, all you who are weary and burdened, and I will give you rest."}],
  reflect:"What anxiety have you been carrying as if it were yours alone? Name it plainly, and picture yourself casting it — all of it — onto the God who cares for you.",
  prayer:"Lord, I cast all my anxiety on You — not some of it, all of it — because You care for me. Take the weight I was never meant to carry, and give my heart rest. Amen."},
 {title:"Fearfully and Wonderfully Made",passage:"Psalm 139:13-14",scriptureRef:"Psalm 139:13-14",scripture:"For you created my inmost being; you knit me together in my mother’s womb. I praise you because I am fearfully and wonderfully made; your works are wonderful, I know that full well.",
  body:["<strong>Before anyone knew your name, God was already at work making you.</strong> David pictures God knitting — careful, close, unhurried work. You are not an accident or an afterthought. Your inmost being, the parts no one else sees, were formed by hands that knew exactly what they were doing.",
  "“Fearfully and wonderfully made” means made with awe and made with wonder. That can be hard to believe on days when we only see our flaws. But David’s praise is not based on how he feels about himself; it is based on who made him. “Your works are wonderful,” he says — and he counts himself among them.",
  "The same psalm begins with God’s nearness in {0} — <em>“You have searched me, Lord, and you know me.”</em> You are known all the way through, and still wonderfully made. Today, receive that as gift rather than argument: the Maker’s work is wonderful, and so, by His grace, are you."],
  inlineRefs:[{ref:"Psalm 139:1",tip:"You have searched me, Lord, and you know me."}],
  reflect:"What part of how God made you is hardest to receive as “wonderful”? Thank Him for one specific thing about your life or body that He knit together with care.",
  prayer:"Lord, thank You for creating my inmost being and knitting me together with care. Help me to praise You because I am fearfully and wonderfully made, and to rest in being fully known by You. Amen."},
 {title:"What God Meant for Good",passage:"Genesis 50:20",scriptureRef:"Genesis 50:20",scripture:"You intended to harm me, but God intended it for good to accomplish what is now being done, the saving of many lives.",
  body:["<strong>Joseph did not pretend that what his brothers did was good.</strong> He named it honestly — they had intended harm. Yet looking back over years of betrayal, slavery, and prison, he could also see another hand at work. God had been quietly bringing life out of what was meant to destroy him.",
  "That does not make the hard years easy, and it does not require us to call pain a blessing. It means pain is not the final author of the story. The Lord can take even what was broken by others and weave it into a purpose we could not have seen at the time.",
  "Paul puts the same hope this way in {0} — <em>“And we know that in all things God works for the good of those who love him”</em> — not that all things are good, but that God is at work in all of them. Today, you can trust Him with the parts of your story you still do not understand."],
  inlineRefs:[{ref:"Romans 8:28",tip:"And we know that in all things God works for the good of those who love him, who have been called according to his purpose."}],
  reflect:"Is there a painful chapter you are still waiting to understand? Bring it to God honestly today, without pretending it did not hurt, and ask Him to show you where His hand has been at work.",
  prayer:"Lord, You see the whole story when I can only see a part of it. Take what was meant for harm and work it for good, in Your time and in Your way. Help me to trust You while I wait. Amen."},
 {title:"He Goes Before You",passage:"Deuteronomy 31:8",scriptureRef:"Deuteronomy 31:8",scripture:"The Lord himself goes before you and will be with you; he will never leave you nor forsake you. Do not be afraid; do not be discouraged.",
  body:["<strong>Before Israel took a single step into a new land, God promised to go first.</strong> Moses was nearing the end of his life, and the people faced a future they could not picture. Into that uncertainty, God did not give them a map. He gave them His presence.",
  "That is still how He leads us. We may not know what a new season, a hard conversation, or an unknown road will hold. But we never walk into it ahead of God. He goes before us, He stays with us, and He does not leave when the way grows difficult.",
  "The same promise is repeated in {0} — <em>“Never will I leave you; never will I forsake you”</em> — a word steady enough to carry into whatever comes next. You do not have to be unafraid to take the next step. You only have to remember who goes with you."],
  inlineRefs:[{ref:"Hebrews 13:5",tip:"Never will I leave you; never will I forsake you."}],
  reflect:"What unknown are you facing right now? Picture the Lord already there, ahead of you, and take one small, faithful step today in that confidence.",
  prayer:"Lord, thank You for going before me and for staying with me. When I am afraid or discouraged, remind me that I am never alone and never forsaken. Lead me one step at a time. Amen."},
 {title:"After the Night of Weeping",passage:"Psalm 30:5",scriptureRef:"Psalm 30:5",scripture:"For his anger lasts only a moment, but his favor lasts a lifetime; weeping may stay for the night, but rejoicing comes in the morning.",
  body:["<strong>David does not deny the night.</strong> Weeping may stay, he says — it may settle in like a guest who does not leave quickly. Scripture makes room for real sorrow, for tears that last longer than we wished they would.",
  "But the night is not given the last word. God's favor lasts a lifetime, far longer than the season of grief. Morning, in God's hands, is not wishful thinking. It is a promise that sorrow has a limit, even when we cannot yet see the light changing.",
  "David testifies to it later in {0} — <em>“You turned my wailing into dancing; you removed my sackcloth and clothed me with joy”</em> — the same God who met him in the night met him again at dawn. If you are still in the night, hold on. Morning is coming."],
  inlineRefs:[{ref:"Psalm 30:11",tip:"You turned my wailing into dancing; you removed my sackcloth and clothed me with joy."}],
  reflect:"Are you in a night season right now? Tell God honestly how long it has felt, and thank Him that His favor lasts longer than your sorrow.",
  prayer:"Lord, You know the tears of this night. Thank You that Your favor lasts a lifetime and that rejoicing comes in the morning. Hold me until the light returns, and renew my hope in You. Amen."},
 {title:"A Heart of Wisdom",passage:"Psalm 90:12",scriptureRef:"Psalm 90:12",scripture:"Teach us to number our days, that we may gain a heart of wisdom.",
  body:["<strong>Moses does not ask for more days. He asks for wisdom within the days he has.</strong> To number our days is not to live in fear of the end. It is to remember, gently and honestly, that our time is a gift — and gifts are meant to be received with care.",
  "When we remember that days are limited, small things come into focus. A kind word matters. Time with the people we love matters. Quiet moments with God matter. Wisdom is often simply learning what deserves our attention, and what can be let go.",
  "The prayer continues in {0} — <em>“Satisfy us in the morning with your unfailing love, that we may sing for joy and be glad all our days”</em> — because a wise heart is also a grateful one. Today is one of the days God has given. Receive it slowly, and well."],
  inlineRefs:[{ref:"Psalm 90:14",tip:"Satisfy us in the morning with your unfailing love, that we may sing for joy and be glad all our days."}],
  reflect:"If you treated today as a gift rather than a given, what would you do differently? Choose one small thing — a call, a kindness, a quiet prayer — and do it today.",
  prayer:"Lord, teach me to number my days and to gain a heart of wisdom. Satisfy me with Your unfailing love, and help me spend this day on what truly matters. Amen."},
 {title:"In Its Own Season",passage:"Ecclesiastes 3:1",scriptureRef:"Ecclesiastes 3:1",scripture:"There is a time for everything, and a season for every activity under the heavens:",
  body:["<strong>Not everything in life happens at the same time, and that is not a failure.</strong> There are seasons for planting and seasons for waiting, seasons for building and seasons for rest. The Teacher of Ecclesiastes reminds us that God has set a rhythm to life that we do not control.",
  "We often grow anxious when our season does not match someone else's, or when a longed-for change is slow to come. But a seed underground is not forgotten. A quiet season is not a wasted one. God is at work in the timing as much as in the outcome.",
  "As {0} says — <em>“He has made everything beautiful in its time”</em> — beauty often arrives on God's schedule, not ours. Whatever season you are in today, you can trust the One who appointed it."],
  inlineRefs:[{ref:"Ecclesiastes 3:11",tip:"He has made everything beautiful in its time. He has also set eternity in the human heart; yet no one can fathom what God has done from beginning to end."}],
  reflect:"What season would you say you are in right now — planting, waiting, harvesting, or resting? Ask God what faithfulness looks like in this season, rather than the next one.",
  prayer:"Lord, thank You that there is a time for everything under heaven. Help me to be patient in this season, to trust Your timing, and to believe You are making things beautiful in their time. Amen."},
 {title:"Strength Given to the Weary",passage:"Isaiah 40:29",scriptureRef:"Isaiah 40:29",scripture:"He gives strength to the weary and increases the power of the weak.",
  body:["<strong>God does not wait for us to feel strong before He helps us.</strong> He gives strength to the weary — to people who have already reached the end of their own. Weakness, in this verse, is not a disqualification. It is the very place where God's power is given.",
  "That is good news on the days when you have nothing left to offer. You do not need to summon energy you do not have or pretend you are fine. You can come to God exactly as tired as you are, and receive what only He can supply.",
  "The psalmist knew this exchange well, writing in {0} — <em>“My flesh and my heart may fail, but God is the strength of my heart and my portion forever”</em> — a strength that does not depend on ours. Rest in that today, and let Him carry what you cannot."],
  inlineRefs:[{ref:"Psalm 73:26",tip:"My flesh and my heart may fail, but God is the strength of my heart and my portion forever."}],
  reflect:"Where do you feel most weary right now — in body, mind, or heart? Bring that exact weariness to God, and ask Him for the strength He promises to give.",
  prayer:"Lord, I am weary, and I bring my weakness to You without pretending. Thank You for giving strength to the weary and power to the weak. Be the strength of my heart today. Amen."},
 {title:"Rooted by the Water",passage:"Jeremiah 17:7–8",scriptureRef:"Jeremiah 17:7–8",scripture:"But blessed is the one who trusts in the Lord, whose confidence is in him. They will be like a tree planted by the water that sends out its roots by the stream. It does not fear when heat comes; its leaves are always green. It has no worries in a year of drought and never fails to bear fruit.",
  body:["<strong>The tree in Jeremiah's picture is not blessed because the heat never comes.</strong> Heat comes. Drought comes. The difference is where its roots are. Planted by the water, it draws life from a source deeper than the weather.",
  "Trusting the Lord works the same way. It does not spare us hard seasons, but it roots us in something the hard season cannot dry up. Quiet prayer, God's Word, and steady confidence in Him are roots going down toward the stream, even when nothing green is visible yet.",
  "Psalm 1 paints the same tree in {0} — <em>“That person is like a tree planted by streams of water, which yields its fruit in season and whose leaf does not wither”</em> — fruit in its season, from roots that stayed near the water. Keep your roots near Him today."],
  inlineRefs:[{ref:"Psalm 1:3",tip:"That person is like a tree planted by streams of water, which yields its fruit in season and whose leaf does not wither—whatever they do prospers."}],
  reflect:"When the heat comes, where do your roots draw from? Choose one simple way to stay near the water today — a psalm read slowly, a quiet prayer, a moment of stillness with God.",
  prayer:"Lord, my confidence is in You. Plant me deep by Your living water, so that when heat and drought come, my roots hold and my leaves stay green. Keep me trusting You in every season. Amen."},
 {title:"Though I Sit in Darkness",passage:"Micah 7:8",scriptureRef:"Micah 7:8",scripture:"Do not gloat over me, my enemy! Though I have fallen, I will rise. Though I sit in darkness, the Lord will be my light.",
  body:["<strong>Micah does not deny that he has fallen, or that he sits in darkness.</strong> His hope is not built on pretending. It is built on a Person: “the Lord will be my light.” Even seated in the dark, he speaks of rising.",
  "There are seasons when we cannot see the way forward and have little strength to stand. This verse gives us words for those seasons. Falling is not the end of the story for God's people, and darkness is not a place God refuses to enter. He becomes our light there.",
  "David sang the same confidence in {0} — <em>“The Lord is my light and my salvation—whom shall I fear?”</em> — not because the danger was gone, but because the Light was present. If you sit in darkness today, you do not sit there alone."],
  inlineRefs:[{ref:"Psalm 27:1",tip:"The Lord is my light and my salvation—whom shall I fear? The Lord is the stronghold of my life—of whom shall I be afraid?"}],
  reflect:"Is there an area of your life that feels dark or fallen right now? Speak Micah's words over it in prayer: “Though I sit in darkness, the Lord will be my light.”",
  prayer:"Lord, You know where I have fallen and where the darkness feels close. Be my light, lift me up in Your time, and remind me that falling is not the end of my story. Amen."},
 {title:"Yet I Will Rejoice",passage:"Habakkuk 3:17–18",scriptureRef:"Habakkuk 3:17–18",scripture:"Though the fig tree does not bud and there are no grapes on the vines, though the olive crop fails and the fields produce no food, though there are no sheep in the pen and no cattle in the stalls, yet I will rejoice in the Lord, I will be joyful in God my Savior.",
  body:["<strong>Habakkuk lists his losses one by one before he rejoices.</strong> No buds, no grapes, no olives, no food, no sheep, no cattle. This is not cheerfulness that ignores reality. It is worship chosen in full view of an empty field.",
  "His joy rests not in the harvest but in the Harvester — “God my Savior.” Circumstances can fail us in ways we never expected, yet God Himself does not fail. Rejoicing, here, is an act of trust: a decision to anchor the heart in who God is when everything else has given way.",
  "David made a similar choice in {0} — <em>“But I trust in your unfailing love; my heart rejoices in your salvation”</em> — rejoicing in God's love before the trouble had passed. Whatever your field looks like today, there is still a Savior to rejoice in."],
  inlineRefs:[{ref:"Psalm 13:5",tip:"But I trust in your unfailing love; my heart rejoices in your salvation."}],
  reflect:"What “empty field” are you looking at right now? Name it honestly before God, then finish Habakkuk's sentence for yourself: “Yet I will rejoice in the Lord, because…”",
  prayer:"Lord, even when the fields look empty, You are still God my Savior. Teach my heart to rejoice in You, to trust Your unfailing love, and to find joy that circumstances cannot take away. Amen."},
 {title:"Enough for Today",passage:"Matthew 6:34",scriptureRef:"Matthew 6:34",scripture:"Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.",
  body:["<strong>Jesus does not tell us that tomorrow will have no trouble.</strong> He tells us not to carry tomorrow's trouble today. Worry borrows sorrow from a day that has not arrived yet, and asks us to pay for it with today's peace.",
  "There is a quiet mercy in living one day at a time. God gives grace for today — strength for today's work, comfort for today's sorrow, provision for today's needs. Tomorrow will come with its own grace, from the same faithful Father.",
  "Peter gives us somewhere to put the weight in {0} — <em>“Cast all your anxiety on him because he cares for you”</em> — not because the concerns are small, but because His care is great. Lay tomorrow down, and receive today as it comes."],
  inlineRefs:[{ref:"1 Peter 5:7",tip:"Cast all your anxiety on him because he cares for you."}],
  reflect:"What worry about tomorrow are you carrying today? Name it, cast it on the Lord in prayer, and ask Him for grace for just this one day.",
  prayer:"Lord Jesus, thank You for teaching me to live one day at a time. I cast my anxiety about tomorrow on You, because You care for me. Give me grace and peace for today. Amen."},
 {title:"When It Cannot Be Done",passage:"Mark 10:27",scriptureRef:"Mark 10:27",scripture:"Jesus looked at them and said, “With man this is impossible, but not with God; all things are possible with God.”",
  body:["<strong>Some doors look closed from every side we can see.</strong> The disciples had just asked who could possibly be saved, and Jesus did not soften the truth: with man, it is impossible. Yet He did not leave them staring at the closed door. He turned their eyes from human strength to God, with whom all things are possible.",
  "This is not a promise that God will do everything we imagine, in the way or at the time we prefer. It is something deeper and steadier. Salvation itself rests not on our ability to climb to God, but on His grace coming down to us. Where our resources end, His do not.",
  "So bring Him the thing you have quietly called impossible — the hardened heart, the broken pattern, the need you cannot meet. Pray without pretending you can fix it, and rest in the God who can. As {0} reminds us, no word from God will ever fail."],
  inlineRefs:[{ref:"Luke 1:37",tip:"For no word from God will ever fail."}],
  reflect:"What have you been treating as impossible because you were measuring it only by your own strength? Name it before God today, and leave it in His hands.",
  prayer:"Lord, I confess how quickly I measure everything by what I can do. Teach me to trust Your power and Your grace, especially where I see no way forward. Do what only You can do, in Your wisdom and time. Amen."},
 {title:"Peace in the Middle of Trouble",passage:"John 16:33",scriptureRef:"John 16:33",scripture:"“I have told you these things, so that in me you may have peace. In this world you will have trouble. But take heart! I have overcome the world.”",
  body:["<strong>Jesus never promised His followers a trouble-free life.</strong> On the night before the cross, He spoke plainly: in this world you will have trouble. Yet in the same breath He offered peace — not peace that waits for circumstances to improve, but peace found in Him while trouble is still present.",
  "That honesty is a kindness. We do not have to wonder whether hardship means God has left us, or whether our faith has failed. Jesus told us trouble would come, and He told us why we can take heart: He has overcome the world. The outcome does not rest on the strength of our grip, but on His victory.",
  "Today, you may not be able to remove the trouble, but you can return to the One who has overcome it. Breathe slowly, and remember His words. As {0} assures us, God is with us and will not leave us to face this alone."],
  inlineRefs:[{ref:"Isaiah 41:10",tip:"So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand."}],
  reflect:"Where do you need Christ's peace today — not after the trouble passes, but in the middle of it? Sit quietly with His words: “Take heart! I have overcome the world.”",
  prayer:"Lord Jesus, thank You for telling me the truth about trouble and for giving me peace in Yourself. When my heart is unsettled, help me take heart in Your victory and rest in Your presence. Amen."},
 {title:"Power for an Ordinary Witness",passage:"Acts 1:8",scriptureRef:"Acts 1:8",scripture:"“But you will receive power when the Holy Spirit comes on you; and you will be my witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth.”",
  body:["<strong>The first witnesses were not asked to be impressive; they were promised power.</strong> Before Jesus sent His followers out, He told them to wait for the Holy Spirit. The mission would reach to the ends of the earth, but it would begin at home, in Jerusalem, among familiar faces and ordinary days.",
  "That pattern still comforts us. Witness is not mainly about having every answer or speaking with polish. It is about a life touched by the Spirit — telling what Jesus has done, loving people well, and speaking of Him with humility when the moment comes. God supplies what our personalities cannot.",
  "Ask the Holy Spirit to fill you afresh today, and look first at the place nearest you: your home, your street, your work. As {0} teaches, God's work is done not by human might, but by His Spirit."],
  inlineRefs:[{ref:"Zechariah 4:6",tip:"“Not by might nor by power, but by my Spirit,” says the Lord Almighty."}],
  reflect:"Who is in your “Jerusalem” — the people closest to you? Pray for one person by name today, and ask the Spirit for a quiet opportunity to show or speak of Christ's love.",
  prayer:"Holy Spirit, fill me with Your power and make me a faithful witness to Jesus. Begin in the ordinary places of my life, and give me courage, love, and the right words at the right time. Amen."},
 {title:"Joyful, Patient, Faithful",passage:"Romans 12:12",scriptureRef:"Romans 12:12",scripture:"Be joyful in hope, patient in affliction, faithful in prayer.",
  body:["<strong>In one short verse, Paul gives us a way to live through every season.</strong> Be joyful in hope — because our future rests in God's hands. Be patient in affliction — because suffering is not the end of the story. Be faithful in prayer — because we are never meant to carry life alone.",
  "These three belong together. Hope keeps joy alive when circumstances give little reason for it. Patience keeps us from giving up while we wait. Prayer keeps us close to God in both the waiting and the hoping, turning our worries into words spoken to a Father who listens.",
  "You may not feel joyful, patient, and faithful all at once today. Begin with the one you can practice: a prayer, offered honestly. As {0} encourages us, waiting on the Lord is never wasted time."],
  inlineRefs:[{ref:"Psalm 27:14",tip:"Wait for the Lord; be strong and take heart and wait for the Lord."}],
  reflect:"Which of these three do you most need today — joy in hope, patience in affliction, or faithfulness in prayer? Bring that one need to God now.",
  prayer:"Father, teach me to be joyful in hope, patient in affliction, and faithful in prayer. Hold my heart steady in every season, and keep me close to You. Amen."},
 {title:"Renewed Day by Day",passage:"2 Corinthians 4:16-18",scriptureRef:"2 Corinthians 4:16–18",scripture:"Therefore we do not lose heart. Though outwardly we are wasting away, yet inwardly we are being renewed day by day. For our light and momentary troubles are achieving for us an eternal glory that far outweighs them all. So we fix our eyes not on what is seen, but on what is unseen, since what is seen is temporary, but what is unseen is eternal.",
  body:["<strong>Paul knew what it was to feel worn down, yet he refused to lose heart.</strong> Outwardly, age, illness, and trouble take their toll. Inwardly, something quieter and stronger is happening: God is renewing His people day by day, even when the mirror and the calendar tell a harder story.",
  "Paul does not call our troubles light because they feel small. He calls them light and momentary only when they are weighed against eternal glory. That is a matter of where we fix our eyes. What is seen is real, but it is temporary; what is unseen is eternal, and it is where our true life is kept.",
  "Today, ask God for today's renewal — not strength for the whole road, just grace for this day. As {0} says, present sufferings are not worth comparing with the glory still to come."],
  inlineRefs:[{ref:"Romans 8:18",tip:"I consider that our present sufferings are not worth comparing with the glory that will be revealed in us."}],
  reflect:"Where do you feel worn down outwardly? Ask God to show you one sign of His inward renewal, however small, and thank Him for it.",
  prayer:"Lord, when I am tempted to lose heart, renew me inwardly day by day. Fix my eyes on what is eternal, and carry me with Your grace through what is temporary. Amen."},
 {title:"More Than We Ask or Imagine",passage:"Ephesians 3:20",scriptureRef:"Ephesians 3:20",scripture:"Now to him who is able to do immeasurably more than all we ask or imagine, according to his power that is at work within us,",
  body:["<strong>Our prayers are often smaller than God's ability.</strong> Paul ends his prayer for the Ephesians by turning to praise: God is able to do immeasurably more than all we ask or imagine. Not slightly more, not barely enough — immeasurably more, according to His power at work within us.",
  "This does not mean God is a machine for granting wishes. It means our imagination is not the limit of His goodness. He may answer differently than we pictured, and sometimes more deeply: changing us, sustaining us, opening doors we never thought to knock on. His power is already at work, even before we see the result.",
  "Pray boldly today, and then trust Him with the shape of the answer. As {0} declares, nothing is too hard for the Lord who made heaven and earth."],
  inlineRefs:[{ref:"Jeremiah 32:17",tip:"Ah, Sovereign Lord, you have made the heavens and the earth by your great power and outstretched arm. Nothing is too hard for you."}],
  reflect:"What prayer have you been keeping small because you doubted God could do more? Bring it to Him honestly today, and leave room for His greater answer.",
  prayer:"Father, You are able to do immeasurably more than all I ask or imagine. Enlarge my trust, work powerfully within me, and answer according to Your perfect wisdom. Amen."},
 {title:"Strength to Endure with Patience",passage:"Colossians 1:11",scriptureRef:"Colossians 1:11",scripture:"being strengthened with all power according to his glorious might so that you may have great endurance and patience,",
  body:["<strong>God's strength is not only for dramatic moments; it is for enduring ones.</strong> Paul prayed that the Colossians would be strengthened with all power according to God's glorious might — and the purpose was great endurance and patience. Heaven's power, given for the long, quiet work of holding on.",
  "We often ask God to remove the hard thing quickly. Sometimes He does. But often He gives something just as miraculous: the strength to remain kind, faithful, and hopeful while the hard thing lasts longer than we wanted. Patience like that is not weakness; it is power under control.",
  "If today calls for endurance more than escape, ask for His strength by name. As {0} promises, God gives strength to the weary and increases the power of the weak."],
  inlineRefs:[{ref:"Isaiah 40:29",tip:"He gives strength to the weary and increases the power of the weak."}],
  reflect:"Where do you need endurance and patience rather than a quick change? Ask God to strengthen you there, and take the next faithful step.",
  prayer:"Lord, strengthen me with all power according to Your glorious might. Give me great endurance and patience, and keep my heart gentle and faithful while I wait. Amen."},
 {title:"Sure of What We Cannot See",passage:"Hebrews 11:1",scriptureRef:"Hebrews 11:1",scripture:"Now faith is confidence in what we hope for and assurance about what we do not see.",
  body:["<strong>Faith is not pretending; it is confidence in what we cannot yet see.</strong> The writer of Hebrews defines faith as assurance about realities beyond our sight — God's promises, His presence, the future He has prepared. The men and women who follow in that chapter acted on what God said before they saw how it would turn out.",
  "We live much of life in that same gap. We pray and wait. We obey and wonder. We hold to promises while circumstances seem to argue against them. Faith does not deny what we see; it simply trusts that what God has said is more certain than what we feel.",
  "Hold on today to one promise of God, even if you cannot see its fulfillment yet. As {0} puts it plainly, we live by faith, not by sight."],
  inlineRefs:[{ref:"2 Corinthians 5:7",tip:"For we live by faith, not by sight."}],
  reflect:"Which promise of God are you holding by faith right now, without visible proof? Say it aloud today as an act of trust.",
  prayer:"Lord, give me confidence in what I hope for and assurance about what I do not see. Strengthen my faith to trust Your word above my circumstances. Amen."},
 {title:"Let Perseverance Finish",passage:"James 1:2-4",scriptureRef:"James 1:2–4",scripture:"Consider it pure joy, my brothers and sisters, whenever you face trials of many kinds, because you know that the testing of your faith produces perseverance. Let perseverance finish its work so that you may be mature and complete, not lacking anything.",
  body:["<strong>James does not tell us trials feel joyful; he tells us to consider them so.</strong> It is a choice of perspective, made because we know something about what trials do. The testing of faith produces perseverance, and perseverance, given time, makes us mature and complete, not lacking anything.",
  "That word “let” matters. We are tempted to interrupt the process — to escape, to numb, to give up early. James invites us to let perseverance finish its work, trusting that God is forming something in us that comfort alone never could. The trial is not the goal; the maturity is.",
  "You do not have to enjoy today's difficulty to trust God's purpose in it. As {0} traces the same path, suffering produces perseverance, perseverance character, and character hope."],
  inlineRefs:[{ref:"Romans 5:3–4",tip:"We also glory in our sufferings, because we know that suffering produces perseverance; perseverance, character; and character, hope."}],
  reflect:"Where might God be growing perseverance in you right now? Instead of only asking for the trial to end, ask what He is forming in you through it.",
  prayer:"Father, help me consider trials with trust rather than despair. Let perseverance finish its work in me, and make me mature and complete in Christ. Amen."},
 {title:"The Knock at the Door",passage:"Revelation 3:20",scriptureRef:"Revelation 3:20",scripture:"Here I am! I stand at the door and knock. If anyone hears my voice and opens the door, I will come in and eat with that person, and they with me.",
  body:["<strong>Jesus knocks; He does not force the door.</strong> To a church that had grown lukewarm and self-satisfied, the risen Christ spoke with surprising gentleness: “Here I am! I stand at the door and knock.” He could command, but He invites. He waits to be welcomed in.",
  "And notice what He promises — not merely forgiveness from a distance, but fellowship at a table: “I will come in and eat with that person, and they with me.” In the ancient world, sharing a meal meant friendship and belonging. That is what Jesus offers anyone who hears His voice and opens the door.",
  "Perhaps today you need to open a door you have kept closed — a room of your life, a habit, a hurt, a whole heart. As {0} promises, the Father and the Son make their home with those who love Him."],
  inlineRefs:[{ref:"John 14:23",tip:"Anyone who loves me will obey my teaching. My Father will love them, and we will come to them and make our home with them."}],
  reflect:"Is there a door in your life where Jesus has been knocking? What would opening it to Him look like today, in one concrete step?",
  prayer:"Lord Jesus, thank You for standing at the door and knocking with such patience. I open my heart to You again today; come in, and let me enjoy fellowship with You. Amen."},
];
// Data file override — if assets/data.js loaded above and its lists are
// well-formed, they replace the built-in Verse of the Day and devotion
// lists. Each list is checked on its own: a missing file, or a malformed
// entry in one list, quietly leaves the built-in copy of that list in
// place, so the single self-contained file keeps working on its own.
// This runs before anything renders either list, so the Today page, the
// home-page devotion preview, and the Verse of the Day (rotation, Listen,
// Copy, Another verse) all read from the same source either way.
(function(){
  var data=(typeof window!=='undefined'&&window.FAITH_DATA)||null;
  if(!data||typeof data!=='object') return;
  function isText(v){ return typeof v==='string'&&v.trim().length>0; }
  function validVerses(list){
    return Array.isArray(list)&&list.length>0&&list.every(function(v){
      return !!v&&isText(v.text)&&isText(v.ref);
    });
  }
  function validDevotions(list){
    return Array.isArray(list)&&list.length>0&&list.every(function(d){
      if(!d||!isText(d.title)||!isText(d.passage)||!isText(d.scriptureRef)||
         !isText(d.scripture)||!isText(d.reflect)||!isText(d.prayer)) return false;
      if(!Array.isArray(d.body)||d.body.length===0||!d.body.every(isText)) return false;
      if(!Array.isArray(d.inlineRefs)) return false;
      return d.inlineRefs.every(function(r){ return !!r&&isText(r.ref)&&isText(r.tip); });
    });
  }
  if(validVerses(data.dailyVerses)){
    dailyVerses=data.dailyVerses;
    // The first 16 carry themes for the Scripture page explorer, so keep
    // that page reading those from the same file when they are present —
    // and keep the extra built-in verses after them, so the page
    // still holds five verses for every theme.
    var themed=data.dailyVerses.slice(0,16);
    if(themed.length===16&&themed.every(function(v){ return isText(v.theme); })) verses=themed.concat(verses.slice(16));
  }
  if(validDevotions(data.devotions)) devotions=data.devotions;
})();
function renderDevotion(d){
  document.getElementById('devotionTitle').textContent=d.title;
  document.getElementById('devotionDate').textContent=niceDate+" • Based on "+d.passage;
  document.getElementById('devotionScriptureText').textContent='“'+d.scripture+'”';
  var cite=document.getElementById('devotionScriptureRef');
  cite.textContent=d.scriptureRef; cite.setAttribute('data-tipref',d.scriptureRef); cite.setAttribute('data-tip',d.scripture);
  var bodyEl=document.getElementById('devotionBody'); bodyEl.innerHTML='';
  d.body.forEach(function(para){
    var p=document.createElement('p');
    var parts=para.split(/\{(\d+)\}/);
    parts.forEach(function(part,idx){
      if(idx%2===1){
        var r=d.inlineRefs[parseInt(part,10)]; if(!r) return;
        var s=document.createElement('span'); s.className='vref'; s.tabIndex=0; s.setAttribute('role','link');
        s.setAttribute('data-tipref',r.ref); s.setAttribute('data-tip',r.tip); s.textContent=r.ref;
        p.appendChild(s);
      }else if(part){
        var tmp=document.createElement('span'); tmp.innerHTML=part;
        while(tmp.firstChild) p.appendChild(tmp.firstChild);
      }
    });
    bodyEl.appendChild(p);
  });
  document.getElementById('devotionReflect').textContent=d.reflect;
  var prayerEl=document.getElementById('devotionPrayer');
  prayerEl.innerHTML='<strong>Prayer:</strong> <em></em>';
  prayerEl.querySelector('em').textContent=d.prayer;
}
// Christmas pin: every year, Christmas Eve shows "The Prince of Peace"
// and Christmas Day shows "Immanuel, God With Us", whatever the rotation
// would otherwise land on those dates (in a non-leap year it would show
// "He Has Risen" and "The Advocate Who Teaches"). Every other day keeps
// the plain rotation untouched. The two are looked up by title in
// whichever list is in use — the assets/data.js list when it loaded, the
// built-in list above when it didn't — so the pin holds either way, in
// leap years too; if a title is ever renamed, that date quietly falls
// back to the rotation.
var devotionIdx=dayIndex()%devotions.length;
(function(){
  var pinnedTitle=null;
  if(now.getMonth()===11&&now.getDate()===24) pinnedTitle='The Prince of Peace';
  if(now.getMonth()===11&&now.getDate()===25) pinnedTitle='Immanuel, God With Us';
  if(!pinnedTitle) return;
  for(var i=0;i<devotions.length;i++){
    if(devotions[i].title===pinnedTitle){ devotionIdx=i; return; }
  }
})();
renderDevotion(devotions[devotionIdx]);
// Home page preview of today's devotion — kept in step with the Today page.
(function(){
  var d=devotions[devotionIdx]; if(!d) return;
  var t=document.getElementById('homeDevotionTitle'); if(t) t.textContent=d.title;
  var p=document.getElementById('homeDevotionPassage'); if(p) p.textContent='Based on '+d.passage;
  var s=document.getElementById('homeDevotionScripture'); if(s) s.textContent='“'+d.scripture+'”';
  var r=document.getElementById('homeDevotionRef');
  if(r){ r.textContent=d.scriptureRef; r.setAttribute('data-tipref',d.scriptureRef); r.setAttribute('data-tip',d.scripture); }
})();

// Verse of day - deterministic by day of year
function dayIndex(){ var start=new Date(now.getFullYear(),0,0); return Math.floor((now-start)/86400000); }
// dayIndex() is 1 on Jan 1, so subtract 1: Jan 1 shows the first verse and
// Dec 31 of a leap year shows the 366th.
var votdIdx=(dayIndex()-1)%dailyVerses.length;
function showVotd(i){ var v=dailyVerses[i]; document.getElementById('votdText').textContent='“'+v.text+'”'; var r=document.getElementById('votdRef'); r.textContent=v.ref; r.setAttribute('data-tip',v.text); r.setAttribute('data-tipref',v.ref); }
showVotd(votdIdx);
// Today's podcast episode — forty quiet episodes in a weekday rotation
// (Adam, Dec 30, 2026): a new episode Monday through Friday, and
// Friday's episode stays up Saturday and Sunday until Monday. Anchored
// so Wed Dec 30, 2026 plays episode 15, continuing where the old daily
// rotation left off; it counts up one each weekday through all forty,
// then starts back at 1, continuously across the year boundary.
(function(){
  var episodes=[
    {title:'The Shepherd Who Stays Close',ref:'Psalm 23',duration:'4 minutes 58 seconds',desc:'A quiet Psalm 23 devotion about the Shepherd who leads us beside quiet waters and stays close through every valley.',src:'assets/podcast-the-shepherd-who-stays-close.mp3'},
    {title:'Rest for the Weary',ref:'Matthew 11:28',duration:'5 minutes 16 seconds',desc:'Jesus invites the weary and burdened to come to Him and rest — a gentle word for tired hearts.',src:'assets/podcast-rest-for-the-weary.mp3'},
    {title:'Do Not Fear, For I Am With You',ref:'Isaiah 41:10',duration:'5 minutes 8 seconds',desc:'God\u2019s promise to strengthen, help, and uphold us — for the days when fear feels close.',src:'assets/podcast-do-not-fear-for-i-am-with-you.mp3'},
    {title:'Peace for Anxious Hearts',ref:'Philippians 4:6\u20137',duration:'5 minutes 18 seconds',desc:'Bringing our worries to God in prayer, and receiving the peace that guards our hearts and minds.',src:'assets/podcast-peace-for-anxious-hearts.mp3'},
    {title:'Mercies New Every Morning',ref:'Lamentations 3:22\u201323',duration:'5 minutes 10 seconds',desc:'Great is His faithfulness — a morning reminder that God\u2019s mercies never come to an end.',src:'assets/podcast-mercies-new-every-morning.mp3'},
    {title:'Be Still and Rest in His Peace',ref:'John 14:27 / Psalm 46:10',duration:'5 minutes 10 seconds',desc:'The peace Jesus leaves with us, and the quiet trust of being still and knowing He is God.',src:'assets/podcast-be-still-and-rest-in-his-peace.mp3'},
    {title:'Filled With Hope',ref:'Romans 15:13',duration:'4 minutes 54 seconds',desc:'May the God of hope fill you with all joy and peace — a blessing to carry into the day.',src:'assets/podcast-filled-with-hope.mp3'},
    {title:'A Grateful Heart',ref:'Psalm 100',duration:'5 minutes 20 seconds',desc:'Enter His gates with thanksgiving — a joyful reminder of all the reasons we have to be grateful.',src:'assets/podcast-a-grateful-heart.mp3'},
    {title:'Near to the Brokenhearted',ref:'Psalm 34:18',duration:'5 minutes 8 seconds',desc:'The Lord is close to the brokenhearted — comfort for the days when your heart feels heavy.',src:'assets/podcast-near-to-the-brokenhearted.mp3'},
    {title:'Strength for Today',ref:'Isaiah 40:28\u201331',duration:'5 minutes 11 seconds',desc:'Those who hope in the Lord will renew their strength — encouragement for when you feel worn out.',src:'assets/podcast-strength-for-today.mp3'},
    {title:'Light in the Darkness',ref:'John 1:1\u20135',duration:'5 minutes 14 seconds',desc:'The light shines in the darkness, and the darkness has not overcome it — hope that holds in hard seasons.',src:'assets/podcast-light-in-the-darkness.mp3'},
    {title:'Forgiven and Free',ref:'Psalm 103:8\u201312',duration:'5 minutes 8 seconds',desc:'As far as the east is from the west, so far has He removed our transgressions from us.',src:'assets/podcast-forgiven-and-free.mp3'},
    {title:'Joy That Stays',ref:'John 15:9\u201311',duration:'5 minutes 17 seconds',desc:'Remain in His love, and His joy will be in you — a joy that stays, whatever the day brings.',src:'assets/podcast-joy-that-stays.mp3'},
    {title:'Trust While You Wait',ref:'Psalm 27:13\u201314',duration:'5 minutes 13 seconds',desc:'Wait for the Lord; be strong and take heart — trusting God in the in-between seasons.',src:'assets/podcast-trust-while-you-wait.mp3'},
    {title:'Held in His Hand',ref:'John 10:28\u201329',duration:'5 minutes 4 seconds',desc:'No one can snatch us out of His hand — resting in the safety of being held by Jesus and the Father.',src:'assets/podcast-held-in-his-hand.mp3'},
    {title:'Grace for Today',ref:'2 Corinthians 12:9',duration:'4 minutes 57 seconds',desc:'My grace is sufficient for you — God\u2019s strength made perfect in our weakness, one day at a time.',src:'assets/podcast-grace-for-today.mp3'},
    {title:'Walk in Love',ref:'Ephesians 5:1\u20132',duration:'5 minutes 10 seconds',desc:'Follow God\u2019s example and walk in the way of love, just as Christ loved us and gave Himself for us.',src:'assets/podcast-walk-in-love.mp3'},
    {title:'God Hears Prayer',ref:'Psalm 65:2',duration:'4 minutes 58 seconds',desc:'You who answer prayer — a quiet reminder that God hears us when we come to Him.',src:'assets/podcast-god-hears-prayer.mp3'},
    {title:'New Life in Christ',ref:'2 Corinthians 5:17',duration:'5 minutes 2 seconds',desc:'If anyone is in Christ, the new creation has come — the old has gone, the new is here.',src:'assets/podcast-new-life-in-christ.mp3'},
    {title:'The Shepherd Knows You',ref:'John 10:14\u201315, 27',duration:'4 minutes 55 seconds',desc:'I am the good shepherd; I know my sheep — known, loved, and led by Jesus Himself.',src:'assets/podcast-the-shepherd-knows-you.mp3'},
    {title:'Prince of Peace',ref:'Isaiah 9:6',duration:'5 minutes 11 seconds',desc:'Wonderful Counselor, Mighty God, Prince of Peace — resting in who Jesus is for us today.',src:'assets/podcast-prince-of-peace.mp3'},
    {title:'The Lord Is My Light',ref:'Psalm 27:1',duration:'5 minutes',desc:'The Lord is my light and my salvation; whom shall I fear? — courage for the days when the way ahead feels dark.',src:'assets/podcast-the-lord-is-my-light.mp3'},
    {title:'Streams in the Desert',ref:'Isaiah 43:19',duration:'4 minutes 45 seconds',desc:'See, I am doing a new thing — God making streams in the desert, even in dry and weary seasons.',src:'assets/podcast-streams-in-the-desert.mp3'},
    {title:'Abide in My Love',ref:'John 15:9\u201310',duration:'4 minutes 59 seconds',desc:'As the Father has loved me, so have I loved you — now remain in my love, and rest in the love of Jesus.',src:'assets/podcast-abide-in-my-love.mp3'},
    {title:'His Love Endures Forever',ref:'Psalm 136:1',duration:'5 minutes 17 seconds',desc:'Give thanks to the Lord, for He is good; His love endures forever — gratitude for a love that never runs out.',src:'assets/podcast-his-love-endures-forever.mp3'},
    {title:'Be Strong and Courageous',ref:'Joshua 1:9',duration:'4 minutes 50 seconds',desc:'Be strong and courageous, for the Lord your God will be with you wherever you go — strength for the road ahead.',src:'assets/podcast-be-strong-and-courageous.mp3'},
    {title:'The God Who Sees Me',ref:'Genesis 16:13',duration:'4 minutes 55 seconds',desc:'You are the God who sees me — comfort in knowing God sees us, knows us, and has not forgotten us.',src:'assets/podcast-the-god-who-sees-me.mp3'},
    {title:'Cast Your Cares on Him',ref:'1 Peter 5:7',duration:'5 minutes 7 seconds',desc:'Cast all your anxiety on Him because He cares for you — laying our worries down in His hands.',src:'assets/podcast-cast-your-cares-on-him.mp3'},
    {title:'A Lamp for My Feet',ref:'Psalm 119:105',duration:'4 minutes 47 seconds',desc:'Your word is a lamp for my feet, a light on my path — guidance for the next step, one day at a time.',src:'assets/podcast-a-lamp-for-my-feet.mp3'},
    {title:'He Makes All Things New',ref:'Revelation 21:5',duration:'5 minutes 8 seconds',desc:'I am making everything new — hope in the God who restores, renews, and makes all things new.',src:'assets/podcast-he-makes-all-things-new.mp3'},
    {title:'Through the Waters',ref:'Isaiah 43:1\u20132',duration:'5 minutes 7 seconds',desc:'Fear not, for I have redeemed you; I have called you by name, you are mine — God with us through the waters and the fire.',src:'assets/podcast-through-the-waters.mp3'},
    {title:'He Who Watches Over You',ref:'Psalm 121',duration:'4 minutes 57 seconds',desc:'My help comes from the Lord, who made heaven and earth — He who keeps you will neither slumber nor sleep.',src:'assets/podcast-he-who-watches-over-you.mp3'},
    {title:'He Rejoices Over You',ref:'Zephaniah 3:17',duration:'5 minutes 19 seconds',desc:'The Lord your God is in your midst, mighty to save — He rejoices over you with gladness and quiets you by His love.',src:'assets/podcast-he-rejoices-over-you.mp3'},
    {title:'The Fruit of the Spirit',ref:'Galatians 5:22\u201323',duration:'5 minutes 26 seconds',desc:'Love, joy, peace, patience, kindness — the Holy Spirit quietly growing the character of Christ in us.',src:'assets/podcast-the-fruit-of-the-spirit.mp3'},
    {title:'I Will Never Leave You',ref:'Hebrews 13:5\u20136',duration:'5 minutes 17 seconds',desc:'I will never leave you nor forsake you — so we can confidently say, the Lord is my helper; I will not fear.',src:'assets/podcast-i-will-never-leave-you.mp3'},
    {title:'The Lord Will Fight for You',ref:'Exodus 14:14',duration:'5 minutes 5 seconds',desc:'The Lord will fight for you; you need only to be still — comfort for anyone who feels cornered and outmatched.',src:'assets/podcast-the-lord-will-fight-for-you.mp3'},
    {title:'Built on the Rock',ref:'Matthew 7:24\u201327',duration:'4 minutes 47 seconds',desc:'Everyone who hears Jesus\u2019 words and puts them into practice builds on the rock — a house that stands when the storm comes.',src:'assets/podcast-built-on-the-rock.mp3'},
    {title:'Joy Comes in the Morning',ref:'Psalm 30:5',duration:'4 minutes 29 seconds',desc:'Weeping may stay for the night, but rejoicing comes in the morning — hope for grieving hearts in a long night.',src:'assets/podcast-joy-comes-in-the-morning.mp3'},
    {title:'The Father Who Runs',ref:'Luke 15:20\u201324',duration:'4 minutes 29 seconds',desc:'While he was still a long way off, his father saw him and ran — coming home to the God who runs to meet us.',src:'assets/podcast-the-father-who-runs.mp3'},
    {title:'God Works for Good',ref:'Romans 8:28',duration:'4 minutes 35 seconds',desc:'In all things God works for the good of those who love Him — peace in the middle of the story, even before we can see the good.',src:'assets/podcast-god-works-for-good.mp3'}
  ];
  var anchor=new Date(2026,11,30); // Wed Dec 30, 2026 = episode 15
  var anchorIndex=14;
  var today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  // Weekend holds Friday's episode: step Sat/Sun back to Friday.
  var dow=today.getDay();
  if(dow===6) today.setDate(today.getDate()-1);
  else if(dow===0) today.setDate(today.getDate()-2);
  // Count weekday steps between the anchor and today (either direction).
  var steps=0;
  var dir=today>=anchor?1:-1;
  var cursor=new Date(anchor);
  while(cursor.getTime()!==today.getTime()){
    cursor.setDate(cursor.getDate()+dir);
    var cd=cursor.getDay();
    if(cd!==0&&cd!==6) steps+=dir;
  }
  var i=((anchorIndex+steps)%episodes.length+episodes.length)%episodes.length;
  // Christmas pin: every year, Christmas Day (Dec 25) plays episode 21,
  // "Prince of Peace" (Isaiah 9:6), whatever the rotation would have given.
  // The episode is looked up by title, and every other day is unchanged.
  if(now.getMonth()===11&&now.getDate()===25){
    for(var k=0;k<episodes.length;k++){
      if(episodes[k].title==='Prince of Peace'){ i=k; break; }
    }
  }
  var ep=episodes[i];
  var label=document.getElementById('podcastEpisodeLabel');
  if(label) label.textContent='Listen \u00b7 Today\u2019s episode \u00b7 Faith and Reflection podcast, episode '+(i+1)+' of '+episodes.length;
  var title=document.getElementById('podcastEpisodeTitle');
  if(title) title.textContent=ep.title;
  var meta=document.getElementById('podcastEpisodeMeta');
  if(meta) meta.textContent=ep.ref+' \u00b7 '+ep.duration+' \u00b7 with Still Waters and Jordan';
  var desc=document.getElementById('podcastEpisodeDesc');
  if(desc) desc.textContent=ep.desc;
  var player=document.getElementById('podcastPlayer');
  if(player){ player.src=ep.src; player.setAttribute('aria-label','Play Faith and Reflection: '+ep.title); }
  var fallback=document.getElementById('podcastFallbackLink');
  if(fallback) fallback.href=ep.src;
  var download=document.getElementById('podcastDownload');
  if(download) download.href=ep.src;
})();
document.getElementById('nextVerseBtn').addEventListener('click',function(){ votdIdx=(votdIdx+1)%dailyVerses.length; showVotd(votdIdx); document.getElementById('copyMsg').textContent=''; });
// Shared copy helper: the async Clipboard API is blocked inside some embedded
// frames, so fall back to the classic select-and-copy method, and always tell
// the reader what happened instead of failing silently.
function copyTextToClipboard(text,msgEl,okMsg){
  function done(){ msgEl.textContent=okMsg; }
  function fail(){ msgEl.textContent='Copy was blocked here — press and hold (or select) the text above to copy it by hand.'; }
  function fallback(){
    var ta=document.createElement('textarea');
    ta.value=text; ta.setAttribute('readonly',''); ta.style.position='fixed'; ta.style.top='0'; ta.style.left='0'; ta.style.opacity='0'; ta.style.fontSize='16px';
    document.body.appendChild(ta);
    ta.focus(); ta.select();
    try{ ta.setSelectionRange(0,ta.value.length); }catch(e){}
    var ok=false;
    try{ ok=document.execCommand('copy'); }catch(e){ ok=false; }
    document.body.removeChild(ta);
    if(ok){ done(); } else { fail(); }
  }
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(done,fallback);
  } else { fallback(); }
}
document.getElementById('copyVerseBtn').addEventListener('click',function(){
  var v=dailyVerses[votdIdx]; var txt='"'+v.text+'" — '+v.ref;
  copyTextToClipboard(txt,document.getElementById('copyMsg'),'Copied — carry it with you today.');
});

// Verse explorer — nine themes, five verses each. The verses live in
// the page as nine real panels (one heading, one short introduction,
// and five cards apiece); the buttons only choose which panel shows.
// That keeps the promise of no "all verses" view — visitors never get
// one very long list — without hiding the other themes from search
// engines, which read every panel under its own heading. Hope starts
// out showing, matching the button that starts out chosen.
function renderVerses(theme){
  var panels=document.querySelectorAll('[data-theme-panel]');
  var found=false;
  for(var i=0;i<panels.length;i++){
    var on=panels[i].getAttribute('data-theme-panel')===theme;
    panels[i].classList.toggle('active',on);
    if(on) found=true;
  }
  // An unknown theme should never leave the reader with an empty page.
  if(!found&&panels.length) panels[0].classList.add('active');
}
document.getElementById('themeFilters').addEventListener('click',function(e){
  if(e.target.tagName!=='BUTTON') return;
  var btns=document.querySelectorAll('#themeFilters .chip'); for(var i=0;i<btns.length;i++){ btns[i].classList.remove('active'); btns[i].setAttribute('aria-pressed','false'); }
  e.target.classList.add('active'); e.target.setAttribute('aria-pressed','true'); renderVerses(e.target.getAttribute('data-theme'));
});

// Teachings tabs
var teachBtns=document.querySelectorAll('[data-teach]');
teachBtns.forEach(function(btn){ btn.addEventListener('click',function(){
  teachBtns.forEach(function(b){b.classList.remove('active')}); btn.classList.add('active');
  var teachIdx=parseInt(btn.getAttribute('data-teach'),10);
  var t=teachings[teachIdx];
  var tq=document.getElementById('teachQuote');
  // Only the Beatitudes get the coloured panel and gold “Blessed”s;
  // the other teachings stay plain, as before.
  document.getElementById('teachQuoteWrap').classList.toggle('is-beatitudes',teachIdx===0);
  if(teachIdx===0){ tq.innerHTML=t.quote.split('\n').map(function(line){ return '<span class="beatitude-line">'+line.replace(/^(“?)(Blessed)/,'$1<span class="blessed-word">$2</span>')+'</span>'; }).join(''); }
  else { tq.textContent=t.quote; }
  if(t.quote.indexOf('\n')>-1){ tq.style.fontSize='21px'; tq.style.lineHeight='1.32'; } else { tq.style.fontSize=''; tq.style.lineHeight=''; }
  var tr=document.getElementById('teachRef'); tr.textContent=t.ref;
  tr.setAttribute('data-tip',t.quote.replace(/^“|”$/g,'')); tr.setAttribute('data-tipref',t.ref.split(' — ')[0]);
  document.getElementById('teachBody').innerHTML=t.body;
  document.getElementById('teachApply').innerHTML=t.apply;
  // The extra reflection balances the long Beatitudes list; the shorter
  // teachings sit evenly without it.
  document.getElementById('teachExtra').style.display=(teachIdx===0?'':'none');
});});
(function(){ var t=teachings[0]; var tr=document.getElementById('teachRef'); tr.setAttribute('data-tip',t.quote.replace(/^“|”$/g,'')); tr.setAttribute('data-tipref',t.ref.split(' — ')[0]); })();

// Prayer menu, Quiet Prayer, and the reflection journal live on the
// Prayers page (prayers.html) with the prayers themselves.

// Verse hover tags — tooltip with the actual words of each referenced verse
var vtip=document.createElement('div'); vtip.id='vtip'; vtip.setAttribute('role','tooltip');
vtip.innerHTML='<div class="vtip-ref"></div><div class="vtip-text"></div><button type="button" class="vtip-listen" aria-pressed="false"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4V5z" fill="currentColor" stroke="none"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9.4 9.4 0 0 1 0 13"/></svg><span>Listen</span></button><a class="vtip-link" target="_blank" rel="noopener noreferrer"></a>';
document.body.appendChild(vtip);
// Text-to-speech for the hover verse words (browser SpeechSynthesis, no external files)
var ttsAutoRead=false, ttsSpeaking=false, ttsUtter=null, ttsCurRef='', ttsCurText='';
function ttsSupported(){ return ('speechSynthesis' in window)&&typeof SpeechSynthesisUtterance!=='undefined'; }
var ttsVoice=null;
function pickBestVoice(){
  if(!ttsSupported()) return null;
  var voices=[]; try{ voices=window.speechSynthesis.getVoices()||[]; }catch(e){ voices=[]; }
  if(!voices.length) return ttsVoice;
  var best=null,bestScore=-Infinity;
  for(var i=0;i<voices.length;i++){
    var v=voices[i]; var name=(v.name||'').toLowerCase(); var lang=(v.lang||'').toLowerCase().replace('_','-');
    if(lang.indexOf('en')!==0) continue;
    var score=0;
    if(name.indexOf('natural')!==-1||name.indexOf('neural')!==-1||name.indexOf('premium')!==-1||name.indexOf('enhanced')!==-1) score+=100;
    if(name.indexOf('google')!==-1&&lang==='en-us') score+=80; else if(name.indexOf('google')!==-1) score+=50;
    if(name.indexOf('microsoft')!==-1&&(name.indexOf('aria')!==-1||name.indexOf('jenny')!==-1||name.indexOf('guy')!==-1)) score+=70;
    if(name.indexOf('samantha')!==-1||name.indexOf('alex')!==-1) score+=60;
    if(lang==='en-us') score+=40; else if(lang.indexOf('en')===0) score+=20;
    if(v.localService) score+=2;
    if(score>bestScore){ bestScore=score; best=v; }
  }
  if(best) ttsVoice=best;
  return ttsVoice;
}
function refreshVoice(){ pickBestVoice(); }
if(ttsSupported()){
  refreshVoice();
  try{ window.speechSynthesis.addEventListener('voiceschanged',refreshVoice); }catch(e){}
  try{
    var prevVC=window.speechSynthesis.onvoiceschanged;
    window.speechSynthesis.onvoiceschanged=function(){ if(prevVC){ try{prevVC();}catch(e){} } refreshVoice(); };
  }catch(e){}
  setTimeout(refreshVoice,250); setTimeout(refreshVoice,1000);
}
// Warm the voice list up on the first touches anywhere on the page: mobile
// browsers hand back an empty list until the page has been interacted with,
// so caching a natural voice early means Listen can speak the moment it is
// tapped instead of having to wait on the list.
if(ttsSupported()){
  var warmVoices=function(){ refreshVoice(); };
  document.addEventListener('pointerdown',warmVoices,{passive:true});
  document.addEventListener('touchend',warmVoices,{passive:true});
  document.addEventListener('click',warmVoices);
}
function applyNaturalVoice(utter){
  var v=pickBestVoice()||ttsVoice;
  if(v){ utter.voice=v; try{ utter.lang=v.lang||'en-US'; }catch(e){} }
  utter.rate=0.92; utter.pitch=0.95;
}
// Brief visible note when speech can't play, so a tap never fails silently.
var ttsNoteEl=null, ttsNoteTimer=null;
function showTtsNote(msg){
  if(!ttsNoteEl){
    ttsNoteEl=document.createElement('div'); ttsNoteEl.id='ttsNote'; ttsNoteEl.setAttribute('role','status');
    document.body.appendChild(ttsNoteEl);
  }
  ttsNoteEl.textContent=msg;
  ttsNoteEl.classList.add('show');
  if(ttsNoteTimer) clearTimeout(ttsNoteTimer);
  ttsNoteTimer=setTimeout(function(){ if(ttsNoteEl) ttsNoteEl.classList.remove('show'); },4500);
}
// iOS Safari can stall mid-verse on longer readings; a gentle resume() nudge
// while speech is active keeps it going until the verse ends.
var ttsKeepAlive=null;
function startKeepAlive(){
  stopKeepAlive();
  ttsKeepAlive=setInterval(function(){
    if(!ttsSupported()){ stopKeepAlive(); return; }
    try{ if(window.speechSynthesis.speaking) window.speechSynthesis.resume(); }catch(e){}
  },4000);
}
function stopKeepAlive(){ if(ttsKeepAlive){ clearInterval(ttsKeepAlive); ttsKeepAlive=null; } }
function speakWithBestVoice(utter){
  // Speak IMMEDIATELY, in the same synchronous turn as the tap that asked for
  // it. Mobile browsers (iOS Safari, Android Chrome) only honour speak()
  // calls made inside the user-gesture handler — the old code waited for the
  // voice list to load (voiceschanged, or a 700ms timer) whenever the list
  // was still empty, which is the normal state on a phone's first tap; that
  // wait lost the gesture activation and the verse was silently never read.
  // Now, when no voice is cached yet, applyNaturalVoice() simply leaves the
  // phone's default voice in place, which always works.
  if(!ttsSupported()){ showTtsNote("Listening isn't available in this browser."); if(utter.onerror) utter.onerror(new Error('unsupported')); return; }
  applyNaturalVoice(utter);
  var started=false;
  var prevStart=utter.onstart, prevEnd=utter.onend, prevErr=utter.onerror;
  utter.onstart=function(){ started=true; if(prevStart) prevStart(); };
  utter.onend=function(){ stopKeepAlive(); if(prevEnd) prevEnd(); };
  utter.onerror=function(e){ stopKeepAlive(); if(prevErr) prevErr(e); };
  // iOS often leaves the engine paused; resume() right before speak() is
  // what unsticks it on phones.
  try{ window.speechSynthesis.resume(); }catch(e){}
  try{ window.speechSynthesis.speak(utter); }catch(e){ stopKeepAlive(); if(utter.onerror) utter.onerror(e); return; }
  startKeepAlive();
  // Watchdog: if the engine accepted the call but nothing ever started and
  // nothing is queued (a known silent drop on mobile), surface it with the
  // note instead of leaving the tap looking broken.
  setTimeout(function(){
    if(started) return;
    var active=(typeof ttsUtter!=='undefined'&&ttsUtter===utter)||(typeof votdUtter!=='undefined'&&votdUtter===utter);
    if(!active) return;
    var busy=false; try{ busy=window.speechSynthesis.speaking||window.speechSynthesis.pending; }catch(e){}
    if(!busy){ stopKeepAlive(); if(utter.onerror) utter.onerror(new Error('silent-drop')); }
  },2500);
}
function updateListenBtn(){
  var btn=vtip.querySelector('.vtip-listen'); if(!btn) return;
  var label=btn.querySelector('span');
  if(!ttsSupported()){ if(label) label.textContent='Listen unavailable'; btn.disabled=true; btn.classList.remove('speaking'); btn.setAttribute('aria-pressed','false'); return; }
  btn.disabled=false;
  if(ttsSpeaking){ if(label) label.textContent='Stop'; btn.classList.add('speaking'); btn.setAttribute('aria-pressed','true'); }
  else{ if(label) label.textContent='Listen'; btn.classList.remove('speaking'); btn.setAttribute('aria-pressed','false'); }
}
function stopSpeech(){
  if(ttsSupported()){
    // Only cancel when something is actually playing or queued: on iOS an
    // idle cancel() in the same tap as a fresh speak() can swallow the new
    // utterance, which was one way Listen went quiet on phones.
    try{ var ss=window.speechSynthesis; if(ss.speaking||ss.pending||ss.paused) ss.cancel(); }catch(e){}
  }
  stopKeepAlive();
  ttsSpeaking=false; ttsUtter=null; updateListenBtn();
  if(typeof votdUtter!=='undefined'&&votdUtter){ votdUtter=null; }
  if(typeof updateVotdBtn==='function'){ updateVotdBtn(); }
}
function speakVerse(ref,text){
  if(!text) return;
  if(!ttsSupported()){ showTtsNote("Listening isn't available in this browser."); return; }
  try{ var ss=window.speechSynthesis; if(ss.speaking||ss.pending||ss.paused) ss.cancel(); }catch(e){}
  if(typeof votdUtter!=='undefined'){ votdUtter=null; }
  if(typeof updateVotdBtn==='function'){ updateVotdBtn(); }
  var clean=String(text).replace(/^[“"]+|[”"]+$/g,'').trim();
  var spoken=(ref?ref+'. ':'')+clean;
  var utter=new SpeechSynthesisUtterance(spoken);
  ttsUtter=utter; ttsSpeaking=true; updateListenBtn();
  utter.onend=function(){ if(ttsUtter===utter){ ttsSpeaking=false; ttsUtter=null; updateListenBtn(); } };
  utter.onerror=function(e){ if(ttsUtter===utter){ ttsSpeaking=false; ttsUtter=null; updateListenBtn(); var en=e&&e.error?e.error:''; if(en!=='canceled'&&en!=='interrupted') showTtsNote("Audio didn't play. Check your phone's volume, then tap Listen again."); } };
  speakWithBestVoice(utter);
}
var ttsToggleBtn=document.getElementById('ttsAutoToggle');
function updateTtsToggle(){
  if(!ttsToggleBtn) return;
  ttsToggleBtn.setAttribute('aria-pressed',ttsAutoRead?'true':'false');
  var st=document.getElementById('ttsAutoState'); if(st) st.textContent=ttsAutoRead?'On':'Off';
}
if(ttsToggleBtn){
  if(!ttsSupported()){ ttsToggleBtn.disabled=true; ttsToggleBtn.style.opacity='.55'; var st0=document.getElementById('ttsAutoState'); if(st0) st0.textContent='Unavailable'; }
  ttsToggleBtn.addEventListener('click',function(){
    ttsAutoRead=!ttsAutoRead; updateTtsToggle();
    if(!ttsAutoRead){ stopSpeech(); }
    else if(vtip.classList.contains('show')&&ttsCurText){ speakVerse(ttsCurRef,ttsCurText); }
  });
  updateTtsToggle();
}
updateListenBtn();
// Always-visible gold Listen button on the Verse of the Day card — reads the day's verse aloud
var votdListenBtn=document.getElementById('votdListenBtn');
var votdUtter=null;
function updateVotdBtn(){
  if(!votdListenBtn) return;
  var label=votdListenBtn.querySelector('span');
  if(!ttsSupported()){ if(label) label.textContent='Listen unavailable'; votdListenBtn.disabled=true; votdListenBtn.classList.remove('speaking'); votdListenBtn.setAttribute('aria-pressed','false'); return; }
  votdListenBtn.disabled=false;
  var on=!!votdUtter;
  if(label) label.textContent=on?'Stop':'Listen';
  votdListenBtn.classList.toggle('speaking',on);
  votdListenBtn.setAttribute('aria-pressed',on?'true':'false');
}
if(votdListenBtn){
  votdListenBtn.addEventListener('click',function(){
    if(!ttsSupported()){ showTtsNote("Listening isn't available in this browser."); return; }
    if(votdUtter){ stopSpeech(); return; }
    stopSpeech();
    var v=dailyVerses[votdIdx]; if(!v) return;
    var utter=new SpeechSynthesisUtterance(v.ref+'. '+v.text);
    votdUtter=utter;
    utter.onend=function(){ if(votdUtter===utter){ votdUtter=null; updateVotdBtn(); } };
    utter.onerror=function(e){ if(votdUtter===utter){ votdUtter=null; updateVotdBtn(); var en=e&&e.error?e.error:''; if(en!=='canceled'&&en!=='interrupted') showTtsNote("Audio didn't play. Check your phone's volume, then tap Listen again."); } };
    updateVotdBtn();
    speakWithBestVoice(utter);
  });
  updateVotdBtn();
}
document.querySelectorAll('.vref').forEach(function(el){ el.setAttribute('role','link'); });
// Clickable references — resolve the passage a .vref points to and build its BibleGateway (NIV) URL
function linkRefFor(el){
  var tip=el.getAttribute('data-tipref');
  var txt=(el.textContent||'').replace(/\s+/g,' ').trim();
  if(!txt) return tip;
  // Labels with a description after an em dash ("Matthew 6:9–13 — Taught by Jesus") or a theme
  // suffix ("John 3:16 • love") link via data-tipref, which holds the clean reference.
  if(txt.indexOf(' — ')!==-1) return tip||txt.split(' — ')[0].trim();
  if(txt.indexOf(' • ')!==-1) return tip||txt.split(' • ')[0].trim();
  // Otherwise the visible text is the reference itself (e.g. timeline chips like "Matthew 1–2",
  // where data-tipref holds only the key verse) — link to what the reader sees.
  if(txt.length<=32&&/^(\d\s)?[A-Za-z]/.test(txt)) return txt;
  return tip||txt;
}
function bibleUrl(ref){ return 'https://www.biblegateway.com/passage/?search='+encodeURIComponent(ref.replace(/–/g,'-'))+'&version=NIV'; }
function openRef(el){ var ref=linkRefFor(el); if(ref) window.open(bibleUrl(ref),'_blank','noopener'); }
var vtipFor=null, vtipPinned=false;
function positionTip(el){
  var r=el.getBoundingClientRect(); var tw=vtip.offsetWidth, th=vtip.offsetHeight;
  var x=r.left+r.width/2-tw/2; x=Math.max(8,Math.min(x,window.innerWidth-tw-8));
  var y=r.top-th-10; if(y<8) y=r.bottom+10;
  if(y+th>window.innerHeight-8) y=Math.max(8,window.innerHeight-th-8);
  vtip.style.left=x+'px'; vtip.style.top=y+'px';
}
function showTip(el){
  var t=el.getAttribute('data-tip'); if(!t) return;
  stopSpeech();
  ttsCurRef=el.getAttribute('data-tipref')||linkRefFor(el)||'';
  ttsCurText=t;
  vtip.querySelector('.vtip-ref').textContent=el.getAttribute('data-tipref')||'';
  vtip.querySelector('.vtip-text').textContent='“'+t+'”';
  var ref=linkRefFor(el); var link=vtip.querySelector('.vtip-link');
  if(ref){ link.href=bibleUrl(ref); link.textContent='Read '+ref+' on BibleGateway ↗'; link.style.display=''; }
  else{ link.removeAttribute('href'); link.style.display='none'; }
  updateListenBtn();
  vtipFor=el; vtip.classList.add('show'); positionTip(el);
  if(ttsAutoRead){ speakVerse(ttsCurRef,ttsCurText); }
}
function hideTip(){ stopSpeech(); vtip.classList.remove('show'); vtipFor=null; vtipPinned=false; }
function vrefOf(e){ return (e.target&&e.target.closest)?e.target.closest('.vref'):null; }
document.addEventListener('mouseover',function(e){ var el=vrefOf(e); if(el&&el!==vtipFor){ vtipPinned=false; showTip(el); } });
document.addEventListener('mouseout',function(e){
  if(!vtipFor||vtipPinned) return;
  var to=e.relatedTarget;
  if(to&&(vtipFor.contains(to)||vtip.contains(to))) return;
  if(vrefOf(e)===vtipFor) hideTip();
});
vtip.addEventListener('mouseleave',function(){ if(!vtipPinned) hideTip(); });
document.addEventListener('focusin',function(e){ var el=vrefOf(e); if(el) showTip(el); });
document.addEventListener('focusout',function(e){ if(vtipFor&&!vtipPinned&&!(e.relatedTarget&&vtip.contains(e.relatedTarget))) hideTip(); });
document.addEventListener('click',function(e){
  if(vtip.contains(e.target)){
    // Listen button reads the verse words (and reference) aloud; clicking again stops it.
    if(e.target.closest&&e.target.closest('.vtip-listen')){
      if(ttsSpeaking){ stopSpeech(); } else { speakVerse(ttsCurRef,ttsCurText); }
      return;
    }
    // The "Read on BibleGateway" link inside the tooltip navigates on its own (new tab).
    if(e.target.closest&&e.target.closest('.vtip-link')) hideTip();
    return;
  }
  var el=vrefOf(e);
  if(el){
    var touchOnly=window.matchMedia&&window.matchMedia('(hover: none)').matches;
    if(touchOnly&&!(vtipFor===el&&vtipPinned)){ showTip(el); vtipPinned=true; return; }
    openRef(el); hideTip();
  }
  else if(vtipFor) hideTip();
});
document.addEventListener('keydown',function(e){
  if(e.key==='Escape'){ hideTip(); return; }
  if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.classList&&e.target.classList.contains('vref')){
    e.preventDefault(); openRef(e.target); hideTip();
  }
});
window.addEventListener('scroll',function(){ hideTip(); },{passive:true});
window.addEventListener('resize',function(){ hideTip(); });


// Prophecies sub-tabs (The Promises / End Time Prophecies / Parables / Videos).
// Switching tabs stops the embedded video by restoring its frame markup,
// which reloads the player.
(function(){
  var frames=document.querySelectorAll('[data-video-frame]');
  for(var i=0;i<frames.length;i++){ frames[i].setAttribute('data-cover',frames[i].innerHTML); }
  function stopVideos(except){
    for(var j=0;j<frames.length;j++){
      if(frames[j]!==except&&frames[j].querySelector('iframe')){
        frames[j].innerHTML=frames[j].getAttribute('data-cover');
      }
    }
  }
  var tabs=document.querySelectorAll('[data-prop-tab]');
  var panels=document.querySelectorAll('[data-prop-panel]');
  function applyTitle(name){
    var title=name==='videos'?'Prophecy Videos — Faith and Reflection':name==='parables'?'Parables — Faith and Reflection':name==='end-times'?'End Time Prophecies — Faith and Reflection':'Bible Prophecies Fulfilled in Jesus — Faith and Reflection';
    var desc=name==='videos'?'Short videos to watch and sit with, in the Prophecies section of Faith and Reflection.':name==='parables'?'Parables of the kingdom Jesus told — the fig tree, the ten virgins, and the mustard seed — with gentle reflections.':name==='end-times'?'Bible prophecies about the end times — birth pains, the gospel to all nations, Christ’s return as King, and the world made new.':'Bible prophecies spoken centuries before Jesus — His birth, suffering, and kingdom — each paired with where it came true, plus short videos.';
    document.title=title;
    ['meta[name="description"]','meta[property="og:description"]','meta[name="twitter:description"]'].forEach(function(sel){var el=document.querySelector(sel);if(el)el.setAttribute('content',desc);});
    ['meta[property="og:title"]','meta[name="twitter:title"]'].forEach(function(sel){var el=document.querySelector(sel);if(el)el.setAttribute('content',title);});
  }
  tabs.forEach(function(tab){
    tab.addEventListener('click',function(){
      var name=tab.getAttribute('data-prop-tab');
      tabs.forEach(function(t){
        var on=t===tab;
        t.classList.toggle('active',on);
        t.setAttribute('aria-selected',on?'true':'false');
      });
      panels.forEach(function(p){ p.classList.toggle('active',p.getAttribute('data-prop-panel')===name); });
      applyTitle(name);
      stopVideos(null);
    });
  });
  // Coming back to Prophecies keeps the title matching the sub-tab left open.
  document.querySelectorAll('[data-nav="prophecies"]').forEach(function(link){
    link.addEventListener('click',function(){
      var open=document.querySelector('[data-prop-tab].active');
      if(open) applyTitle(open.getAttribute('data-prop-tab'));
    });
  });
})();


// Parables inner sub-tabs (The Fig Tree / More Parables), inside
// Prophecies > Parables. The Fig Tree is open by default.
(function(){
  var tabs=document.querySelectorAll('[data-parable-tab]');
  var panels=document.querySelectorAll('[data-parable-panel]');
  tabs.forEach(function(tab){
    tab.addEventListener('click',function(){
      var name=tab.getAttribute('data-parable-tab');
      tabs.forEach(function(t){
        var on=t===tab;
        t.classList.toggle('active',on);
        t.setAttribute('aria-selected',on?'true':'false');
      });
      panels.forEach(function(p){ p.classList.toggle('active',p.getAttribute('data-parable-panel')===name); });
    });
  });
})();


// End Time inner sub-tabs (The Passages / World Events / Archive), inside
// Prophecies > End Time Prophecies. The Passages is open by default;
// World Events is the weekly-updated page, and Archive keeps past weeks.
(function(){
  var tabs=document.querySelectorAll('[data-endtime-tab]');
  var panels=document.querySelectorAll('[data-endtime-panel]');
  tabs.forEach(function(tab){
    tab.addEventListener('click',function(){
      var name=tab.getAttribute('data-endtime-tab');
      tabs.forEach(function(t){
        var on=t===tab;
        t.classList.toggle('active',on);
        t.setAttribute('aria-selected',on?'true':'false');
      });
      panels.forEach(function(p){ p.classList.toggle('active',p.getAttribute('data-endtime-panel')===name); });
    });
  });
})();


// A Quiet Word Each Morning side panel — the small tab on the right edge slides the
// signup form in from the side; the backdrop, the close button, or the
// Escape key slides it back out.
(function(){
  var tab=document.getElementById('newsletterTab');
  var panel=document.getElementById('emailPanel');
  var backdrop=document.getElementById('newsletterBackdrop');
  var closeBtn=document.getElementById('newsletterClose');
  var email=document.getElementById('bd-email');
  if(!tab||!panel||!backdrop||!closeBtn) return;
  function openPanel(){
    panel.classList.add('open');
    backdrop.classList.add('open');
    panel.setAttribute('aria-hidden','false');
    tab.setAttribute('aria-expanded','true');
    document.body.style.overflow='hidden';
    window.setTimeout(function(){ if(email) email.focus(); },300);
  }
  function closePanel(){
    if(!panel.classList.contains('open')) return;
    panel.classList.remove('open');
    backdrop.classList.remove('open');
    panel.setAttribute('aria-hidden','true');
    tab.setAttribute('aria-expanded','false');
    document.body.style.overflow='';
    tab.focus();
  }
  tab.addEventListener('click',openPanel);
  closeBtn.addEventListener('click',closePanel);
  backdrop.addEventListener('click',closePanel);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closePanel(); });
})();


// Ten Commandments side panel — the small tab on the left edge slides the
// commandments in from that side; the backdrop, the close button, or the
// Escape key slides it back out.
(function(){
  var tab=document.getElementById('commandmentsTab');
  var panel=document.getElementById('commandmentsPanel');
  var backdrop=document.getElementById('commandmentsBackdrop');
  var closeBtn=document.getElementById('commandmentsClose');
  if(!tab||!panel||!backdrop||!closeBtn) return;
  function openPanel(){
    panel.classList.add('open');
    backdrop.classList.add('open');
    panel.setAttribute('aria-hidden','false');
    tab.setAttribute('aria-expanded','true');
    document.body.style.overflow='hidden';
    window.setTimeout(function(){ closeBtn.focus(); },300);
  }
  function closePanel(){
    if(!panel.classList.contains('open')) return;
    panel.classList.remove('open');
    backdrop.classList.remove('open');
    panel.setAttribute('aria-hidden','true');
    tab.setAttribute('aria-expanded','false');
    document.body.style.overflow='';
    tab.focus();
  }
  tab.addEventListener('click',openPanel);
  closeBtn.addEventListener('click',closePanel);
  backdrop.addEventListener('click',closePanel);
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') closePanel(); });
})();


// About sub-tabs — About Me and Contact. Contact holds the email signup
// signup and the contact@faithandreflection.com address.
// #contact opens About straight on Contact.
(function(){
  var tabs=document.querySelectorAll('[data-about-tab]');
  var panels=document.querySelectorAll('[data-about-panel]');
  if(!tabs.length) return;
  function show(name,updateHash){
    tabs.forEach(function(t){
      var on=t.getAttribute('data-about-tab')===name;
      t.classList.toggle('active',on);
      t.setAttribute('aria-selected',on?'true':'false');
    });
    panels.forEach(function(p){ p.classList.toggle('active',p.getAttribute('data-about-panel')===name); });
    var title=name==='contact'?'Contact & A Quiet Word Each Morning — Faith and Reflection':'About This Christian Devotion — Faith and Reflection';
    var desc=name==='contact'?'Stay in touch with Faith and Reflection — receive A Quiet Word Each Morning, a devotion and verse by email.':'A little about Faith and Reflection and the heart behind this Christian devotion site, and how to receive A Quiet Word Each Morning by email.';
    if(name==='contact'||(window.location.hash||'')==='#about'||(window.location.hash||'')==='#contact'){
      document.title=title;
      ['meta[name="description"]','meta[property="og:description"]','meta[name="twitter:description"]'].forEach(function(sel){var el=document.querySelector(sel);if(el)el.setAttribute('content',desc);});
      ['meta[property="og:title"]','meta[name="twitter:title"]'].forEach(function(sel){var el=document.querySelector(sel);if(el)el.setAttribute('content',title);});
    }
    if(updateHash){
      try{ window.history.replaceState(null,'',name==='contact'?'#contact':'#about'); }catch(e){}
    }
  }
  tabs.forEach(function(tab){
    tab.addEventListener('click',function(){ show(tab.getAttribute('data-about-tab'),true); });
  });
  function fromHash(){
    var h=(window.location.hash||'').replace('#','');
    if(h==='contact') show('contact',false);
    else if(h==='about') show('about-me',false);
  }
  window.addEventListener('hashchange',fromHash);
  // Arriving via the main About tab or a guide link starts on About Me.
  document.querySelectorAll('[data-nav="about"]').forEach(function(link){
    link.addEventListener('click',function(){ show('about-me',false); });
  });
  fromHash();
})();


// A little quiet life. Everything in this script is decoration layered over
// the page as it already worked: a greeting for the time of day, dawn light
// drifting in the hero, a reading-progress thread, soft transitions when
// verses/prayers/teachings change, lamplight that follows the cursor across
// cards, the Beatitudes lit one at a time, and a timeline that fills in as
// you read. It all stands down for reduced-motion and data-saver settings,
// pauses when off-screen or in a hidden tab, and stores nothing.
(function(){
  var reduced=!!(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var finePointer=!!(window.matchMedia&&window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  var saveData=!!(navigator.connection&&navigator.connection.saveData);

  // ---- A greeting for the time of day, beside today's date in the hero ----
  var heroDate=document.getElementById('heroDate');
  if(heroDate&&heroDate.textContent&&heroDate.textContent!=='Today'){
    var hour=new Date().getHours();
    var greeting=hour<5?'Peace in the night':hour<12?'Good morning':hour<17?'Good afternoon':hour<21?'Good evening':'Peace in the night';
    // On a phone the full date would wrap the pill onto two lines, so the
    // hero shows the short form there (the Verse of the Day keeps it full).
    var dateText=(window.matchMedia&&window.matchMedia('(max-width: 640px)').matches)
      ? new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric',year:'numeric'})
      : heroDate.textContent;
    heroDate.textContent=greeting+' · '+dateText;
  }

  // ---- Light that shifts quietly with the time of day ----
  // The hero glow follows the sun across the sky — low and warm at dawn,
  // high and pale at midday, golden again in the evening — and after dark
  // it cools to moonlight. Colour and strength are blended between the
  // stops below and refreshed once a minute, so the change is never seen
  // happening; the page simply feels like the hour it is.
  (function(){
    var root=document.documentElement;
    // [hour, red, green, blue, glow strength]
    var stops=[
      [0,126,154,214,.16],[5,126,154,214,.16],[6.5,255,176,102,.3],
      [9,255,226,160,.16],[15.5,255,226,160,.16],[17.5,255,166,88,.3],
      [19,214,132,112,.22],[20.5,126,154,214,.16],[24,126,154,214,.16]
    ];
    function blend(hour){
      for(var i=1;i<stops.length;i++){
        if(hour<=stops[i][0]){
          var a=stops[i-1],b=stops[i],t=(hour-a[0])/(b[0]-a[0]);
          return [1,2,3,4].map(function(k){ return a[k]+(b[k]-a[k])*t; });
        }
      }
      return stops[stops.length-1].slice(1);
    }
    function updateDaylight(){
      var now=new Date();
      var hour=now.getHours()+now.getMinutes()/60;
      var c=blend(hour);
      // The sun crosses between 6am and 6pm; the moon takes the same path
      // through the night. Height follows a gentle arc.
      var day=hour>=6&&hour<18;
      var t=day?(hour-6)/12:(((hour+6)%24)/12);
      root.style.setProperty('--sun-x',(12+76*t).toFixed(1)+'%');
      root.style.setProperty('--sun-y',(42-Math.sin(Math.PI*t)*30).toFixed(1)+'%');
      root.style.setProperty('--daylight-rgb',
        Math.round(c[0])+' '+Math.round(c[1])+' '+Math.round(c[2]));
      root.style.setProperty('--daylight-alpha',c[3].toFixed(3));
      root.setAttribute('data-daypart',
        hour<5?'night':hour<8?'dawn':hour<16.5?'day':
        hour<18.5?'golden':hour<20?'dusk':'night');
    }
    updateDaylight();
    // Let the first setting land as-is; only later minutes ease across.
    window.requestAnimationFrame(function(){
      window.requestAnimationFrame(function(){ root.classList.add('daylight-ready'); });
    });
    window.setInterval(updateDaylight,60000);
    document.addEventListener('visibilitychange',function(){
      if(!document.hidden) updateDaylight();
    });
  })();

  // ---- Verses fade in slowly as you come to them ----
  // Each verse starts softened and settles to full strength over about a
  // second as it nears the screen; the one resting near the middle of the
  // screen is lit a little warmer than the rest, in the daylight colour
  // above. Reveal happens once — a verse never fades back out.
  if(!reduced&&'IntersectionObserver' in window){
    var revealObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('is-revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },{threshold:0.01,rootMargin:'0px 0px 15% 0px'});
    var nearObserver=new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        entry.target.classList.toggle('is-near',entry.isIntersecting);
      });
    },{threshold:0,rootMargin:'-42% 0px -42% 0px'});
    function tagVerse(el,index){
      if(!el||el.classList.contains('reveal-verse')) return;
      el.classList.add('reveal-verse');
      // Cards sit two to a row; let the second follow the first by a beat.
      if(el.classList.contains('verse-card')&&index%2===1){
        el.style.setProperty('--reveal-delay','90ms');
      }
      revealObserver.observe(el);
      nearObserver.observe(el);
    }
    document.querySelectorAll('.verse-card,.scripture-box,.votd,.still-verse,.faith-faq .faq-item')
      .forEach(function(el,i){ tagVerse(el,i); });
    // The Scripture themes are all in the page from the start, so the
    // tagging above already covers them; a hidden panel's cards simply
    // reveal the first time its theme is chosen.
  }

  // ---- Soft entrances when content changes under the reader's tap ----
  // These listeners are registered after the page's own handlers, so the
  // new words are already in place when the animation runs.
  function gentleIn(el,delay){
    if(reduced||!el||!el.animate) return;
    el.animate(
      [{opacity:'0',transform:'translateY(9px)'},{opacity:'1',transform:'translateY(0)'}],
      {duration:480,delay:delay||0,easing:'cubic-bezier(.22,.61,.36,1)',fill:'backwards'}
    );
  }
  function onTap(id,fn){
    var el=document.getElementById(id);
    if(el) el.addEventListener('click',fn);
  }
  onTap('nextVerseBtn',function(){
    gentleIn(document.getElementById('votdText'),0);
    gentleIn(document.getElementById('votdRef'),70);
  });
  var themeFilters=document.getElementById('themeFilters');
  if(themeFilters) themeFilters.addEventListener('click',function(e){
    if(!e.target||e.target.tagName!=='BUTTON') return;
    var cards=document.querySelectorAll('#verseList .theme-panel.active .verse-card');
    for(var i=0;i<cards.length;i++) gentleIn(cards[i],Math.min(i,9)*55);
  });
  document.querySelectorAll('[data-teach]').forEach(function(btn){
    btn.addEventListener('click',function(){
      gentleIn(document.getElementById('teachQuote'),0);
      gentleIn(document.getElementById('teachBody'),80);
      gentleIn(document.getElementById('teachApply'),140);
    });
  });
  // Sub-tab panels (Prophecies / About) ease in the same way;
  // the video panel is left alone so the player is never disturbed.
  [['data-prop-tab','data-prop-panel'],['data-about-tab','data-about-panel'],['data-parable-tab','data-parable-panel'],['data-endtime-tab','data-endtime-panel']].forEach(function(pair){
    document.querySelectorAll('['+pair[0]+']').forEach(function(tab){
      tab.addEventListener('click',function(){
        var name=tab.getAttribute(pair[0]);
        if(name==='videos') return;
        gentleIn(document.querySelector('['+pair[1]+'="'+name+'"]'),0);
      });
    });
  });

  // ---- Lamplight following the cursor across cards ----
  if(finePointer&&!reduced){
    var spotEvent=null,spotQueued=false;
    document.addEventListener('pointermove',function(e){
      spotEvent=e;
      if(spotQueued) return;
      spotQueued=true;
      window.requestAnimationFrame(function(){
        spotQueued=false;
        if(!spotEvent||!spotEvent.target||!spotEvent.target.closest) return;
        var card=spotEvent.target.closest('.card,.verse-card,.tl-card');
        if(!card) return;
        var rect=card.getBoundingClientRect();
        card.style.setProperty('--mx',(spotEvent.clientX-rect.left)+'px');
        card.style.setProperty('--my',(spotEvent.clientY-rect.top)+'px');
      });
    },{passive:true});
  }

  // ---- Reading-progress thread, back-to-top, and the filling timeline ----
  var progress=document.createElement('div');
  progress.id='scrollProgress';
  progress.setAttribute('aria-hidden','true');
  document.body.appendChild(progress);
  var backTop=document.createElement('button');
  backTop.id='backToTop';
  backTop.type='button';
  backTop.setAttribute('aria-label','Back to top');
  backTop.innerHTML='<span aria-hidden="true">↑</span>';
  backTop.hidden=true;
  document.body.appendChild(backTop);
  backTop.addEventListener('click',function(){
    window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});
  });
  var timeline=document.querySelector('.timeline');
  var tlItems=timeline?timeline.querySelectorAll('.tl-item'):[];
  function updateScroll(){
    var doc=document.documentElement;
    var max=doc.scrollHeight-window.innerHeight;
    var ratio=max>0?Math.min(1,Math.max(0,window.scrollY/max)):0;
    progress.style.transform='scaleX('+ratio+')';
    var shouldShow=window.scrollY>650;
    if(shouldShow&&backTop.hidden){
      backTop.hidden=false;
      if(!reduced&&backTop.animate){
        backTop.animate(
          [{opacity:'0',transform:'translateY(10px)'},{opacity:'1',transform:'translateY(0)'}],
          {duration:320,easing:'ease-out'}
        );
      }
    }else if(!shouldShow&&!backTop.hidden){
      backTop.hidden=true;
    }
    if(timeline){
      var rect=timeline.getBoundingClientRect();
      if(rect.height>0){
        // The gold thread reaches as far as the reader's eye has travelled:
        // a line about two-thirds down the screen.
        var reach=window.innerHeight*0.66-rect.top;
        var fill=Math.min(rect.height-16,Math.max(0,reach));
        timeline.style.setProperty('--tl-fill',fill+'px');
        for(var i=0;i<tlItems.length;i++){
          var itemTop=tlItems[i].getBoundingClientRect().top;
          tlItems[i].classList.toggle('is-passed',itemTop<window.innerHeight*0.66);
        }
      }
    }
  }
  var scrollQueued=false;
  function queueScroll(){
    if(scrollQueued) return;
    scrollQueued=true;
    window.requestAnimationFrame(function(){ scrollQueued=false; updateScroll(); });
  }
  window.addEventListener('scroll',queueScroll,{passive:true});
  window.addEventListener('resize',queueScroll);
  window.addEventListener('hashchange',function(){ window.setTimeout(updateScroll,60); });
  document.addEventListener('click',function(e){
    if(e.target&&e.target.closest&&e.target.closest('[data-nav]')){
      window.setTimeout(updateScroll,60);
    }
  });
  updateScroll();

  // ---- The Beatitudes, lit one blessing at a time ----
  var teachWrap=document.getElementById('teachQuoteWrap');
  if(teachWrap&&!reduced&&'IntersectionObserver' in window){
    var beatVisible=false,beatHover=false,beatIndex=-1;
    new IntersectionObserver(function(entries){
      beatVisible=entries[0].isIntersecting;
    },{threshold:0.2}).observe(teachWrap);
    teachWrap.addEventListener('mouseenter',function(){ beatHover=true; });
    teachWrap.addEventListener('mouseleave',function(){ beatHover=false; });
    teachWrap.addEventListener('focusin',function(){ beatHover=true; });
    teachWrap.addEventListener('focusout',function(){ beatHover=false; });
    window.setInterval(function(){
      if(!beatVisible||beatHover||document.hidden) return;
      if(!teachWrap.classList.contains('is-beatitudes')) return;
      var lines=teachWrap.querySelectorAll('.beatitude-line');
      if(!lines.length) return;
      beatIndex=(beatIndex+1)%lines.length;
      for(var i=0;i<lines.length;i++){
        lines[i].classList.toggle('is-lit',i===beatIndex);
      }
    },2700);
  }

  // ---- Dawn light drifting in the hero, with the gentlest parallax ----
  var hero=document.querySelector('.hero');
  var heroImg=hero?hero.querySelector('.hero-img'):null;
  var heroContent=hero?hero.querySelector('.hero-content'):null;
  if(hero&&heroImg&&heroContent&&!reduced&&!saveData&&'IntersectionObserver' in window){
    var canvas=document.createElement('canvas');
    canvas.className='hero-dust';
    canvas.setAttribute('aria-hidden','true');
    hero.insertBefore(canvas,heroContent);
    hero.classList.add('has-dust');
    var ctx=canvas.getContext('2d');
    var motes=[],heroW=0,heroH=0;
    function seedMotes(){
      var count=Math.max(26,Math.min(70,Math.round(heroW*heroH/24000)));
      motes=[];
      for(var i=0;i<count;i++){
        motes.push({
          x:Math.random()*heroW,
          y:Math.random()*heroH,
          r:0.6+Math.random()*1.7,
          rise:5+Math.random()*13,          // pixels per second, upward
          sway:Math.random()*Math.PI*2,     // phase of the sideways drift
          twinkle:0.5+Math.random()*1.1,    // how fast the light breathes
          glow:0.25+Math.random()*0.55,
          warm:Math.random()<0.75
        });
      }
    }
    function sizeCanvas(){
      var w=hero.clientWidth,h=hero.clientHeight;
      if(!w||!h||(w===heroW&&h===heroH)) return;
      heroW=w;heroH=h;
      var dpr=Math.min(window.devicePixelRatio||1,1.5);
      canvas.width=Math.round(w*dpr);
      canvas.height=Math.round(h*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      seedMotes();
    }
    var pointerX=0,pointerY=0,driftX=0,driftY=0;
    if(finePointer){
      hero.addEventListener('pointermove',function(e){
        var rect=hero.getBoundingClientRect();
        pointerX=((e.clientX-rect.left)/rect.width-0.5)*-10;
        pointerY=((e.clientY-rect.top)/rect.height-0.5)*-6;
      },{passive:true});
      hero.addEventListener('pointerleave',function(){ pointerX=0;pointerY=0; });
    }
    var heroVisible=false,rafId=null,lastTime=0;
    function frame(now){
      rafId=null;
      if(!heroVisible||document.hidden) return;
      sizeCanvas();
      var dt=Math.min(50,now-(lastTime||now))/1000;
      lastTime=now;
      ctx.clearRect(0,0,heroW,heroH);
      for(var i=0;i<motes.length;i++){
        var m=motes[i];
        m.y-=m.rise*dt;
        m.x+=Math.sin(now/1700+m.sway)*7*dt;
        if(m.y<-4){ m.y=heroH+4;m.x=Math.random()*heroW; }
        if(m.x<-4) m.x=heroW+4;
        if(m.x>heroW+4) m.x=-4;
        var alpha=m.glow*(0.55+0.45*Math.sin(now/1000*m.twinkle+m.sway));
        ctx.beginPath();
        ctx.arc(m.x,m.y,m.r,0,Math.PI*2);
        ctx.fillStyle=m.warm?'rgba(255,224,158,'+alpha+')':'rgba(255,248,230,'+alpha+')';
        ctx.fill();
      }
      // The sunrise itself leans a little as you scroll or move across it.
      driftX+=(pointerX-driftX)*0.045;
      driftY+=(pointerY-driftY)*0.045;
      var scrollLean=Math.min(Math.max(window.scrollY,0),heroH)*0.16;
      heroImg.style.transform='translate3d('+driftX.toFixed(2)+'px,'+(scrollLean+driftY).toFixed(2)+'px,0) scale(1.08)';
      rafId=window.requestAnimationFrame(frame);
    }
    function startHero(){
      if(rafId===null&&heroVisible&&!document.hidden){
        lastTime=0;
        rafId=window.requestAnimationFrame(frame);
      }
    }
    new IntersectionObserver(function(entries){
      heroVisible=entries[0].isIntersecting;
      if(heroVisible) startHero();
    },{threshold:0.02}).observe(hero);
    document.addEventListener('visibilitychange',startHero);
    window.addEventListener('resize',function(){ heroW=0;heroH=0;sizeCanvas(); });
    sizeCanvas();
  }
})();


// Rapture page — section sub-tabs, the interactive timeline, gold
// BibleGateway references, and listen-aloud for the promise passages and
// closing prayer. The sub-tabs switch sections without touching the URL
// hash, because the hash is the site's page router (#rapture, #jesus, ...).
(function(){
  var page=document.getElementById('rapture');
  if(!page) return;

  // Gold references: wrap every full Scripture citation in the Rapture
  // content in a BibleGateway (NIV) link, the same destination the verse
  // pop-ups use. Quoted references keep their pop-up (.vref) instead, and
  // citations inside summaries stay plain so tapping them still opens the
  // argument rather than leaving the page.
  var rapRefRe=/\b(?:(?:1|2|3)\s+)?(?:Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|Samuel|Kings|Chronicles|Ezra|Nehemiah|Esther|Job|Psalms?|Proverbs|Ecclesiastes|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi|Matthew|Mark|Luke|John|Acts|Romans|Corinthians|Galatians|Ephesians|Philippians|Colossians|Thessalonians|Timothy|Titus|Philemon|Hebrews|James|Peter|Jude|Revelation)\s+\d+(?::\d+(?:[–-]\d+)?(?:\s*,\s*\d+(?:[–-]\d+)?)*)?(?:\s*[–-]\s*\d+)?\b/g;
  function linkifyRefs(root){
    var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,null,false);
    var nodes=[];
    while(walker.nextNode()){
      var n=walker.currentNode;
      if(!n.nodeValue||!/\d/.test(n.nodeValue)) continue;
      var p=n.parentElement;
      if(!p||p.closest('a,button,summary,.vref,script,style')) continue;
      nodes.push(n);
    }
    nodes.forEach(function(node){
      var text=node.nodeValue, frag=document.createDocumentFragment(), last=0, m;
      rapRefRe.lastIndex=0;
      while((m=rapRefRe.exec(text))!==null){
        if(m.index>last) frag.appendChild(document.createTextNode(text.slice(last,m.index)));
        var a=document.createElement('a');
        a.className='rap-ref';
        a.href='https://www.biblegateway.com/passage/?search='+encodeURIComponent(m[0].replace(/–/g,'-'))+'&version=NIV';
        a.target='_blank'; a.rel='noopener noreferrer';
        a.title='Read '+m[0]+' on BibleGateway (NIV)';
        a.textContent=m[0];
        frag.appendChild(a);
        last=m.index+m[0].length;
      }
      if(last>0){
        if(last<text.length) frag.appendChild(document.createTextNode(text.slice(last)));
        node.parentNode.replaceChild(frag,node);
      }
    });
  }
  linkifyRefs(page);

  // Section sub-tabs, like the private page: one section shows at a time
  // and the tab bar sticks under the site header, so visitors switch
  // sections instead of scrolling through all nine in one long page.
  var subNav=page.querySelector('.rap-subnav');
  var subBtns=Array.prototype.slice.call(page.querySelectorAll('[data-rap-tab]'));
  var rapSecs=Array.prototype.slice.call(page.querySelectorAll('.rap-sec'));
  function setStickyTop(){
    var bar=document.querySelector('.topbar');
    if(bar) page.style.setProperty('--rap-sticky-top',bar.offsetHeight+'px');
  }
  function showRapSection(id,scroll){
    var target=document.getElementById(id);
    if(!target) return;
    // Switching away stops any reading aloud in the section left behind
    // (rapCurrent and resetRapBtn are declared with the listen code below).
    if(typeof rapCurrent!=='undefined'&&rapCurrent&&!target.contains(rapCurrent)){
      if(typeof stopSpeech==='function') stopSpeech();
      else if('speechSynthesis' in window) window.speechSynthesis.cancel();
      resetRapBtn();
    }
    subBtns.forEach(function(b){
      var on=b.getAttribute('data-rap-tab')===id;
      b.classList.toggle('active',on);
      b.setAttribute('aria-selected',on?'true':'false');
    });
    rapSecs.forEach(function(s){ s.classList.toggle('active',s.id===id); });
    if(scroll){
      setStickyTop();
      var bar=document.querySelector('.topbar');
      var offset=(bar?bar.offsetHeight:0)+(subNav?subNav.offsetHeight:0)+8;
      var y=target.getBoundingClientRect().top+window.pageYOffset-offset;
      var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({top:Math.max(y,0),behavior:reduce?'auto':'smooth'});
    }
  }
  subBtns.forEach(function(btn){
    btn.addEventListener('click',function(){ showRapSection(btn.getAttribute('data-rap-tab'),true); });
  });
  // The hero's "Begin with the promise" button opens the first section.
  page.querySelectorAll('[data-rap-scroll]').forEach(function(btn){
    btn.addEventListener('click',function(){ showRapSection(btn.getAttribute('data-rap-scroll'),true); });
  });
  // Arrow keys move between the sub-tabs, as tabs are expected to behave.
  if(subNav){
    subNav.addEventListener('keydown',function(e){
      var i=subBtns.indexOf(document.activeElement);
      if(i===-1) return;
      var next=null;
      if(e.key==='ArrowRight') next=subBtns[(i+1)%subBtns.length];
      else if(e.key==='ArrowLeft') next=subBtns[(i-1+subBtns.length)%subBtns.length];
      else if(e.key==='Home') next=subBtns[0];
      else if(e.key==='End') next=subBtns[subBtns.length-1];
      if(next){ e.preventDefault(); next.focus(); showRapSection(next.getAttribute('data-rap-tab'),true); }
    });
  }
  window.addEventListener('resize',setStickyTop);
  setStickyTop();
  showRapSection('rap-promise',false);

  // Interactive timeline — Church Age to eternity.
  var stages=[
    {
      title:"The Church Age", when:"Now — from Pentecost until the trumpet",
      body:"<p>God is building His Church, taking out of the nations “a people for his name” (Acts 15:14). Daniel’s prophetic clock for Israel is paused between the sixty-ninth and seventieth weeks. No prophesied event must happen before the Rapture — <strong>this is the age of grace, and it could end today.</strong></p>",
      quote:"“Behold, now is the accepted time; behold, now is the day of salvation.”", cite:"2 Corinthians 6:2"
    },
    {
      title:"The Rapture", when:"Any moment — signless and sudden",
      body:"<p>The Lord descends with a shout and the trump of God. The dead in Christ rise first; living believers are changed in the twinkling of an eye; together we are <strong>caught up to meet Him in the air</strong> and taken to the Father’s house. The Restrainer is removed, and the stage is set on earth for the man of sin.</p>",
      quote:"“Then we which are alive and remain shall be caught up together with them in the clouds, to meet the Lord in the air.”", cite:"1 Thessalonians 4:17"
    },
    {
      title:"Seven Years — Heaven and Earth", when:"Daniel’s seventieth week",
      body:"<p>Two stories unfold at once:</p><div class='rap-parallel'><div><h4>In heaven — the Church</h4><p>The judgment seat of Christ, where our works are tried and rewards given (2 Corinthians 5:10; 1 Corinthians 3:12–15), and the marriage supper of the Lamb, where the Bride is presented in fine linen (Revelation 19:7–9).</p></div><div><h4>On earth — the Tribulation</h4><p>A covenant with Israel confirmed and broken (Daniel 9:27); seal, trumpet, and bowl judgments; the Antichrist revealed; Israel refined and a great multitude saved out of great tribulation (Revelation 7:14). The Church is absent from the earth — kept from the hour.</p></div></div>",
      quote:"“I also will keep thee from the hour of temptation, which shall come upon all the world.”", cite:"Revelation 3:10"
    },
    {
      title:"The Second Coming", when:"To the earth, in glory",
      body:"<p>Heaven opens. Christ returns <strong>with</strong> His saints — the bride already with Him, following Him out of heaven — to the Mount of Olives. Every eye sees Him. The beast and false prophet are cast into the lake of fire, Israel looks on Him whom they pierced and mourns, and the nations are judged.</p>",
      quote:"“And his feet shall stand in that day upon the mount of Olives… and the LORD my God shall come, and all the saints with thee.”", cite:"Zechariah 14:4–5"
    },
    {
      title:"The Millennial Kingdom", when:"One thousand years",
      body:"<p>Satan is bound, and Christ reigns from Jerusalem with His resurrected saints. The curse is lifted in measure, the wolf dwells with the lamb, and “the earth shall be full of the knowledge of the LORD, as the waters cover the sea” (Isaiah 11:9). The promises to Israel are fulfilled in the land, before the watching nations.</p>",
      quote:"“And they lived and reigned with Christ a thousand years.”", cite:"Revelation 20:4"
    },
    {
      title:"Eternity", when:"New heaven and new earth — forever",
      body:"<p>After the final judgment, God makes all things new. The holy city descends, the tabernacle of God is with men, and He wipes away every tear. No more death, sorrow, crying, or pain — and no more separation, ever.</p>",
      quote:"“And God shall wipe away all tears from their eyes; and there shall be no more death, neither sorrow, nor crying, neither shall there be any more pain.”", cite:"Revelation 21:4"
    }
  ];
  var panel=document.getElementById('rapTlPanel');
  var tlBtns=Array.prototype.slice.call(page.querySelectorAll('.rap-tl-btn'));
  function showStage(i){
    var s=stages[i]; if(!s||!panel) return;
    var quoteText=s.quote.replace(/^[“\"]+|[”\"]+$/g,'');
    panel.innerHTML='<h4>'+s.title+'</h4><p class="rap-when">'+s.when+'</p>'+s.body+
      '<blockquote>'+s.quote+'<cite class="vref" tabindex="0" role="link"></cite></blockquote>';
    var cite=panel.querySelector('cite');
    cite.textContent=s.cite;
    cite.setAttribute('data-tipref',s.cite+' (KJV)');
    cite.setAttribute('data-tip',quoteText);
    linkifyRefs(panel);
    tlBtns.forEach(function(b,j){ b.setAttribute('aria-selected',j===i?'true':'false'); });
  }
  tlBtns.forEach(function(b){
    b.addEventListener('click',function(){ showStage(parseInt(b.getAttribute('data-rap-stage'),10)); });
  });
  showStage(0);

  // Listen aloud — the site's natural-voice reader, slow and calm.
  var rapCurrent=null;
  function resetRapBtn(){
    if(!rapCurrent) return;
    rapCurrent.classList.remove('playing');
    rapCurrent.setAttribute('aria-pressed','false');
    var label=rapCurrent.querySelector('span');
    if(label) label.textContent=rapCurrent.getAttribute('data-label')||'Listen';
    rapCurrent=null;
  }
  page.querySelectorAll('[data-speak]').forEach(function(btn){
    var label=btn.querySelector('span');
    if(label) btn.setAttribute('data-label',label.textContent);
    if(!('speechSynthesis' in window)){
      btn.disabled=true;
      if(label) label.textContent='Listen unavailable';
      return;
    }
    btn.addEventListener('click',function(){
      if(rapCurrent===btn){
        if(typeof stopSpeech==='function') stopSpeech();
        else window.speechSynthesis.cancel();
        resetRapBtn();
        return;
      }
      if(typeof stopSpeech==='function') stopSpeech();
      resetRapBtn();
      var utter=new SpeechSynthesisUtterance(btn.getAttribute('data-speak'));
      utter.rate=0.9; utter.pitch=0.95;
      utter.onend=function(){ if(rapCurrent===btn) resetRapBtn(); };
      utter.onerror=function(e){
        if(rapCurrent===btn) resetRapBtn();
        var en=e&&e.error?e.error:'';
        if(en!=='canceled'&&en!=='interrupted'&&typeof showTtsNote==='function'){
          showTtsNote("Audio didn't play. Check your phone's volume, then tap Listen again.");
        }
      };
      rapCurrent=btn;
      btn.classList.add('playing');
      btn.setAttribute('aria-pressed','true');
      if(label) label.textContent='Stop';
      if(typeof speakWithBestVoice==='function') speakWithBestVoice(utter);
      else window.speechSynthesis.speak(utter);
    });
  });
  // Leaving the Rapture page stops its reading, like the podcast pauses.
  document.querySelectorAll('[data-nav]').forEach(function(link){
    link.addEventListener('click',function(){
      if(rapCurrent){
        if(typeof stopSpeech==='function') stopSpeech();
        resetRapBtn();
      }
    });
  });
})();

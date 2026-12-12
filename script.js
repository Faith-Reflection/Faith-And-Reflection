// Page routing — each section is its own page. Tapping a page name switches
// pages directly on the click itself, not only via the URL hash: in embedded
// app webviews a hash change can be swallowed (or the history API restricted),
// which left the nav links looking dead. The hash is still updated, best
// effort and guarded, so deep links and back/forward keep working.
(function(){
  var pages=['home','today','prophecies','timeline','rapture','jesus','scripture','prayers','about'];
  var titles={home:'Faith and Reflection — Daily Christian Devotion & Bible Verses',today:'Daily Christian Devotion — Faith and Reflection',prophecies:'Bible Prophecies Fulfilled in Jesus — Faith and Reflection',timeline:"Bible Timeline: God's Prophetic Story — Faith and Reflection",rapture:'The Rapture: Caught Up to Meet the Lord — Faith and Reflection',jesus:'Teachings of Jesus — Faith and Reflection',scripture:'Bible Verses for Hope, Peace & Strength — Faith and Reflection',prayers:'Christian Prayers for Peace, Healing & Gratitude — Faith and Reflection',about:'About This Christian Devotion — Faith and Reflection'};
  // A short, honest description for each page, kept in step with the title so
  // search results, bookmarks, and shared links describe the page being viewed.
  var descriptions={
    home:'A quiet Christian devotion site with a daily Bible verse and devotion, teachings of Jesus, prayers, prophecies, the rapture, and Scripture for hope, peace, and strength.',
    today:'A short daily Christian devotion with a Bible passage, a reflection, and a prayer — a new reading takes its place each morning.',
    prophecies:'Bible prophecies spoken centuries before Jesus — His birth, suffering, and kingdom — each paired with where it came true, plus short videos.',
    timeline:"God's one story from Genesis to Revelation: creation, the covenants, the prophets, Jesus, and the kingdom still to come.",
    rapture:'The rapture in Scripture — caught up to meet the Lord, our blessed hope — with the key passages to read, hear aloud, and be encouraged by.',
    jesus:'The teachings of Jesus in His own words — the Beatitudes, loving your neighbour, forgiveness, and the way of the kingdom.',
    scripture:'Bible verses for what you are carrying — hope, peace, strength, love, and gratitude — to read, hear aloud, and carry with you.',
    prayers:'Well-known Christian prayers for morning and evening, anxiety and healing, gratitude and surrender, including the Lord’s Prayer and Psalm 23 — plus Quiet Prayer, to rest in God’s promises.',
    about:'A little about Faith and Reflection and the heart behind this Christian devotion site, and how to join the email list to stay in touch.'
  };
  function setMeta(selector,attr,value){
    var el=document.querySelector(selector);
    if(el) el.setAttribute(attr,value);
  }
  function isPage(n){ return pages.indexOf(n)!==-1; }
  function fromHash(){
    var h=(window.location.hash||'').replace('#','');
    if(h==='contact') return 'about';
    if(h==='quiet') return 'prayers';
    return isPage(h)?h:'home';
  }
  function render(cur){
    var all=document.querySelectorAll('.page');
    for(var i=0;i<all.length;i++){ all[i].classList.toggle('active',all[i].getAttribute('data-page')===cur); }
    var links=document.querySelectorAll('.nav a');
    for(var j=0;j<links.length;j++){ links[j].classList.toggle('active',links[j].getAttribute('data-nav')===cur); }
    document.title=titles[cur]||titles.home;
    var desc=descriptions[cur]||descriptions.home;
    setMeta('meta[name="description"]','content',desc);
    setMeta('meta[property="og:title"]','content',document.title);
    setMeta('meta[property="og:description"]','content',desc);
    setMeta('meta[property="og:url"]','content','https://faithandreflection.com/'+(cur==='home'?'':'#'+cur));
    setMeta('meta[name="twitter:title"]','content',document.title);
    setMeta('meta[name="twitter:description"]','content',desc);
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
  window.addEventListener('hashchange',function(){ render(fromHash()); });
  render(fromHash());
})();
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
 {text:"Rejoice in the Lord always. I will say it again: Rejoice!",ref:"Philippians 4:4",theme:"gratitude"}
];
// Verse of the Day — a full year: the 16 verses above, then 350 more that
// journey through the Bible from Genesis to Revelation. 366 in all, so every
// day of the year (leap years included) has its own verse. The Scripture page
// explorer above keeps using the original 16 themed verses.
var dailyVerses=verses.concat([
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
var prayers=[
 {title:"The Lord's Prayer",tipref:"Matthew 6:9–13",tip:"Our Father in heaven, hallowed be your name, your kingdom come, your will be done, on earth as it is in heaven. Give us today our daily bread. And forgive us our debts, as we also have forgiven our debtors. And lead us not into temptation, but deliver us from the evil one.",ref:"Matthew 6:9–13 — Taught by Jesus",text:"Our Father in heaven,\nhallowed be your name,\nyour kingdom come,\nyour will be done,\non earth as it is in heaven.\nGive us today our daily bread.\nAnd forgive us our debts,\nas we also have forgiven our debtors.\nAnd lead us not into temptation,\nbut deliver us from the evil one.\nFor yours is the kingdom and the power\nand the glory forever. Amen.",meta:"Jesus gave this prayer when His disciples asked, “Lord, teach us to pray” (Luke 11:1). Christians have prayed it together in worship for two thousand years."},
 {title:"Psalm 23 — The Lord Is My Shepherd",tipref:"Psalm 23",tip:"The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul. He guides me along the right paths for his name's sake. Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me. You prepare a table before me in the presence of my enemies. You anoint my head with oil; my cup overflows. Surely your goodness and love will follow me all the days of my life, and I will dwell in the house of the Lord forever.",ref:"Psalm 23 — A Psalm of David",text:"The Lord is my shepherd, I lack nothing.\nHe makes me lie down in green pastures,\nhe leads me beside quiet waters,\nhe refreshes my soul.\nHe guides me along the right paths for his name's sake.\nEven though I walk through the darkest valley,\nI will fear no evil, for you are with me;\nyour rod and your staff, they comfort me.\nYou prepare a table before me in the presence of my enemies.\nYou anoint my head with oil; my cup overflows.\nSurely your goodness and love will follow me\nall the days of my life,\nand I will dwell in the house of the Lord forever.",meta:"Perhaps the most loved passage in the whole Bible — prayed at bedsides, funerals, and in times of fear and gratitude alike."},
 {title:"The Serenity Prayer",ref:"Commonly attributed to Reinhold Niebuhr",text:"God, grant me the serenity\nto accept the things I cannot change,\ncourage to change the things I can,\nand wisdom to know the difference.\n\nLiving one day at a time,\nenjoying one moment at a time,\naccepting hardships as the pathway to peace;\ntaking, as He did, this sinful world as it is,\nnot as I would have it;\ntrusting that He will make all things right\nif I surrender to His will;\nthat I may be reasonably happy in this life\nand supremely happy with Him forever in the next. Amen.",meta:"Prayed daily by millions, especially in recovery — a prayer for surrender, courage, and trust in God's wisdom."},
 {title:"Prayer of St. Francis",ref:"Traditional Franciscan prayer",text:"Lord, make me an instrument of your peace.\nWhere there is hatred, let me sow love;\nwhere there is injury, pardon;\nwhere there is doubt, faith;\nwhere there is despair, hope;\nwhere there is darkness, light;\nand where there is sadness, joy.\n\nO Divine Master, grant that I may not so much seek\nto be consoled as to console;\nto be understood as to understand;\nto be loved as to love.\nFor it is in giving that we receive;\nit is in pardoning that we are pardoned;\nand it is in dying that we are born to eternal life. Amen.",meta:"A prayer for becoming like Christ in how we treat others — seeking to give more than we seek to get."},
 {title:"A Morning Prayer",tipref:"Lamentations 3:22–23",tip:"Because of the Lord's great love we are not consumed, for his compassions never fail. They are new every morning: great is your faithfulness.",ref:"A prayer to begin the day — after Lamentations 3:22–23",text:"Lord, thank You for this new morning\nand for mercies that are new with it.\nGreat is Your faithfulness.\n\nGuide my steps, guard my words,\nand give me a heart quick to love and slow to anger.\nHelp me to work faithfully, rest trustingly,\nand notice Your goodness in ordinary things.\nGo before me today, Jesus — I will follow. Amen.",meta:"A simple way to start the day in gratitude and trust, echoing “great is your faithfulness.”"},
 {title:"The Jesus Prayer",tipref:"Luke 18:13",tip:"But the tax collector stood at a distance. He would not even look up to heaven, but beat his breast and said, 'God, have mercy on me, a sinner.'",ref:"After Luke 18:13 — The tax collector's prayer",text:"Lord Jesus Christ, Son of God,\nhave mercy on me, a sinner.\n\nLord Jesus Christ, Son of God,\nhave mercy on me, a sinner.\n\nLord Jesus Christ, Son of God,\nhave mercy on me, a sinner. Amen.",meta:"One of the oldest and simplest prayers in the Church, prayed slowly and repeatedly for centuries — often with the breath — to keep the heart turned toward Jesus and His mercy."},
 {title:"An Evening Prayer",tipref:"Psalm 4:8",tip:"In peace I will lie down and sleep, for you alone, Lord, make me dwell in safety.",ref:"A prayer to close the day — after Psalm 4:8",text:"Lord, thank You for this day —\nfor every good gift in it,\nand for carrying me through all it held.\n\nForgive me for the ways I fell short today:\nthe unkind word, the kindness I missed,\nthe moments I forgot You.\nWash it clean in Your mercy.\n\nNow I lie down to sleep in peace,\nfor You alone, Lord, make me dwell in safety.\nWatch over those I love tonight,\nand give us all rest in You. Amen.",meta:"The companion to the Morning Prayer — a way to end the day with gratitude, honest confession, and trust in God's watch through the night."},
 {title:"A Prayer of Thanksgiving",tipref:"Psalm 100:4–5",tip:"Enter his gates with thanksgiving and his courts with praise; give thanks to him and praise his name. For the Lord is good and his love endures forever; his faithfulness continues through all generations.",ref:"After Psalm 100 & 1 Thessalonians 5:18",text:"Father, I thank You —\nnot only for what You have given,\nbut for who You are.\n\nThank You for life and breath,\nfor food and home and people to love,\nfor work for my hands and rest for my body.\nThank You for mercies I noticed today,\nand for a thousand I did not.\n\nAbove all, thank You for Jesus —\nfor forgiveness, for hope,\nand for a love that endures forever.\nMake my whole life a thank-you. Amen.",meta:"Gratitude is a prayer all by itself. Pray this when you want to count your blessings slowly, and remember the Giver behind every gift."},
 {title:"Christ Be With Me",ref:"From St. Patrick's Breastplate — 5th century",text:"Christ with me, Christ before me,\nChrist behind me, Christ in me,\nChrist beneath me, Christ above me,\nChrist on my right, Christ on my left,\nChrist when I lie down, Christ when I sit down,\nChrist when I arise.\n\nChrist in the heart of everyone who thinks of me,\nChrist in the mouth of everyone who speaks of me,\nChrist in every eye that sees me,\nChrist in every ear that hears me.\n\nI arise today through a mighty strength —\nthe invocation of the Trinity,\nthrough belief in the Threeness,\nthrough confession of the Oneness\nof the Creator of creation. Amen.",meta:"From the ancient prayer attributed to St. Patrick, missionary to Ireland. A prayer for God's presence in every direction and every moment of the day."},
 {title:"A Prayer of Surrender",ref:"The Wesley Covenant Prayer — traditional",text:"I am no longer my own, but Yours.\nPut me to what You will, rank me with whom You will.\nPut me to doing, put me to suffering.\nLet me be employed for You or laid aside for You,\nexalted for You or brought low for You.\nLet me be full, let me be empty.\nLet me have all things, let me have nothing.\nI freely and heartily yield all things\nto Your pleasure and disposal.\n\nAnd now, O glorious and blessed God,\nFather, Son, and Holy Spirit,\nYou are mine, and I am Yours.\nSo be it.\nAnd the covenant which I have made on earth,\nlet it be ratified in heaven. Amen.",meta:"The covenant prayer John Wesley taught his followers to pray as they renewed their commitment to God — a wholehearted handing over of one's life, plans, and future."},
 {title:"A Prayer for Healing",tipref:"Psalm 147:3",tip:"He heals the brokenhearted and binds up their wounds.",ref:"After Psalm 147:3 — For body, mind & spirit",text:"Lord Jesus, Great Physician,\nYou healed the sick and comforted the suffering\nwhile You walked this earth,\nand You have not changed.\n\nI bring You my body, my pain, and my fear.\nTouch what is hurting, mend what is broken,\nand give me strength for today.\nBless the hands of those who care for me,\nand work through every treatment for my good.\n\nWhen I am anxious in the night, be near.\nWhen I am weary, carry me.\nHeal me, Lord, in body, mind, and spirit,\nand let me rest in Your love. Amen.",meta:"For times of illness, pain, or recovery — and for praying on behalf of someone you love who is unwell. Just speak their name where this prayer says “me.”"},
 {title:"A Prayer When Anxious",tipref:"Philippians 4:6–7",tip:"Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.",ref:"After Philippians 4:6–7",text:"Lord, my heart is anxious,\nand my thoughts will not be still.\nYou tell me not to be anxious about anything,\nbut to bring everything to You in prayer —\nso here it is, all of it, by name.\n\nI give You my worries about tomorrow,\nmy fears for those I love,\nand the things I cannot control or fix.\nThank You that You hear me,\nand that You have carried me through every day so far.\n\nNow let Your peace —\nthe peace that passes all understanding —\nguard my heart and my mind in Christ Jesus.\nQuiet me, Lord, and help me trust You\nwith what I cannot see. Amen.",meta:"Paul wrote Philippians 4 from prison. This prayer follows his pattern exactly: bring it all to God, with thanksgiving, and receive the peace that guards heart and mind."},
 {title:"Grace Before Meals",ref:"A traditional table blessing",text:"Bless us, O Lord, and these Your gifts\nwhich we are about to receive from Your bounty,\nthrough Christ our Lord. Amen.\n\nThank You for this food,\nand for the hands that grew it, prepared it,\nand brought it to our table.\nRemember those who are hungry today,\nand make us as generous in sharing\nas You have been generous to us. Amen.",meta:"The classic grace prayed at Christian tables for generations, with a short thanksgiving added — a reminder that every meal is a gift received, not just a thing consumed."}
];
var prompts=[
 "What is one way you have seen God's faithfulness in the last week — even in something small?",
 "Which verse on this page do you most need today, and why? Write it out in your own words as a prayer.",
 "What burden are you carrying that Jesus invites you to hand to Him (Matthew 11:28)? Name it honestly.",
 "Who could you show the love of Christ to today in one practical way? Write their name and what you'll do.",
 "What are three gifts from God today — ordinary or extraordinary — that you want to thank Him for?",
 "Is there someone you need to forgive, or ask forgiveness from? What would a first step look like?",
 "Where do you need God's peace right now? Picture Jesus speaking 'Peace I leave with you' (John 14:27) into that exact place."
];

// Date handling
var now=new Date();
var niceDate=now.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'});
document.getElementById('heroDate').textContent=niceDate;
document.getElementById('votdDate').textContent=niceDate;
// Daily devotions — rotates by day of year, the same way the Verse of the Day does.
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
  prayer:"Most High God, I make my dwelling in You today. Be my refuge and my fortress. Cover me under Your wings, quiet my fears, and let me rest in Your shadow, close to You. Amen."}
];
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
var devotionIdx=dayIndex()%devotions.length;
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

// Verse explorer
function renderVerses(theme){
  var list=document.getElementById('verseList'); list.innerHTML='';
  verses.filter(function(v){ return theme==='all'||v.theme===theme; }).forEach(function(v){
    var d=document.createElement('div'); d.className='verse-card';
    var p=document.createElement('p'); p.textContent='“'+v.text+'”'; d.appendChild(p);
    var s=document.createElement('span'); s.className='vref'; s.tabIndex=0; s.setAttribute('role','link'); s.textContent=v.ref+' • '+v.theme; s.setAttribute('data-tip',v.text); s.setAttribute('data-tipref',v.ref); d.appendChild(s);
    list.appendChild(d);
  });
}
renderVerses('all');
document.getElementById('themeFilters').addEventListener('click',function(e){
  if(e.target.tagName!=='BUTTON') return;
  var btns=document.querySelectorAll('#themeFilters .chip'); for(var i=0;i<btns.length;i++) btns[i].classList.remove('active');
  e.target.classList.add('active'); renderVerses(e.target.getAttribute('data-theme'));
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

// Prayers tabs
function showPrayer(i){
  var p=prayers[i];
  document.getElementById('prayerTitle').textContent=p.title;
  var pr=document.getElementById('prayerRef'); pr.textContent=p.ref;
  if(p.tip){ pr.classList.add('vref'); pr.tabIndex=0; pr.setAttribute('role','link'); pr.setAttribute('data-tip',p.tip); pr.setAttribute('data-tipref',p.tipref||p.ref); }
  else{ pr.classList.remove('vref'); pr.removeAttribute('tabindex'); pr.removeAttribute('role'); pr.removeAttribute('data-tip'); pr.removeAttribute('data-tipref'); }
  document.getElementById('prayerText').textContent=p.text;
  document.getElementById('prayerMeta').textContent=p.meta;
  document.getElementById('prayerCopyMsg').textContent='';
}
showPrayer(0);
var prayerBtns=document.querySelectorAll('[data-prayer]');
prayerBtns.forEach(function(btn){ btn.addEventListener('click',function(){
  prayerBtns.forEach(function(b){b.classList.remove('active')}); btn.classList.add('active');
  showPrayer(parseInt(btn.getAttribute('data-prayer'),10));
});});
document.getElementById('copyPrayerBtn').addEventListener('click',function(){
  var active=document.querySelector('[data-prayer].active'); var idx=active?parseInt(active.getAttribute('data-prayer'),10):0; var p=prayers[idx];
  copyTextToClipboard(p.title+'\n'+p.text,document.getElementById('prayerCopyMsg'),'Copied — the prayer is on your clipboard.');
});

// Quiet Prayer — a quiet moment with Scripture: one promise at a time,
// each with a short prayer to pray back. Previous/Next step through the
// list; on the last promise, Next becomes "Start again".
var stillPromises=[
 {ref:"Psalm 46:10",text:"Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth.",prayer:"Lord, I stop striving for a moment. You are God, and You are with me — that is enough for right now."},
 {ref:"Isaiah 41:10",text:"So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.",prayer:"Lord, when I feel afraid, remind me You are holding me up. Strengthen me for today."},
 {ref:"Matthew 11:28",text:"Come to me, all you who are weary and burdened, and I will give you rest.",prayer:"Jesus, I come to You just as I am — tired and carrying too much. Teach me to rest in You."},
 {ref:"Psalm 62:1–2",text:"Truly my soul finds rest in God; my salvation comes from him. Truly he is my rock and my salvation; he is my fortress, I will never be shaken.",prayer:"Lord, be my rock when everything feels unsteady. Let my soul find its rest in You alone."},
 {ref:"Lamentations 3:22–23",text:"Because of the Lord's great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness.",prayer:"Father, thank You that Your mercy met me again this morning. Great is Your faithfulness."},
 {ref:"John 14:27",text:"Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.",prayer:"Jesus, let Your peace settle my heart. I receive it, and I will not be afraid. Amen."}
];
var stillIdx=0;
function showStill(idx){
  stillIdx=Math.max(0,Math.min(idx,stillPromises.length-1));
  var p=stillPromises[stillIdx];
  var body=document.getElementById('stillBody');
  var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function apply(){
    document.getElementById('stillVerse').textContent='“'+p.text+'”';
    var refEl=document.getElementById('stillRef');
    refEl.textContent=p.ref;
    refEl.setAttribute('data-tipref',p.ref);
    refEl.setAttribute('data-tip',p.text);
    document.getElementById('stillPrayer').textContent=p.prayer;
    document.getElementById('stillCount').textContent='Promise '+(stillIdx+1)+' of '+stillPromises.length;
    var dots=document.getElementById('stillDots').children;
    for(var i=0;i<dots.length;i++){ dots[i].className=(i===stillIdx)?'active':''; }
    document.getElementById('stillPrev').disabled=(stillIdx===0);
    document.getElementById('stillNext').textContent=(stillIdx===stillPromises.length-1)?'↻ Start again':'Next promise →';
    body.classList.remove('fading');
  }
  if(reduced){ apply(); }
  else{ body.classList.add('fading'); setTimeout(apply,250); }
}
document.getElementById('stillNext').addEventListener('click',function(){
  showStill(stillIdx===stillPromises.length-1?0:stillIdx+1);
});
document.getElementById('stillPrev').addEventListener('click',function(){ showStill(stillIdx-1); });

// Journal — Today's prompt rotates daily by day of year, the same way the
// Verse of the Day and the daily devotion do. The New prompt button still
// steps forward through the list from today's prompt.
var promptIdx=dayIndex()%prompts.length;
document.getElementById('promptText').textContent=prompts[promptIdx];
document.getElementById('newPromptBtn').addEventListener('click',function(){ promptIdx=(promptIdx+1)%prompts.length; document.getElementById('promptText').textContent=prompts[promptIdx]; });
var journal=document.getElementById('journal');
journal.addEventListener('input',function(){ var words=journal.value.trim()?journal.value.trim().split(/\s+/).length:0; document.getElementById('wordCount').textContent=words; });
document.getElementById('copyJournalBtn').addEventListener('click',function(){ if(!journal.value.trim()){document.getElementById('journalMsg').textContent='Write something first.';return;} copyTextToClipboard(journal.value,document.getElementById('journalMsg'),'Reflection copied.'); });
document.getElementById('downloadJournalBtn').addEventListener('click',function(){
  if(!journal.value.trim()){document.getElementById('journalMsg').textContent='Write something first, then download.';return;}
  var content='Faith & Reflection — '+niceDate+'\nPrompt: '+document.getElementById('promptText').textContent+'\n\n'+journal.value+'\n';
  var blob=new Blob([content],{type:'text/plain'}); var a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='reflection-'+now.toISOString().slice(0,10)+'.txt'; a.click(); setTimeout(function(){URL.revokeObjectURL(a.href)},2000);
  document.getElementById('journalMsg').textContent='Downloaded — keep it somewhere you\'ll revisit.';
});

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
// Prophecies sub-tabs (The Promises / Videos) and tap-to-play videos.
// A video's YouTube player is only loaded when its cover is tapped, so the
// page stays light; switching tabs or starting another video stops the one
// that was playing by restoring its cover.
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
    var title=name==='videos'?'Bible Prophecy Videos — Faith and Reflection':'Bible Prophecies Fulfilled in Jesus — Faith and Reflection';
    var desc=name==='videos'?'Short animated BibleProject videos on the prophets, the promised Messiah, and the book of Isaiah.':'Bible prophecies spoken centuries before Jesus — His birth, suffering, and kingdom — each paired with where it came true, plus short videos.';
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
      if(name!=='videos') stopVideos(null);
    });
  });
  // Coming back to Prophecies keeps the title matching the sub-tab left open.
  document.querySelectorAll('[data-nav="prophecies"]').forEach(function(link){
    link.addEventListener('click',function(){
      var open=document.querySelector('[data-prop-tab].active');
      if(open) applyTitle(open.getAttribute('data-prop-tab'));
    });
  });
  document.addEventListener('click',function(e){
    var btn=e.target.closest?e.target.closest('.video-play'):null;
    if(!btn) return;
    // Inside a host frame (the app preview) embedded players are blocked,
    // so let the cover link open the video on YouTube where it will play.
    // Opened on its own (the full site), play it right here instead.
    if(window.top!==window.self) return;
    e.preventDefault();
    var frame=btn.closest('[data-video-frame]');
    if(!frame) return;
    stopVideos(frame);
    var iframe=document.createElement('iframe');
    iframe.src='https://www.youtube-nocookie.com/embed/'+btn.getAttribute('data-video-id')+'?autoplay=1&rel=0';
    iframe.title=btn.getAttribute('data-video-title')||'Video';
    iframe.setAttribute('allow','accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share');
    iframe.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox');
    iframe.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
    iframe.setAttribute('allowfullscreen','');
    frame.innerHTML='';
    frame.appendChild(iframe);
  });
})();
// Email list side panel — the small tab on the right edge slides the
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
// Prayers sub-tabs — Well-Known Prayers and Quiet Prayer. Quiet Prayer used
// to be its own top-level tab; it now lives here under Prayers, and #quiet
// still opens Prayers straight on it so older links keep working.
(function(){
  var tabs=document.querySelectorAll('[data-prayers-tab]');
  var panels=document.querySelectorAll('[data-prayers-panel]');
  if(!tabs.length) return;
  function show(name,updateHash){
    tabs.forEach(function(t){
      var on=t.getAttribute('data-prayers-tab')===name;
      t.classList.toggle('active',on);
      t.setAttribute('aria-selected',on?'true':'false');
    });
    panels.forEach(function(p){ p.classList.toggle('active',p.getAttribute('data-prayers-panel')===name); });
    var title=name==='quiet'?"Quiet Prayer & God's Promises — Faith and Reflection":'Christian Prayers for Peace, Healing & Gratitude — Faith and Reflection';
    var desc=name==='quiet'?'A quiet place to rest in God’s promises one at a time, reflect on a gentle prompt, and receive a benediction.':'Well-known Christian prayers for morning and evening, anxiety and healing, gratitude and surrender, including the Lord’s Prayer and Psalm 23 — plus Quiet Prayer, to rest in God’s promises.';
    document.title=title;
    ['meta[name="description"]','meta[property="og:description"]','meta[name="twitter:description"]'].forEach(function(sel){var el=document.querySelector(sel);if(el)el.setAttribute('content',desc);});
    ['meta[property="og:title"]','meta[name="twitter:title"]'].forEach(function(sel){var el=document.querySelector(sel);if(el)el.setAttribute('content',title);});
    var ogUrl=document.querySelector('meta[property="og:url"]');
    if(ogUrl) ogUrl.setAttribute('content','https://faithandreflection.com/#'+(name==='quiet'?'quiet':'prayers'));
    if(updateHash){
      try{ window.history.replaceState(null,'',name==='quiet'?'#quiet':'#prayers'); }catch(e){}
    }
  }
  tabs.forEach(function(tab){
    tab.addEventListener('click',function(){ show(tab.getAttribute('data-prayers-tab'),true); });
  });
  function fromHash(){
    var h=(window.location.hash||'').replace('#','');
    if(h==='quiet') show('quiet',false);
    else if(h==='prayers') show('well-known',false);
  }
  window.addEventListener('hashchange',fromHash);
  // Links to Prayers start on Well-Known Prayers, unless a link asks for
  // Quiet Prayer by name (the homepage "weary" link does).
  document.querySelectorAll('[data-nav="prayers"]').forEach(function(link){
    link.addEventListener('click',function(){ show(link.getAttribute('data-open-prayers')||'well-known',true); });
  });
  fromHash();
})();
// About sub-tabs — About Me and Contact. Contact holds the email-list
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
    var title=name==='contact'?'Contact & Email List — Faith and Reflection':'About This Christian Devotion — Faith and Reflection';
    var desc=name==='contact'?'Stay in touch with Faith and Reflection — join the email list to hear about new devotions and updates.':'A little about Faith and Reflection and the heart behind this Christian devotion site, and how to join the email list to stay in touch.';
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
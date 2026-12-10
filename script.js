// --- script block 1 ---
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
var teachings=[
 {quote:"“Blessed are the poor in spirit, for theirs is the kingdom of heaven. Blessed are those who mourn, for they will be comforted. Blessed are the meek, for they will inherit the earth.”",ref:"Matthew 5:3–5 — Sermon on the Mount",body:"<strong>Jesus begins His most famous sermon by blessing people the world overlooks</strong> — the humble, the grieving, the gentle. The Beatitudes turn our values upside down: in God's kingdom, blessing is not first about wealth or status, but about a heart open to God.",apply:"<strong>Living it:</strong> Start today by naming one Beatitude you need most. If you are mourning, hear Jesus call you blessed — not forgotten. If you are meek, trust that gentleness is strength under God's control."},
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

// Verse of day - deterministic by day of year
function dayIndex(){ var start=new Date(now.getFullYear(),0,0); return Math.floor((now-start)/86400000); }
var votdIdx=dayIndex()%verses.length;
function showVotd(i){ var v=verses[i]; document.getElementById('votdText').textContent='“'+v.text+'”'; var r=document.getElementById('votdRef'); r.textContent=v.ref; r.setAttribute('data-tip',v.text); r.setAttribute('data-tipref',v.ref); }
showVotd(votdIdx);
document.getElementById('nextVerseBtn').addEventListener('click',function(){ votdIdx=(votdIdx+1)%verses.length; showVotd(votdIdx); document.getElementById('copyMsg').textContent=''; });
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
  var v=verses[votdIdx]; var txt='"'+v.text+'" — '+v.ref;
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
  var t=teachings[parseInt(btn.getAttribute('data-teach'),10)];
  document.getElementById('teachQuote').textContent=t.quote;
  var tr=document.getElementById('teachRef'); tr.textContent=t.ref;
  tr.setAttribute('data-tip',t.quote.replace(/^“|”$/g,'')); tr.setAttribute('data-tipref',t.ref.split(' — ')[0]);
  document.getElementById('teachBody').innerHTML=t.body;
  document.getElementById('teachApply').innerHTML=t.apply;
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

// Breathing prayer
var breathTimer=null, breathTimeouts=[];
function clearBreath(){ if(breathTimer) clearInterval(breathTimer); breathTimeouts.forEach(clearTimeout); breathTimeouts=[]; }
function breathCycle(){
  var circle=document.getElementById('breathCircle'), phase=document.getElementById('breathPhase'), word=document.getElementById('breathWord'), status=document.getElementById('breathStatus');
  function step(){
    circle.className='breath-circle inhale'; phase.textContent='Breathe in — 4'; word.textContent='Be still';
    breathTimeouts.push(setTimeout(function(){ circle.className='breath-circle hold'; phase.textContent='Hold — 4'; word.textContent='and know'; },4000));
    breathTimeouts.push(setTimeout(function(){ circle.className='breath-circle exhale'; phase.textContent='Breathe out — 6'; word.textContent='that I am God'; },8000));
  }
  step(); breathTimer=setInterval(step,14000);
  status.textContent='Breathing with Psalm 46:10 — stay as long as you like.';
}
document.getElementById('breathStart').addEventListener('click',breathCycle);
document.getElementById('breathStop').addEventListener('click',function(){ clearBreath(); var c=document.getElementById('breathCircle'); c.className='breath-circle'; document.getElementById('breathPhase').textContent='Ready'; document.getElementById('breathWord').textContent='Be still'; document.getElementById('breathStatus').textContent='Paused. Press Begin when you\'re ready again.'; });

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
    var v=verses[votdIdx]; if(!v) return;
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

// --- script block 2 ---
// Page routing — each section is its own page. Tapping a page name switches
// pages directly on the click itself, not only via the URL hash: in embedded
// app webviews a hash change can be swallowed (or the history API restricted),
// which left the nav links looking dead. The hash is still updated, best
// effort and guarded, so deep links and back/forward keep working.
(function(){
  var pages=['home','today','timeline','jesus','scripture','prayers','quiet','about'];
  var titles={home:'Faith and Reflection — A Christian Devotion',today:"Today's Devotion — Faith and Reflection",timeline:"God's Prophetic Timeline — Faith and Reflection",jesus:'Teachings of Jesus — Faith and Reflection',scripture:'Scripture Verses — Faith and Reflection',prayers:'Prayers — Faith and Reflection',quiet:'Quiet Prayer — Faith and Reflection',about:'About Me — Faith and Reflection'};
  function isPage(n){ return pages.indexOf(n)!==-1; }
  function fromHash(){
    var h=(window.location.hash||'').replace('#','');
    return isPage(h)?h:'home';
  }
  function render(cur){
    var all=document.querySelectorAll('.page');
    for(var i=0;i<all.length;i++){ all[i].classList.toggle('active',all[i].getAttribute('data-page')===cur); }
    var links=document.querySelectorAll('.nav a');
    for(var j=0;j<links.length;j++){ links[j].classList.toggle('active',links[j].getAttribute('data-nav')===cur); }
    document.title=titles[cur]||titles.home;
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

// --- script block 3 ---
// Background music — a soft solo-piano "Amazing Grace" that loops.
// SWITCHED: the music is ON by default and the note button is an
// OFF switch first. The old code decided what a tap meant from
// audio.paused — but browsers block autoplay, so the music was
// still paused on load, and tapping the button (to turn it OFF)
// started it playing instead. Now the button follows the intended
// state, musicWanted, not the blocked audio element: the button
// starts out ON, and the first tap on it switches the music OFF
// and cancels the pending autoplay — it never starts it. A second
// tap turns it back on. Tapping anywhere else first still starts
// the music, as browsers require a tap before sound can play.
// This is separate from the Listen / read-aloud speech feature.
(function(){
  var btn=document.getElementById('musicToggle');
  var audio=document.getElementById('bgMusic');
  if(!btn||!audio) return;
  try{ audio.volume=0.85; }catch(e){}
  var musicWanted=true;
  function render(){
    btn.setAttribute('aria-pressed',musicWanted?'true':'false');
    btn.setAttribute('aria-label',musicWanted?'Music on — tap to turn music off':'Music off — tap to play music');
  }
  function note(msg){ if(typeof showTtsNote==='function') showTtsNote(msg); }
  function tryPlay(showError){
    if(!musicWanted) return;
    if(!audio.paused&&!audio.ended){ render(); return; }
    var p=null;
    try{ p=audio.play(); }catch(e){ if(showError) note("Music didn't start. Check your volume, then tap Music again."); render(); return; }
    if(p&&typeof p.catch==='function'){
      p.catch(function(){ render(); });
    }
    render();
  }
  function removeAutoListeners(){
    document.removeEventListener('pointerdown',onFirstInteraction);
    document.removeEventListener('touchstart',onFirstInteraction);
    document.removeEventListener('click',onFirstInteraction);
    document.removeEventListener('keydown',onFirstInteraction);
  }
  function onFirstInteraction(e){
    if(!musicWanted){ removeAutoListeners(); return; }
    // The Music button handles its own taps — don't double-toggle.
    if(e&&e.target&&(e.target===btn||(btn.contains&&btn.contains(e.target)))) return;
    tryPlay(false);
    if(!audio.paused) removeAutoListeners();
  }
  function addAutoListeners(){
    document.addEventListener('pointerdown',onFirstInteraction,{passive:true});
    document.addEventListener('touchstart',onFirstInteraction,{passive:true});
    document.addEventListener('click',onFirstInteraction);
    document.addEventListener('keydown',onFirstInteraction);
  }
  btn.addEventListener('click',function(){
    // Switched behaviour: toggle the intended state, not audio.paused.
    musicWanted=!musicWanted;
    if(musicWanted){
      addAutoListeners();
      var p=null;
      try{ p=audio.play(); }catch(e){ note("Music didn't start. Check your volume, then tap Music again."); render(); return; }
      if(p&&typeof p.catch==='function'){ p.catch(function(){ note("Music didn't start. Check your volume, then tap Music again."); render(); }); }
      render();
    }else{
      removeAutoListeners();
      try{ audio.pause(); }catch(e){}
      render();
    }
  });
  audio.addEventListener('play',function(){ render(); });
  audio.addEventListener('pause',render);
  audio.addEventListener('error',function(){ if(musicWanted) note("The music couldn't be loaded. Please try again in a moment."); render(); },true);
  document.addEventListener('visibilitychange',function(){
    if(!document.hidden&&musicWanted&&audio.paused) tryPlay(false);
  });
  // Attempt autoplay right away, and again once the page has fully loaded.
  addAutoListeners();
  tryPlay(false);
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',function(){ tryPlay(false); });
  }
  window.addEventListener('load',function(){ tryPlay(false); });
  render();
})();
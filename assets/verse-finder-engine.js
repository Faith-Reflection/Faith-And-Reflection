/* Verse Finder engine — searches the whole Bible: 31,103 verses
   (31,098 non-empty) in the World English Bible (WEB), public domain,
   text unchanged from eBible.org, with Adam's 331 hand-taught feeling
   verses boosted so they rank first. TF-IDF scoring with a
   genealogy/list penalty, plus light stemming (word forms:
   heartbroken/heartbreaking, anxious/anxiety, sad/sadness,
   forgive/forgiveness, heal/healing, pray/prayer, lonely/
   loneliness, fear/fearful) and typo tolerance for longer
   words (anxous, hartbroken, lonley, forgivness).
   Hybrid meaning search (live Dec 24, 2026): TF-IDF weight 0.65 +
   embedding cosine 0.25 (scaled down for very short queries so one
   literal word like "lamp" is a lookup semantics may nudge but never
   overturn) + 16 hand-taught meaning bridges for modern phrases the
   Bible words differently (empty inside, nobody understands, falling
   apart) + a small hand-taught bonus. Embeddings are 100 numbers per
   word for 4,817 words, trained locally on the WEB text plus the 173
   hand-taught keyword lists; only word vectors ship
   (assets/verse-finder-embeddings.js, ~0.52 MB gzipped) and verse
   vectors are rebuilt on the visitor's device. If that file fails to
   load, search falls back gracefully to TF-IDF alone.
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
   "very feel feeling as at by from have has do does " +
   "can cant don t ll re ve m d s isn didn couldn shouldn wouldn o").split(" ")
    .forEach(function (w) { STOP[w] = 1; });
  var CURATED_BOOST = 3, EXPANSION_WEIGHT = 0.25, LENGTH_NORM_EXP = 0.25;
  var FORM_WEIGHT = 0.35, EXACT_BONUS = 0.2;
  var CURATED = [{"ref": "Philippians 4:6-7", "kw": "anxious nervous worried worrying anxiety fear peace peaceful calm prayer"}, {"ref": "Isaiah 41:10", "kw": "afraid scared fear alone lonely weak strength help courage"}, {"ref": "Psalm 46:1", "kw": "trouble storm overwhelmed stressed refuge strength help"}, {"ref": "John 3:16", "kw": "love loved God gave son believe life"}, {"ref": "Jeremiah 29:11", "kw": "hope hopeful future plans purpose direction lost confused unsure"}, {"ref": "Psalm 118:24", "kw": "grateful thankfulness thankful blessed today rejoice glad happy morning"}, {"ref": "Matthew 11:28", "kw": "tired sleepy worn weary rest exhausted heavy"}, {"ref": "Joshua 1:9", "kw": "courage brave strong afraid new beginning"}, {"ref": "Romans 15:13", "kw": "hope hopeful joy happy peace peaceful trust filled overflowing"}, {"ref": "Psalm 23:1", "kw": "shepherd cared for provided want safe"}, {"ref": "Lamentations 3:22-23", "kw": "mercy morning new faithful compassion fail"}, {"ref": "1 Thessalonians 5:18", "kw": "thanks grateful thankfulness blessed everything give thanks"}, {"ref": "Psalm 34:18", "kw": "sad down blue sorrow brokenhearted heartbroken heartbreak crushed grief tears lonely"}, {"ref": "Psalm 46:10", "kw": "quiet still waiting wait stillness calm rest tonight"}, {"ref": "James 1:19", "kw": "angry anger mad frustrated frustration irritated temper furious upset"}, {"ref": "1 John 1:9", "kw": "guilty guilt ashamed shame confess sin sins regret sorry"}, {"ref": "Psalm 103:2–3", "kw": "sick illness pain hurting hurt disease diseases heal healing doctor hospital fever ache"}, {"ref": "Philippians 4:19", "kw": "money bills bill rent broke debt finances financial afford needs"}, {"ref": "Joshua 24:15", "kw": "family kids children child son daughter household home parenting parent"}, {"ref": "Colossians 3:23", "kw": "work job boss coworker career labor working workplace"}, {"ref": "1 Corinthians 10:13", "kw": "temptation tempted urge craving habit addiction"}, {"ref": "Ephesians 4:32", "kw": "forgive forgiving forgiveness resentment bitter grudge offense"}, {"ref": "Luke 2:10–11", "kw": "christmas joyful celebration celebrate born savior manger bethlehem holiday festive angel tidings"}, {"ref": "Revelation 21:4", "kw": "grief grieving death died loss lost loved mourning funeral tears wiped"}, {"ref": "Psalm 42:11", "kw": "depressed depression hopeless despair downcast soul discouraged gloom"}, {"ref": "Isaiah 41:13", "kw": "panic panicking panicked trembling shaking hand held"}, {"ref": "John 20:29", "kw": "doubt doubting doubts unbelief questioning faith struggling believe seen"}, {"ref": "2 Corinthians 5:17", "kw": "recovery sober sobriety clean relapse alcohol drugs new creation"}, {"ref": "Ecclesiastes 4:9–10", "kw": "marriage married spouse husband wife relationship partner together"}, {"ref": "Psalm 27:14", "kw": "patience patient impatient waiting wait timing delay delays"}, {"ref": "Isaiah 43:18–19", "kw": "starting over fresh start new beginning restart again past"}, {"ref": "Psalm 121:8", "kw": "travel traveling trip journey protection safe safety coming going road"}, {"ref": "Psalm 4:8", "kw": "insomnia sleep sleeping night awake bed restless sleepless"}, {"ref": "Ephesians 2:10", "kw": "purpose calling called created workmanship meaning vocation"}, {"ref": "Matthew 6:34", "kw": "tomorrow future worry worries anxious ahead uncertainty"}, {"ref": "Numbers 6:24–26", "kw": "birthday blessing bless celebrate anniversary year years"}, {"ref": "Isaiah 40:31", "kw": "strength renew renewed soar eagles endurance stamina faint"}, {"ref": "James 1:5", "kw": "wisdom decision decisions decide choice choices guidance discernment"}, {"ref": "Matthew 6:26", "kw": "provision food hungry groceries feed fed birds eat"}, {"ref": "Matthew 5:44", "kw": "enemies enemy conflict persecute persecuted hate hated opponents"}, {"ref": "1 Corinthians 13:4", "kw": "jealous jealousy envy envious comparing comparison resentful"}, {"ref": "Micah 6:8", "kw": "pride proud humility humble arrogant ego justice mercy"}, {"ref": "Philippians 4:11–12", "kw": "contentment content enough satisfied satisfaction plenty need"}, {"ref": "Matthew 11:29–30", "kw": "sabbath rest resting yoke gentle humble soul refresh"}, {"ref": "Psalm 130:5", "kw": "unanswered prayer praying wait waiting answer answers silence"}, {"ref": "Matthew 18:20", "kw": "church community fellowship gathered gathering believers together worship"}, {"ref": "Psalm 73:26", "kw": "aging old older elderly years body failing health"}, {"ref": "1 Timothy 4:12", "kw": "youth young teenager teen example speech conduct purity"}, {"ref": "Jeremiah 1:5", "kw": "pregnancy pregnant baby unborn womb conceived birth child"}, {"ref": "Genesis 28:15", "kw": "moving move moved relocation relocate new home town leaving"}, {"ref": "Ecclesiastes 3:1", "kw": "retirement retired retire season seasons time change chapter"}, {"ref": "Isaiah 43:2", "kw": "storm storms flood floods fire waters river danger"}, {"ref": "Matthew 9:37–38", "kw": "harvest crops farm farming field fields workers laborers"}, {"ref": "Psalm 41:9", "kw": "betrayal betrayed betray friend trusted backstabbed deceived"}, {"ref": "Isaiah 54:17", "kw": "bullying bullied bully picked teased mocked harassed weapon formed"}, {"ref": "Isaiah 54:5", "kw": "divorce divorced separating separation spouse left abandoned marriage ended"}, {"ref": "Psalm 37:25", "kw": "job loss lost unemployed fired jobless unemployment laid fired workless income"}, {"ref": "Proverbs 22:7", "kw": "debt debts owing owe loan loans credit borrower lender collectors"}, {"ref": "Psalm 68:6", "kw": "lonely holidays christmas alone holiday family lonely thanksgiving"}, {"ref": "Psalm 92:14", "kw": "empty nest children grown kids moved house aging parents"}, {"ref": "Galatians 6:2", "kw": "caregiving caregiver caring parent spouse carry help"}, {"ref": "Lamentations 3:31–33", "kw": "chronic pain suffering affliction long illness enduring hardship compassion"}, {"ref": "Exodus 4:11", "kw": "disability disabled handicap limitation body different made"}, {"ref": "Psalm 113:9", "kw": "infertility infertile childless conceive baby waiting womb barren"}, {"ref": "Psalm 56:8", "kw": "miscarriage miscarriage miscarried baby loss grief grieving tears remembered"}, {"ref": "Jeremiah 31:17", "kw": "prodigal child son daughter wayward wandered return home children"}, {"ref": "Daniel 1:17", "kw": "exam test exams studying school knowledge understanding learn grades"}, {"ref": "Exodus 4:12", "kw": "public speaking speech speaking talk presentation words mouth"}, {"ref": "Psalm 140:12", "kw": "court legal lawsuit judge justice poor needy case lawyer"}, {"ref": "Hebrews 13:3", "kw": "prison prisoner prisoners jail incarcerated locked cell"}, {"ref": "Deuteronomy 20:4", "kw": "military deployment soldier soldiers war battle army deployed service"}, {"ref": "Psalm 91:11", "kw": "first responder responders police firefighter paramedic nurse danger guard angels"}, {"ref": "James 5:7", "kw": "farmer farming crops rain weather field patience harvest waiting soil"}, {"ref": "Deuteronomy 8:18", "kw": "business owner entrepreneur company shop store wealth work success"}, {"ref": "Psalm 146:9", "kw": "homeless homelessness shelter street housing foreigner widow orphan"}, {"ref": "Isaiah 58:10", "kw": "hunger hungry hungry food poor starving needy starving empty stomach"}, {"ref": "Proverbs 24:16", "kw": "failure failed failing fall fallen mistake mistakes rise again"}, {"ref": "Psalm 121:3–4", "kw": "night shift working nights awake watch guard sleep slumber"}, {"ref": "Psalm 91:5", "kw": "nightmares nightmare dreams dream terror night fear dark"}, {"ref": "Hebrews 12:15", "kw": "bitterness bitter resentment root unforgiveness grace falling short"}, {"ref": "Proverbs 18:21", "kw": "gossip slander rumors rumours tongue words speaking death life"}, {"ref": "Ephesians 4:25", "kw": "lying lies honesty honest truth falsehood deceit liar"}, {"ref": "1 Timothy 6:10", "kw": "greed greedy money wealth riches coveting wanting more"}, {"ref": "Psalm 27:10", "kw": "rejection rejected unwanted forsaken abandoned left out excluded"}, {"ref": "Galatians 6:9", "kw": "burnout burned exhausted weary doing good give up quitting ministry tired"}, {"ref": "Joel 2:25", "kw": "regret regrets wasted years second chance restore lost time mistakes"}, {"ref": "Micah 7:7", "kw": "waiting god watch hope salvation delayed answer trusting"}, {"ref": "Jeremiah 32:27", "kw": "miracle miracles impossible nothing hard power wonder"}, {"ref": "Proverbs 16:3", "kw": "new job promotion promoted career plans commit work success interview"}, {"ref": "Genesis 2:18", "kw": "single dating alone partner companion spouse someday relationship"}, {"ref": "Ephesians 1:5", "kw": "adoption adopted adopt child chosen family belonging"}, {"ref": "Psalm 139:13-14", "kw": "special needs child wonderfully made fearfully knit womb unique"}, {"ref": "Isaiah 46:4", "kw": "dementia alzheimers memory forgetting elderly parent carry old age"}, {"ref": "Jeremiah 30:17", "kw": "cancer tumor chemotherapy treatment heal wounds restore health diagnosis"}, {"ref": "Psalm 41:3", "kw": "surgery operation hospital recovery sickbed restore procedure surgeon"}, {"ref": "Titus 2:12", "kw": "quit smoking drinking cigarettes alcohol ungodliness say no habits"}, {"ref": "2 Timothy 1:7", "kw": "self control discipline disciplined fear timid power love sound mind"}, {"ref": "1 Peter 5:2", "kw": "ministry pastor shepherd flock preaching serving church leader"}, {"ref": "Psalm 55:12-14", "kw": "church hurt wounded congregation fellowship betrayed believers pain"}, {"ref": "2 Corinthians 5:18", "kw": "reconciliation reconcile reconciled restored relationship peace making amends"}, {"ref": "Proverbs 4:23", "kw": "boundaries toxic relationship guard heart unhealthy people limits"}, {"ref": "Psalm 72:14", "kw": "abuse abused domestic violence oppressed rescue safety harm victim"}, {"ref": "Matthew 5:10-12", "kw": "persecution persecuted mocked insulted faith suffering righteousness"}, {"ref": "Leviticus 19:34", "kw": "refugees refugee stranger foreigner displaced welcome immigrant war fleeing"}, {"ref": "Psalm 46:2-3", "kw": "earthquake earthquakes shaking ground disaster fear mountains sea"}, {"ref": "Jeremiah 17:7-8", "kw": "drought dry heat water tree planted trust hard times"}, {"ref": "John 11:25", "kw": "easter resurrection risen tomb life death believe sunday"}, {"ref": "Psalm 100:4", "kw": "thanksgiving grateful thanks gates courts praise bless holiday"}, {"ref": "Philippians 3:13-14", "kw": "new year fresh goals forgetting past press forward resolution ahead"}, {"ref": "Joel 2:12-13", "kw": "lent fasting repent repentance return weeping mourning heart"}, {"ref": "1 Peter 3:15", "kw": "witness atheist family unbelieving friend share faith answer gentle"}, {"ref": "James 1:27", "kw": "foster fostering orphans widows children care visit affliction"}, {"ref": "Exodus 20:12", "kw": "elderly parent parents honor father mother aging mom dad care"}, {"ref": "Psalm 118:17", "kw": "suicidal suicide thoughts want die end life self harm live declare"}, {"ref": "Psalm 147:3", "kw": "trauma ptsd traumatic flashbacks wounds binds mending past memories"}, {"ref": "Isaiah 40:11", "kw": "postpartum blues newborn mother nursing overwhelmed gently lead young lambs"}, {"ref": "Isaiah 26:3", "kw": "intrusive thoughts racing mind overthinking ocd peace steadfast trust calm"}, {"ref": "Psalm 27:1", "kw": "social shy shyness people judged embarrassed crowds light salvation"}, {"ref": "Zephaniah 3:17", "kw": "worthless useless valueless self worth body image ugly rejoice singing loved enough"}, {"ref": "Psalm 68:5", "kw": "widow widower widowhood spouse died bereaved defender fatherless comfort"}, {"ref": "Genesis 21:17", "kw": "single parent parenting solo raising kids children mother father hagar wilderness"}, {"ref": "Genesis 2:24", "kw": "wedding engaged engagement bride groom leave cleave covenant vows flesh"}, {"ref": "Psalm 127:3", "kw": "newborn infant baby new parent parents blessing heritage reward gift"}, {"ref": "Deuteronomy 31:8", "kw": "graduation graduate graduating diploma college future goes before forsake dismayed"}, {"ref": "Ruth 1:16-17", "kw": "blended family stepparent stepmother stepfather stepchildren remarriage loyalty ruth stay"}, {"ref": "Psalm 133:1", "kw": "estranged sibling brother sister division separated unity dwell together relatives"}, {"ref": "Proverbs 18:24", "kw": "friendship friend friends need companionship loyal sticks closer brother"}, {"ref": "Matthew 10:29", "kw": "pet dog cat sparrow animal died death loss father"}, {"ref": "Psalm 63:1", "kw": "far absent distant dryness thirsty soul dry weary land seeking"}, {"ref": "Habakkuk 1:2", "kw": "god why violence cry how long unanswered protest lament forsaken"}, {"ref": "1 John 5:13", "kw": "assurance saved salvation eternal life know believe confidence secure"}, {"ref": "Hosea 14:1", "kw": "returning god backslidden wandered away repent return fallen sin"}, {"ref": "Ephesians 6:11-12", "kw": "spiritual warfare devil evil attack armor stand darkness principalities battle"}, {"ref": "Romans 8:26", "kw": "pray prayer words speechless groaning spirit helps weakness intercedes how"}, {"ref": "Psalm 119:105", "kw": "bible reading scripture study word lamp light path verse daily"}, {"ref": "Romans 6:4", "kw": "baptism baptized buried resurrection newness life walk christ death"}, {"ref": "Matthew 24:6", "kw": "news headlines world wars rumors troubled watching end times"}, {"ref": "Daniel 2:21", "kw": "election politics political voting vote president government kings division"}, {"ref": "Acts 10:34-35", "kw": "discrimination discriminated racism racist prejudice favoritism nation accepted unfair treated"}, {"ref": "1 Timothy 6:9", "kw": "gambling gamble betting bet casino lottery rich snare ruin destruction"}, {"ref": "Matthew 5:28", "kw": "lust pornography porn sexual eyes look gaze adultery heart desire"}, {"ref": "Psalm 101:3", "kw": "phone media scrolling screen internet eyes distraction images watching habit"}, {"ref": "Psalm 127:2", "kw": "overwork workaholic overtime late early rest toil beloved sorrows vain"}, {"ref": "Hebrews 11:16", "kw": "homesick homesickness missing home far away longing return country prepared city"}, {"ref": "Psalm 23:4", "kw": "dying valley shadow darkness evil comfort rod staff terminal end"}, {"ref": "John 14:2-3", "kw": "heaven heavenly afterlife mansions rooms prepared place father house eternity homecoming dwelling"}, {"ref": "Genesis 16:13", "kw": "invisible unseen overlooked noticed ignored sees hagar watched"}, {"ref": "Isaiah 49:15", "kw": "forgotten forget forgets never remembered mother nursing child compassion palms"}, {"ref": "Psalm 40:2", "kw": "stuck rut pit miry clay rock steps trapped nowhere progress"}, {"ref": "Galatians 1:10", "kw": "people pleasing approval approve opinions disappointing others favor"}, {"ref": "Exodus 3:11", "kw": "imposter inadequate unqualified who moses capable calling fraud"}, {"ref": "2 Corinthians 12:9", "kw": "perfectionist perfectionism perfect performance weakness grace sufficient flawless"}, {"ref": "Proverbs 15:1", "kw": "argument arguing conflict quarrel fight fighting harsh soft gentle answer wrath marriage spouse"}, {"ref": "Romans 12:19", "kw": "revenge payback retaliate vengeance repay even score wrath"}, {"ref": "Isaiah 1:17", "kw": "injustice unjust unfair oppressed defend orphan widow right wrong"}, {"ref": "2 Corinthians 9:7", "kw": "generosity generous giving donate donation tithing tithe cheerful giver offering"}, {"ref": "Proverbs 16:9", "kw": "career change changing direction steps plans path field transition"}, {"ref": "Daniel 12:3", "kw": "teacher teachers teaching educator instructor mentor classroom students shine stars instruction"}, {"ref": "Isaiah 54:13", "kw": "back school first day starting children peace safety students"}, {"ref": "Deuteronomy 6:7", "kw": "homeschool homeschooling teach children diligently lessons home parents"}, {"ref": "Proverbs 17:6", "kw": "grandparent grandparents grandmother grandfather grandchildren grandkids crown"}, {"ref": "Proverbs 22:6", "kw": "rebellious teenager teen train child depart wayward youth"}, {"ref": "Romans 12:18", "kw": "coparenting co parenting custody ex spouse divorce children peaceably peace"}, {"ref": "Song of Solomon 8:7", "kw": "long distance relationship apart miles separated waters quench love"}, {"ref": "John 16:21", "kw": "childbirth labor delivery contractions giving birth travail sorrow joy"}, {"ref": "1 Samuel 1:27", "kw": "rainbow baby after loss prayed child granted samuel answered"}, {"ref": "Psalm 116:15", "kw": "hospice end life dying loved precious death saints"}, {"ref": "Isaiah 66:13", "kw": "mother died father died parent mom dad loss comfort"}, {"ref": "John 11:33-35", "kw": "brother brothers died sister sisters died sibling siblings lazarus martha mary weeping wept jesus tears"}, {"ref": "John 15:13", "kw": "veteran veterans memorial fallen soldiers sacrifice service remembrance"}, {"ref": "Exodus 31:3", "kw": "creativity creative artist art writing craftsmanship skill making design"}, {"ref": "Proverbs 6:6-8", "kw": "procrastination procrastinating lazy laziness sluggard ant putting tasks"}, {"ref": "Mark 6:31", "kw": "introvert recharge solitude drained quiet place rest awhile alone"}, {"ref": "John 8:12", "kw": "seasonal winter darkness gloomy light world follow"}, {"ref": "Romans 8:22-23", "kw": "climate anxiety creation groans groaning earth environment planet warming"}, {"ref": "Psalm 107:29", "kw": "hurricane tornado cyclone waves calm storm surge"}, {"ref": "Psalm 139:9-10", "kw": "flying flight airplane plane wings dawn sea hand hold"}, {"ref": "Psalm 56:3-4", "kw": "results biopsy scan diagnosis waiting afraid trust flesh"}, {"ref": "Isaiah 40:29", "kw": "fatigue chronic tiredness exhausted weak might power increases"}, {"ref": "Psalm 94:9", "kw": "hearing deaf deafness ears aids vision blind eyesight sight glasses implanted formed"}, {"ref": "1 Corinthians 6:19-20", "kw": "eating disorder anorexia bulimia binge body temple glorify"}, {"ref": "Job 1:21", "kw": "stillbirth stillborn baby born died womb blessed taken"}, {"ref": "Isaiah 43:25", "kw": "abortion regret blots transgressions remember sins sake"}, {"ref": "Romans 8:38-39", "kw": "overdose fentanyl drugs died separate love death persuaded"}, {"ref": "Proverbs 31:25", "kw": "menopause hot flashes hormones dignity laughs clothing strength"}, {"ref": "Psalm 71:9", "kw": "nursing home assisted living reject forsake strength fails"}, {"ref": "Psalm 55:22", "kw": "sandwich generation sustain cast righteous moved"}, {"ref": "2 Timothy 1:5", "kw": "grandmother raising grandchildren lois eunice sincere faith"}, {"ref": "Psalm 103:13", "kw": "dad fatherhood new father compassion children"}, {"ref": "Luke 1:38", "kw": "teen pregnancy mary servant word angel departed"}, {"ref": "1 Corinthians 7:14", "kw": "unbelieving spouse husband wife sanctified holy children"}, {"ref": "Psalm 51:10-12", "kw": "myself clean heart renew restore joy salvation"}, {"ref": "Genesis 50:20", "kw": "childhood wounds parents meant evil good joseph alive"}, {"ref": "Matthew 22:39", "kw": "neighbor neighbours noisy dispute love yourself second"}, {"ref": "Matthew 6:19-21", "kw": "downsizing declutter possessions treasures moth rust heart"}, {"ref": "Ecclesiastes 5:10", "kw": "shopping addiction spending silver satisfied abundance vanity"}, {"ref": "Galatians 6:4", "kw": "social media comparison comparing examine boast someone"}, {"ref": "Jude 1:24-25", "kw": "deconstruction faith stumbling faultless glory joy"}, {"ref": "1 John 4:18", "kw": "hell judgment punishment perfect casts"}, {"ref": "Isaiah 61:8", "kw": "identity theft scammed fraud robbery justice covenant"}, {"ref": "Isaiah 41:17", "kw": "bankruptcy bankrupt poor needy thirst forsake answer"}, {"ref": "Proverbs 21:1", "kw": "custody court judge children king heart watercourses"}, {"ref": "Deuteronomy 10:18-19", "kw": "immigration visa immigrant foreigner foreigners egypt clothing"}, {"ref": "Colossians 3:17", "kw": "boredom bored monotony mundane routine everyday ordinary deed thanks"}, {"ref": "Psalm 90:12", "kw": "midlife middleaged crisis years count days wisdom purpose"}, {"ref": "Ezekiel 36:26", "kw": "numb numbness detached emotionless stony heart flesh spirit"}, {"ref": "Proverbs 4:25-26", "kw": "adhd attention focus distracted concentration gaze straight path established"}, {"ref": "1 Thessalonians 4:16-18", "kw": "rapture tribulation caught clouds trumpet archangel comfort endtimes left behind alive meet air"}, {"ref": "Romans 8:1", "kw": "scrupulosity scrupulous condemnation condemned obsessive confession reassurance"}, {"ref": "Psalm 107:9", "kw": "empty inside hollow longing satisfies hungry soul good"}, {"ref": "Isaiah 61:1-3", "kw": "anniversary grief mourning ashes garland heaviness comfort mourn date"}, {"ref": "John 1:5", "kw": "christmas december holidaygrief empty chair mourning grief sorrow"}, {"ref": "John 19:27", "kw": "mothersday mother mom day may missing behold disciple home"}, {"ref": "2 Corinthians 1:3-4", "kw": "suicide survivor loss loved comfort affliction mercies"}, {"ref": "2 Samuel 12:23", "kw": "child died dead death bereaved heaven return fast bring again"}, {"ref": "2 Corinthians 4:16", "kw": "longcovid covid postviral lingering symptoms decaying outward inward renewed"}, {"ref": "Jeremiah 17:14", "kw": "undiagnosed diagnosis unknown symptoms doctors answers saved praise"}, {"ref": "Matthew 6:31-32", "kw": "medical debt hospital bills insurance collections needs father knows"}, {"ref": "Psalm 23:5", "kw": "migraine headache head pounding nausea sensitivity anoint oil cup"}, {"ref": "1 Corinthians 12:22", "kw": "autism autistic neurodivergent sensory weaker members necessary body"}, {"ref": "Philippians 1:6", "kw": "mom guilt motherhood parenting failing children confident began complete"}, {"ref": "Luke 15:20", "kw": "adult child addiction drugs alcohol father compassion ran"}, {"ref": "Jeremiah 31:3", "kw": "breakup relationship boyfriend girlfriend everlasting love drawn kindness"}, {"ref": "Deuteronomy 31:6", "kw": "marriage emotional distance unseen spouse husband wife alone forsake fail goes"}, {"ref": "Ephesians 6:9", "kw": "toxic boss manager supervisor threatening workplace unfair partiality"}, {"ref": "Romans 8:28", "kw": "unfairly fired terminated laid job work together good purpose"}, {"ref": "Isaiah 32:18", "kw": "foreclosure eviction mortgage house home rent landlord peaceful habitation dwellings"}, {"ref": "Psalm 13:1", "kw": "silent silence god hide face forgotten wait"}, {"ref": "Psalm 42:1-2", "kw": "spiritual dryness thirst thirsty deer pants soul appear"}, {"ref": "Psalm 10:17-18", "kw": "sexual assault survivor rape oppressed terrify humble justice"}, {"ref": "Matthew 25:36", "kw": "prison loved husband brother incarcerated visited came"}, {"ref": "Psalm 68:19", "kw": "burden burdensome weight heavy load carrying daily bears salvation"}, {"ref": "Psalm 139:1-2", "kw": "misunderstood misunderstanding nobody understands known searched thoughts"}, {"ref": "Genesis 48:15-16", "kw": "fathers dad day missing"}, {"ref": "2 Samuel 1:26", "kw": "friend died bestfriend distressed brother pleasant love wonderful"}, {"ref": "Isaiah 35:5-6", "kw": "wheelchair mobility disabled paralyzed walking lame leap deer mute tongue"}, {"ref": "Proverbs 31:28", "kw": "stayhome mom mother unseen unappreciated children husband blessed praise"}, {"ref": "1 Corinthians 13:7", "kw": "spouse addiction husband wife alcohol drugs falls lifts companion reward labor"}, {"ref": "Ecclesiastes 4:12", "kw": "marriage rekindle dry distant reconnect love cord threefold withstand"}, {"ref": "1 Corinthians 7:32-35", "kw": "singleness single unmarried gift content devotion lord undistracted"}, {"ref": "Exodus 18:17-18", "kw": "pastor ministry burnout exhausted congregation carrying alone wear away delegate"}, {"ref": "Zechariah 4:10", "kw": "small church discouragement few people despised small beginnings rejoice plumb"}, {"ref": "Proverbs 14:31", "kw": "poverty poor dignity shame oppresses needy maker honor gracious"}, {"ref": "Luke 12:24", "kw": "utility shutoff electric water heat bills ravens fed valuable birds"}, {"ref": "Matthew 22:21", "kw": "tax taxes irs stress render caesar god coin"}, {"ref": "Romans 13:8", "kw": "student loan debt loans payments owe love fulfill law"}, {"ref": "Proverbs 30:8-9", "kw": "paycheck paychecktopaycheck barely enough poverty riches food needed portion"}, {"ref": "Psalm 84:10", "kw": "lonely church congregation invisible outsider courts doorkeeper tents wickedness"}, {"ref": "Hebrews 10:24-25", "kw": "leaving church quit congregation assembling encouragement love good works forsaking"}, {"ref": "Matthew 28:20", "kw": "missionary missions far home abroad nations teach baptizing always end age"}, {"ref": "Psalm 131:2", "kw": "breastfeeding nursing baby milk latch mother weaned child quieted soul"}, {"ref": "Psalm 112:2", "kw": "child leaving home college empty nest bless keep face shine peace"}, {"ref": "Psalm 91:4", "kw": "wildfire fire smoke evacuation flames feathers wings refuge shield"}, {"ref": "Matthew 18:6", "kw": "child abuse survivor abused childhood harm little ones millstone sea"}, {"ref": "Exodus 3:7-8", "kw": "trafficking trafficked slavery exploitation oppressed cry deliver land"}, {"ref": "Psalm 59:1", "kw": "stalking stalked unsafe ex following watched deliver enemies defend"}, {"ref": "Psalm 84:11", "kw": "fomo missing out comparison social sun shield grace glory good uprightly"}, {"ref": "Ecclesiastes 9:12", "kw": "spouse husband wife died suddenly unexpected death snare evil time"}, {"ref": "Luke 18:7", "kw": "insurance denied claim appeal injustice chosen cry day night avenge"}, {"ref": "Malachi 4:6", "kw": "father wounds dad absent rejection hearts children fathers turn"}, {"ref": "Exodus 17:12", "kw": "asking help support tired arms aaron hur held steady sunset"}, {"ref": "Matthew 5:37", "kw": "saying no boundaries overcommitted yes speech evil"}, {"ref": "James 5:16", "kw": "apologizing apology amends sorry confess faults"}, {"ref": "Psalm 37:23", "kw": "quarter life quarterlife twenties twentysomething behind peers milestone steps established delights way"}, {"ref": "1 Corinthians 2:16", "kw": "brain fog brainfog foggy cloudy forgetful mental clarity thinking mind christ"}, {"ref": "Psalm 94:19", "kw": "bipolar manic mania mood swings highs lows thoughts comforts delight soul"}, {"ref": "Psalm 31:8", "kw": "agoraphobia homebound leaving house outside crowds shut feet large place"}, {"ref": "Isaiah 30:21", "kw": "driving driver afraid highway steering wheel turn right left voice way walk"}, {"ref": "Psalm 18:33", "kw": "heights acrophobia high ladder balcony cliff deer feet places"}, {"ref": "Psalm 118:5", "kw": "claustrophobia mri scanner enclosed tight confined tunnel distress freedom"}, {"ref": "Isaiah 35:4", "kw": "needle needles injection shot vaccine blooddraw phobia faint strong save"}, {"ref": "Psalm 81:10", "kw": "dentist dental appointment chair drill open mouth wide fill"}, {"ref": "Proverbs 14:29", "kw": "road rage roadrage traffic honking cutoff slow understanding temper folly"}, {"ref": "Isaiah 54:4", "kw": "widow wedding anniversary date husband died widowhood reproach youth ashamed"}, {"ref": "Isaiah 62:4", "kw": "divorce anniversary date forsaken desolate hephzibah beulah delights married"}, {"ref": "Luke 15:4-6", "kw": "lost pet dog cat missing escaped sick vet sheep shoulders found rejoicing"}, {"ref": "Zechariah 3:2", "kw": "house fire burned flames smoke firefighters possessions burning stick plucked"}, {"ref": "Psalm 121:7", "kw": "car accident crash collision wreck vehicle injured keep evil soul"}, {"ref": "Isaiah 53:4", "kw": "toothache dental tooth molar throbbing pain borne sickness carried suffering"}, {"ref": "Isaiah 35:3", "kw": "arthritis joints stiff swollen hands knees feeble firm strengthen"}, {"ref": "Mark 2:11", "kw": "stroke rehabilitation paralysis weakness speech therapy arise mat walk"}, {"ref": "Psalm 73:23", "kw": "parkinson tremor trembling shaking hands diagnosis continually held right hand"}, {"ref": "Psalm 38:7", "kw": "fibromyalgia lyme tick widespread aching tender waist burning soundness flesh"}, {"ref": "Job 33:4", "kw": "asthma allergies wheezing inhaler pollen breathing breath almighty life"}, {"ref": "1 Timothy 4:8", "kw": "weight loss diet exercise fitness pounds scale bodily godliness value"}, {"ref": "Psalm 3:5", "kw": "apnea cpap snoring breathing stops awakened sustains"}, {"ref": "1 Kings 19:12", "kw": "tinnitus ringing ears buzzing constant noise still small voice"}, {"ref": "Proverbs 14:30", "kw": "heart condition cardiac cardiologist chest diagnosis peace body life"}, {"ref": "Genesis 1:27", "kw": "down syndrome trisomy chromosome child family image created dignity"}, {"ref": "Proverbs 31:17", "kw": "working mom mother job career childcare guilt arms strength waist"}, {"ref": "Hosea 11:3-4", "kw": "mother wounds mom hurt unloved childhood arms healed cords love fed"}, {"ref": "Malachi 2:14", "kw": "spouse porn husband wife covenant treacherously companion witness secret discovered"}, {"ref": "Proverbs 5:18", "kw": "emotional affair texting coworker secret messages attraction spring rejoice wife youth"}, {"ref": "Song of Solomon 5:6", "kw": "unrequited love crush beloved sought called answer gone heart"}, {"ref": "Colossians 3:13", "kw": "in law inlaw inlaws motherinlaw fatherinlaw conflict tension bearing complaint"}, {"ref": "Habakkuk 2:3", "kw": "adoption waiting adoptive placement match homestudy paperwork vision appointed tarry delay"}, {"ref": "Genesis 33:4", "kw": "birthparent adoptee reunion search dna embraced neck kissed wept"}, {"ref": "Esther 2:7", "kw": "kinship care relative raising niece nephew aunt uncle mordecai esther brought"}, {"ref": "Genesis 31:49", "kw": "foster goodbye reunification fosterparent mizpah absent watch placement leaving"}, {"ref": "Proverbs 3:5-6", "kw": "child leaving college collegebound dorm dropoff sendoff trust acknowledge paths straight"}, {"ref": "Ephesians 5:11", "kw": "whistleblower reporting wrongdoing exposed darkness reprove retaliation integrity speakup"}, {"ref": "1 Corinthians 15:58", "kw": "volunteer volunteering fatigue serving unpaid steadfast immovable abounding labor vain"}, {"ref": "Psalm 121:5-6", "kw": "truck driver trucker trucking haul highway keeper shade sun moon"}, {"ref": "1 Corinthians 3:10", "kw": "construction worker builder building foundation trades carpenter careful builds grace"}, {"ref": "Psalm 107:23-24", "kw": "sailor fisherman fishing ships sea waters wonders deep deeds"}, {"ref": "Habakkuk 2:2", "kw": "writersblock writer writing blocked blank page vision plain tablets"}, {"ref": "Hebrews 12:12-13", "kw": "sports injury athlete injured sidelined rehab knees lame healed paths"}, {"ref": "1 Corinthians 9:24-25", "kw": "student athlete pressure studentathlete sports school team race prize crown selfcontrol games"}, {"ref": "1 Timothy 6:17-19", "kw": "stewardship wealth wealthy rich riches arrogant uncertainty distribute share eternal"}, {"ref": "Proverbs 16:18", "kw": "success successful pride arrogant destruction fall haughty spirit"}, {"ref": "Micah 2:2", "kw": "rentincrease rent increase landlord tenant lease apartment oppress houses heritage"}, {"ref": "Psalm 107:6-7", "kw": "car broke down breakdown stranded mechanic repair tow vehicle distresses"}, {"ref": "Proverbs 20:21", "kw": "inheritance windfall inherited estate sudden quickly gained beginning blessed"}, {"ref": "Ecclesiastes 5:13-14", "kw": "hoarding hoarder clutter possessions kept owner harm riches perish misfortune"}, {"ref": "1 Corinthians 6:12", "kw": "food addiction compulsive overeating appetite power lawful expedient mastered"}, {"ref": "1 Timothy 5:8", "kw": "childsupport child support payments arrears provider provide household denied faith"}, {"ref": "Romans 15:7", "kw": "new church newcomer visitor welcome accept accepted firstvisit christ glory"}, {"ref": "Luke 18:1", "kw": "feelsdry prayerdry dryprayer persistence persistent always giveup faint parable"}, {"ref": "Acts 8:30-31", "kw": "bible confusing confused understand reading explains guide questions philip"}, {"ref": "Ezekiel 34:2-4", "kw": "angerleaders churchleaders leaders pastor elders churchhurt shepherds woe feed sheep ruled force rigor"}, {"ref": "Acts 2:6-8", "kw": "language barrier foreign tongue native understood translate bewildered amazed country"}, {"ref": "Romans 14:5-6", "kw": "interfaith holidays observance observe day esteem assured mind thanks festival"}, {"ref": "1 Corinthians 11:24-26", "kw": "communion lordsupper supper bread cup covenant memory proclaim broken"}, {"ref": "1 Corinthians 15:42-44", "kw": "cremation cremated ashes burial decision resurrection perishable imperishable sown raised"}, {"ref": "Ecclesiastes 7:2", "kw": "funeral planning arrangements preplan burial service memorial mourning feasting heart"}, {"ref": "Psalm 32:8", "kw": "firstday college freshman dorm classes campus instruct teach counsel eye"}, {"ref": "Proverbs 3:23", "kw": "drivingtest license exam nerves road securely foot stumble walk"}, {"ref": "Luke 2:52", "kw": "puberty adolescence adolescent teenager body changes growing wisdom stature favor"}, {"ref": "Matthew 19:13-14", "kw": "toddler toddlers tantrum preschool little children hands pray kingdom disciples"}, {"ref": "Psalm 34:7", "kw": "kindergarten firstday schoolchild classroom dropoff angel encamps delivers"}, {"ref": "Hosea 2:19-20", "kw": "valentine valentines february single dateless couples flowers betroth forever faithfulness"}];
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


  /* Word forms + typos (Dec 24, 2026): light stemming so
     heartbreak/heartbroken/heartbreaking, anxious/anxiously/anxiety,
     sad/sadness, forgive/forgiveness/forgiving, heal/healing/healed,
     pray/prayer/praying, lonely/loneliness, fear/fearful meet at one
     stem in verse text, curated keywords and the query alike.
     Opposites stay distinct: hope != hopeless, fear != fearless,
     rest != restless, sleep != sleepless, fire != fired, date !=
     dating, burn != burnout. Irregular forms are hand-taught below
     (word:stem pairs); keep in sync with whole_bible_finder.py and
     verse_finder.py. */
  var STEM_EXCEPTIONS = {};
  ("ability:able abuser:abuse abusive:abuse acceptable:accept active:act activity:active admission:admit " +
   "adulthood:adult adversity:adverse aged:age aging:age agreed:agree alcoholic:alcohol " +
   "alcoholism:alcohol alive:live always:always angelic:angel angry:anger anxiety:anxious " +
   "apartment:apartment apostolic:apostle appalled:appall appalling:appall argument:argue arose:rise " +
   "ashamed:shame atheism:atheist attention:attention attractive:attract authorship:author awaken:awake " +
   "awoke:awake babyhood:baby baker:bake baptism:baptize barnabas:barnabas beaten:beat became:become " +
   "been:be began:begin begun:begin being:be belief:believe believer:believe bent:bend best:good " +
   "betrayal:betray better:good biblical:bible bigger:big biggest:big bit:bite bitten:bite bleed:bleed " +
   "blew:blow bore:bear boredom:bore borne:bear borrower:borrow bought:buy boyhood:boy breaker:break " +
   "breed:breed brethren:brother brighten:bright brighter:bright brightest:bright broke:break " +
   "broken:break brokenhearted:heartbreak brotherhood:brother brought:bring built:build " +
   "business:business buzzed:buzz buzzing:buzz called:call calling:call came:come captivity:captive " +
   "caregiver:caregive carriage:carry caught:catch championship:champion chemo:chemotherapy " +
   "childhood:child childish:child children:child choice:choose chose:choose chosen:choose " +
   "christianity:christian christmas:christmas citizenship:citizen cleaner:clean cleanest:clean " +
   "clearer:clear clearest:clear closer:close closest:close collective:collect collector:collect " +
   "cometh:come commission:commission companionship:companion compassion:compassion " +
   "compassionate:compassion conceded:concede conceding:concede conclusion:conclude condition:condition " +
   "confusion:confuse constitution:constitution constructive:construct conversion:convert " +
   "courageous:courage covetous:covet creative:create creator:create creed:creed criticism:criticize " +
   "curiosity:curious dad:father daily:day dangerous:danger darken:dark darker:dark darkest:dark " +
   "dating:dating dead:death decision:decide decreed:decree deepen:deep deeper:deep deepest:deep " +
   "defective:defect department:department depth:deep desperate:despair destruction:destroy " +
   "destructive:destroy detective:detect diagnosis:diagnose died:death dies:death dieth:death " +
   "difference:different disability:disable disastrous:disaster discipleship:disciple distilled:distill " +
   "distilling:distill distinctive:distinct divinity:divine division:divide doeth:do done:do doth:do " +
   "drank:drink drawn:draw drew:draw drove:drive drunk:drink dwelled:dwell dwelling:dwell dying:death " +
   "earthen:earth eastern:east eaten:eat echoes:echo effective:effect endurance:endure enrolled:enroll " +
   "enrolling:enroll enthralled:enthrall enthralling:enthrall envious:envy environment:environment " +
   "erosion:erode especially:especially eternal:eternity evangelism:evangelize examination:exam " +
   "exceed:exceed exclusion:exclude expectation:expect explosion:explode fabulous:fable failure:fail " +
   "fallen:fall falsehood:false family:family famous:fame farmer:farm faster:fast fastest:fast " +
   "fatherhood:father fed:feed feet:foot fell:fall felt:feel filled:fill filling:fill fired:dismiss " +
   "firing:dismiss fizzed:fizz fizzing:fizz fled:flee flew:fly follower:follow foolish:fool " +
   "foreigner:foreign forgave:forgive forgivable:forgive forgiven:forgive forgiver:forgive forgot:forget " +
   "forgotten:forget fought:fight found:find foundation:foundation freed:free freedom:free " +
   "friendship:friend frolicked:frolic frolicking:frolic frozen:freeze fulfilled:fulfill " +
   "fulfilling:fulfill fully:full function:function gave:give geese:goose generation:generation " +
   "generosity:generous gently:gentle girlhood:girl given:give giver:give giveth:give glorious:glory " +
   "goes:go goeth:go golden:gold gone:go gracious:grace gratitude:grate greater:great greatest:great " +
   "greed:greed greedy:greed grew:grow grieve:grief grievous:grief grown:grow growth:grow " +
   "guaranteed:guarantee guidance:guide guilty:guilt habitual:habit harden:hard harder:hard hardest:hard " +
   "hasten:haste hath:have hatred:hate healer:heal health:heal healthy:heal heard:hear " +
   "heartbroken:heartbreak held:hold helper:help heroes:hero hid:hide hidden:hide higher:high " +
   "highest:high hinging:hinge honesty:honest honour:honor hospitalized:hospital hot:heat " +
   "housing:housing humanity:human humbly:humble humility:humble hungry:hunger immigration:immigrant " +
   "impatience:impatient inclusion:include indeed:indeed infertility:infertile installed:install " +
   "installing:install instilled:instill instilling:instill instinctive:instinct institution:institution " +
   "instructive:instruct instrument:instrument intention:intend interceded:intercede " +
   "interceding:intercede internship:intern interpretation:interpret introduction:introduce " +
   "invasion:invade inventor:invent invitation:invite jazzed:jazz jazzing:jazz jealousy:jealous " +
   "judas:judas judgment:judge keeper:keep kept:keep killed:kill killing:kill kingship:king knew:know " +
   "knives:knife knowledge:know known:know laborer:labor laid:lay leader:lead leadership:lead " +
   "leaves:leaf led:lead lender:lend length:long lengthen:length lesser:less lied:lie lighten:light " +
   "lighter:light lightest:light limitation:limit listener:listen lives:life liveth:live lonely:lonely " +
   "longer:long longest:long loosen:loose looser:loose loosest:loose lordship:lord loss:lose lost:lose " +
   "lovable:love lover:love loveth:love lower:low lowest:low lying:lie made:make maker:make maketh:make " +
   "manhood:man manifestation:manifest marriage:marry martyrdom:martyr marvelous:marvel meant:mean " +
   "membership:member memory:remember men:man mentorship:mentor met:meet mice:mouse mimicked:mimic " +
   "mimicking:mimic miraculous:miracle miscarriage:miscarry mission:mission mom:mother morality:moral " +
   "motherhood:mother mountainous:mountain mourner:mourn movement:move mown:mow narrower:narrow " +
   "narrowest:narrow nation:nation nationhood:nation necessity:necessary neighborhood:neighbor " +
   "northern:north occasion:occasion older:old oldest:old omission:omit oppressor:oppress " +
   "orphanage:orphan orphanhood:orphan outrageous:outrage owner:own ownership:own paid:pay " +
   "panicked:panic panicking:panic parenthood:parent partnership:partner passage:pass passion:passion " +
   "pastoral:pastor patience:patient people:person perhaps:perhaps permission:permit " +
   "persecutor:persecute personhood:person persuasion:persuade picnicked:picnic picnicking:picnic " +
   "pilgrimage:pilgrim poorer:poor poorest:poor position:position possibility:possible possibly:possible " +
   "potatoes:potato poverty:poor prayer:pray preacher:preach pregnancy:pregnant preparation:prepare " +
   "presentation:presentation pride:proud priest:priest priesthood:priest prisoner:prison " +
   "probably:probable proceed:proceed production:produce productive:produce prophetic:prophet " +
   "prosperity:prosper protective:protect proven:prove provider:provide provision:provide pulled:pull " +
   "pulling:pull purity:pure quicker:quick quickest:quick rainier:rain rainiest:rain ran:run " +
   "readable:read reality:real recalled:recall recalling:recall receded:recede receding:recede " +
   "reconciliation:reconcile recovery:recover reduction:reduce reflective:reflect religious:religion " +
   "renewal:renew repentance:repent repentant:repent representation:represent rescuer:rescue " +
   "resolution:resolve responder:respond responsibility:responsible restoration:restore " +
   "restrictive:restrict revolution:revolution richer:rich richest:rich ridden:ride risen:rise rode:ride " +
   "rolled:roll rolling:roll rose:rise sadder:sad saddest:sad sadly:sad safety:safe said:say saith:say " +
   "salvation:save sang:sing sat:sit satisfaction:satisfy saviour:savior saw:see scholarship:scholar " +
   "seaside:sea seceded:secede seceding:secede security:secure seduction:seduce seeker:seek seen:see " +
   "selective:select selfish:self sent:send serenity:serene shaken:shake shaker:shake sharpen:sharp " +
   "sharper:sharp sharpest:sharp shook:shake shorn:shear shorten:short shorter:short shortest:short " +
   "shown:show silas:silas simply:simple singer:sing sisterhood:sister sleeper:sleep slept:sleep " +
   "slower:slow slowest:slow smaller:small smallest:small smelled:smell smelling:smell smitten:smite " +
   "sobriety:sober soften:soft softer:soft softest:soft sold:sell solution:solve sometimes:sometimes " +
   "sought:seek southern:south sown:sow speaker:speak speech:speak speed:speed speedy:speed " +
   "spelled:spell spelling:spell spent:spend spiritual:spirit spoke:speak spoken:speak " +
   "sponsorship:sponsor stability:stable stampeded:stampede starvation:starve statehood:state " +
   "statement:statement station:station steed:steed stewardship:steward stole:steal stolen:steal " +
   "stood:stand storage:store stormier:storm stormiest:storm strength:strong strengthen:strong " +
   "stricken:strike strolled:stroll strolling:stroll stronger:strong strongest:strong submission:submit " +
   "succeed:succeed sufferer:suffer sung:sing superseded:supersede superseding:supersede supplied:supply " +
   "surgeon:surgery surgical:surgery swelled:swell swelling:swell swore:swear sworn:swear taker:take " +
   "taketh:take taller:tall tallest:tall taught:teach teacher:teach teenage:teen teenager:teen " +
   "teeth:tooth temptation:tempt terribly:terrible testament:testament thanksgiving:thanksgiving " +
   "thicker:thick thickest:thick thieves:thief thinner:thin thinnest:thin thomas:thomas thought:think " +
   "threw:throw thrown:throw tied:tie tighten:tight tighter:tight tightest:tight timidity:timid " +
   "told:tell tolled:toll tolling:toll tomatoes:tomato took:take tore:tear tormentor:torment torn:tear " +
   "toxicity:toxic tradition:tradition trafficked:traffic trafficking:traffic transmission:transmit " +
   "truly:true tying:tie unbelief:unbelieve unbeliever:unbelieve uncertainty:uncertain " +
   "understandable:understand understood:understand unforgiven:unforgive ungodliness:ungodly " +
   "untied:untie unties:untie usage:use used:use using:use victorious:victory vied:vie violence:violent " +
   "vision:vision visitation:visit visitor:visit vying:vie wanderer:wander warmth:warm weaken:weak " +
   "weaker:weak weakest:weak wealthier:wealth wealthiest:wealth weeper:weep went:go wept:weep " +
   "western:west widen:wide wider:wide widest:wide widowhood:widow width:wide wisdom:wise " +
   "witness:witness wives:wife woke:wake wolves:wolf womanhood:woman women:woman wooden:wood woolen:wool " +
   "wore:wear worker:work worn:wear worse:bad worshiper:worship worshipper:worship worst:bad woven:weave " +
   "written:write wrote:write younger:young youngest:young youth:young").split(" ").forEach(function (pair) {
    var i = pair.indexOf(":");
    STEM_EXCEPTIONS[pair.slice(0, i)] = pair.slice(i + 1);
  });
  function eRestore(base, undoubled) {
    if (undoubled) return base;
    if (base.endsWith("v")) return base + "e";
    if (base.endsWith("s") && !base.endsWith("ss")) return base + "e";
    if (base.endsWith("z") && !base.endsWith("zz")) return base + "e";
    if (base.endsWith("c")) return base + "e";
    if (base.length >= 4 && /[^aeiou]l$/.test(base)) return base + "e";
    if (base.endsWith("u")) return base + "e";
    if (base.length === 2 && "aeiou".indexOf(base[0]) >= 0) return base + "e";
    var n = base.length;
    if (n >= 3 && "aeiouwxy".indexOf(base[n - 1]) < 0 &&
        "aeiou".indexOf(base[n - 2]) >= 0 &&
        "aeiou".indexOf(base[n - 3]) < 0 &&
        (base.match(/[aeiou]+/g) || []).length === 1) return base + "e";
    return base;
  }
  function stemWord(word) {
    if (STEM_EXCEPTIONS[word]) return STEM_EXCEPTIONS[word];
    if (word.length <= 3) return word;
    var base, undoubled;
    if (word.endsWith("ness") && word.length > 6) {
      base = word.slice(0, -4);
      if (base.endsWith("i")) base = base.slice(0, -1) + "y";
      return stemWord(base);
    }
    if (word.endsWith("ful") && word.length > 5) {
      base = word.slice(0, -3);
      if (base.endsWith("i")) base = base.slice(0, -1) + "y";
      return stemWord(base);
    }
    if (word.endsWith("ly") && word.length > 5) {
      base = word.slice(0, -2);
      if (base.endsWith("i")) base = base.slice(0, -1) + "y";
      if (base.length >= 3) return stemWord(base);
    }
    if (word.endsWith("ment") && word.length >= 9)
      return stemWord(word.slice(0, -4));
    if (word.endsWith("ssion")) return stemWord(word.slice(0, -3));
    if (word.endsWith("tion")) {
      base = word.slice(0, -3);
      if (base.endsWith("at") || base.endsWith("ut")) base += "e";
      return stemWord(base);
    }
    if (word.endsWith("sion")) return stemWord(word.slice(0, -3));
    if (word.endsWith("ing") && word.length > 5) {
      base = word.slice(0, -3); undoubled = false;
      if (base.length >= 2 && base[base.length - 1] === base[base.length - 2] &&
          "bdglmnprtzv".indexOf(base[base.length - 1]) >= 0) {
        base = base.slice(0, -1); undoubled = true;
      }
      return stemWord(eRestore(base, undoubled));
    }
    if (word.endsWith("ied") && word.length > 4)
      return stemWord(word.slice(0, -3) + "y");
    if (word.endsWith("ed") && word.length > 4) {
      base = word.slice(0, -2); undoubled = false;
      if (base.length >= 2 && base[base.length - 1] === base[base.length - 2] &&
          "bdglmnprtzv".indexOf(base[base.length - 1]) >= 0) {
        base = base.slice(0, -1); undoubled = true;
      }
      return stemWord(eRestore(base, undoubled));
    }
    if (word.endsWith("iest") && word.length > 5)
      return stemWord(word.slice(0, -4) + "y");
    if (word.endsWith("ier") && word.length > 4)
      return stemWord(word.slice(0, -3) + "y");
    if (word.endsWith("ies") && word.length > 4)
      return stemWord(word.slice(0, -3) + "y");
    if (/(ss|ch|sh|x|z)es$/.test(word)) return stemWord(word.slice(0, -2));
    if (word.endsWith("s") && !word.endsWith("ss") &&
        !word.endsWith("us") && !word.endsWith("is"))
      return stemWord(word.slice(0, -1));
    return word;
  }
  function editDistance(a, b, limit) {
    if (Math.abs(a.length - b.length) > limit) return limit + 1;
    var prev2 = null, prev = [], i, j;
    for (j = 0; j <= b.length; j++) prev.push(j);
    for (i = 1; i <= a.length; i++) {
      var cur = [i], rowMin = i;
      for (j = 1; j <= b.length; j++) {
        var cost = a[i - 1] === b[j - 1] ? 0 : 1;
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1])
          cur[j] = Math.min(cur[j], prev2[j - 2] + 1);
        if (cur[j] < rowMin) rowMin = cur[j];
      }
      if (rowMin > limit) return limit + 1;
      prev2 = prev; prev = cur;
    }
    return prev[b.length];
  }
  /* Map typed words to {stem: weight}, forgiving typos: a known word
     counts full weight; an unknown word of 4+ letters is matched
     against known forms/stems with the same first letter (one typo
     up to 6 letters, two for longer: anxous, hartbroken, lonley,
     forgivness) at slightly lower weight. Hand-taught stems win
     ties; a two-typo ordinary match needs 9+ letters, so nonsense
     (xyzzy) and unrelated words (computer) stay unmatched. */
  function resolveQueryWords(querySurface, surfaceBuckets, stemBuckets,
                             stemVocab, curatedStems) {
    var direct = {};
    querySurface.forEach(function (word) {
      var stem = stemWord(word);
      if (surfaceBuckets[word[0]] &&
          surfaceBuckets[word[0]].indexOf(word) >= 0) {
        direct[stem] = Math.max(direct[stem] || 0, 1);
        return;
      }
      var candidates = {};
      if (word.length >= 4) {
        var limit = word.length <= 6 ? 1 : 2;
        (surfaceBuckets[word[0]] || []).forEach(function (known) {
          if (Math.abs(known.length - word.length) > limit) return;
          var dist = editDistance(word, known, limit);
          if (dist <= limit) {
            var cand = stemWord(known);
            if (!(cand in candidates) || dist < candidates[cand])
              candidates[cand] = dist;
          }
        });
        if (!stemVocab[stem]) {
          (stemBuckets[stem[0]] || []).forEach(function (known) {
            if (Math.abs(known.length - stem.length) > limit) return;
            var dist = editDistance(stem, known, limit);
            if (dist <= limit &&
                (!(known in candidates) || dist < candidates[known]))
              candidates[known] = dist;
          });
        }
      }
      var keys = Object.keys(candidates);
      if (keys.length) {
        var bestDist = Math.min.apply(null,
          keys.map(function (k) { return candidates[k]; }));
        var best = keys.filter(function (k) {
          return candidates[k] === bestDist; });
        var curated = best.filter(function (k) { return curatedStems[k]; });
        if (curated.length) best = curated;
        if (bestDist === 2 && !curated.length && word.length < 9) best = [];
        if (stemVocab[stem]) {
          /* Typed form already stems to a known word
             (loneliness->lonely); only a hand-taught correction
             may override it (hopful->hopeful). */
          best = best.filter(function (c) {
            return curatedStems[c] || c === stem; });
        }
        if (best.length) {
          var weight = (bestDist === 1 ? 0.9 : 0.7) / Math.sqrt(best.length);
          best.forEach(function (cand) {
            direct[cand] = Math.max(direct[cand] || 0, weight);
          });
          return;
        }
      }
      if (stemVocab[stem]) direct[stem] = Math.max(direct[stem] || 0, 1);
    });
    return direct;
  }

  function surfaceWords(text) {
    return (String(text).toLowerCase().match(/[a-z]+/g) || [])
      .filter(function (w) { return !STOP[w]; });
  }
  function words(text) {
    return surfaceWords(text).map(stemWord);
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
    var postExact = new Map();
    var surfaceBuckets = {}, stemBuckets = {}, stemVocab = {},
        curatedStems = {};
    function addBucket(buckets, w) {
      var bucket = buckets[w[0]] || (buckets[w[0]] = []);
      if (bucket.indexOf(w) < 0) bucket.push(w);
    }
    function addPost(map, w, i, c) {
      var list = map.get(w);
      if (!list) { list = []; map.set(w, list); }
      list.push([i, c]);
    }
    docs.forEach(function (doc, i) {
      var naturalSurface = surfaceWords(doc.text);
      var natural = naturalSurface.map(stemWord);
      var kwSurface = surfaceWords(doc.kw);
      naturalSurface.forEach(function (w) { addBucket(surfaceBuckets, w); });
      kwSurface.forEach(function (w) { addBucket(surfaceBuckets, w); });
      doc.nwords = Math.max(natural.length, 1);
      if (doc.curated) { doc.penalty = 1; doc.reasons = []; }
      else {
        var p = listPenalty(doc.text, naturalSurface);
        doc.penalty = p[0]; doc.reasons = p[1];
      }
      /* Curated keywords: one entry per stem (debt/debts,
         grief/grieving must not double-count), full boost. Verse
         text: exact form full weight, other forms FORM_WEIGHT, so
         "lamp" still finds Psalm 119:105 before lamp stands. */
      var kwStems = [];
      kwSurface.forEach(function (w) {
        var stem = stemWord(w);
        if (kwStems.indexOf(stem) < 0) kwStems.push(stem);
      });
      var ncounts = new Map();
      naturalSurface.forEach(function (surface, j) {
        var stem = natural[j];
        ncounts.set(stem, (ncounts.get(stem) || 0) +
          (surface === stem ? 1 : FORM_WEIGHT));
      });
      var counts = new Map(ncounts);
      kwStems.forEach(function (stem) {
        counts.set(stem, (counts.get(stem) || 0) + CURATED_BOOST);
      });
      counts.forEach(function (c, w) {
        addPost(postAll, w, i, c);
        df.set(w, (df.get(w) || 0) + 1);
      });
      ncounts.forEach(function (c, w) { addPost(postNatural, w, i, c); });
      var ecounts = new Map();
      naturalSurface.forEach(function (w) {
        ecounts.set(w, (ecounts.get(w) || 0) + 1); });
      ecounts.forEach(function (c, w) { addPost(postExact, w, i, c); });
    });
    var idf = new Map(), n = docs.length;
    df.forEach(function (d, w) {
      idf.set(w, Math.log((n + 1) / (d + 1)) + 1); });
    df.forEach(function (d, w) {
      stemVocab[w] = 1; addBucket(stemBuckets, w);
    });
    var curatedKw = CURATED.map(function (e) {
      return words(e.kw).filter(function (w, j, arr) {
        return arr.indexOf(w) === j; });
    });
    curatedKw.forEach(function (kw) {
      kw.forEach(function (w) { curatedStems[w] = 1; });
    });
    /* Keep the verses in canonical order too, so "Read around this
       verse" can show the passage a result sits in (step 2). */
    var posByRef = {};
    verses.forEach(function (v, i) { posByRef[v[0]] = i; });
    return {docs: docs, postAll: postAll, postNatural: postNatural,
            postExact: postExact,
            idf: idf, curatedKw: curatedKw,
            surfaceBuckets: surfaceBuckets, stemBuckets: stemBuckets,
            stemVocab: stemVocab, curatedStems: curatedStems,
            verses: verses, posByRef: posByRef};
  }

  function search(index, query, top) {
    top = top || 5;
    var querySurface = surfaceWords(query);
    if (!querySurface.length) return [];
    var direct = resolveQueryWords(querySurface, index.surfaceBuckets,
      index.stemBuckets, index.stemVocab, index.curatedStems);
    if (!Object.keys(direct).length) return [];
    var expansion = {}, qset = {};
    Object.keys(direct).forEach(function (w) { qset[w] = 1; });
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
    var seenSurface = {};
    querySurface.forEach(function (word) {
      if (seenSurface[word]) return;
      seenSurface[word] = 1;
      if (index.surfaceBuckets[word[0]] &&
          index.surfaceBuckets[word[0]].indexOf(word) >= 0 &&
          !index.curatedStems[stemWord(word)]) {
        var idf = index.idf.get(stemWord(word)) || 0;
        (index.postExact.get(word) || []).forEach(function (pair) {
          scores.set(pair[0], (scores.get(pair[0]) || 0) +
                     Math.sqrt(pair[1]) * idf * EXACT_BONUS);
        });
      }
    });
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

  /* --- hybrid embeddings (meaning map) --- */
  var DIM = 100, TF_W = 0.65, SEM_W = 0.25, CUR_BONUS = 0.03;
  var BRIDGES = [0.90, 0.75, 0.60];
  function b64bytes(str) {
    var bin;
    if (typeof atob === "function") bin = atob(str);
    else bin = Buffer.from(str, "base64").toString("binary");
    var a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    return a;
  }
  function f16(u) {  /* IEEE 754 half -> JS number */
    var sign = (u >> 15) & 1, exp = (u >> 10) & 31, frac = u & 1023;
    if (exp === 0) return (sign ? -1 : 1) * Math.pow(2, -14) * (frac / 1024);
    if (exp === 31) return frac ? NaN : (sign ? -Infinity : Infinity);
    return (sign ? -1 : 1) * Math.pow(2, exp - 15) * (1 + frac / 1024);
  }
  function b64f16(str) {
    var b = b64bytes(str), out = new Float32Array(b.length / 2);
    for (var i = 0; i < out.length; i++)
      out[i] = f16(b[i * 2] | (b[i * 2 + 1] << 8));
    return out;
  }
  /* Rebuild verse coordinates from word coordinates (idf-weighted
     average, hand-taught keywords x3 -- same formula as training).
     onChunk(done,total) optional; synchronous when omitted (tests). */
  function buildEmbeddings(index, data, onChunk, doneCb) {
    var vocab = data.vocab.split(" ");
    var vocabIdx = {};
    vocab.forEach(function (w, i) { vocabIdx[w] = i; });
    var idf = b64f16(data.idf), wordS = b64f16(data.wordS);
    var q = b64bytes(data.wordQ);
    var wordQ = new Int8Array(q.length);
    for (var i = 0; i < q.length; i++) wordQ[i] = q[i] << 24 >> 24;
    var wordVec = new Float32Array(vocab.length * DIM);
    for (var wi = 0; wi < vocab.length; wi++) {
      var wn = 0;
      for (var k = 0; k < DIM; k++) {
        var wv = wordQ[wi * DIM + k] * wordS[wi] / 127;
        wordVec[wi * DIM + k] = wv; wn += wv * wv;
      }
      wn = Math.sqrt(wn) || 1;
      for (k = 0; k < DIM; k++) wordVec[wi * DIM + k] /= wn;
    }
    var concepts = (data.concepts || []).map(function (c) {
      return [new RegExp(c[0]), c[1]];
    });
    var refToI = {};
    index.docs.forEach(function (d, di) { refToI[displayRef(d.ref)] = di; });
    var emb = {vocabIdx: vocabIdx, idf: idf, wordQ: wordQ, wordS: wordS,
               verseVec: new Float32Array(index.docs.length * DIM),
               concepts: concepts, refToI: refToI};
    function buildDoc(di) {
      var doc = index.docs[di];
      var toks = surfaceWords(doc.text).map(stemWord);
      if (doc.kw) {
        var kw = surfaceWords(doc.kw).map(stemWord);
        toks = toks.concat(kw, kw, kw);
      }
      var counts = {};
      toks.forEach(function (w) { counts[w] = (counts[w] || 0) + 1; });
      var tot = 0, base = di * DIM;
      Object.keys(counts).forEach(function (w) {
        if (!(w in vocabIdx)) return;
        var vi = vocabIdx[w];
        var wt = (index.idf.get(w) || 2.0) * Math.sqrt(counts[w]);
        tot += wt;
        for (var k2 = 0; k2 < DIM; k2++)
          emb.verseVec[base + k2] += wordVec[vi * DIM + k2] * wt;
      });
      var norm = 0;
      for (var k3 = 0; k3 < DIM; k3++) {
        emb.verseVec[base + k3] /= (tot || 1);
        norm += emb.verseVec[base + k3] * emb.verseVec[base + k3];
      }
      norm = Math.sqrt(norm) || 1;
      for (var k4 = 0; k4 < DIM; k4++) emb.verseVec[base + k4] /= norm;
    }
    if (!onChunk) {
      for (var di2 = 0; di2 < index.docs.length; di2++) buildDoc(di2);
      return emb;
    }
    var next = 0;
    (function step() {
      var end = Math.min(next + 3000, index.docs.length);
      for (; next < end; next++) buildDoc(next);
      onChunk(next, index.docs.length);
      if (next < index.docs.length) setTimeout(step, 0);
      else doneCb(emb);
    })();
    return null;
  }
  function conceptHits(emb, query) {
    var hits = {}, q = query.toLowerCase();
    emb.concepts.forEach(function (c) {
      if (c[0].test(q)) c[1].forEach(function (ref, r) {
        hits[ref] = Math.max(hits[ref] || 0, BRIDGES[Math.min(r, 2)]);
      });
    });
    return hits;
  }
  function hybridSearch(index, emb, query, top) {
    top = top || 5;
    if (!emb) return search(index, query, top);  /* TF-IDF fallback */
    var tf = search(index, query, 60);
    var tfByRef = {}, maxTf = 0;
    tf.forEach(function (r) {
      tfByRef[r.ref] = r.score;
      if (r.score > maxTf) maxTf = r.score;
    });
    var direct = resolveQueryWords(surfaceWords(query),
      index.surfaceBuckets, index.stemBuckets, index.stemVocab,
      index.curatedStems);
    var qvec = new Float64Array(DIM), used = 0;
    Object.keys(direct).forEach(function (w) {
      if (!(w in emb.vocabIdx)) return;
      var i = emb.vocabIdx[w], wt = direct[w] * emb.idf[i];
      for (var k = 0; k < DIM; k++)
        qvec[k] += emb.wordQ[i * DIM + k] * emb.wordS[i] / 127 * wt;
      used++;
    });
    var norm = 0;
    for (var k = 0; k < DIM; k++) norm += qvec[k] * qvec[k];
    norm = Math.sqrt(norm);
    var concepts = conceptHits(emb, query);
    if (!tf.length && !norm && !Object.keys(concepts).length) return [];
    if (norm) for (k = 0; k < DIM; k++) qvec[k] /= norm;
    var docs = index.docs, sims = new Float64Array(docs.length);
    for (var i = 0; i < docs.length; i++) {
      var ssum = 0, base = i * DIM;
      for (k = 0; k < DIM; k++) ssum += emb.verseVec[base + k] * qvec[k];
      sims[i] = ssum;
    }
    var cand = {};
    tf.forEach(function (r) { cand[emb.refToI[r.ref]] = 1; });
    var order = docs.map(function (_, i2) { return i2; })
      .sort(function (a, b) {
        return sims[b] * Math.sqrt(docs[b].penalty) -
               sims[a] * Math.sqrt(docs[a].penalty);
      });
    order.slice(0, 60).forEach(function (i3) { cand[i3] = 1; });
    Object.keys(concepts).forEach(function (ref) {
      if (ref in emb.refToI) cand[emb.refToI[ref]] = 1;
    });
    /* one literal word ("lamp") is a lookup, not a feeling:
       semantics may only nudge it, never overturn TF-IDF */
    var semW = SEM_W * Math.min(1, surfaceWords(query).length / 4);
    var out = Object.keys(cand).map(function (key) {
      var di = +key, doc = docs[di], ref = displayRef(doc.ref);
      var tfNorm = maxTf ? (tfByRef[ref] || 0) / maxTf : 0;
      var semNorm = Math.max(0, Math.min(1, (sims[di] - 0.3) / 0.7));
      var score = TF_W * tfNorm + semW * semNorm +
                  (concepts[ref] || 0) + (doc.curated ? CUR_BONUS : 0);
      /* x10 so the page's "points" display stays in a familiar range;
         ranking is unchanged */
      return {ref: ref, text: doc.text, score: score * 10,
              curated: doc.curated, penalty: doc.penalty,
              reasons: doc.reasons, bridge: concepts[ref] || 0,
              sem: sims[di]};
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out.slice(0, top);
  }
  /* Verse context (Operation Python step 2, Dec 24, 2026): the
     verses around a result, so a found verse can be read in its
     passage. Two verses either side by default; ranges highlight
     every verse in the range; reading may cross a chapter line
     inside the same book (the new chapter is labelled) but never
     crosses into another book, and Genesis 1:1 / Revelation 22:21
     simply have nothing on one side. */
  function parseRef(ref) {
    var m = /^(.+?) (\d+):(\d+)(?:[-–](\d+))?$/.exec(String(ref || ""));
    if (!m) return null;
    return {book: m[1] === "Psalm" ? "Psalms" : m[1],
            chapter: parseInt(m[2], 10),
            v1: parseInt(m[3], 10),
            v2: m[4] ? parseInt(m[4], 10) : parseInt(m[3], 10)};
  }
  function context(index, ref, before, after) {
    if (!index || !index.verses) return null;
    before = before == null ? 2 : before;
    after = after == null ? 2 : after;
    var p = parseRef(ref);
    if (!p) return null;
    var i = index.posByRef[p.book + " " + p.chapter + ":" + p.v1];
    var j = index.posByRef[p.book + " " + p.chapter + ":" + p.v2];
    if (i == null || j == null) return null;
    /* Psalms are separate songs, so stay inside the one psalm;
       other books may read across a chapter line. */
    function neighbourOK(edge, cand) {
      var a = parseRef(index.verses[edge][0]);
      var b = parseRef(index.verses[cand][0]);
      return b.book === p.book &&
             (p.book !== "Psalms" || b.chapter === a.chapter);
    }
    var lo = i, hi = j, n = 0;
    while (lo > 0 && n < before && neighbourOK(lo, lo - 1)) {
      lo--; n++;
    }
    n = 0;
    while (hi < index.verses.length - 1 && n < after &&
           neighbourOK(hi, hi + 1)) {
      hi++; n++;
    }
    var items = [];
    for (var k = lo; k <= hi; k++) {
      var q = parseRef(index.verses[k][0]);
      items.push({ref: displayRef(index.verses[k][0]),
                  chapter: q.chapter, verse: q.v1,
                  text: index.verses[k][1],
                  found: k >= i && k <= j});
    }
    return {book: displayRef(p.book + " 1:1").replace(/ 1:1$/, ""),
            chapter: p.chapter, items: items,
            before: i - lo, after: hi - j};
  }
  function escHTML(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return {"&": "&amp;", "<": "&lt;", ">": "&gt;",
              '"': "&quot;", "'": "&#39;"}[c];
    });
  }
  /* Shared rendering for page + side panel. cls prefixes the
     classes (ctx / vf-ctx) so each surface styles its own. */
  function contextHTML(ctx, cls) {
    if (!ctx) return "";
    var out = '<div class="' + cls + '">' +
      '<p class="' + cls + '-head">' + escHTML(ctx.book) + " " +
      ctx.chapter + "</p><p>";
    var chapter = ctx.items[0].chapter;
    ctx.items.forEach(function (v, idx) {
      if (v.chapter !== chapter) {
        chapter = v.chapter;
        out += '</p><p class="' + cls + '-ch">Chapter ' + chapter +
               '</p><p>';
      } else if (idx > 0) {
        out += " ";
      }
      var body = "<sup>" + v.verse + "</sup> " + escHTML(v.text);
      out += v.found
        ? '<mark class="' + cls + '-found">' + body + "</mark>"
        : body;
    });
    return out + "</p></div>";
  }
  /* Crisis care (Adam approved Dec 24, 2026): when a search carries
     suicidal or self-harm intent, the page/panel shows gentle help
     alongside the verse. Careful phrases only, so "kill time",
     "die laughing", "dead tired" never trigger it. Numbers verified
     Dec 24, 2026: SAMHSA/FCC (988 call or text, 24/7) and Crisis
     Text Line (text HOME to 741741). */
  var CRISIS_RE = /\b(?:suicid\w*|self[-\s]?harm\w*|self[-\s]?injur\w*|kill(?:ing)? myself|hurt(?:ing)? myself|harm(?:ing)? myself|end(?:ing)? my life|take my (?:own )?life|want(?:ing)? to die|want to end it(?: all)?|wish (?:i was|i were|i'm|i) dead|wish i (?:wasn't|weren't) alive|don'?t want to (?:live|be alive|exist)|do not want to live|no reason to live|better off dead|end(?:ing)? it all|cut(?:ting)? myself|overdose on purpose|hang myself)\b/i;
  function crisisIntent(query) {
    return CRISIS_RE.test(String(query || "").toLowerCase());
  }
  function crisisHelpHTML(cls) {
    return '<div class="' + cls + '" role="note" ' +
      'aria-label="Crisis help">' +
      '<p><strong>You matter, and you do not have to carry this ' +
      'alone.</strong> If you are having thoughts of suicide or ' +
      'hurting yourself, please reach out right now — free, ' +
      'confidential, 24/7 in the US:</p>' +
      '<ul>' +
      '<li><a href="tel:988">Call 988</a> or ' +
      '<a href="sms:988">text 988</a> — 988 Suicide and Crisis ' +
      'Lifeline</li>' +
      '<li><a href="sms:741741?&amp;body=HOME">Text HOME to ' +
      '741741</a> — Crisis Text Line</li>' +
      '<li>If you may act on these thoughts or are in immediate ' +
      'danger, <a href="tel:911">call 911</a>.</li>' +
      '</ul>' +
      '<p>Outside the US, please contact your local emergency ' +
      'number or a trusted person near you.</p></div>';
  }
  /* Share + read aloud (Operation Python step 3, Dec 24, 2026).
     Share uses the device's own share sheet when there is one
     (Web Share API) and falls back to copying verse + reference +
     link, so it works on desktop too. Read aloud prefers a
     natural/neural voice like the rest of the site, slower and
     calmer (rate 0.92, pitch 0.95), with a stop control. */
  var SHARE_URL = "https://faithandreflection.com/verse-finder.html";
  function shareText(ref, text) {
    var clean = String(text || "").replace(/^[“"]+|[”"]+$/g, "").trim();
    return "“" + clean + "” — " + ref + "\n\n" +
      "Find a verse for how you feel at Faith and Reflection: " +
      SHARE_URL;
  }
  function copyText(text) {
    if (typeof navigator !== "undefined" && navigator.clipboard &&
        navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text)
        .then(function () { return "copied"; })
        .catch(function () { return copyTextFallback(text); });
    }
    return Promise.resolve(copyTextFallback(text));
  }
  function copyTextFallback(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok ? "copied" : "failed";
    } catch (e) { return "failed"; }
  }
  /* Resolves "shared" | "copied" | "cancelled" | "failed".
     A cancelled share sheet is the visitor's choice, so it does
     not fall through to copying behind their back. */
  function shareVerse(ref, text) {
    var payload = {title: "Verse Finder — " + ref,
                   text: shareText(ref, text), url: SHARE_URL};
    if (typeof navigator !== "undefined" && navigator.share &&
        (!navigator.canShare || navigator.canShare(payload))) {
      return navigator.share(payload)
        .then(function () { return "shared"; })
        .catch(function (e) {
          if (e && e.name === "AbortError") return "cancelled";
          return copyText(payload.text);
        });
    }
    return copyText(payload.text);
  }
  function voiceScore(voice) {
    var name = String(voice.name || "").toLowerCase();
    var lang = String(voice.lang || "").toLowerCase().replace("_", "-");
    if (lang.indexOf("en") !== 0) return -Infinity;
    var score = 0;
    if (/natural|neural|premium|enhanced/.test(name)) score += 100;
    if (name.indexOf("google") !== -1)
      score += lang === "en-us" ? 80 : 50;
    if (name.indexOf("microsoft") !== -1 &&
        /aria|jenny|guy/.test(name)) score += 70;
    if (/samantha|alex/.test(name)) score += 60;
    score += lang === "en-us" ? 40 : 20;
    if (voice.localService) score += 2;
    return score;
  }
  function pickVoice(voices) {
    var best = null, bestScore = -Infinity;
    (voices || []).forEach(function (voice) {
      var score = voiceScore(voice);
      if (score > bestScore) { bestScore = score; best = voice; }
    });
    return best;
  }
  function readAloudSupported() {
    return typeof window !== "undefined" &&
      "speechSynthesis" in window &&
      typeof SpeechSynthesisUtterance !== "undefined";
  }
  var reading = null, readingTimer = null;
  function isReading() { return !!reading; }
  function stopReading() {
    if (readingTimer) { clearInterval(readingTimer); readingTimer = null; }
    var current = reading;
    reading = null;
    if (readAloudSupported()) {
      try {
        var ss = window.speechSynthesis;
        if (ss.speaking || ss.pending || ss.paused) ss.cancel();
      } catch (e) {}
    }
    if (current && current.onState) current.onState(false);
  }
  /* Speaks synchronously in the tap that asked for it (mobile
     browsers only honour speak() inside the user gesture), with
     the best voice already available; if the voice list is still
     empty the device default speaks rather than silence.
     onState(true/false) drives the Read aloud / Stop button. */
  function readAloud(ref, text, onState) {
    if (!readAloudSupported() || !text) return false;
    stopReading();
    var clean = String(text).replace(/^[“"]+|[”"]+$/g, "").trim();
    var utter = new SpeechSynthesisUtterance(
      (ref ? ref + ". " : "") + clean);
    var voice = null;
    try { voice = pickVoice(window.speechSynthesis.getVoices()); }
    catch (e) {}
    if (voice) {
      utter.voice = voice;
      try { utter.lang = voice.lang || "en-US"; } catch (e) {}
    }
    utter.rate = 0.92;
    utter.pitch = 0.95;
    reading = {utter: utter, onState: onState || null};
    function done() {
      if (reading && reading.utter === utter) stopReading();
    }
    utter.onend = done;
    utter.onerror = done;
    if (onState) onState(true);
    try { window.speechSynthesis.resume(); } catch (e) {}
    try { window.speechSynthesis.speak(utter); }
    catch (e) { stopReading(); return false; }
    /* iOS can stall mid-verse; a gentle resume keeps it going. */
    readingTimer = setInterval(function () {
      if (!reading) { clearInterval(readingTimer); readingTimer = null; return; }
      try {
        if (window.speechSynthesis.speaking)
          window.speechSynthesis.resume();
      } catch (e) {}
    }, 4000);
    return true;
  }
  return {buildIndex: buildIndex, search: search, CURATED: CURATED,
          context: context, contextHTML: contextHTML,
          crisisIntent: crisisIntent, crisisHelpHTML: crisisHelpHTML,
          shareText: shareText, shareVerse: shareVerse,
          pickVoice: pickVoice, voiceScore: voiceScore,
          readAloud: readAloud, stopReading: stopReading,
          isReading: isReading, readAloudSupported: readAloudSupported,
          stemWord: stemWord, resolveQueryWords: resolveQueryWords,
          buildEmbeddings: buildEmbeddings, hybridSearch: hybridSearch};
})();
if (typeof module !== "undefined" && module.exports)
  module.exports = WholeBibleFinder;

/* Lazy loader + public API. Bible text AND embeddings data load ONLY
   when ensure() is called (panel opened / Verse Finder page used).
   Embeddings failure is not fatal: search falls back to TF-IDF. */
(function(){
"use strict";
var index=null,emb=null,loading=null,embReady=false;
function parse(text){
  return text.split("\n").filter(Boolean).map(function(line){
    var tab=line.indexOf("\t");
    return [line.slice(0,tab),line.slice(tab+1)];
  });
}
function loadScript(src){
  return new Promise(function(resolve,reject){
    var sc=document.createElement('script');
    sc.src=src;sc.onload=resolve;sc.onerror=reject;
    document.head.appendChild(sc);
  });
}
function loadEmbeddingsData(){
  if(window.VerseFinderEmbeddingsData)
    return Promise.resolve(window.VerseFinderEmbeddingsData);
  return loadScript("assets/verse-finder-embeddings.js")
    .catch(function(){return loadScript("/assets/verse-finder-embeddings.js");})
    .then(function(){return window.VerseFinderEmbeddingsData||null;})
    .catch(function(){return null;});  /* graceful TF-IDF fallback */
}
function ensure(){
  if(index)return Promise.resolve(index);
  if(loading)return loading;
  var bibleP=fetch("assets/bible-web.txt").then(function(r){
    if(!r.ok)throw new Error("bible load "+r.status);
    return r.text();
  }).catch(function(){
    return fetch("/assets/bible-web.txt").then(function(r){
      if(!r.ok)throw new Error("bible load "+r.status);
      return r.text();
    });
  });
  var embP=loadEmbeddingsData();
  loading=Promise.all([bibleP,embP]).then(function(parts){
    return new Promise(function(resolve){
      setTimeout(function(){ /* let the panel/page paint first */
        index=WholeBibleFinder.buildIndex(parse(parts[0]));
        var data=parts[1];
        if(!data){resolve(index);return;}
        try{
          WholeBibleFinder.buildEmbeddings(index,data,
            function(){},
            function(built){emb=built;embReady=true;resolve(index);});
        }catch(e){emb=null;resolve(index);}  /* TF-IDF fallback */
      },30);
    });
  });
  loading.catch(function(){loading=null;});
  return loading;
}
window.VerseFinderEngine={
  ensure:ensure,
  search:function(q,top){return ensure().then(function(idx){
    return WholeBibleFinder.hybridSearch(idx,emb,q,top||3);});},
  crisisIntent:WholeBibleFinder.crisisIntent,
  crisisHelpHTML:WholeBibleFinder.crisisHelpHTML,
  /* Surrounding verses for a result; data is already loaded by the
     search that produced it, so this adds no extra download. */
  context:function(ref,before,after){return ensure().then(function(idx){
    return WholeBibleFinder.context(idx,ref,before,after);});},
  contextHTML:WholeBibleFinder.contextHTML,
  shareVerse:WholeBibleFinder.shareVerse,
  readAloud:WholeBibleFinder.readAloud,
  stopReading:WholeBibleFinder.stopReading,
  isReading:WholeBibleFinder.isReading,
  readAloudSupported:WholeBibleFinder.readAloudSupported,
  verseCount:31098,totalVerses:31103,curatedCount:331,
  ready:function(){return !!index;},
  embeddingsReady:function(){return embReady;}
};
})();

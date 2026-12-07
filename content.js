// Prayer content for daily rotation
const examenPrompts = {
    verses: [
        '"And whatever you do, whether in word or deed, do it all in the name of the Lord Jesus, giving thanks to God the Father through him." - Colossians 3:17',
        '"Rejoice always, pray continually, give thanks in all circumstances; for this is God\'s will for you in Christ Jesus." - 1 Thessalonians 5:16-18',
        '"Every good and perfect gift is from above, coming down from the Father of the heavenly lights, who does not change like shifting shadows." - James 1:17',
        '"The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing." - Zephaniah 3:17',
        '"Let the peace of Christ rule in your hearts, since as members of one body you were called to peace. And be thankful." - Colossians 3:15',
        '"In your hearts revere Christ as Lord. Always be prepared to give an answer to everyone who asks you to give the reason for the hope that you have." - 1 Peter 3:15',
        '"Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth." - Psalm 46:10',
        '"For the jar of flour will not be used up and the jug of oil will not run dry until the day the Lord sends rain on the land." - 1 Kings 17:14'
    ],
    gratitude: [
        'Think through your day like watching a movie. What moments brought you joy? What gifts did God provide? Thank Him for both the obvious blessings and the small graces you might have missed.',
        'Look for God\'s fingerprints on your day. What conversations encouraged you? What provisions appeared just when you needed them? Thank Him for His faithful care.',
        'Consider the gifts of this day: people who showed kindness, moments of beauty, provision for your needs. Thank God for His goodness in the details.',
        'Reflect on today\'s unexpected blessings. What surprised you with joy? What went better than expected? Thank God for His abundant grace.',
        'Notice the simple pleasures of today: a warm cup of coffee, a text from a friend, a moment of laughter. Thank God for filling your day with small joys.',
        'Think about the people who crossed your path today. How did God use them to bless you? Thank Him for working through others.',
        'Consider how God provided for your needs today - food, shelter, safety, health. Thank Him for His faithful provision.'
    ],
    consolation: [
        'Pay attention to moments of consolation today - times when you felt God\'s love, peace, joy, or were moved toward hope, faith, and charity. When did you feel truly alive in God\'s presence? What experiences inflamed your soul with love for God and others?',
        'When did you experience an increase in faith, hope, or love today? What moments brought you deep peace or spiritual joy? Notice these as movements of consolation drawing you closer to God.',
        'What conversations, prayers, or experiences today left you feeling more connected to God and neighbor? These life-giving moments are consolation - recognize them as God\'s invitation to deeper relationship.',
        'Where did you feel your heart warmed with love for God today? What stirred up gratitude, hope, or desire for holiness? Consolation reveals what truly moves you closer to your Creator.',
        'Notice moments when you felt naturally oriented toward God - in prayer, beauty, kindness, or service. When did earthly things point you heavenward? These are signs of spiritual consolation.',
        'What brought you genuine joy today, not just fleeting happiness? Consolation produces lasting peace and draws you toward love, while mere pleasure fades quickly.',
        'When did you feel most spiritually alive today? What activities, relationships, or moments of prayer inflamed your love for God and filled you with hope?'
    ],
    desolation: [
        'Recognize moments of desolation - times marked by darkness of soul, disturbance, lack of hope or love, or movement toward earthly things. When did you feel distracted from God, agitated, or pulled into self-absorption? These moments, while difficult, point toward where you need God\'s grace.',
        'When did you experience spiritual dryness, heaviness, or lack of faith today? What moments left you feeling distant from God or doubtful? Recognize these as desolation, not to condemn yourself, but to understand where you need grace.',
        'Where did you feel pulled toward low or earthly things today? What increased anxiety, self-doubt, or spiritual restlessness? Desolation reveals where the enemy seeks to distract you from God.',
        'Notice times when you felt agitated, discouraged, or spiritually cold. When did hope, love, or faith seem to diminish? Understanding these patterns of desolation helps you resist them with God\'s help.',
        'What drew you into self-absorption or away from love of God and neighbor today? When did you feel spiritually confused or disturbed? These are signs of desolation requiring God\'s grace.',
        'When did you feel most spiritually empty or disconnected today? What triggered feelings of darkness, despair, or distance from God? Desolation sometimes precedes growth - bring it honestly to God.',
        'Where did distractions or temptations pull your attention from God today? What left you feeling spiritually depleted rather than filled? Recognize these desolate moments as opportunities for God\'s grace to work.'
    ],
    forgiveness: [
        'What moments from today need God\'s forgiveness and healing? Where did you fall short of love? Bring these honestly to Jesus and receive His grace.',
        'Where did impatience, pride, or fear show up in your day? Confess these to God and receive His forgiveness and healing.',
        'What words or actions from today do you wish you could do differently? Bring these to Jesus and receive His mercy.',
        'How did you miss opportunities to love well today? Ask for God\'s forgiveness and strength to grow in love.',
        'What negative thoughts or attitudes clouded your day? Surrender these to God and ask for His renewal.',
        'Where did you choose self over service today? Confess this tendency and ask for a more generous heart.',
        'What relationships need healing because of your actions or words today? Ask God for wisdom in making amends.'
    ],
    tomorrow: [
        'Based on your recognition of consolation and desolation today, ask for God\'s grace for tomorrow. What did you learn about what draws you closer to God? What patterns of desolation do you need His help to resist? Ask for wisdom, presence, and strength to choose the life-giving path.',
        'What moments of consolation today can you carry into tomorrow? What desolations revealed struggles needing God\'s grace? Ask Him to help you pursue what brings life and resist what pulls you away.',
        'How can you cultivate more consolation tomorrow - through prayer, service, or awareness of God? What patterns of desolation should you avoid? Ask for grace to choose wisely.',
        'Knowing what brought you closer to God today and what pulled you away, ask for wisdom to navigate tomorrow. Pray for strength to embrace consolation and grace to transform desolation.',
        'What did today\'s consolations reveal about how God speaks to you? What did desolations teach you about your vulnerabilities? Ask for grace to follow God\'s leading tomorrow.',
        'Ask God to help you recognize consolation and desolation as they arise tomorrow. Pray for the grace to choose paths of life and resist movements away from Him.',
        'Based on today\'s spiritual movements, what does your soul need tomorrow? Ask God for grace to pursue activities, relationships, and practices that draw you closer to Him.'
    ],
    closings: [
        '"Father, thank You for walking with me today. Help me to rest in Your love tonight and to trust You with tomorrow. Amen."',
        '"Lord Jesus, I thank You for Your presence in every moment of this day. Grant me peaceful rest and renewed strength for tomorrow. Amen."',
        '"Gracious God, thank You for Your faithfulness today. Help me to sleep in Your peace and wake with joy in Your mercies. Amen."',
        '"Holy Spirit, thank You for guiding me through this day. I rest in God\'s love and trust Him with all my tomorrows. Amen."',
        '"Heavenly Father, I surrender this day to You with gratitude. Prepare my heart for tomorrow and fill me with Your peace tonight. Amen."',
        '"Lord, thank You for Your grace that sustained me today. Help me wake tomorrow eager to walk with You again. Amen."',
        '"God of all comfort, thank You for being my companion today. Grant me restful sleep and hope for tomorrow. Amen."'
    ]
};

const lectioScriptures = [
    {
        text: 'Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls.',
        reference: 'Matthew 11:28-29',
        focus: 'Rest'
    },
    {
        text: 'The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing.',
        reference: 'Zephaniah 3:17',
        focus: 'Delight'
    },
    {
        text: 'Cast all your anxiety on him because he cares for you.',
        reference: '1 Peter 5:7',
        focus: 'Care'
    },
    {
        text: 'Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth.',
        reference: 'Psalm 46:10',
        focus: 'Stillness'
    },
    {
        text: 'The Lord is my shepherd, I lack nothing. He makes me lie down in green pastures, he leads me beside quiet waters, he refreshes my soul.',
        reference: 'Psalm 23:1-3',
        focus: 'Shepherd'
    },
    {
        text: '"For I know the plans I have for you," declares the Lord, "plans to prosper you and not to harm you, to give you hope and a future."',
        reference: 'Jeremiah 29:11',
        focus: 'Hope'
    },
    {
        text: 'The Lord will fight for you; you need only to be still.',
        reference: 'Exodus 14:14',
        focus: 'Peace'
    },
    {
        text: 'In all your ways submit to him, and he will make your paths straight.',
        reference: 'Proverbs 3:6',
        focus: 'Guidance'
    },
    {
        text: 'He heals the brokenhearted and binds up their wounds.',
        reference: 'Psalm 147:3',
        focus: 'Healing'
    },
    {
        text: 'Do not grieve, for the joy of the Lord is your strength.',
        reference: 'Nehemiah 8:10',
        focus: 'Joy'
    },
    {
        text: 'And we know that in all things God works for the good of those who love him, who have been called according to his purpose.',
        reference: 'Romans 8:28',
        focus: 'Purpose'
    },
    {
        text: 'I can do all this through him who gives me strength.',
        reference: 'Philippians 4:13',
        focus: 'Strength'
    },
    {
        text: 'The Lord is close to the brokenhearted and saves those who are crushed in spirit.',
        reference: 'Psalm 34:18',
        focus: 'Comfort'
    },
    {
        text: 'Trust in the Lord with all your heart and lean not on your own understanding.',
        reference: 'Proverbs 3:5',
        focus: 'Trust'
    },
    {
        text: 'God is our refuge and strength, an ever-present help in trouble.',
        reference: 'Psalm 46:1',
        focus: 'Refuge'
    },
    {
        text: 'Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.',
        reference: 'Joshua 1:9',
        focus: 'Presence'
    },
    {
        text: 'Therefore do not worry about tomorrow, for tomorrow will worry about itself. Each day has enough trouble of its own.',
        reference: 'Matthew 6:34',
        focus: 'Today'
    },
    {
        text: 'Because of the Lord\'s great love we are not consumed, for his compassions never fail. They are new every morning; great is your faithfulness.',
        reference: 'Lamentations 3:22-23',
        focus: 'Mercy'
    },
    {
        text: 'I have told you these things, so that in me you may have peace. In this world you will have trouble. But take heart! I have overcome the world.',
        reference: 'John 16:33',
        focus: 'Victory'
    },
    {
        text: 'The Lord gives strength to his people; the Lord blesses his people with peace.',
        reference: 'Psalm 29:11',
        focus: 'Blessing'
    },
    {
        text: 'Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.',
        reference: 'Psalm 23:4',
        focus: 'Courage'
    },
    {
        text: 'But those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.',
        reference: 'Isaiah 40:31',
        focus: 'Renewal'
    },
    {
        text: 'Love is patient, love is kind. It does not envy, it does not boast, it is not proud.',
        reference: '1 Corinthians 13:4',
        focus: 'Love'
    },
    {
        text: 'The Lord is my light and my salvation—whom shall I fear? The Lord is the stronghold of my life—of whom shall I be afraid?',
        reference: 'Psalm 27:1',
        focus: 'Light'
    },
    {
        text: 'And my God will meet all your needs according to the riches of his glory in Christ Jesus.',
        reference: 'Philippians 4:19',
        focus: 'Provision'
    },
    {
        text: 'If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.',
        reference: '1 John 1:9',
        focus: 'Forgiveness'
    },
    {
        text: 'The Lord is gracious and righteous; our God is full of compassion.',
        reference: 'Psalm 116:5',
        focus: 'Grace'
    },
    {
        text: 'But seek first his kingdom and his righteousness, and all these things will be given to you as well.',
        reference: 'Matthew 6:33',
        focus: 'Priorities'
    },
    {
        text: 'The Lord is good, a refuge in times of trouble. He cares for those who trust in him.',
        reference: 'Nahum 1:7',
        focus: 'Goodness'
    },
    {
        text: 'He says, Be still, and know that I am God; I will be exalted among the nations, I will be exalted in the earth.',
        reference: 'Psalm 46:10',
        focus: 'Knowing'
    },
    {
        text: 'May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.',
        reference: 'Romans 15:13',
        focus: 'Overflow'
    },
    {
        text: 'For where your treasure is, there your heart will be also.',
        reference: 'Matthew 6:21',
        focus: 'Heart'
    },
    {
        text: 'The Lord himself goes before you and will be with you; he will never leave you nor forsake you. Do not be afraid; do not be discouraged.',
        reference: 'Deuteronomy 31:8',
        focus: 'Faithfulness'
    },
    {
        text: 'Create in me a pure heart, O God, and renew a steadfast spirit within me.',
        reference: 'Psalm 51:10',
        focus: 'Purity'
    },
    {
        text: 'The Lord is my rock, my fortress and my deliverer; my God is my rock, in whom I take refuge.',
        reference: 'Psalm 18:2',
        focus: 'Security'
    },
    {
        text: 'Wait for the Lord; be strong and take heart and wait for the Lord.',
        reference: 'Psalm 27:14',
        focus: 'Waiting'
    },
    {
        text: 'He has shown you, O mortal, what is good. And what does the Lord require of you? To act justly and to love mercy and to walk humbly with your God.',
        reference: 'Micah 6:8',
        focus: 'Humility'
    },
    {
        text: 'The Lord your God in your midst, The Mighty One, will save; He will rejoice over you with gladness, He will quiet you with His love.',
        reference: 'Zephaniah 3:17',
        focus: 'Quietness'
    },
    {
        text: 'Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!',
        reference: '2 Corinthians 5:17',
        focus: 'Newness'
    },
    {
        text: 'But the fruit of the Spirit is love, joy, peace, forbearance, kindness, goodness, faithfulness, gentleness and self-control.',
        reference: 'Galatians 5:22-23',
        focus: 'Fruit'
    },
    {
        text: 'Let us then approach God\'s throne of grace with confidence, so that we may receive mercy and find grace to help us in our time of need.',
        reference: 'Hebrews 4:16',
        focus: 'Confidence'
    },
    {
        text: 'Delight yourself in the Lord, and he will give you the desires of your heart.',
        reference: 'Psalm 37:4',
        focus: 'Desires'
    },
    {
        text: 'But he said to me, My grace is sufficient for you, for my power is made perfect in weakness.',
        reference: '2 Corinthians 12:9',
        focus: 'Sufficiency'
    },
    {
        text: 'The Lord is my strength and my shield; my heart trusts in him, and he helps me.',
        reference: 'Psalm 28:7',
        focus: 'Shield'
    },
    {
        text: 'Call to me and I will answer you and tell you great and unsearchable things you do not know.',
        reference: 'Jeremiah 33:3',
        focus: 'Calling'
    },
    {
        text: 'Give thanks to the Lord, for he is good; his love endures forever.',
        reference: 'Psalm 107:1',
        focus: 'Thanksgiving'
    },
    {
        text: 'In their hearts humans plan their course, but the Lord establishes their steps.',
        reference: 'Proverbs 16:9',
        focus: 'Steps'
    },
    {
        text: 'The name of the Lord is a fortified tower; the righteous run to it and are safe.',
        reference: 'Proverbs 18:10',
        focus: 'Safety'
    },
    {
        text: 'But you are a chosen people, a royal priesthood, a holy nation, God\'s special possession.',
        reference: '1 Peter 2:9',
        focus: 'Identity'
    },
    {
        text: 'Taste and see that the Lord is good; blessed is the one who takes refuge in him.',
        reference: 'Psalm 34:8',
        focus: 'Taste'
    },
    {
        text: 'I am the vine; you are the branches. If you remain in me and I in you, you will bear much fruit; apart from me you can do nothing.',
        reference: 'John 15:5',
        focus: 'Abide'
    },
    {
        text: 'The water I give them will become in them a spring of water welling up to eternal life.',
        reference: 'John 4:14',
        focus: 'Living Water'
    },
    {
        text: 'Look at the birds of the air; they do not sow or reap or store away in barns, and yet your heavenly Father feeds them. Are you not much more valuable than they?',
        reference: 'Matthew 6:26',
        focus: 'Valued'
    },
    {
        text: 'See what great love the Father has lavished on us, that we should be called children of God! And that is what we are!',
        reference: '1 John 3:1',
        focus: 'Beloved'
    },
    {
        text: 'The Spirit you received brought about your adoption to sonship. And by him we cry, "Abba, Father."',
        reference: 'Romans 8:15',
        focus: 'Abba'
    },
    {
        text: 'My sheep listen to my voice; I know them, and they follow me.',
        reference: 'John 10:27',
        focus: 'Voice'
    },
    {
        text: 'Whoever drinks the water I give them will never thirst. Indeed, the water I give them will become in them a spring of water welling up to eternal life.',
        reference: 'John 4:14',
        focus: 'Thirst'
    },
    {
        text: 'Come to me, all you who are weary and burdened, and I will give you rest.',
        reference: 'Matthew 11:28',
        focus: 'Come'
    },
    {
        text: 'I am the light of the world. Whoever follows me will never walk in darkness, but will have the light of life.',
        reference: 'John 8:12',
        focus: 'Light'
    },
    {
        text: 'As the Father has loved me, so have I loved you. Now remain in my love.',
        reference: 'John 15:9',
        focus: 'Remain'
    },
    {
        text: 'Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.',
        reference: 'John 14:27',
        focus: 'Peace'
    },
    {
        text: 'Remain in me, as I also remain in you. No branch can bear fruit by itself; it must remain in the vine. Neither can you bear fruit unless you remain in me.',
        reference: 'John 15:4',
        focus: 'Connected'
    },
    {
        text: 'He tends his flock like a shepherd: He gathers the lambs in his arms and carries them close to his heart.',
        reference: 'Isaiah 40:11',
        focus: 'Carried'
    },
    {
        text: 'Are not two sparrows sold for a penny? Yet not one of them will fall to the ground outside your Father\'s care. So don\'t be afraid; you are worth more than many sparrows.',
        reference: 'Matthew 10:29,31',
        focus: 'Worth'
    },
    {
        text: 'I have called you friends, for everything that I learned from my Father I have made known to you.',
        reference: 'John 15:15',
        focus: 'Friends'
    },
    {
        text: 'Let the beloved of the Lord rest secure in him, for he shields him all day long, and the one the Lord loves rests between his shoulders.',
        reference: 'Deuteronomy 33:12',
        focus: 'Secure'
    },
    {
        text: 'The Lord your God is with you, the Mighty Warrior who saves. He will take great delight in you; in his love he will no longer rebuke you, but will rejoice over you with singing.',
        reference: 'Zephaniah 3:17',
        focus: 'Delight'
    },
    {
        text: 'This is love: not that we loved God, but that he loved us and sent his Son as an atoning sacrifice for our sins.',
        reference: '1 John 4:10',
        focus: 'First Love'
    },
    {
        text: 'Neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God that is in Christ Jesus our Lord.',
        reference: 'Romans 8:39',
        focus: 'Inseparable'
    },
    {
        text: 'Before I formed you in the womb I knew you, before you were born I set you apart.',
        reference: 'Jeremiah 1:5',
        focus: 'Known'
    }
];

const adorationScriptures = [
    {"text":"\"Holy, holy, holy is the Lord God Almighty, who was, and is, and is to come.\" \"You are worthy, our Lord and God, to receive glory and honor and power, for you created all things, and by your will they were created and have their being.\"","reference":"Revelation 4:8,11"},
    {"text":"The Lord is compassionate and gracious, slow to anger, abounding in love. He will not always accuse, nor will he harbor his anger forever; he does not treat us as our sins deserve or repay us according to our iniquities.","reference":"Psalm 103:8-10"},
    {"text":"Great is our Lord and mighty in power; his understanding has no limit. The Lord sustains the humble but casts the wicked to the ground.","reference":"Psalm 147:5-6"},
    {"text":"How great is the love the Father has lavished on us, that we should be called children of God! And that is what we are!","reference":"1 John 3:1"},
    {"text":"The Lord your God is in your midst, a mighty one who will save; he will rejoice over you with gladness; he will quiet you by his love; he will exult over you with loud singing.","reference":"Zephaniah 3:17"},
    {"text":"The Lord is faithful to all his promises and loving toward all he has made.","reference":"Psalm 145:13"},
    {"text":"The Lord reigns, let the earth be glad; let the distant shores rejoice. Clouds and thick darkness surround him; righteousness and justice are the foundation of his throne.","reference":"Psalm 97:1-2"},
    {"text":"Your throne, O God, will last for ever and ever; a scepter of justice will be the scepter of your kingdom. You love righteousness and hate wickedness.","reference":"Psalm 45:6-7"},
    {"text":"God is light; in him there is no darkness at all.","reference":"1 John 1:5"},
    {"text":"The Lord your God is God of gods and Lord of lords, the great God, mighty and awesome, who shows no partiality and accepts no bribes.","reference":"Deuteronomy 10:17"},
    {"text":"He is the Rock, his works are perfect, and all his ways are just. A faithful God who does no wrong, upright and just is he.","reference":"Deuteronomy 32:4"},
    {"text":"But you, Lord, are a compassionate and gracious God, slow to anger, abounding in love and faithfulness.","reference":"Psalm 86:15"},
    {"text":"For the Lord is good and his love endures forever; his faithfulness continues through all generations.","reference":"Psalm 100:5"},
    {"text":"Oh, the depth of the riches of the wisdom and knowledge of God! How unsearchable his judgments, and his paths beyond tracing out!","reference":"Romans 11:33"},
    {"text":"The Lord is righteous in all his ways and faithful in all he does.","reference":"Psalm 145:17"},
    {"text":"The Lord is gracious and compassionate, slow to anger and rich in love. The Lord is good to all; he has compassion on all he has made.","reference":"Psalm 145:8-9"},
    {"text":"Great is the Lord and most worthy of praise; his greatness no one can fathom.","reference":"Psalm 145:3"},
    {"text":"But the Lord sits enthroned forever; he has established his throne for judgment. He rules the world in righteousness and judges the peoples with equity.","reference":"Psalm 9:7-8"},
    {"text":"The Lord is my rock, my fortress and my deliverer; my God is my rock, in whom I take refuge, my shield and the horn of my salvation, my stronghold.","reference":"Psalm 18:2"},
    {"text":"The Lord is near to all who call on him, to all who call on him in truth. He fulfills the desires of those who fear him; he hears their cry and saves them.","reference":"Psalm 145:18-19"},
    {"text":"The Lord watches over all who love him, but all the wicked he will destroy.","reference":"Psalm 145:20"},
    {"text":"The Lord is my strength and my defense; he has become my salvation. He is my God, and I will praise him, my father's God, and I will exalt him.","reference":"Exodus 15:2"},
    {"text":"The Lord is exalted over all the nations, his glory above the heavens. Who is like the Lord our God, the One who sits enthroned on high, who stoops down to look on the heavens and the earth?","reference":"Psalm 113:4-6"},
    {"text":"God is not human, that he should lie, not a human being, that he should change his mind. Does he speak and then not act? Does he promise and not fulfill?","reference":"Numbers 23:19"},
    {"text":"Your love, Lord, reaches to the heavens, your faithfulness to the skies. Your righteousness is like the highest mountains, your justice like the great deep.","reference":"Psalm 36:5-6"},
    {"text":"The Lord is a refuge for the oppressed, a stronghold in times of trouble. Those who know your name trust in you, for you, Lord, have never forsaken those who seek you.","reference":"Psalm 9:9-10"},
    {"text":"But you, O Lord, are a shield around me, my glory, the One who lifts my head high.","reference":"Psalm 3:3"},
    {"text":"The Lord is slow to anger but great in power; the Lord will not leave the guilty unpunished. His way is in the whirlwind and the storm, and clouds are the dust of his feet.","reference":"Nahum 1:3"},
    {"text":"For this is what the high and exalted One says—he who lives forever, whose name is holy: \"I live in a high and holy place, but also with the one who is contrite and lowly in spirit, to revive the spirit of the lowly and to revive the heart of the contrite.\"","reference":"Isaiah 57:15"},
    {"text":"Before the mountains were born or you brought forth the whole world, from everlasting to everlasting you are God.","reference":"Psalm 90:2"},
    {"text":"The Lord is a warrior; the Lord is his name.","reference":"Exodus 15:3"},
    {"text":"Who among the gods is like you, Lord? Who is like you—majestic in holiness, awesome in glory, working wonders?","reference":"Exodus 15:11"},
    {"text":"You alone are the Lord. You made the heavens, even the highest heavens, and all their starry host, the earth and all that is on it, the seas and all that is in them. You give life to everything, and the multitudes of heaven worship you.","reference":"Nehemiah 9:6"},
    {"text":"You are awesome, O God, in your sanctuary; the God of Israel gives power and strength to his people. Praise be to God!","reference":"Psalm 68:35"},
    {"text":"For great is the Lord and most worthy of praise; he is to be feared above all gods. For all the gods of the nations are idols, but the Lord made the heavens.","reference":"Psalm 96:4-5"},
    {"text":"The heavens declare the glory of God; the skies proclaim the work of his hands. Day after day they pour forth speech; night after night they reveal knowledge.","reference":"Psalm 19:1-2"},
    {"text":"Splendor and majesty are before him; strength and glory are in his sanctuary.","reference":"Psalm 96:6"},
    {"text":"Ascribe to the Lord, all you families of nations, ascribe to the Lord glory and strength. Ascribe to the Lord the glory due his name; bring an offering and come into his courts.","reference":"Psalm 96:7-8"},
    {"text":"Worship the Lord in the splendor of his holiness; tremble before him, all the earth.","reference":"Psalm 96:9"},
    {"text":"Let the heavens rejoice, let the earth be glad; let them say among the nations, \"The Lord reigns.\"","reference":"1 Chronicles 16:31"},
    {"text":"The Lord is King for ever and ever; the nations will perish from his land.","reference":"Psalm 10:16"},
    {"text":"The Lord has established his throne in heaven, and his kingdom rules over all.","reference":"Psalm 103:19"},
    {"text":"The Lord reigns, he is robed in majesty; the Lord is robed in majesty and armed with strength; indeed, the world is established, firm and secure.","reference":"Psalm 93:1"},
    {"text":"Your throne was established long ago; you are from all eternity.","reference":"Psalm 93:2"},
    {"text":"The Lord reigns forever, your God, O Zion, for all generations. Praise the Lord.","reference":"Psalm 146:10"},
    {"text":"The Lord, the Lord, the compassionate and gracious God, slow to anger, abounding in love and faithfulness, maintaining love to thousands, and forgiving wickedness, rebellion and sin.","reference":"Exodus 34:6-7"},
    {"text":"But you are a forgiving God, gracious and compassionate, slow to anger and abounding in love.","reference":"Nehemiah 9:17"},
    {"text":"Yet you, Lord, are our Father. We are the clay, you are the potter; we are all the work of your hand.","reference":"Isaiah 64:8"},
    {"text":"Ah, Sovereign Lord, you have made the heavens and the earth by your great power and outstretched arm. Nothing is too hard for you.","reference":"Jeremiah 32:17"},
    {"text":"For the Lord Most High is awesome, the great King over all the earth.","reference":"Psalm 47:2"},
    {"text":"Clap your hands, all you nations; shout to God with cries of joy. For the Lord Most High is awesome, the great King over all the earth.","reference":"Psalm 47:1-2"},
    {"text":"For the Lord is the great God, the great King above all gods. In his hand are the depths of the earth, and the mountain peaks belong to him. The sea is his, for he made it, and his hands formed the dry land.","reference":"Psalm 95:3-5"},
    {"text":"Come, let us bow down in worship, let us kneel before the Lord our Maker; for he is our God and we are the people of his pasture, the flock under his care.","reference":"Psalm 95:6-7"},
    {"text":"For the Lord your God is God of gods and Lord of lords, the great God, mighty and awesome.","reference":"Deuteronomy 10:17"},
    {"text":"I am the Alpha and the Omega, says the Lord God, who is, and who was, and who is to come, the Almighty.","reference":"Revelation 1:8"},
    {"text":"One God and Father of all, who is over all and through all and in all.","reference":"Ephesians 4:6"},
    {"text":"Where can I go from your Spirit? Where can I flee from your presence? If I go up to the heavens, you are there; if I make my bed in the depths, you are there.","reference":"Psalm 139:7-8"},
    {"text":"His dominion is an eternal dominion; his kingdom endures from generation to generation.","reference":"Daniel 4:34"},
    {"text":"Now to the King eternal, immortal, invisible, the only God, be honor and glory for ever and ever. Amen.","reference":"1 Timothy 1:17"},
    {"text":"Dominion and awe belong to God; he establishes order in the heights of heaven.","reference":"Job 25:2"},
    {"text":"How awesome is the Lord Most High, the great King over all the earth! He subdued nations under us, peoples under our feet.","reference":"Psalm 47:2-3"},
    {"text":"God is clothed with splendor and majesty.","reference":"Psalm 104:1"},
    {"text":"The Lord wraps himself in light as with a garment; he stretches out the heavens like a tent.","reference":"Psalm 104:2"},
    {"text":"O Lord, our Lord, how majestic is your name in all the earth! You have set your glory in the heavens.","reference":"Psalm 8:1"},
    {"text":"Yours, Lord, is the greatness and the power and the glory and the majesty and the splendor, for everything in heaven and earth is yours. Yours, Lord, is the kingdom; you are exalted as head over all.","reference":"1 Chronicles 29:11"}
];
const biblePromises = [
    { text: "For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.", reference: "John 3:16" },
    { text: "Come to me, all you who are weary and burdened, and I will give you rest. Take my yoke upon you and learn from me, for I am gentle and humble in heart, and you will find rest for your souls. For my yoke is easy and my burden is light.", reference: "Matthew 11:28-30" },
    { text: "And we know that in all things God works for the good of those who love him, who have been called according to his purpose.", reference: "Romans 8:28" },
    { text: "And my God will meet all your needs according to the riches of his glory in Christ Jesus.", reference: "Philippians 4:19" },
    { text: "Peace I leave with you; my peace I give you. I do not give to you as the world gives. Do not let your hearts be troubled and do not be afraid.", reference: "John 14:27" },
    { text: "But seek first his kingdom and his righteousness, and all these things will be given to you as well.", reference: "Matthew 6:33" },
    { text: "But he said to me, 'My grace is sufficient for you, for my power is made perfect in weakness.' Therefore I will boast all the more gladly about my weaknesses, so that Christ's power may rest on me.", reference: "2 Corinthians 12:9" },
    { text: "I can do all this through him who gives me strength.", reference: "Philippians 4:13" },
    { text: "For I am convinced that neither death nor life, neither angels nor demons, neither the present nor the future, nor any powers, neither height nor depth, nor anything else in all creation, will be able to separate us from the love of God that is in Christ Jesus our Lord.", reference: "Romans 8:38-39" },
    { text: "If we confess our sins, he is faithful and just and will forgive us our sins and purify us from all unrighteousness.", reference: "1 John 1:9" },
    { text: "Do not let your hearts be troubled. You believe in God; believe also in me. My Father's house has many rooms; if that were not so, would I have told you that I am going there to prepare a place for you? And if I go and prepare a place for you, I will come back and take you to be with me that you also may be where I am.", reference: "John 14:1-3" },
    { text: "and teaching them to obey everything I have commanded you. And surely I am with you always, to the very end of the age.", reference: "Matthew 28:20" },
    { text: "for, 'Everyone who calls on the name of the Lord will be saved.'", reference: "Romans 10:13" },
    { text: "No temptation has overtaken you except what is common to mankind. And God is faithful; he will not let you be tempted beyond what you can bear. But when you are tempted, he will also provide a way out so that you can endure it.", reference: "1 Corinthians 10:13" },
    { text: "Keep your lives free from the love of money and be content with what you have, because God has said, 'Never will I leave you; never will I forsake you.'", reference: "Hebrews 13:5" },
    { text: "If any of you lacks wisdom, you should ask God, who gives generously to all without finding fault, and it will be given to you.", reference: "James 1:5" },
    { text: "Cast all your anxiety on him because he cares for you.", reference: "1 Peter 5:7" },
    { text: "I have told you these things, so that in me you may have peace. In this world you will have trouble. But take heart! I have overcome the world.", reference: "John 16:33" },
    { text: "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which transcends all understanding, will guard your hearts and your minds in Christ Jesus.", reference: "Philippians 4:6-7" },
    { text: "Therefore, if anyone is in Christ, the new creation has come: The old has gone, the new is here!", reference: "2 Corinthians 5:17" },
    { text: "But God demonstrates his own love for us in this: While we were still sinners, Christ died for us.", reference: "Romans 5:8" },
    { text: "I give them eternal life, and they shall never perish; no one will snatch them out of my hand.", reference: "John 10:28" },
    { text: "This is the confidence we have in approaching God: that if we ask anything according to his will, he hears us. And if we know that he hears us—whatever we ask—we know that we have what we asked of him.", reference: "1 John 5:14-15" },
    { text: "'He will wipe every tear from their eyes. There will be no more death' or mourning or crying or pain, for the old order of things has passed away.", reference: "Revelation 21:4" },
    { text: "And everyone who calls on the name of the Lord will be saved.", reference: "Acts 2:21" },
    { text: "Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.", reference: "Matthew 7:7" },
    { text: "For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.", reference: "Romans 6:23" },
    { text: "For it is by grace you have been saved, through faith—and this is not from yourselves, it is the gift of God—not by works, so that no one can boast.", reference: "Ephesians 2:8-9" },
    { text: "For the Spirit God gave us does not make us timid, but gives us power, love and self-discipline.", reference: "2 Timothy 1:7" },
    { text: "However, as it is written: 'What no eye has seen, what no ear has heard, and what no human mind has conceived'—the things God has prepared for those who love him—", reference: "1 Corinthians 2:9" },
    { text: "The Lord is good to all; he has compassion on all he has made.", reference: "Psalm 145:9" },
    { text: "You will keep in perfect peace those whose minds are steadfast, because they trust in you.", reference: "Isaiah 26:3" },
    { text: "Give thanks to the Lord, for he is good; his love endures forever.", reference: "1 Chronicles 16:34" },
    { text: "For the Lord is good and his love endures forever; his faithfulness continues through all generations.", reference: "Psalm 100:5" },
    { text: "Sovereign Lord, you are God! Your covenant is trustworthy, and you have promised these good things to your servant.", reference: "2 Samuel 7:28" },
    { text: "The law of the Lord is perfect, refreshing the soul. The statutes of the Lord are trustworthy, making wise the simple.", reference: "Psalm 19:7" },
    { text: "Taste and see that the Lord is good; blessed is the one who takes refuge in him.", reference: "Psalm 34:8" },
    { text: "The Lord is good, a refuge in times of trouble. He cares for those who trust in him.", reference: "Nahum 1:7" },
    { text: "For the Lord God is a sun and shield; the Lord bestows favor and honor; no good thing does he withhold from those whose walk is blameless.", reference: "Psalm 84:11" },
    { text: "'Though the mountains be shaken and the hills be removed, yet my unfailing love for you will not be shaken nor my covenant of peace be removed,' says the Lord, who has compassion on you.", reference: "Isaiah 54:10" },
    { text: "Now to him who is able to do immeasurably more than all we ask or imagine, according to his power that is at work within us, to him be glory in the church and in Christ Jesus throughout all generations, for ever and ever! Amen.", reference: "Ephesians 3:20-21" },
    { text: "He gives strength to the weary and increases the power of the weak.", reference: "Isaiah 40:29" },
    { text: "but those who hope in the Lord will renew their strength. They will soar on wings like eagles; they will run and not grow weary, they will walk and not be faint.", reference: "Isaiah 40:31" },
    { text: "So do not fear, for I am with you; do not be dismayed, for I am your God. I will strengthen you and help you; I will uphold you with my righteous right hand.", reference: "Isaiah 41:10" },
    { text: "When you pass through the waters, I will be with you; and when you pass through the rivers, they will not sweep over you. When you walk through the fire, you will not be burned; the flames will not set you ablaze.", reference: "Isaiah 43:2" },
    { text: "'For I know the plans I have for you,' declares the Lord, 'plans to prosper you and not to harm you, plans to give you hope and a future.'", reference: "Jeremiah 29:11" },
    { text: "The Lord himself goes before you and will be with you; he will never leave you nor forsake you. Do not be afraid; do not be discouraged.", reference: "Deuteronomy 31:8" },
    { text: "Have I not commanded you? Be strong and courageous. Do not be afraid; do not be discouraged, for the Lord your God will be with you wherever you go.", reference: "Joshua 1:9" },
    { text: "Even though I walk through the darkest valley, I will fear no evil, for you are with me; your rod and your staff, they comfort me.", reference: "Psalm 23:4" },
    { text: "Yet to all who did receive him, to those who believed in his name, he gave the right to become children of God—children born not of natural descent, nor of human decision or a husband's will, but born of God.", reference: "John 1:12-13" },
    { text: "Trust in the Lord with all your heart and lean not on your own understanding; in all your ways submit to him, and he will make your paths straight.", reference: "Proverbs 3:5-6" },
    { text: "Which of you, if your son asks for bread, will give him a stone? Or if he asks for a fish, will give him a snake? If you, then, though you are evil, know how to give good gifts to your children, how much more will your Father in heaven give good gifts to those who ask him!", reference: "Matthew 7:9-11" },
    { text: "And God is able to bless you abundantly, so that in all things at all times, having all that you need, you will abound in every good work.", reference: "2 Corinthians 9:8" },
    { text: "The lions may grow weak and hungry, but those who seek the Lord lack no good thing.", reference: "Psalm 34:10" },
    { text: "Very truly I tell you, whoever hears my word and believes him who sent me has eternal life and will not be judged but has crossed over from death to life.", reference: "John 5:24" },
    { text: "Submit yourselves, then, to God. Resist the devil, and he will flee from you.", reference: "James 4:7" },
    { text: "and give relief to you who are troubled, and to us as well. This will happen when the Lord Jesus is revealed from heaven in blazing fire with his powerful angels.", reference: "2 Thessalonians 1:7" },
    { text: "Jesus answered, 'I am the way and the truth and the life. No one comes to the Father except through me.'", reference: "John 14:6" },
    { text: "When Jesus spoke again to the people, he said, 'I am the light of the world. Whoever follows me will never walk in darkness, but will have the light of life.'", reference: "John 8:12" },
    { text: "The Spirit of the Sovereign Lord is on me, because the Lord has anointed me to proclaim good news to the poor. He has sent me to bind up the brokenhearted, to proclaim freedom for the captives and release from darkness for the prisoners.", reference: "Isaiah 61:1" },
    { text: "If you love me, keep my commands. And I will ask the Father, and he will give you another advocate to help you and be with you forever—", reference: "John 14:15-16" },
    { text: "The thief comes only to steal and kill and destroy; I have come that they may have life, and have it to the full.", reference: "John 10:10" },
    { text: "Jesus said to her, 'I am the resurrection and the life. The one who believes in me will live, even though they die;'", reference: "John 11:25" },
    { text: "I am the vine; you are the branches. If you remain in me and I in you, you will bear much fruit; apart from me you can do nothing.", reference: "John 15:5" },
    { text: "Therefore I tell you, whatever you ask for in prayer, believe that you have received it, and it will be yours.", reference: "Mark 11:24" },
    { text: "Take delight in the Lord, and he will give you the desires of your heart.", reference: "Psalm 37:4" },
    { text: "And I will do whatever you ask in my name, so that the Father may be glorified in the Son.", reference: "John 14:13" },
    { text: "So I say to you: Ask and it will be given to you; seek and you will find; knock and the door will be opened to you. For everyone who asks receives; the one who seeks finds; and to the one who knocks, the door will be opened.", reference: "Luke 11:9-10" },
    { text: "Then you will call on me and come and pray to me, and I will listen to you.", reference: "Jeremiah 29:12" },
    { text: "He will respond to the prayer of the destitute; he will not despise their plea.", reference: "Psalm 102:17" },
    { text: "The Lord is near to all who call on him, to all who call on him in truth.", reference: "Psalm 145:18" },
    { text: "if my people, who are called by my name, will humble themselves and pray and seek my face and turn from their wicked ways, then I will hear from heaven, and I will forgive their sin and will heal their land.", reference: "2 Chronicles 7:14" },
    { text: "So if the Son sets you free, you will be free indeed.", reference: "John 8:36" },
    { text: "If you declare with your mouth, 'Jesus is Lord,' and believe in your heart that God raised him from the dead, you will be saved. For it is with your heart that you believe and are justified, and it is with your mouth that you profess your faith and are saved.", reference: "Romans 10:9-10" },
    { text: "Praise be to the God and Father of our Lord Jesus Christ! In his great mercy he has given us new birth into a living hope through the resurrection of Jesus Christ from the dead, and into an inheritance that can never perish, spoil or fade. This inheritance is kept in heaven for you.", reference: "1 Peter 1:3-4" },
    { text: "since you know that you will receive an inheritance from the Lord as a reward. It is the Lord Christ you are serving.", reference: "Colossians 3:24" },
    { text: "If you belong to Christ, then you are Abraham's seed, and heirs according to the promise.", reference: "Galatians 3:29" }
];
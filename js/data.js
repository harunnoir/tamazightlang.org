/**
 * data.js — Static datasets: lessons, flashcards, alphabet, culture
 * The DICTIONARY is loaded from data/dictionary.json at runtime (see dictionary.js)
 * WOTD_LIST is derived from dictionary entries with wotd:true
 */

const LESSONS = {
  beginner: [
    { id:'b1', title:'Greetings', subtitle:'Azul! First words', icon:'👋', progress:0,
      questions:[
        {q:'What does "Azul" mean?', tifi:'ⴰⵣⵓⵍ', options:['Hello','Goodbye','Thank you','Good night'], answer:0},
        {q:'How do you say "Thank you" in Tamazight?', options:['Azul','Tanmirt','Tifawt','Aman'], answer:1},
        {q:'What does "Tifawt" mean?', tifi:'ⵜⵉⴼⴰⵡⵜ', options:['Bread','Water','Light/Dawn','Mountain'], answer:2},
        {q:'"Aɣrum" means...', tifi:'ⴰⵖⵔⵓⵎ', options:['Water','Bread','House','Sun'], answer:1},
        {q:'How do you say "Sun" in Tamazight?', options:['Aman','Aɣrum','Tafukt','Izem'], answer:2},
      ]
    },
    { id:'b2', title:'Numbers 1–5', subtitle:'Yan, sin, kraḍ...', icon:'🔢', progress:0,
      questions:[
        {q:'What number is "Yan"?', options:['1','2','3','5'], answer:0},
        {q:'"Sin" means...', options:['3','2','4','1'], answer:1},
        {q:'How do you say "Three"?', options:['Yan','Sin','Kraḍ','Kkuẓ'], answer:2},
        {q:'"Kkuẓ" means...', options:['3','5','4','2'], answer:2},
        {q:'What is "Smmus"?', options:['4','1','5','2'], answer:2},
      ]
    },
    { id:'b3', title:'Family Words', subtitle:'Baba, Yemma...', icon:'👨‍👩‍👧', progress:0,
      questions:[
        {q:'What does "Baba" mean?', options:['Mother','Father','Brother','Sister'], answer:1},
        {q:'"Yemma" means...', options:['Father','Grandmother','Mother','Aunt'], answer:2},
        {q:'How do you say "Brother"?', options:['Ultma','Gma','Baba','Yemma'], answer:1},
        {q:'"Ultma" means...', options:['Brother','Father','Sister','Mother'], answer:2},
        {q:'What is "Jeddi"?', options:['Father','Grandfather','Uncle','Brother'], answer:1},
      ]
    },
  ],
  intermediate: [
    { id:'i1', title:'Simple Sentences', subtitle:'S + V + O structure', icon:'💬', progress:0,
      questions:[
        {q:'Which sentence means "I drink water"?', options:['Ariɣ aman','Ariɣ aɣrum','Dduɣ s taddart','Ssneɣ Tamazight'], answer:0},
        {q:'"Ariɣ aɣrum" translates as...', options:['I eat bread','I drink water','I see the sun','I love the land'], answer:0},
        {q:'How would you say "I go to the city"?', options:['Ariɣ aman','Dduɣ s tamdint','Qqimeɣ da','Ttaɣ akal'], answer:1},
        {q:'What does "Ssneɣ Tamazight" mean?', options:['I speak Tamazight','I love Tamazight','I learn Tamazight','I write Tamazight'], answer:2},
        {q:'"Qqimeɣ da" means...', options:['I am going','I stay here','I am eating','I am sleeping'], answer:1},
      ]
    },
    { id:'i2', title:'Colors', subtitle:'Azeggaɣ, Azuggwaɣ...', icon:'🎨', progress:0,
      questions:[
        {q:'"Azeggaɣ" is the color...', options:['Blue','Green','Red','Black'], answer:2},
        {q:'What is the Tamazight word for blue?', options:['Azeggaɣ','Azuggwaɣ','Awraɣ','Aberkan'], answer:1},
        {q:'"Awraɣ" means...', options:['Red','White','Yellow','Green'], answer:2},
        {q:'How do you say "Black"?', options:['Awraɣ','Aberkan','Amellal','Azeggaɣ'], answer:1},
        {q:'"Amellal" translates as...', options:['Black','Yellow','White','Blue'], answer:2},
      ]
    },
  ],
  advanced: [
    { id:'a1', title:'Proverbs & Wisdom', subtitle:'Amazigh cultural sayings', icon:'📜', progress:0,
      questions:[
        {q:'Translate: "Afus yeɛreq afus ad t-yeffer"', options:['One hand washes the other','An eye for an eye','Blood is thicker than water','Every cloud has silver lining'], answer:0},
        {q:'"Aman ukan d aman n tlalit" means...', options:['Water is life','Old water is like birth water','The water of origin is the water of birth','Still waters run deep'], answer:2},
        {q:'Which proverb speaks of unity?', options:['Yan iger d iger','Tigmmi d tigmmi','Idurar ur ttaggaden','Tamurt n imazighen d tamurt n izilalen'], answer:0},
        {q:'"Taɣect ur tettini" means...', options:['The voice never lies','A silent voice speaks loudest','Silence is golden','The heart speaks without words'], answer:0},
        {q:'Complete: "Win illan d ..."', options:['awezzlan','aɣerbaz','azul','akal'], answer:0},
      ]
    },
  ],
};

const FLASHCARDS = [
  { front:'Azul',     tifi_front:'ⴰⵣⵓⵍ',   back:'Hello / Greetings', example:'Azul, mani tgeddiḍ? (Hello, how are you?)' },
  { front:'Tanmirt',  tifi_front:'ⵜⴰⵏⵎⵉⵔⵜ', back:'Thank you',         example:'Tanmirt aṭas! (Thank you very much!)' },
  { front:'Aman',     tifi_front:'ⴰⵎⴰⵏ',   back:'Water',             example:'Bɣiɣ aman. (I want water.)' },
  { front:'Tafukt',   tifi_front:'ⵜⴰⴼⵓⴽⵜ', back:'The sun',           example:'Tafukt tessa assa. (The sun is shining today.)' },
  { front:'Idurar',   tifi_front:'ⵉⴷⵓⵔⴰⵔ', back:'Mountains',         example:'Idurar n Atlas. (The Atlas Mountains.)' },
  { front:'Tiɣri',   tifi_front:'ⵜⵉⵖⵔⵉ',  back:'Study / Reading',   example:'Tiɣri d taɣellist. (Study is precious.)' },
  { front:'Abrid',    tifi_front:'ⴰⴱⵔⵉⴷ',  back:'Road / Path',       example:'Abrid-a d adday? (Is this road correct?)' },
  { front:'Agellid',  tifi_front:'ⴰⴳⴻⵍⵍⵉⴷ', back:'King',             example:'Agellid n Numidia. (King of Numidia.)' },
];

const ALPHABET = [
  {l:'a',  t:'ⴰ', name:'ya'},
  {l:'b',  t:'ⴱ', name:'yab'},
  {l:'g',  t:'ⴳ', name:'yag'},
  {l:'d',  t:'ⴷ', name:'yad'},
  {l:'e',  t:'ⴻ', name:'yeh'},
  {l:'f',  t:'ⴼ', name:'yaf'},
  {l:'k',  t:'ⴽ', name:'yak'},
  {l:'ḥ',  t:'ⵃ', name:'yaḥ'},
  {l:'ḍ',  t:'ⴹ', name:'yaḍ'},
  {l:'i',  t:'ⵉ', name:'yi'},
  {l:'j',  t:'ⵊ', name:'yaj'},
  {l:'l',  t:'ⵍ', name:'yal'},
  {l:'m',  t:'ⵎ', name:'yam'},
  {l:'n',  t:'ⵏ', name:'yan'},
  {l:'u',  t:'ⵓ', name:'yu'},
  {l:'r',  t:'ⵔ', name:'yar'},
  {l:'ṛ',  t:'ⵕ', name:'yaṛ'},
  {l:'s',  t:'ⵙ', name:'yas'},
  {l:'ṣ',  t:'ⵚ', name:'yaṣ'},
  {l:'c',  t:'ⵛ', name:'yac'},
  {l:'q',  t:'ⵇ', name:'yaq'},
  {l:'t',  t:'ⵜ', name:'yat'},
  {l:'ṭ',  t:'ⵟ', name:'yaṭ'},
  {l:'w',  t:'ⵡ', name:'yaw'},
  {l:'x',  t:'ⵅ', name:'yax'},
  {l:'y',  t:'ⵢ', name:'yay'},
  {l:'z',  t:'ⵣ', name:'yaz'},
  {l:'ẓ',  t:'ⵥ', name:'yaẓ'},
  {l:'ɣ',  t:'ⵖ', name:'yaɣ'},
  {l:'h',  t:'ⵀ', name:'yah'},
  {l:'ɛ',  t:'ⴻ', name:'yaɛ'},
  {l:'v',  t:'ⵠ', name:'yav'},
  {l:'p',  t:'ⵒ', name:'yap'},
];

const CULTURE_ITEMS = [
  { icon:'🏛️', cat:'History',   title:'The Ancient Kingdom of Numidia',  desc:'The Amazigh established one of the ancient world\'s most sophisticated kingdoms under Massinissa around 202 BC.' },
  { icon:'🗺️', cat:'Geography', title:'Regions & Dialects',              desc:'From Tamazight of the Middle Atlas to Tachelhit of Souss and Tarifit of the Rif — three major dialects of Morocco.' },
  { icon:'🎵', cat:'Music',     title:'Ahwach & Aita',                   desc:'Traditional Amazigh music forms like Ahwach (group dance-music) and Ahouach are UNESCO-recognized cultural expressions.' },
  { icon:'🍽️', cat:'Cuisine',   title:'Amazigh Cuisine',                 desc:'Couscous, tagine, and tafrnout flatbread are central to Amazigh culinary tradition, prepared with herbs from the Atlas.' },
  { icon:'🎨', cat:'Symbols',   title:'Tifinagh Script Heritage',        desc:'Tifinagh is one of the world\'s oldest writing systems, dating to at least 3,000 years ago, used by Tuareg and Berber peoples.' },
  { icon:'🌸', cat:'Festivals', title:'Yennayer — Amazigh New Year',     desc:'Celebrated on January 13, Yennayer is the Amazigh New Year, marking the agricultural calendar with feasts and ceremonies.' },
  { icon:'👘', cat:'Clothing',  title:'Traditional Dress',               desc:'The djellaba, burnous for men, and ahenni (silver jewelry) for women reflect regional Amazigh identity and craftsmanship.' },
  { icon:'📿', cat:'Symbols',   title:'Azar — The Meaning of Roots',     desc:'The concept of "aẓar" (root/origin) is central to Amazigh philosophy — identity is inseparable from land, language, and ancestors.' },
  { icon:'🏔️', cat:'Geography', title:'Atlas Mountains',                 desc:'Idurar n Atlas — the spine of Amazigh civilization, home to Berber villages, cedar forests, and ancient transhumance routes.' },
];

const KB_LATIN_ROWS = [
  ['a','b','c','d','e','f','g','h','i','j','k'],
  ['l','m','n','o','p','q','r','s','t','u','v'],
  ['w','x','y','z','ɣ','ḥ','ṭ','ḍ','ṣ','ẓ','ɛ'],
];
const KB_TIFI_ROWS = [
  ['ⴰ','ⴱ','ⴷ','ⴻ','ⴼ','ⴳ','ⵀ','ⵃ','ⵉ','ⵊ','ⴽ'],
  ['ⵍ','ⵎ','ⵏ','ⵓ','ⵒ','ⵇ','ⵔ','ⵙ','ⵚ','ⵜ','ⵟ'],
  ['ⵡ','ⵅ','ⵢ','ⵣ','ⵥ','ⵖ','ⵛ','ⴹ','ⵠ'],
];
const KB_LATINKB_ROWS = [
  ['q','w','e','r','t','y','u','i','o','p'],
  ['a','s','d','f','g','h','j','k','l'],
  ['z','x','c','v','b','n','m'],
  ['ɣ','ḥ','ṭ','ḍ','ṣ','ẓ','ɛ'],
];

const SUGGESTIONS_MAP = {
  'am': ['Amaziɣ','Aman','Amellal'],
  'af': ['Afus','Afella'],
  'ta': ['Tamazight','Tafukt','Tamdint','Taddart','Tameslayt'],
  'az': ['Azul','Aẓar'],
  'aɣ': ['Aɣrum','Aɣyul'],
  'ti': ['Tiɣri','Tifawt','Tiɣmi'],
  'id': ['Idurar'],
  'an': ['Aman','Anebdu','Anẓar'],
  'ab': ['Abrid'],
  'ag': ['Agellid'],
};

const CONV_EXAMPLES = ['Amaziɣ','Tafukt','Aɣrum','Tamazight n Marrakec','Idurar n Atlas'];

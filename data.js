/* Quiz Champ data tables used by the question generators.
   Every row is bilingual: English first, Urdu second. Levels run 1 (easy) to 6 (hardest). */
window.DATA = {

/* code: [capital EN, capital UR, continent] — continent null where a country spans two continents */
capitals: {
pk:["Islamabad","اسلام آباد","as"],sa:["Riyadh","ریاض","as"],us:["Washington, D.C.","واشنگٹن ڈی سی","na"],gb:["London","لندن","eu"],cn:["Beijing","بیجنگ","as"],in:["New Delhi","نئی دہلی","as"],jp:["Tokyo","ٹوکیو","as"],tr:["Ankara","انقرہ",null],ca:["Ottawa","اوٹاوا","na"],fr:["Paris","پیرس","eu"],de:["Berlin","برلن","eu"],it:["Rome","روم","eu"],br:["Brasília","براسیلیا","sa"],au:["Canberra","کینبرا","oc"],ae:["Abu Dhabi","ابوظہبی","as"],bd:["Dhaka","ڈھاکہ","as"],af:["Kabul","کابل","as"],ir:["Tehran","تہران","as"],ru:["Moscow","ماسکو",null],kr:["Seoul","سیول","as"],
eg:["Cairo","قاہرہ","af"],es:["Madrid","میڈرڈ","eu"],mx:["Mexico City","میکسیکو سٹی","na"],ar:["Buenos Aires","بیونس آئرس","sa"],my:["Kuala Lumpur","کوالالمپور","as"],qa:["Doha","دوحہ","as"],kw:["Kuwait City","کویت سٹی","as"],np:["Kathmandu","کھٹمنڈو","as"],ng:["Abuja","ابوجا","af"],nz:["Wellington","ویلنگٹن","oc"],ch:["Bern","برن","eu"],se:["Stockholm","اسٹاک ہوم","eu"],ma:["Rabat","رباط","af"],gr:["Athens","ایتھنز","eu"],pt:["Lisbon","لزبن","eu"],
om:["Muscat","مسقط","as"],bh:["Manama","منامہ","as"],iq:["Baghdad","بغداد","as"],sy:["Damascus","دمشق","as"],ly:["Tripoli","طرابلس","af"],sd:["Khartoum","خرطوم","af"],so:["Mogadishu","موغادیشو","af"],ke:["Nairobi","نیروبی","af"],et:["Addis Ababa","ادیس ابابا","af"],no:["Oslo","اوسلو","eu"],dk:["Copenhagen","کوپن ہیگن","eu"],fi:["Helsinki","ہیلسنکی","eu"],ie:["Dublin","ڈبلن","eu"],be:["Brussels","برسلز","eu"],pl:["Warsaw","وارسا","eu"],ua:["Kyiv","کیف","eu"],th:["Bangkok","بنکاک","as"],
az:["Baku","باکو",null],kz:["Astana","آستانہ",null],uz:["Tashkent","تاشقند","as"],tm:["Ashgabat","اشک آباد","as"],kg:["Bishkek","بشکیک","as"],tj:["Dushanbe","دوشنبے","as"],mv:["Malé","مالے","as"],bn:["Bandar Seri Begawan","بندر سری بیگوان","as"],vn:["Hanoi","ہنوئی","as"],ph:["Manila","منیلا","as"],cl:["Santiago","سانتیاگو","sa"],co:["Bogotá","بوگوٹا","sa"],pe:["Lima","لیما","sa"],ye:["Sanaa","صنعاء","as"],lb:["Beirut","بیروت","as"],sn:["Dakar","ڈاکار","af"],gh:["Accra","اکرا","af"],at:["Vienna","ویانا","eu"],cz:["Prague","پراگ","eu"],
bt:["Thimphu","تھمپو","as"],mn:["Ulaanbaatar","اولان باتور","as"],la:["Vientiane","وینتیان","as"],kh:["Phnom Penh","نوم پنہ","as"],mm:["Naypyidaw","نیپیداو","as"],al:["Tirana","ترانہ","eu"],ba:["Sarajevo","سرائیوو","eu"],xk:["Pristina","پرسٹینا","eu"],mr:["Nouakchott","نواکشوط","af"],ml:["Bamako","باماکو","af"],ne:["Niamey","نیامی","af"],td:["N'Djamena","انجامینا","af"],cm:["Yaoundé","یاؤنڈے","af"],tz:["Dodoma","ڈوڈوما","af"],ug:["Kampala","کمپالا","af"],is:["Reykjavík","ریکیاوک","eu"],ee:["Tallinn","ٹالن","eu"],uy:["Montevideo","مونٹی ویڈیو","sa"],jm:["Kingston","کنگسٹن","na"]
},
continents:{as:["Asia","ایشیا"],eu:["Europe","یورپ"],af:["Africa","افریقہ"],na:["North America","شمالی امریکہ"],sa:["South America","جنوبی امریکہ"],oc:["Oceania","اوشیانا"]},

/* [country EN, country UR, currency EN, currency UR, level] */
currencies:[
["Pakistan","پاکستان","Rupee","روپیہ",1],["Saudi Arabia","سعودی عرب","Riyal","ریال",1],["the United States","امریکہ","Dollar","ڈالر",1],["the United Kingdom","برطانیہ","Pound sterling","پاؤنڈ اسٹرلنگ",2],["Japan","جاپان","Yen","ین",2],["China","چین","Yuan","یوآن",2],["the UAE","متحدہ عرب امارات","Dirham","درہم",2],["Germany","جرمنی","Euro","یورو",2],["Bangladesh","بنگلہ دیش","Taka","ٹکا",3],["Afghanistan","افغانستان","Afghani","افغانی",3],["Turkey","ترکی","Lira","لیرا",3],["Russia","روس","Ruble","روبل",3],["Malaysia","ملائیشیا","Ringgit","رنگٹ",3],["Kuwait","کویت","Dinar","دینار",3],["South Korea","جنوبی کوریا","Won","وون",4],["Thailand","تھائی لینڈ","Baht","بھات",4],["South Africa","جنوبی افریقہ","Rand","رینڈ",4],["Mexico","میکسیکو","Peso","پیسو",4],["Switzerland","سوئٹزرلینڈ","Franc","فرانک",4],["Nigeria","نائیجیریا","Naira","نائرا",5],["Vietnam","ویتنام","Dong","ڈونگ",5],["Poland","پولینڈ","Złoty","زلوٹی",5],["Kazakhstan","قازقستان","Tenge","ٹینگے",5],["Ukraine","یوکرین","Hryvnia","ہریونیا",6],["Uzbekistan","ازبکستان","Som","سوم",6],["Ethiopia","ایتھوپیا","Birr","بر",6],["Kenya","کینیا","Shilling","شلنگ",5],["Bhutan","بھوٹان","Ngultrum","نگولٹرم",6]
],

/* Pakistani cities: [city EN, city UR, province key, level] */
provinces:{P:["Punjab","پنجاب"],S:["Sindh","سندھ"],K:["Khyber Pakhtunkhwa","خیبر پختونخوا"],B:["Balochistan","بلوچستان"]},
cities:[["Lahore","لاہور","P",1],["Karachi","کراچی","S",1],["Peshawar","پشاور","K",1],["Quetta","کوئٹہ","B",1],["Multan","ملتان","P",2],["Hyderabad","حیدرآباد","S",2],["Faisalabad","فیصل آباد","P",2],["Abbottabad","ایبٹ آباد","K",2],["Gwadar","گوادر","B",2],["Sukkur","سکھر","S",3],["Swat","سوات","K",3],["Sialkot","سیالکوٹ","P",3],["Larkana","لاڑکانہ","S",3],["Turbat","تربت","B",4],["Mardan","مردان","K",3],["Bahawalpur","بہاولپور","P",3],["Ziarat","زیارت","B",4],["Thatta","ٹھٹھہ","S",4],["Rawalpindi","راولپنڈی","P",1],["Chitral","چترال","K",4],["Khuzdar","خضدار","B",5],["Mirpur Khas","میرپور خاص","S",5],["Dera Ismail Khan","ڈیرہ اسماعیل خان","K",5],["Sibi","سبی","B",5]],

/* [symbol, name EN, name UR, atomic number, level] */
elements:[["H","Hydrogen","ہائیڈروجن",1,2],["He","Helium","ہیلیم",2,2],["Li","Lithium","لیتھیم",3,4],["C","Carbon","کاربن",6,2],["N","Nitrogen","نائٹروجن",7,3],["O","Oxygen","آکسیجن",8,2],["Ne","Neon","نیون",10,4],["Na","Sodium","سوڈیم",11,4],["Mg","Magnesium","میگنیشیم",12,4],["Al","Aluminium","ایلومینیم",13,4],["Si","Silicon","سلیکان",14,4],["P","Phosphorus","فاسفورس",15,5],["S","Sulphur","گندھک (سلفر)",16,4],["Cl","Chlorine","کلورین",17,4],["K","Potassium","پوٹاشیم",19,5],["Ca","Calcium","کیلشیم",20,4],["Fe","Iron","لوہا",26,3],["Cu","Copper","تانبا",29,4],["Zn","Zinc","جست (زنک)",30,5],["Ag","Silver","چاندی",47,4],["Sn","Tin","ٹِن",50,6],["I","Iodine","آیوڈین",53,5],["Au","Gold","سونا",79,3],["Hg","Mercury","پارہ",80,5],["Pb","Lead","سیسہ",82,5],["U","Uranium","یورینیم",92,5]],

planets:[["Mercury","عطارد"],["Venus","زہرہ"],["Earth","زمین"],["Mars","مریخ"],["Jupiter","مشتری"],["Saturn","زحل"],["Uranus","یورینس"],["Neptune","نیپچون"]],
ordinals:{en:["1st","2nd","3rd","4th","5th","6th","7th","8th","9th","10th","11th","12th"],ur:["پہلا","دوسرا","تیسرا","چوتھا","پانچواں","چھٹا","ساتواں","آٹھواں","نواں","دسواں","گیارہواں","بارہواں"]},

classes:{m:["Mammal","ممالیہ"],b:["Bird","پرندہ"],r:["Reptile","رینگنے والا جانور (ریپٹائل)"],a:["Amphibian","جل تھلیا (ایمفیبین)"],f:["Fish","مچھلی"],i:["Insect","کیڑا (حشرہ)"]},
/* [animal EN, animal UR, class, level] */
animals:[["Bat","چمگادڑ","m",3],["Penguin","پینگوئن","b",2],["Frog","مینڈک","a",2],["Snake","سانپ","r",1],["Shark","شارک","f",3],["Butterfly","تتلی","i",1],["Dolphin","ڈولفن","m",2],["Ostrich","شتر مرغ","b",2],["Tortoise","کچھوا","r",2],["Salamander","سلامینڈر","a",5],["Ant","چیونٹی","i",1],["Whale","وہیل","m",2],["Crocodile","مگرمچھ","r",1],["Eagle","عقاب","b",1],["Seahorse","سمندری گھوڑا","f",5],["Honeybee","شہد کی مکھی","i",1],["Lizard","چھپکلی","r",1],["Platypus","پلاٹیپس","m",6],["Newt","نیوٹ","a",6],["Eel","اییل","f",6],["Hedgehog","خارپشت","m",4],["Duck","بطخ","b",1],["Chameleon","گرگٹ","r",3],["Ladybird","لیڈی برڈ","i",3]],

/* [quantity EN, quantity UR, unit EN, unit UR, level] */
units:[["Force","قوت","Newton","نیوٹن",3],["Energy","توانائی","Joule","جول",4],["Power","طاقت","Watt","واٹ",4],["Electric current","برقی رو","Ampere","ایمپیئر",4],["Voltage","وولٹیج","Volt","وولٹ",4],["Electrical resistance","برقی مزاحمت","Ohm","اوہم",5],["Frequency","تعدد","Hertz","ہرٹز",5],["Pressure","دباؤ","Pascal","پاسکل",5],["Temperature (SI unit)","درجہ حرارت (SI اکائی)","Kelvin","کیلون",5],["Mass","کمیت","Kilogram","کلوگرام",3],["Length","لمبائی","Metre","میٹر",2],["Time","وقت","Second","سیکنڈ",2],["Electric charge","برقی بار","Coulomb","کولمب",6]],

/* [extension, type EN, type UR, level] */
fileTypes:[[".mp3","Audio / music","آڈیو / موسیقی",2],[".jpg","Image","تصویر",2],[".mp4","Video","ویڈیو",2],[".pdf","Portable document","پورٹیبل دستاویز",3],[".exe","Windows program","ونڈوز پروگرام",3],[".zip","Compressed archive","کمپریسڈ فائل",3],[".html","Web page","ویب پیج",4],[".py","Python code","پائتھن کوڈ",4],[".xlsx","Spreadsheet","اسپریڈ شیٹ",4],[".pptx","Presentation","پریزنٹیشن",4],[".apk","Android app","اینڈرائیڈ ایپ",3],[".txt","Plain text","سادہ متن",3],[".css","Web page styles","ویب پیج کا اسٹائل",5],[".js","JavaScript code","جاوا اسکرپٹ کوڈ",5],[".json","Structured data","منظم ڈیٹا",6],[".svg","Vector graphic","ویکٹر گرافک",6]],

/* Islamic (Hijri) months in order */
months:[["Muharram","محرم"],["Safar","صفر"],["Rabi al-Awwal","ربیع الاول"],["Rabi al-Thani","ربیع الثانی"],["Jumada al-Awwal","جمادی الاول"],["Jumada al-Thani","جمادی الثانی"],["Rajab","رجب"],["Sha'ban","شعبان"],["Ramadan","رمضان"],["Shawwal","شوال"],["Dhu al-Qa'dah","ذوالقعدہ"],["Dhu al-Hijjah","ذوالحجہ"]],

/* [prophet EN, prophet UR, clue EN, clue UR, level] */
prophets:[
["Prophet Nuh (AS)","حضرت نوح علیہ السلام","built a great ark before the flood","طوفان سے پہلے ایک بڑی کشتی بنائی",2],
["Prophet Ibrahim (AS)","حضرت ابراہیم علیہ السلام","the fire was made cool and safe for him","آگ ان کے لیے ٹھنڈی اور سلامتی والی بن گئی",2],
["Prophet Musa (AS)","حضرت موسیٰ علیہ السلام","his staff turned into a snake and the sea parted for him","ان کا عصا سانپ بنا اور ان کے لیے سمندر پھٹ گیا",2],
["Prophet Isa (AS)","حضرت عیسیٰ علیہ السلام","he spoke as a baby in the cradle","انہوں نے گہوارے میں بچپن میں کلام کیا",3],
["Prophet Yunus (AS)","حضرت یونس علیہ السلام","he stayed inside a big fish","وہ ایک بڑی مچھلی کے پیٹ میں رہے",2],
["Prophet Yusuf (AS)","حضرت یوسف علیہ السلام","his brothers threw him into a well, and he could interpret dreams","بھائیوں نے انہیں کنویں میں ڈالا اور وہ خوابوں کی تعبیر بتاتے تھے",3],
["Prophet Sulaiman (AS)","حضرت سلیمان علیہ السلام","he understood the speech of ants and birds","وہ چیونٹیوں اور پرندوں کی بولی سمجھتے تھے",3],
["Prophet Dawud (AS)","حضرت داؤد علیہ السلام","iron became soft in his hands","لوہا ان کے ہاتھ میں نرم ہو جاتا تھا",4],
["Prophet Ayyub (AS)","حضرت ایوب علیہ السلام","he is famous for great patience during illness","وہ بیماری میں بے مثال صبر کے لیے مشہور ہیں",3],
["Prophet Salih (AS)","حضرت صالح علیہ السلام","a she-camel was sent to his people as a sign","ان کی قوم کے لیے ایک اونٹنی نشانی کے طور پر بھیجی گئی",4],
["Prophet Adam (AS)","حضرت آدم علیہ السلام","he was the first human and the first prophet","وہ پہلے انسان اور پہلے نبی تھے",1],
["Prophet Ismail (AS)","حضرت اسماعیل علیہ السلام","the well of Zamzam sprang up near him when he was a baby","بچپن میں ان کے قریب زمزم کا چشمہ پھوٹا",3],
["Prophet Zakariya (AS)","حضرت زکریا علیہ السلام","he was given a son, Yahya, in old age","بڑھاپے میں انہیں بیٹا یحییٰ عطا ہوا",5],
["Prophet Hud (AS)","حضرت ہود علیہ السلام","he was sent to the people of Aad","وہ قوم عاد کی طرف بھیجے گئے",5],
["Prophet Shuaib (AS)","حضرت شعیب علیہ السلام","he was sent to the people of Madyan, who cheated in weights","وہ اہل مدین کی طرف بھیجے گئے جو ناپ تول میں کمی کرتے تھے",5]
],
/* [book EN, book UR, prophet EN, prophet UR] */
books:[["Tawrat","تورات","Prophet Musa (AS)","حضرت موسیٰ علیہ السلام"],["Zabur","زبور","Prophet Dawud (AS)","حضرت داؤد علیہ السلام"],["Injeel","انجیل","Prophet Isa (AS)","حضرت عیسیٰ علیہ السلام"],["The Quran","قرآن مجید","Prophet Muhammad ﷺ","حضرت محمد ﷺ"]],

/* [number, name EN, name UR] */
surahs:[[1,"Al-Fatiha","الفاتحہ"],[2,"Al-Baqarah","البقرہ"],[3,"Aal-e-Imran","آل عمران"],[4,"An-Nisa","النساء"],[5,"Al-Ma'idah","المائدہ"],[6,"Al-An'am","الانعام"],[7,"Al-A'raf","الاعراف"],[8,"Al-Anfal","الانفال"],[9,"At-Tawbah","التوبہ"],[10,"Yunus","یونس"],[11,"Hud","ہود"],[12,"Yusuf","یوسف"],[18,"Al-Kahf","الکہف"],[36,"Ya-Sin","یٰس"],[55,"Ar-Rahman","الرحمٰن"],[56,"Al-Waqi'ah","الواقعہ"],[67,"Al-Mulk","الملک"],[68,"Al-Qalam","القلم"],[69,"Al-Haqqah","الحاقہ"],[70,"Al-Ma'arij","المعارج"],[71,"Nuh","نوح"],[72,"Al-Jinn","الجن"],[73,"Al-Muzzammil","المزمل"],[74,"Al-Muddaththir","المدثر"],[75,"Al-Qiyamah","القیامہ"],[76,"Al-Insan","الانسان"],[77,"Al-Mursalat","المرسلات"],[78,"An-Naba","النبا"],[79,"An-Nazi'at","النازعات"],[80,"Abasa","عبس"],[81,"At-Takwir","التکویر"],[82,"Al-Infitar","الانفطار"],[83,"Al-Mutaffifin","المطففین"],[84,"Al-Inshiqaq","الانشقاق"],[85,"Al-Buruj","البروج"],[86,"At-Tariq","الطارق"],[87,"Al-A'la","الاعلیٰ"],[88,"Al-Ghashiyah","الغاشیہ"],[89,"Al-Fajr","الفجر"],[90,"Al-Balad","البلد"],[91,"Ash-Shams","الشمس"],[92,"Al-Layl","اللیل"],[93,"Ad-Duha","الضحیٰ"],[94,"Ash-Sharh","الشرح"],[95,"At-Tin","التین"],[96,"Al-Alaq","العلق"],[97,"Al-Qadr","القدر"],[98,"Al-Bayyinah","البینہ"],[99,"Az-Zalzalah","الزلزال"],[100,"Al-Adiyat","العادیات"],[101,"Al-Qari'ah","القارعہ"],[102,"At-Takathur","التکاثر"],[103,"Al-Asr","العصر"],[104,"Al-Humazah","الہمزہ"],[105,"Al-Fil","الفیل"],[106,"Quraysh","قریش"],[107,"Al-Ma'un","الماعون"],[108,"Al-Kawthar","الکوثر"],[109,"Al-Kafirun","الکافرون"],[110,"An-Nasr","النصر"],[111,"Al-Masad","المسد"],[112,"Al-Ikhlas","الاخلاص"],[113,"Al-Falaq","الفلق"],[114,"An-Nas","الناس"]],

/* sports: key -> [EN, UR] */
sports:{cricket:["Cricket","کرکٹ"],football:["Football","فٹ بال"],hockey:["Hockey","ہاکی"],basketball:["Basketball","باسکٹ بال"],tennis:["Tennis","ٹینس"],chess:["Chess","شطرنج"],baseball:["Baseball","بیس بال"],rugby:["Rugby","رگبی"],golf:["Golf","گالف"],volleyball:["Volleyball","والی بال"],swimming:["Swimming","تیراکی"],athletics:["Athletics","ایتھلیٹکس"],kabaddi:["Kabaddi","کبڈی"],boxing:["Boxing","باکسنگ"],f1:["Formula 1","فارمولا ون"],badminton:["Badminton","بیڈمنٹن"],amfootball:["American football","امریکن فٹ بال"],squash:["Squash","اسکواش"],gymnastics:["Gymnastics","جمناسٹکس"]},
/* [sport key, players per side, level] */
teamSizes:[["football",11,1],["cricket",11,1],["hockey",11,2],["basketball",5,3],["volleyball",6,3],["rugby",15,5],["baseball",9,5],["kabaddi",7,4],["polo",4,6]],
polo:["Polo","پولو"],
/* [term EN, term UR, sport key, level] */
terms:[["Googly","گگلی","cricket",3],["Yorker","یارکر","cricket",3],["LBW (leg before wicket)","ایل بی ڈبلیو","cricket",2],["Maiden over","میڈن اوور","cricket",4],["Duck (out for zero)","ڈک (صفر پر آؤٹ)","cricket",3],["Slam dunk","سلیم ڈنک","basketball",3],["Free throw","فری تھرو","basketball",4],["Checkmate","شہ مات","chess",2],["Stalemate","اسٹیل میٹ","chess",5],["Love (a score of zero)","لَو (صفر اسکور)","tennis",4],["Home run","ہوم رن","baseball",4],["Touchdown","ٹچ ڈاؤن","amfootball",4],["Try","ٹرائی","rugby",5],["Penalty corner","پنالٹی کارنر","hockey",3],["Drag flick","ڈریگ فلک","hockey",5],["Corner kick","کارنر کک","football",2],["Bicycle kick","بائیسکل کک","football",3],["Hole in one","ہول اِن ون","golf",4],["Bogey","بوگی","golf",6],["Spike","اسپائیک","volleyball",5],["Butterfly stroke","بٹر فلائی اسٹروک","swimming",4],["Pole vault","پول والٹ","athletics",4],["Raid","ریڈ","kabaddi",5],["Uppercut","اپر کٹ","boxing",4],["Pit stop","پٹ اسٹاپ","f1",4],["Shuttlecock","شٹل کاک","badminton",2]],
/* [athlete EN, athlete UR, sport key, level] */
athletes:[["Babar Azam","بابر اعظم","cricket",1],["Cristiano Ronaldo","کرسٹیانو رونالڈو","football",1],["Lionel Messi","لیونل میسی","football",1],["Shaheen Shah Afridi","شاہین شاہ آفریدی","cricket",1],["Mohammad Rizwan","محمد رضوان","cricket",1],["Shahid Afridi","شاہد آفریدی","cricket",2],["Virat Kohli","ویرات کوہلی","cricket",2],["Jahangir Khan","جہانگیر خان","squash",3],["Jansher Khan","جان شیر خان","squash",4],["Arshad Nadeem","ارشد ندیم","athletics",2],["Wasim Akram","وسیم اکرم","cricket",2],["Usain Bolt","یوسین بولٹ","athletics",2],["Muhammad Ali","محمد علی","boxing",3],["Roger Federer","راجر فیڈرر","tennis",3],["Serena Williams","سرینا ولیمز","tennis",3],["Michael Phelps","مائیکل فیلپس","swimming",3],["Sachin Tendulkar","سچن ٹنڈولکر","cricket",2],["Neymar","نیمار","football",2],["Kylian Mbappé","کیلین ایمباپے","football",2],["LeBron James","لیبرون جیمز","basketball",3],["Michael Jordan","مائیکل جارڈن","basketball",3],["Magnus Carlsen","میگنس کارلسن","chess",4],["Tiger Woods","ٹائیگر ووڈز","golf",4],["Mohamed Salah","محمد صلاح","football",2],["Novak Djokovic","نوواک جوکووچ","tennis",3],["Rafael Nadal","رافیل نڈال","tennis",3],["Lewis Hamilton","لوئس ہیملٹن","f1",3],["Max Verstappen","میکس ورسٹاپن","f1",4],["Sohail Abbas","سہیل عباس","hockey",4],["Samiullah Khan","سمیع اللہ خان","hockey",5],["Aisam-ul-Haq Qureshi","اعصام الحق قریشی","tennis",4],["Shoaib Akhtar","شعیب اختر","cricket",2],["Erling Haaland","ارلنگ ہالینڈ","football",3],["Simone Biles","سیمون بائلز","gymnastics",4],["Lin Dan","لن ڈان","badminton",6],["P. V. Sindhu","پی وی سندھو","badminton",6]],
teams:{ar:["Argentina","ارجنٹائن"],fr:["France","فرانس"],de:["Germany","جرمنی"],es:["Spain","اسپین"],it:["Italy","اٹلی"],br:["Brazil","برازیل"],uy:["Uruguay","یوراگوئے"],en:["England","انگلینڈ"],nl:["Netherlands","نیدرلینڈز"],au:["Australia","آسٹریلیا"],in:["India","بھارت"],pk:["Pakistan","پاکستان"],lk:["Sri Lanka","سری لنکا"],wi:["West Indies","ویسٹ انڈیز"],nz:["New Zealand","نیوزی لینڈ"],za:["South Africa","جنوبی افریقہ"]},
/* [competition EN, competition UR, [[year, winner, level]...], distractor pool] */
cups:[
["FIFA World Cup","فیفا ورلڈ کپ",[[2022,"ar",2],[2018,"fr",3],[2014,"de",3],[2010,"es",4],[2006,"it",4],[2002,"br",5],[1998,"fr",6]],["ar","fr","de","es","it","br","en","nl","uy"]],
["ICC Cricket World Cup (ODI)","آئی سی سی کرکٹ ورلڈ کپ (ون ڈے)",[[2023,"au",2],[2019,"en",3],[2015,"au",4],[2011,"in",3],[2007,"au",5],[1996,"lk",4],[1992,"pk",1],[1983,"in",5],[1975,"wi",6]],["au","en","in","lk","pk","wi","nz","za"]],
["ICC T20 World Cup","آئی سی سی ٹی ٹوئنٹی ورلڈ کپ",[[2024,"in",2],[2022,"en",3],[2021,"au",3],[2016,"wi",4],[2014,"lk",4],[2012,"wi",5],[2010,"en",5],[2009,"pk",2],[2007,"in",4]],["au","en","in","lk","pk","wi","nz","za"]]
],
/* [year, city EN, city UR, level] */
olympics:[[2024,"Paris","پیرس",2],[2020,"Tokyo","ٹوکیو",3],[2016,"Rio de Janeiro","ریو ڈی جنیرو",3],[2012,"London","لندن",3],[2008,"Beijing","بیجنگ",4],[2004,"Athens","ایتھنز",5],[2000,"Sydney","سڈنی",5],[1996,"Atlanta","اٹلانٹا",6],[2028,"Los Angeles","لاس اینجلس",4]],

/* Cartoons: [character EN, character UR, show EN, show UR, clue EN, clue UR, level] — described in words only */
toons:[
["Doraemon","ڈورے مون","Doraemon","ڈورے مون","a blue robot cat from the future with a magic pocket full of gadgets","مستقبل سے آئی نیلی روبوٹ بلی جس کی جادوئی جیب آلات سے بھری ہے",1],
["Nobita","نوبیتا","Doraemon","ڈورے مون","a lazy boy with round glasses who always asks a robot cat for help","گول عینک والا سست لڑکا جو ہر وقت روبوٹ بلی سے مدد مانگتا ہے",2],
["Tom","ٹام","Tom and Jerry","ٹام اینڈ جیری","a grey-blue cat who is always chasing a clever little mouse","سرمئی نیلی بلی جو ہمیشہ ایک چالاک چوہے کے پیچھے بھاگتی ہے",1],
["Jerry","جیری","Tom and Jerry","ٹام اینڈ جیری","a small brown mouse who always outsmarts a cat","ننھا بھورا چوہا جو ہمیشہ بلی کو چکمہ دے دیتا ہے",1],
["SpongeBob","اسپنج باب","SpongeBob SquarePants","اسپنج باب اسکوائر پینٹس","a yellow sea sponge who lives in a pineapple under the sea and flips burgers","پیلا سمندری اسفنج جو سمندر کے نیچے انناس میں رہتا ہے اور برگر بناتا ہے",1],
["Patrick Star","پیٹرک اسٹار","SpongeBob SquarePants","اسپنج باب اسکوائر پینٹس","a pink starfish who is best friends with a yellow sea sponge","گلابی اسٹار فش جو پیلے اسفنج کا پکا دوست ہے",2],
["Shin-chan","شن چن","Crayon Shin-chan","کرےیون شن چن","a cheeky five-year-old boy from Japan with very thick eyebrows","جاپان کا پانچ سالہ شرارتی لڑکا جس کی بھنویں بہت گھنی ہیں",2],
["Pikachu","پکاچو","Pokémon","پوکے مون","a yellow electric mouse with red cheeks and a lightning-shaped tail","سرخ گالوں اور بجلی جیسی دم والا پیلا برقی چوہا",1],
["Ash Ketchum","ایش کیچم","Pokémon","پوکے مون","a young trainer who travels with a yellow electric mouse","ایک کم عمر ٹرینر جو پیلے برقی چوہے کے ساتھ سفر کرتا ہے",3],
["Peppa Pig","پیپا پگ","Peppa Pig","پیپا پگ","a little pink pig who loves jumping in muddy puddles","ننھی گلابی سورنی جسے کیچڑ کے گڑھوں میں کودنا پسند ہے",1],
["Ben Tennyson","بین ٹینیسن","Ben 10","بین ٹین","a boy whose wrist watch lets him turn into different aliens","ایک لڑکا جس کی کلائی کی گھڑی اسے مختلف خلائی مخلوق میں بدل دیتی ہے",2],
["Popeye","پوپائے","Popeye the Sailor","پوپائے دی سیلر","a sailor who becomes super strong after eating spinach","ایک ملاح جو پالک کھا کر بہت طاقتور ہو جاتا ہے",3],
["Simba","سمبا","The Lion King","دی لائن کنگ","a lion cub who grows up to become king of the Pride Lands","شیر کا بچہ جو بڑا ہو کر پرائیڈ لینڈز کا بادشاہ بنتا ہے",2],
["Elsa","ایلسا","Frozen","فروزن","a queen with magical ice powers","برف کی جادوئی طاقت رکھنے والی ملکہ",1],
["Olaf","اولاف","Frozen","فروزن","a friendly snowman who loves warm hugs","دوستانہ برفانی پتلا جسے گرم جپھیاں پسند ہیں",1],
["Shrek","شریک","Shrek","شریک","a big green ogre who lives in a swamp","دلدل میں رہنے والا بڑا سبز دیو",2],
["Woody","ووڈی","Toy Story","ٹوائے اسٹوری","a cowboy toy who leads the toys in Andy's room","کاؤ بوائے کھلونا جو اینڈی کے کمرے کے کھلونوں کا سردار ہے",2],
["Buzz Lightyear","بز لائٹ ایئر","Toy Story","ٹوائے اسٹوری","a space-ranger toy who says 'To infinity and beyond!'","خلائی رینجر کھلونا جو کہتا ہے 'لامحدود اور اس سے آگے!'",2],
["Nemo","نیمو","Finding Nemo","فائنڈنگ نیمو","a little orange-and-white clownfish with one small fin","ایک چھوٹے پر والی ننھی نارنجی اور سفید کلاؤن فش",1],
["Dory","ڈوری","Finding Nemo","فائنڈنگ نیمو","a blue fish who keeps forgetting things","نیلی مچھلی جو باتیں بار بار بھول جاتی ہے",2],
["Winnie the Pooh","وِنی دی پوہ","Winnie the Pooh","وِنی دی پوہ","a friendly yellow bear who loves honey","دوستانہ پیلا ریچھ جسے شہد بہت پسند ہے",1],
["Garfield","گارفیلڈ","Garfield","گارفیلڈ","a lazy orange cat who loves lasagna and hates Mondays","سست نارنجی بلا جسے لزانیا پسند اور پیر کا دن ناپسند ہے",3],
["Snoopy","اسنوپی","Peanuts","پینٹس","a white beagle who sleeps on top of his doghouse","سفید بیگل کتا جو اپنے گھر کی چھت پر سوتا ہے",4],
["Mickey Mouse","مکی ماؤس","Mickey Mouse & Friends","مکی ماؤس اینڈ فرینڈز","a mouse with big round ears, red shorts and white gloves","بڑے گول کانوں، سرخ نیکر اور سفید دستانوں والا چوہا",1],
["Donald Duck","ڈونلڈ ڈک","Mickey Mouse & Friends","مکی ماؤس اینڈ فرینڈز","a duck in a sailor shirt who loses his temper quickly","ملاح کی قمیض والی بطخ جسے جلدی غصہ آ جاتا ہے",2],
["Bugs Bunny","بگز بنی","Looney Tunes","لونی ٹیونز","a grey rabbit who munches a carrot and asks 'What's up, Doc?'","سرمئی خرگوش جو گاجر کھاتے ہوئے پوچھتا ہے 'واٹس اپ، ڈاک؟'",2],
["Road Runner","روڈ رنر","Looney Tunes","لونی ٹیونز","a super-fast bird who says 'Meep meep!' and always escapes a coyote","بہت تیز پرندہ جو 'میپ میپ' کہہ کر ہمیشہ بھیڑیے سے بچ نکلتا ہے",3],
["Tweety","ٹویٹی","Looney Tunes","لونی ٹیونز","a small yellow canary who is chased by a cat called Sylvester","ننھی پیلی چڑیا جس کے پیچھے سلویسٹر نامی بلا پڑا رہتا ہے",3],
["Scooby-Doo","اسکوبی ڈو","Scooby-Doo","اسکوبی ڈو","a Great Dane dog who solves mysteries with his friend Shaggy","گریٹ ڈین کتا جو اپنے دوست شیگی کے ساتھ معمے حل کرتا ہے",2],
["Minions","منینز","Despicable Me","ڈیسپیکبل می","small yellow creatures with goggles who love bananas","چشمے پہنے ننھی پیلی مخلوق جنہیں کیلے بہت پسند ہیں",1],
["Gru","گرو","Despicable Me","ڈیسپیکبل می","a bald villain with a long scarf who adopts three girls","لمبے مفلر والا گنجا ولن جو تین بچیوں کو گود لیتا ہے",3],
["Masha","ماشا","Masha and the Bear","ماشا اینڈ دی بیئر","a mischievous little girl who lives next to a big, kind bear","شرارتی ننھی لڑکی جو ایک بڑے مہربان ریچھ کے پاس رہتی ہے",1],
["Dora","ڈورا","Dora the Explorer","ڈورا دی ایکسپلورر","a girl with a backpack and a map who explores with her monkey Boots","بستے اور نقشے والی لڑکی جو اپنے بندر بوٹس کے ساتھ مہمات پر جاتی ہے",2],
["Oggy","اوگی","Oggy and the Cockroaches","اوگی اینڈ دی کاکروچز","a blue cat who is always troubled by three naughty cockroaches","نیلی بلی جسے تین شرارتی لال بیگ ہمیشہ تنگ کرتے ہیں",2],
["Chhota Bheem","چھوٹا بھیم","Chhota Bheem","چھوٹا بھیم","a strong boy from Dholakpur who loves laddoos","ڈھولک پور کا طاقتور لڑکا جسے لڈو بہت پسند ہیں",2],
["Tintin","ٹن ٹن","The Adventures of Tintin","دی ایڈونچرز آف ٹن ٹن","a young reporter with a quiff who travels with his white dog Snowy","ماتھے پر اٹھے بالوں والا نوجوان رپورٹر جو اپنے سفید کتے اسنوئی کے ساتھ سفر کرتا ہے",4],
["Naruto","ناروٹو","Naruto","ناروٹو","a ninja in an orange outfit who dreams of becoming Hokage","نارنجی لباس والا ننجا جو ہوکاگے بننے کا خواب دیکھتا ہے",4],
["Goku","گوکو","Dragon Ball","ڈریگن بال","a Saiyan warrior with spiky hair who loves fighting strong opponents","نوکیلے بالوں والا سائیان جنگجو جسے طاقتور حریفوں سے لڑنا پسند ہے",4],
["Sonic","سونک","Sonic the Hedgehog","سونک دی ہیج ہاگ","a blue hedgehog who runs faster than sound","نیلا خارپشت جو آواز سے بھی تیز دوڑتا ہے",3],
["Mario","ماریو","Super Mario","سپر ماریو","a plumber with a red cap and a moustache who rescues Princess Peach","سرخ ٹوپی اور مونچھوں والا پلمبر جو شہزادی پیچ کو بچاتا ہے",2],
["Po","پو","Kung Fu Panda","کنگ فو پانڈا","a clumsy panda who becomes the Dragon Warrior","اناڑی پانڈا جو ڈریگن واریئر بن جاتا ہے",2],
["Lightning McQueen","لائٹننگ میک کوئین","Cars","کارز","a red race car with the number 95","نمبر 95 والی سرخ ریس کار",2],
["Moana","موانا","Moana","موانا","a girl from a Pacific island who sails the ocean with the demigod Maui","بحرالکاہل کے جزیرے کی لڑکی جو نیم دیوتا ماؤئی کے ساتھ سمندر کا سفر کرتی ہے",3],
["Sylvester","سلویسٹر","Looney Tunes","لونی ٹیونز","a black-and-white cat who keeps trying to catch Tweety","کالا اور سفید بلا جو ٹویٹی کو پکڑنے کی کوشش کرتا رہتا ہے",4],
["WALL-E","وال ای","WALL-E","وال ای","a small robot left on Earth to clean up the rubbish","ننھا روبوٹ جو زمین پر کچرا صاف کرنے کے لیے رہ گیا",4],
["Remy","ریمی","Ratatouille","ریٹاٹوئی","a rat in Paris who dreams of becoming a chef","پیرس کا چوہا جو شیف بننے کا خواب دیکھتا ہے",4],
["Baloo","بالو","The Jungle Book","دی جنگل بک","a fun-loving bear who sings about the bare necessities","مزے کرنے والا ریچھ جو زندگی کی سادہ ضرورتوں کا گیت گاتا ہے",3],
["Mowgli","موگلی","The Jungle Book","دی جنگل بک","a boy raised by wolves in the jungle","جنگل میں بھیڑیوں کا پالا ہوا لڑکا",2],
["Aladdin","علاء الدین","Aladdin","علاء الدین","a young man with a magic lamp and a blue genie","جادوئی چراغ اور نیلے جن والا نوجوان",2],
["Pink Panther","پنک پینتھر","The Pink Panther","دی پنک پینتھر","a tall, cool pink cat who never speaks","لمبا، پرسکون گلابی بلا جو کبھی نہیں بولتا",4]
],

days:[["Monday","پیر"],["Tuesday","منگل"],["Wednesday","بدھ"],["Thursday","جمعرات"],["Friday","جمعہ"],["Saturday","ہفتہ"],["Sunday","اتوار"]]
};

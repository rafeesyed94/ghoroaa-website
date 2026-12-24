(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const tr = (en, bn) => ({ en, bn });
  let age = "young", language = "en", filter = "all", storyKey = "yusuf";
  let challenge = 0, answered = false, review = 0, reviewDone = false, order = [], pillarOrder = [], selected = null;
  const matched = new Set();

  const lessons = {
    allah: ["Who is Allah?","আল্লাহ কে?","A belief","একটি বিশ্বাস",
      ["Muslims believe there is one God. Allah is the Arabic word many Muslims use for God.","Muslims believe in one God, called Allah in Arabic. Arabic-speaking Christians also use this word.","Tawhid is the Islamic belief that God is one. Allah is the Arabic word for God, also used by Arabic-speaking Christians."],
      ["মুসলিমরা এক ঈশ্বরে বিশ্বাস করেন। আল্লাহ হলো ঈশ্বরের আরবি শব্দ।","মুসলিমরা এক ঈশ্বরে বিশ্বাস করেন, যাঁকে আরবিতে আল্লাহ বলা হয়। আরবিভাষী খ্রিস্টানরাও এই শব্দ ব্যবহার করেন।","তাওহিদ হলো আল্লাহর একত্বে ইসলামী বিশ্বাস। আরবিভাষী খ্রিস্টানরাও আল্লাহ শব্দটি ব্যবহার করেন।"],
      "Muslims believe God made the world and cares for all people. They may thank God, ask for help, and try to live with honesty and care.",
      "মুসলিমরা বিশ্বাস করেন আল্লাহ পৃথিবী সৃষ্টি করেছেন এবং সব মানুষের যত্ন করেন। তাঁরা আল্লাহকে ধন্যবাদ দেন, সাহায্য চান, আর সততা ও মমতা নিয়ে চলেন।",
      "Surah Al-Ikhlas is a short Qur’an chapter about God's oneness. Many Muslims avoid making pictures of God.",
      "সূরা আল-ইখলাস আল্লাহর একত্ব নিয়ে ছোট একটি সূরা। অনেক মুসলিম ছবিতে আল্লাহকে দেখানো থেকে বিরত থাকেন।",
      "Ask a family member to name one thing they feel grateful for. You can keep your own answer private.",
      "পরিবারের কাউকে একটি কৃতজ্ঞতার কথা বলতে বলো। নিজের উত্তর মনে মনে রাখতে পারো।","https://quran.com/112","সূরা আল-ইখলাস (কুরআন ১১২)"],
    quran: ["The Qur’an","কুরআন","A sacred book","পবিত্র গ্রন্থ",
      ["Muslims read and listen to the Qur’an. They believe it is a message from God.","Muslims believe the Qur’an was revealed to Prophet Muhammad in Arabic. It has 114 chapters called surahs.","Muslims regard the Qur’an as God's revelation to Prophet Muhammad in Arabic. Translations explain meanings, but are not the Arabic text."],
      ["মুসলিমরা কুরআন পড়েন ও শোনেন। তাঁরা বিশ্বাস করেন এটি আল্লাহর বাণী।","মুসলিমরা বিশ্বাস করেন কুরআন নবী মুহাম্মদের কাছে আরবিতে নাজিল হয়েছিল। এতে ১১৪টি সূরা আছে।","মুসলিমরা কুরআনকে নবী মুহাম্মদের কাছে আরবিতে নাজিল হওয়া আল্লাহর বাণী মনে করেন। অনুবাদ অর্থ জানায়, আরবি মূল পাঠ নয়।"],
      "Muslims recite, listen to, and study the Qur’an. It begins with Al-Fatihah, a chapter many Muslims recite in prayer.",
      "মুসলিমরা কুরআন তিলাওয়াত, শোনা ও অধ্যয়ন করেন। এর শুরু সূরা আল-ফাতিহা দিয়ে, যা অনেকে নামাজে পড়েন।",
      "The Qur’an has 114 surahs. Muslim traditions distinguish its Arabic text from translations of its meanings.",
      "কুরআনে ১১৪টি সূরা আছে। মুসলিম ঐতিহ্যে আরবি কুরআন ও তার অর্থের অনুবাদ আলাদা করে দেখা হয়।",
      "Read a short passage with a trusted grown-up. Ask what guidance or question you notice.",
      "বিশ্বস্ত বড় কারও সঙ্গে ছোট একটি অংশ পড়ো। কী শিক্ষা বা প্রশ্ন চোখে পড়ে জিজ্ঞেস করো।","https://quran.com/1","আল-ফাতিহা, সূচনাকারী সূরা"],
    prophets: ["Prophets and stories","নবী ও তাঁদের গল্প","People in Islam","ইসলামে গুরুত্বপূর্ণ মানুষ",
      ["Muslims respect many prophets. Muslims honour Jesus and Mary too.","Muslims honour prophets including Ibrahim, Musa, and Isa. Isa is the Arabic name for Jesus.","Islam honours prophets including Ibrahim (Abraham), Musa (Moses), and Isa (Jesus), and honours Maryam (Mary). Beliefs about Jesus differ between Muslims and Christians."],
      ["মুসলিমরা অনেক নবীকে সম্মান করেন। তাঁরা ঈসা ও মরিয়মকেও সম্মান করেন।","মুসলিমরা ইবরাহিম, মুসা ও ঈসাসহ নবীদের সম্মান করেন। ঈসা যিশুর আরবি নাম।","ইসলাম ইবরাহিম, মুসা ও ঈসাসহ নবীদের এবং মরিয়মকে সম্মান করে। ঈসা/যিশু সম্পর্কে মুসলিম ও খ্রিস্টানদের বিশ্বাস আলাদা।"],
      "Muslims believe God sent prophets to guide people. The Qur’an tells stories about Musa, Yusuf, Maryam, and Isa.",
      "মুসলিমরা বিশ্বাস করেন আল্লাহ মানুষকে পথ দেখাতে নবী পাঠিয়েছেন। কুরআনে মুসা, ইউসুফ, মরিয়ম ও ঈসার গল্প আছে।",
      "The Qur’an shares some people and stories with Jewish and Christian traditions, while teaching distinct beliefs.",
      "কুরআনে ইহুদি ও খ্রিস্টান ঐতিহ্যের কিছু পরিচিত মানুষ ও গল্প আছে, তবে ইসলামী শিক্ষা স্বতন্ত্র।",
      "Choose a story. What did someone do when things were hard? Asking a safe adult for help can be brave too.",
      "একটি গল্প বেছে নাও। কঠিন সময়ে কেউ কী করেছিলেন? নিরাপদ বড় কারও সাহায্য চাওয়াও সাহসী কাজ।","https://quran.com/19","সূরা মরিয়ম (কুরআন ১৯)"],
    pillars: ["Five important practices","পাঁচটি গুরুত্বপূর্ণ আমল","The Five Pillars","ইসলামের পাঁচ স্তম্ভ",
      ["Five Pillars are five important parts of Muslim life. Tap to meet them.","The Five Pillars are key acts of worship and commitment in Islam.","The Five Pillars are Shahadah, Salah, Zakat, Sawm, and Hajj. Practice depends on ability and circumstance."],
      ["ইসলামের পাঁচ স্তম্ভ মুসলিম জীবনের পাঁচটি গুরুত্বপূর্ণ অংশ। জানতে চাপ দাও।","ইসলামের পাঁচ স্তম্ভ হলো গুরুত্বপূর্ণ ইবাদত ও অঙ্গীকার।","পাঁচ স্তম্ভ হলো শাহাদাহ, সালাহ, যাকাত, সাওম ও হজ। পালন সামর্থ্য ও পরিস্থিতির ওপর নির্ভর করে।"],
      "They are Shahadah (faith), Salah (daily prayer), Zakat (required giving for eligible people), Sawm (Ramadan fasting), and Hajj (pilgrimage for those able).",
      "এগুলো হলো শাহাদাহ (বিশ্বাস), সালাহ (দৈনিক নামাজ), যাকাত (যোগ্য ব্যক্তির ফরজ দান), সাওম (রমজানের রোজা) ও হজ (সামর্থ্যবানদের তীর্থযাত্রা)।",
      "A hadith in Sahih al-Bukhari describes Islam as built on these five. Each practice has conditions; this list is an introduction.",
      "সহিহ বুখারির একটি হাদিসে ইসলামের এই পাঁচ ভিত্তির কথা আছে। প্রতিটি আমলের শর্ত আছে; এই তালিকাটি পরিচিতি।",
      "Match each name to its meaning in the game below. Learning about a practice does not mean a visitor must perform it.",
      "নিচের খেলায় নামের সঙ্গে অর্থ মেলাও। কোনো আমল শেখা মানেই সেটি করতে হবে না।","https://sunnah.com/bukhari:8","সহিহ আল-বুখারি ৮"],
    salah: ["Salah: daily prayer","সালাহ: দৈনিক নামাজ","A daily practice","দৈনিক আমল",
      ["Many Muslims pray five times each day. Prayer helps them pause and remember God.","Salah is the five daily prayers. A prayer includes recitation, standing, bowing, and prostration.","Salah is the five daily ritual prayers. Prayer units and some details differ by prayer and tradition."],
      ["অনেক মুসলিম দিনে পাঁচ ওয়াক্ত নামাজ পড়েন। নামাজে তাঁরা থেমে আল্লাহকে স্মরণ করেন।","সালাহ হলো পাঁচ ওয়াক্ত নামাজ। এতে তিলাওয়াত, দাঁড়ানো, রুকু ও সিজদা থাকে।","সালাহ হলো পাঁচ ওয়াক্ত ফরজ নামাজ। রাকাত ও কিছু নিয়ম নামাজ ও মাজহাবভেদে ভিন্ন।"],
      "Muslims pray from dawn to night and face the Ka‘bah in Makkah. One prayer unit has recitation, standing, bowing, and two prostrations.",
      "মুসলিমরা ভোর থেকে রাত পর্যন্ত নামাজ পড়েন এবং মক্কার কাবার দিকে মুখ করেন। এক রাকাতে তিলাওয়াত, দাঁড়ানো, রুকু ও দুটি সিজদা থাকে।",
      "The five prayer times are Fajr, Dhuhr, Asr, Maghrib, and Isha. Muslims pray at home, a mosque, or another clean place.",
      "পাঁচ ওয়াক্তের নাম ফজর, যোহর, আসর, মাগরিব ও এশা। মুসলিমরা বাড়ি, মসজিদ বা অন্য পরিষ্কার জায়গায় নামাজ পড়েন।",
      "Explore the steps. You are learning what Muslims do; you do not need to copy a prayer.",
      "ধাপগুলো দেখো। মুসলিমরা কী করেন তা শিখছ; নামাজের ভঙ্গি নকল করতে হবে না।","https://quran.com/2/238","কুরআন ২:২৩৮"],
    wudu: ["Wudu: getting ready for prayer","ওজু: নামাজের প্রস্তুতি","Getting ready","প্রস্তুতি",
      ["Many Muslims wash before Salah. This washing is called wudu.","Wudu is washing before Salah. Qur’an 5:6 names the face, arms, head, and feet.","Wudu is purification before Salah. Schools differ on some details and sequence."],
      ["অনেক মুসলিম সালাহর আগে ওজু করেন।","সালাহর আগে ওজু করা হয়। কুরআন ৫:৬-এ মুখ, হাত, মাথা ও পায়ের কথা আছে।","সালাহর আগে ওজু হলো পবিত্রতার পদ্ধতি। কিছু নিয়ম ও ক্রম মাজহাবভেদে ভিন্ন।"],
      "Qur’an 5:6 mentions washing the face and arms, wiping the head, and washing the feet. This activity uses those four actions.",
      "কুরআন ৫:৬-এ মুখ ও হাত ধোয়া, মাথা মাসেহ এবং পা ধোয়ার কথা আছে। এই খেলায় ওই চারটি কাজ ব্যবহার করা হয়েছে।",
      "A common full routine includes intention, hands, mouth and nose too. This game follows the verse's list, not every fiqh detail.",
      "প্রচলিত পূর্ণ ওজুতে নিয়ত, হাত, কুলি ও নাকে পানি দেওয়াও থাকে। এই খেলা আয়াতের তালিকা ধরে, পূর্ণ ফিকহি নিয়ম নয়।",
      "Put the four actions in the order listed in Qur’an 5:6. No water is needed.",
      "কুরআন ৫:৬-এ উল্লেখিত চারটি কাজের ক্রম সাজাও। পানি লাগবে না।","https://quran.com/5/6","কুরআন ৫:৬"],
    ramadan: ["Ramadan: more than a meal","রমজান: শুধু খাবার নয়","Ramadan","রমজান",
      ["Ramadan is a special month. Many Muslims fast, pray, share, and help.","Ramadan is the ninth month of the Islamic lunar calendar. Fasting is one part of a month of worship and care.","Ramadan is the ninth lunar month. Worship, Qur’an, generosity, community, and self-discipline are also important."],
      ["রমজান বিশেষ মাস। অনেক মুসলিম রোজা রাখেন, নামাজ পড়েন, ভাগ করে নেন ও সাহায্য করেন।","ইসলামী চান্দ্র বছরের নবম মাস রমজান। ইবাদত ও যত্নের মাসে রোজা একটি অংশ।","রমজান চান্দ্র বছরের নবম মাস। ইবাদত, কুরআন, দান, সমাজ ও আত্মসংযমও গুরুত্বপূর্ণ।"],
      "Many Muslims fast from dawn to sunset, pray, read Qur’an, give, and spend time with family or community.",
      "অনেক মুসলিম ভোর থেকে সূর্যাস্ত পর্যন্ত রোজা রাখেন, নামাজ পড়েন, কুরআন পড়েন, দান করেন এবং পরিবার বা সমাজের সঙ্গে থাকেন।",
      "The lunar calendar moves Ramadan through the seasons. Some communities also differ on the date the month begins.",
      "চান্দ্র ক্যালেন্ডারের কারণে রমজান বিভিন্ন ঋতুতে আসে। মাস শুরুর তারিখও সমাজভেদে আলাদা হতে পারে।",
      "Make a kindness plan: help someone, share something, or send a warm message.",
      "মমতার পরিকল্পনা করো: কাউকে সাহায্য করো, কিছু ভাগ করো বা সুন্দর বার্তা পাঠাও।","https://quran.com/2/183","রোজা সম্পর্কে (কুরআন ২:১৮৩)"],
    fasting: ["Who fasts?","কারা রোজা রাখেন?","Care and choice","যত্ন ও বিবেচনা",
      ["Little children do not need to fast. Health and kindness come first.","Children before puberty are not required to fast. People may be excused for health or other reasons.","Fasting obligations include exemptions and conditions. Advice should account for health, age, travel, and tradition."],
      ["ছোট শিশুদের রোজা রাখতে হয় না। স্বাস্থ্য ও মমতা আগে।","বয়ঃসন্ধির আগে শিশুদের রোজা ফরজ নয়। স্বাস্থ্য বা অন্য কারণেও ছাড় থাকতে পারে।","রোজার বিধানে ছাড় ও শর্ত আছে। স্বাস্থ্য, বয়স, সফর ও ঐতিহ্য বিবেচনা জরুরি।"],
      "Many Muslims avoid food and drink from dawn until sunset during a fast. Never pressure a child, sick person, or neighbour to fast.",
      "অনেক মুসলিম রোজায় ভোর থেকে সূর্যাস্ত পর্যন্ত খাওয়া ও পান করা থেকে বিরত থাকেন। শিশু, অসুস্থ মানুষ বা প্রতিবেশীকে রোজার চাপ দিও না।",
      "The Qur’an mentions allowances for illness and travel. People should follow safe, trusted guidance about their situation.",
      "কুরআনে অসুস্থতা ও সফরের জন্য ছাড়ের উল্লেখ আছে। নিজের পরিস্থিতি অনুযায়ী নিরাপদ ও বিশ্বস্ত পরামর্শ নেওয়া উচিত।",
      "If a friend is not eating, ask if they want company. Do not guess why or make them explain.",
      "বন্ধু না খেলে, সঙ্গ চাই কি না জিজ্ঞেস করো। কারণ অনুমান কোরো না বা ব্যাখ্যা দিতে চাপ দিও না।","https://quran.com/2/184","কুরআন ২:১৮৪"],
    dua: ["Dua: talking to God","দোয়া: আল্লাহর কাছে প্রার্থনা","Words we use","আমাদের ব্যবহৃত শব্দ",
      ["Dua is asking God for help or saying thank you. You can use your own words.","Dua is a personal prayer or request to God. Muslims can make dua in their own language.","Dua is personal supplication. It differs from Salah, the prescribed ritual prayer."],
      ["দোয়া হলো আল্লাহর কাছে সাহায্য চাওয়া বা ধন্যবাদ দেওয়া। নিজের ভাষায় বলা যায়।","দোয়া হলো আল্লাহর কাছে ব্যক্তিগত প্রার্থনা। মুসলিমরা নিজের ভাষায় দোয়া করতে পারেন।","দোয়া ব্যক্তিগত মুনাজাত। এটি নির্ধারিত ইবাদত সালাহ থেকে আলাদা।"],
      "A person may make dua to ask for help, say thanks, or wish good for someone.",
      "কেউ সাহায্য চাইতে, ধন্যবাদ জানাতে বা অন্যের মঙ্গল কামনা করতে দোয়া করতে পারেন।",
      "Salah has set parts; dua is a personal request or conversation with God and can be made at many times.",
      "সালাহর নির্দিষ্ট ধাপ আছে; দোয়া আল্লাহর কাছে ব্যক্তিগত আবেদন, যা বিভিন্ন সময়ে করা যায়।",
      "Think of one hope for yourself and one kind wish for someone else.",
      "নিজের জন্য একটি আশা আর অন্য কারও জন্য একটি মঙ্গলকামনা ভাবো।",null,null],
    halal: ["What does halal mean?","হালাল মানে কী?","Food and choices","খাবার ও পছন্দ",
      ["Halal means allowed in Islam. Food is one place you may hear the word.","Halal means permitted in Islam. It can describe food and other choices.","Halal means permitted under Islamic teaching. Interpretations and certification can differ."],
      ["হালাল মানে ইসলামে অনুমোদিত। খাবারের ক্ষেত্রে শব্দটি বেশি শোনা যায়।","হালাল মানে ইসলামে অনুমোদিত। খাবারসহ অন্য বিষয়েও শব্দটি ব্যবহার হয়।","ইসলামী শিক্ষায় অনুমোদিত বিষয়কে হালাল বলে। ব্যাখ্যা ও সনদ ভিন্ন হতে পারে।"],
      "Halal means permitted. Muslims may use it about food, money, or actions. It is not the name of one dish or culture.",
      "হালাল মানে অনুমোদিত। খাবার, অর্থ বা কাজের বিষয়ে শব্দটি ব্যবহার হয়। এটি কোনো খাবার বা এক সংস্কৃতির নাম নয়।",
      "Families may follow different guidance. Ask a person what they need instead of guessing.",
      "পরিবারে ভিন্ন নিয়ম মানা হতে পারে। অনুমান না করে ব্যক্তিকে জিজ্ঞেস করো তার কী দরকার।",
      "If you host someone, ask about food needs kindly and let them choose what to share.",
      "কাউকে আপ্যায়ন করলে বিনয়ের সঙ্গে খাবারের প্রয়োজন জিজ্ঞেস করো। কতটুকু বলবে, তিনি ঠিক করবেন।",null,null],
    giving: ["Zakat and sadaqah","যাকাত ও সদকা","Giving","দান",
      ["Muslims help people by giving. Some giving is required; some is a kind choice.","Zakat is required giving for eligible Muslims. Sadaqah is voluntary charity and kindness.","Zakat is obligatory for eligible Muslims who meet conditions. Sadaqah is voluntary charity and kindness."],
      ["দান করে মুসলিমরা মানুষকে সাহায্য করেন। কিছু দান ফরজ, কিছু স্বেচ্ছায় হয়।","যোগ্য মুসলিমের জন্য যাকাত ফরজ। সদকা স্বেচ্ছামূলক দান ও মমতা।","শর্ত পূরণকারী যোগ্য মুসলিমের জন্য যাকাত ফরজ। সদকা স্বেচ্ছামূলক দান ও মমতা।"],
      "Zakat is required giving for those who meet its conditions. Sadaqah is voluntary and can include money, time, help, or a kind word.",
      "শর্ত পূরণকারী মানুষের জন্য যাকাত ফরজ দান। সদকা স্বেচ্ছামূলক; অর্থ, সময়, সাহায্য বা ভালো কথা হতে পারে।",
      "Zakat has rules about wealth and who may receive it. Sadaqah is broader and does not replace every zakat duty.",
      "যাকাতের সম্পদ ও প্রাপক নিয়ে নিয়ম আছে। সদকা আরও বিস্তৃত এবং সব ক্ষেত্রে যাকাতের বদলি নয়।",
      "Name one way to give that does not use money: time, a skill, a kind word, or help.",
      "অর্থ ছাড়া দানের একটি উপায় বলো: সময়, দক্ষতা, ভালো কথা বা সাহায্য।","https://quran.com/2/177","দান ও ভালো কাজ (কুরআন ২:১৭৭)"],
    mosque: ["Inside a mosque","মসজিদে কী থাকে?","A place to gather","একসঙ্গে হওয়ার জায়গা",
      ["A mosque is a place where Muslims pray and meet. Every mosque can look different.","Mosques are places of worship and community. They do not all have domes or minarets.","A mosque is for Muslim worship and often learning and community life. Architecture and customs vary."],
      ["মসজিদে মুসলিমরা নামাজ পড়েন ও একত্র হন। সব মসজিদ এক রকম নয়।","মসজিদ ইবাদত ও সমাজের জায়গা। সব মসজিদে গম্বুজ বা মিনার থাকে না।","মসজিদ মুসলিমদের ইবাদতের জায়গা; সেখানে শিক্ষা ও সামাজিক কাজও হতে পারে।"],
      "A mosque may have a prayer hall and a mihrab showing the direction of Makkah. People may pray, learn, meet, or help neighbours.",
      "মসজিদে নামাজের জায়গা ও মক্কার দিক দেখানো মিহরাব থাকতে পারে। সেখানে মানুষ নামাজ পড়েন, শেখেন, মিলিত হন বা সাহায্য করেন।",
      "An imam often leads prayer. Some mosques have washing spaces, classrooms, or kitchens. A dome is not required.",
      "ইমাম সাধারণত নামাজে নেতৃত্ব দেন। কোনো মসজিদে ওজুর জায়গা, শ্রেণিকক্ষ বা রান্নাঘর থাকতে পারে। গম্বুজ বাধ্যতামূলক নয়।",
      "Before visiting, ask where guests may go and whether shoes should come off. You can observe without joining prayer.",
      "যাওয়ার আগে জিজ্ঞেস করো অতিথিরা কোথায় যেতে পারেন এবং জুতা খুলতে হবে কি না। নামাজে যোগ না দিয়েও দেখা যায়।","https://quran.com/22/40","ইবাদতের স্থান (কুরআন ২২:৪০)"],
    neighbours: ["Being a good neighbour","ভালো প্রতিবেশী হওয়া","Care in Islam","ইসলামে মমতা",
      ["Muslims are taught to be kind to neighbours. Neighbours can believe different things.","The Qur’an teaches kindness to neighbours and learning about different communities.","Qur’an 4:36 teaches care for neighbours; 49:13 frames human diversity as a way to know one another."],
      ["মুসলিমদের প্রতিবেশীর সঙ্গে ভালো ব্যবহার শেখানো হয়। প্রতিবেশীদের বিশ্বাস আলাদা হতে পারে।","কুরআনে প্রতিবেশীর প্রতি মমতা ও ভিন্ন সমাজকে জানার শিক্ষা আছে।","কুরআন ৪:৩৬-এ প্রতিবেশীর যত্নের কথা আছে; ৪৯:১৩-এ ভিন্ন জনগোষ্ঠীকে একে অন্যকে জানার সুযোগ বলা হয়েছে।"],
      "Islam teaches care for neighbours. People can look after one another even when they do not share a faith or agree about everything.",
      "ইসলাম প্রতিবেশীর যত্ন নিতে শেখায়। একই ধর্ম না মানলেও বা সব বিষয়ে একমত না হলেও মানুষ একে অন্যের খেয়াল রাখতে পারে।",
      "The Qur’an names nearby neighbours among those deserving good treatment. It also says people were made into communities so they may know one another.",
      "কুরআনে কাছের প্রতিবেশীদের সঙ্গে ভালো ব্যবহারের কথা বলা হয়েছে। মানুষকে বিভিন্ন জনগোষ্ঠীতে সৃষ্টি করা হয়েছে, যাতে তারা একে অন্যকে জানতে পারে।",
      "Ask if a neighbour would like to share a tradition. It is okay if they say no.",
      "প্রতিবেশী কোনো রীতি সম্পর্কে বলতে চাইবেন কি না জিজ্ঞেস করো। তিনি না বললেও ঠিক আছে.",null,null],
    eid: ["Eid al-Fitr","ঈদুল ফিতর","A celebration","উৎসব",
      ["Eid al-Fitr is a happy celebration after Ramadan. Families celebrate in different ways.","Eid al-Fitr marks Ramadan's end. Prayer, visiting, food, and giving can be part of the day.","Eid al-Fitr begins Shawwal, the month after Ramadan. Customs vary; many include prayer and charity."],
      ["রমজানের পর আনন্দের উৎসব ঈদুল ফিতর। পরিবারগুলো বিভিন্নভাবে ঈদ পালন করে।","ঈদুল ফিতরে রমজান শেষ হয়। নামাজ, দেখা করা, খাবার ও দান দিনের অংশ হতে পারে।","ঈদুল ফিতরের মাধ্যমে রমজানের পরের মাস শাওয়াল শুরু হয়। রীতি ভিন্ন; অনেকের ঈদে নামাজ ও দান থাকে।"],
      "Many Muslims pray, visit family, share food, give gifts, or help others. Every family can celebrate differently.",
      "অনেক মুসলিম নামাজ পড়েন, পরিবারকে দেখতে যান, খাবার ভাগ করেন, উপহার দেন বা সাহায্য করেন। প্রতিটি পরিবারের ঈদ আলাদা হতে পারে।",
      "Many communities give Zakat al-Fitr before Eid prayer. The date can follow local moon-sighting or calendar decisions.",
      "অনেক সমাজে ঈদের নামাজের আগে যাকাতুল ফিতর দেওয়া হয়। স্থানীয় চাঁদ দেখা বা ক্যালেন্ডার অনুযায়ী তারিখ হতে পারে।",
      "Practise saying “Eid Mubarak” (“Blessed Eid”). If a neighbour celebrates, ask if they would like a greeting.",
      "“ঈদ মোবারক” বলা অনুশীলন করো। প্রতিবেশী ঈদ করলে শুভেচ্ছা জানাতে চাও কি না জিজ্ঞেস করো।",null,null]
  };
  const cardIds = Object.keys(lessons);
  const sources = {
    allah:["https://quran.com/112","সূরা আল-ইখলাস (কুরআন ১১২)"], quran:["https://quran.com/1","আল-ফাতিহা, সূচনাকারী সূরা"],
    prophets:["https://quran.com/19","সূরা মরিয়ম (কুরআন ১৯)"], pillars:["https://sunnah.com/bukhari:8","সহিহ আল-বুখারি ৮"],
    salah:["https://quran.com/2/238","কুরআন ২:২৩৮"], wudu:["https://quran.com/5/6","কুরআন ৫:৬"],
    ramadan:["https://quran.com/2/183","রোজা সম্পর্কে (কুরআন ২:১৮৩)"], fasting:["https://quran.com/2/184","কুরআন ২:১৮৪"],
    giving:["https://quran.com/2/177","দান ও ভালো কাজ (কুরআন ২:১৭৭)"], mosque:["https://quran.com/22/40","ইবাদতের স্থান (কুরআন ২২:৪০)"],neighbours:["https://quran.com/4/36","কুরআন ৪:৩৬"]
  };

  const staticBn = new Map(Object.entries({
    "Skip to learning":"শেখা শুরু করুন","Back to Ghoroaa":"ঘরোয়ায় ফিরুন","A Ghoroaa neighbourhood project":"ঘরোয়ার পাড়ার উদ্যোগ",
    "Come curious. Leave knowing a little more. Explore Islam through everyday life, good questions, and small challenges you can try together.":"কৌতূহল নিয়ে এসো, নতুন কিছু জেনে যাও। দৈনন্দিন জীবন, ভালো প্রশ্ন আর ছোট কাজের মাধ্যমে ইসলামকে জানো।",
    "For Muslim and non-Muslim neighbours.":"মুসলিম ও অমুসলিম প্রতিবেশীদের জন্য।","Muslim families can build on what they know. New visitors can start with the basics. Everyone is welcome to learn at their own pace.":"মুসলিম পরিবার পরিচিত বিষয় আরও শিখতে পারে। নতুনরা শুরু থেকে শিখতে পারে। সবাই নিজের গতিতে শিখতে স্বাগত।","Pick a first stop ":"প্রথম জায়গাটি বেছে নাও ",
    "Choose how you'd like it explained:":"কীভাবে বুঝতে চাও, বেছে নাও:","Ages 5–7":"৫–৭ বছর","Ages 8–10":"৮–১০ বছর","Grown-ups":"বড়রা","More contrast":"আরও স্পষ্ট রং","Bigger text":"বড় অক্ষর",
    "Start anywhere":"যেকোনো জায়গা থেকে শুরু","Pick a street to explore":"শেখার জন্য একটি পাড়া বেছে নাও","All streets":"সব বিষয়","Beliefs":"বিশ্বাস","Practices":"আমল","Ramadan":"রমজান","Neighbours":"প্রতিবেশী",
    "Stories from the Qur'an":"কুরআনের গল্প","Meet a prophet or person in the story":"নবী বা গল্পের মানুষদের চেনো","Choose one story. Read it at your level, then talk about the choice or feeling you noticed.":"একটি গল্প বেছে নিয়ে নিজের বয়স অনুযায়ী পড়ো। তারপর গল্পের সিদ্ধান্ত বা অনুভূতি নিয়ে কথা বলো।",
    "Learn by trying":"করে করে শেখো","Three learning stations":"শেখার তিনটি স্টেশন","Move, match, and explore. These are learning activities, not a test of anyone's faith or practice.":"সরাও, মেলাও, খুঁজে দেখো। এগুলো শেখার কাজ, কারও বিশ্বাস বা আমলের পরীক্ষা নয়।",
    "Station 1":"স্টেশন ১","Put the wudu steps in order":"ওজুর ধাপ সাজাও","Mix them up":"এলোমেলো করো","Check my order":"আমার ক্রম দেখো","Station 2":"স্টেশন ২","Explore one prayer unit":"এক রাকাত নামাজ দেখো","Stand":"দাঁড়ানো","Bow":"রুকু","Rise":"সোজা হও","Prostrate":"সিজদা","Sujud again":"আবার সিজদা","Sit":"বসা","Station 3":"স্টেশন ৩","Match the Five Pillars":"পাঁচ স্তম্ভ মেলাও","Pillar words":"স্তম্ভের নাম","Meanings":"অর্থ","Start again":"আবার শুরু",
    "Play a little, remember a lot":"খেলতে খেলতে মনে রাখো","Neighbourhood choices":"পাড়ার পরিস্থিতি","A day can look different in every home":"প্রতিটি ঘরে দিনটি আলাদা হতে পারে","Walk through Ramadan":"রমজানের একটি দিন দেখো",
    "Before dawn":"ভোরের আগে","Daytime":"দিনের বেলা","Sunset":"সূর্যাস্ত","Evening":"সন্ধ্যা","A little before sunrise":"সূর্য ওঠার একটু আগে",
    "Same street, many stories":"এক পাড়া, অনেক গল্প","Meet your neighbours with care":"যত্ন নিয়ে প্রতিবেশীদের চেনো","A Muslim family":"একটি মুসলিম পরিবার","A Christian neighbour":"একজন খ্রিস্টান প্রতিবেশী","A Jewish neighbour":"একজন ইহুদি প্রতিবেশী","A Hindu neighbour":"একজন হিন্দু প্রতিবেশী","A Sikh neighbour":"একজন শিখ প্রতিবেশী","A neighbour with no religion":"ধর্মহীন একজন প্রতিবেশী",
    "Little words, big ideas":"ছোট শব্দ, বড় ভাবনা","Tap to remember":"চাপ দিয়ে মনে রাখো","Tap to reveal":"অর্থ দেখতে চাপ দাও","A quick check-in":"একটু মনে করে দেখি","What do you remember?":"কী মনে আছে?","Try another":"আরেকটি চেষ্টা","Good questions are welcome":"ভালো প্রশ্ন করতে পারো","Things people wonder":"মানুষ যা জানতে চায়",
    "For curious grown-ups":"কৌতূহলী বড়দের জন্য","Read the source, ask a teacher":"সূত্র পড়ো, শিক্ষককে জিজ্ঞেস করো",
    "This page is an introduction, not a religious ruling. It uses plain words for young visitors. Qur'an translations can differ, and Islamic practices can vary by school, community, and circumstance. For personal religious guidance, ask a trusted Muslim teacher or scholar.":"এই পাতাটি পরিচিতি, ধর্মীয় ফতোয়া নয়। ছোটদের জন্য সহজ ভাষা ব্যবহার করা হয়েছে। কুরআনের অনুবাদ ও আমল ভিন্ন হতে পারে। ব্যক্তিগত পরামর্শের জন্য বিশ্বস্ত মুসলিম শিক্ষক বা আলেমকে জিজ্ঞেস করুন।",
    "Pick a word, then pick its meaning. You can retry as often as you like.":"একটি শব্দ, তারপর তার অর্থ বেছে নাও। যতবার ইচ্ছে আবার চেষ্টা করো।",
    "Choose one pillar word first.":"আগে একটি স্তম্ভের নাম বেছে নাও।",
    "Made for neighbours:":"প্রতিবেশীদের জন্য তৈরি:",
    "Muslim children can deepen familiar ideas. Non-Muslim children can learn what Muslims believe and do. Adults are welcome to read along and keep asking thoughtful questions.":"মুসলিম শিশুরা পরিচিত বিষয় আরও ভালোভাবে শিখতে পারে। অমুসলিম শিশুরা মুসলিমদের বিশ্বাস ও আমল জানতে পারে। বড়রাও পড়ুন, ভালো প্রশ্ন করুন।",
    "Made with care for our Bangla Town neighbours.":"বাংলা টাউনের প্রতিবেশীদের জন্য যত্ন নিয়ে তৈরি।","Back to top ↑":"ওপরে ফিরুন ↑"
  }));
  for (const [en, bn] of Object.entries({
    "Ramadan ":"রমজান ", "Learning Street":"শেখার পাড়া",
    "Yusuf":"ইউসুফ","Musa":"মুসা","Maryam and Isa":"মরিয়ম ও ঈসা",
    "Good food brings neighbours to the table. Good questions help us get to know one another.":"ভালো খাবার প্রতিবেশীদের এক টেবিলে আনে। ভালো প্রশ্ন একে অন্যকে জানতে সাহায্য করে।",
    "These are real parts of Muslim life, not just Ramadan decorations. Open a card, try a challenge, and follow the links if you'd like to read more.":"এগুলো মুসলিম জীবনের বাস্তব বিষয়, শুধু রমজানের সাজ নয়। একটি কার্ড খোলো, কাজটি করো, আর চাইলে লিংক ধরে আরও পড়ো।",
    "A shared meal at a Ghoroaa table":"ঘরোয়ার টেবিলে একসঙ্গে খাবার",
    "Arrange four actions named in Qur'an 5:6. Communities teach the full washing routine with some different details.":"কুরআন ৫:৬-এ বলা চারটি কাজ সাজাও। পূর্ণ ওজুর কিছু নিয়ম সমাজভেদে আলাদা করে শেখানো হয়।",
    "Tap a part to learn what happens in one common rak'ah. Details can vary; people learn prayer from trusted teachers and their community.":"একটি ধাপে চাপ দিয়ে প্রচলিত এক রাকাতে কী হয় দেখো। কিছু নিয়ম ভিন্ন হতে পারে; বিশ্বস্ত শিক্ষক ও সমাজ থেকে নামাজ শেখা হয়।",
    "Source:":"সূত্র:","Explore:":"দেখো:","Open this lesson":"পাঠটি খোলো","Meet the Five Pillars":"পাঁচ স্তম্ভের সঙ্গে পরিচিত হও",
    "Read a real-life moment. Pick a caring response. There can be more than one thoughtful answer.":"বাস্তবের মতো একটি পরিস্থিতি পড়ো। যত্নশীল উত্তর বেছে নাও। একাধিক ভালো উত্তর হতে পারে।",
    "Tap a stop to see one way a fasting day may go. Not every Muslim fasts, and families may keep different routines.":"একটি সময়ে চাপ দিয়ে রোজার দিনের একটি রূপ দেখো। সব মুসলিম রোজা রাখেন না, আর পরিবারগুলোর রুটিন ভিন্ন হতে পারে।",
    "People are more than a label. One Muslim family may do things differently from another. The same is true in every faith and in families with no religion.":"মানুষকে শুধু পরিচয় দিয়ে বোঝা যায় না। এক মুসলিম পরিবারের রীতি অন্য পরিবারের মতো নাও হতে পারে। সব ধর্মের মানুষ ও ধর্মহীন পরিবারেও বৈচিত্র্য আছে।",
    "May pray, fast, celebrate Eid, or follow other practices in their own way. Ask what matters to them.":"নিজেদের মতো নামাজ, রোজা, ঈদ বা অন্য আমল করতে পারেন। তাঁদের কাছে কী গুরুত্বপূর্ণ, জিজ্ঞেস করো।",
    "May go to church or practise at home. Christian beliefs and traditions differ across communities.":"গির্জায় যেতে বা বাড়িতে উপাসনা করতে পারেন। খ্রিস্টান বিশ্বাস ও রীতি সমাজভেদে ভিন্ন।",
    "May celebrate Shabbat and Jewish holidays. Jewish people and communities are diverse.":"শাব্বাত ও ইহুদি উৎসব পালন করতে পারেন। ইহুদি মানুষ ও সমাজে বৈচিত্র্য রয়েছে।",
    "May worship in different ways or celebrate different festivals. Hindu traditions are many and varied.":"বিভিন্নভাবে উপাসনা বা উৎসব পালন করতে পারেন। হিন্দু ঐতিহ্য অনেক রকম।",
    "May visit a gurdwara and practise seva, or service. Sikh people have many backgrounds and stories.":"গুরদোয়ারায় যেতে ও সেবা করতে পারেন। শিখদের নানা পটভূমি ও গল্প রয়েছে।",
    "May have their own values and ways to find meaning. You can care for each other without sharing a faith.":"নিজস্ব মূল্যবোধ ও জীবনের অর্থ খোঁজার পথ থাকতে পারে। একই ধর্ম না মানলেও একে অন্যের যত্ন নেওয়া যায়।",
    "A kind question:":"একটি সুন্দর প্রশ্ন:","“Would you like to tell me about a tradition that matters to you?” It's okay if someone says no.":"“তোমার কাছে গুরুত্বপূর্ণ কোনো রীতি সম্পর্কে বলবে?” কেউ না বললে সেটিও ঠিক আছে।",
    "Say the word together, then see what it means. You can listen to the pronunciation from a grown-up or teacher.":"শব্দটি একসঙ্গে বলো, তারপর অর্থ দেখো। বড় কেউ বা শিক্ষকের কাছ থেকে উচ্চারণ শুনতে পারো।",
    "Do all Muslims fast during Ramadan?":"সব মুসলিম কি রমজানে রোজা রাখেন?",
    "No. Many Muslims fast, but some people are not required or able to fast, including young children and people with certain health or life circumstances. Never judge a person by whether they are fasting.":"না। অনেক মুসলিম রোজা রাখেন, কিন্তু ছোট শিশু ও কিছু স্বাস্থ্য বা জীবনের পরিস্থিতিতে থাকা মানুষের জন্য রোজা জরুরি নয় বা সম্ভব নয়। কেউ রোজা রাখছেন কি না দেখে বিচার কোরো না।",
    "Are all Muslims from the same country?":"সব মুসলিম কি একই দেশের?","No. Muslims live all around the world and speak many languages. Muslim communities include people from many backgrounds, including right here in Toronto.":"না। মুসলিমরা সারা পৃথিবীতে থাকেন এবং অনেক ভাষায় কথা বলেন। টরন্টোতেও নানা পটভূমির মুসলিম সমাজ আছে।",
    "Why does Ramadan move around the calendar?":"ক্যালেন্ডারে রমজানের তারিখ বদলায় কেন?","The Islamic calendar follows the moon and is shorter than the solar calendar. Ramadan therefore moves through different seasons over time. Communities may begin the month on different dates.":"ইসলামী ক্যালেন্ডার চাঁদ অনুসরণ করে এবং সৌর বছরের চেয়ে ছোট। তাই সময়ের সঙ্গে রমজান বিভিন্ন ঋতুতে আসে। সমাজভেদে মাস শুরুর তারিখ আলাদা হতে পারে।",
    "Can I ask a Muslim friend about Islam?":"ইসলাম নিয়ে মুসলিম বন্ধুকে জিজ্ঞেস করতে পারি?","You can ask kindly, and they can choose whether to answer. Try one gentle question instead of expecting one person to speak for all Muslims. You can also learn from books, trusted teachers, and the sources on this page.":"বিনয়ের সঙ্গে জিজ্ঞেস করতে পারো; উত্তর দেবেন কি না, তিনি ঠিক করবেন। একজনকে সব মুসলিমের হয়ে বলতে বলো না। বই, বিশ্বস্ত শিক্ষক ও এই পাতার সূত্র থেকেও শিখতে পারো।",
    "Does every Muslim family celebrate the same way?":"সব মুসলিম পরিবার কি একইভাবে উৎসব করে?","No. Muslims share some beliefs and practices, but culture, family, interpretation, and personal circumstances shape many details. A story about one Muslim is not the story of every Muslim.":"না। কিছু বিশ্বাস ও আমল এক হলেও সংস্কৃতি, পরিবার, ব্যাখ্যা ও পরিস্থিতি অনুযায়ী অনেক কিছু বদলায়। একজন মুসলিমের গল্প সবার গল্প নয়।",
    "Qur'an 49:13":"কুরআন ৪৯:১৩","Qur'an 2:183":"কুরআন ২:১৮৩","Qur'an 4:36":"কুরআন ৪:৩৬","Sahih al-Bukhari 8":"সহিহ আল-বুখারি ৮"
  })) staticBn.set(en, bn);
  for (const [en, bn] of Object.entries({
    " — people and communities learning to know one another.":" — মানুষ ও সমাজ একে অন্যকে জানার বিষয়ে।",
    " — fasting in Ramadan.":" — রমজানের রোজা সম্পর্কে।",
    " — kindness to neighbours and others.":" — প্রতিবেশী ও অন্যদের সঙ্গে সদ্ব্যবহার সম্পর্কে।",
    " — the Five Pillars.":" — ইসলামের পাঁচ স্তম্ভ সম্পর্কে।"
  })) staticBn.set(en.trim(), bn.trim());

  const stories = {
    yusuf: {ref:tr("Qur’an 12:90–92","কুরআন ১২:৯০–৯২"), title:tr("Yusuf chooses forgiveness","ইউসুফ ক্ষমা বেছে নেন"),
      copy:[tr("Yusuf's brothers treated him unfairly. Years later, he chose to forgive them. The story shows patience and mercy.","ইউসুফের ভাইয়েরা তাঁর সঙ্গে অন্যায় করেছিলেন। বহু বছর পর তিনি তাঁদের ক্ষমা করেন। গল্পটি ধৈর্য ও দয়া শেখায়।"),tr("The Qur’an tells how Yusuf faced hardship, then met his brothers again. He did not use his power for revenge; he forgave them.","কুরআনে আছে, ইউসুফ কষ্টের মুখোমুখি হন, পরে ভাইদের সঙ্গে দেখা হয়। প্রতিশোধ না নিয়ে তিনি ক্ষমা করেন।"),tr("Forgiveness does not mean a child must stay near someone unsafe or hide harm. Ask a trusted adult for help.","ক্ষমা করার অর্থ অনিরাপদ কারও কাছে থাকা বা অন্যায় লুকানো নয়। বিশ্বস্ত বড় কারও সাহায্য নাও।")],
      prompt:tr("What might forgiveness look like? When should you ask a safe grown-up for help?","ক্ষমা কেমন হতে পারে? কখন নিরাপদ বড় কারও সাহায্য চাইবে?"),url:"https://quran.com/12/90-92"},
    musa: {ref:tr("Qur’an 20:9–36","কুরআন ২০:৯–৩৬"), title:tr("Musa finds courage","মুসা সাহস খুঁজে পান"),
      copy:[tr("Musa had to speak to a powerful ruler who was doing wrong. He asked God for help and asked his brother to support him.","অন্যায়কারী শক্তিশালী শাসকের সঙ্গে মুসাকে কথা বলতে হয়েছিল। তিনি আল্লাহর সাহায্য ও ভাইয়ের সহায়তা চেয়েছিলেন।"),tr("In the Qur’an, Musa asks God to make a difficult task easier and asks his brother Harun to help him.","কুরআনে মুসা কঠিন কাজ সহজ করার জন্য আল্লাহর কাছে দোয়া করেন এবং ভাই হারুনের সাহায্য চান।"),tr("The story links courage with seeking support. Children should not confront dangerous adults alone; get help from safe people.","গল্পটি সাহসের সঙ্গে সহায়তা চাওয়ার সম্পর্ক দেখায়। শিশুদের বিপজ্জনক বড়দের একা মোকাবিলা করা উচিত নয়; নিরাপদ মানুষের সাহায্য নাও।")],
      prompt:tr("What helps you feel brave? Who is a safe helper?","কী তোমাকে সাহস দেয়? নিরাপদ সাহায্যকারী কে?"),url:"https://quran.com/20/25-36"},
    maryam: {ref:tr("Qur’an 19:16–36","কুরআন ১৯:১৬–৩৬"),title:tr("Maryam and Isa","মরিয়ম ও ঈসা"),
      copy:[tr("The Qur’an tells about Maryam and her son Isa. Muslims respect Maryam and believe Isa is a prophet. Christians honour Mary and Jesus too, with different beliefs.","কুরআনে মরিয়ম ও তাঁর ছেলে ঈসার কথা আছে। মুসলিমরা মরিয়মকে সম্মান করেন এবং ঈসাকে নবী মনে করেন। খ্রিস্টানরাও মেরি ও যিশুকে সম্মান করেন, তবে বিশ্বাস আলাদা।"),tr("A whole Qur’an chapter is named Maryam. The Qur’an calls Isa a messenger of God; Christian teaching about Jesus differs.","কুরআনের একটি পূর্ণ সূরার নাম মরিয়ম। কুরআনে ঈসাকে আল্লাহর রাসুল বলা হয়েছে; যিশু সম্পর্কে খ্রিস্টান শিক্ষা আলাদা।"),tr("The Qur’anic and Christian accounts share figures but make different theological claims. Teach both respectfully without treating them as identical.","কুরআন ও খ্রিস্টীয় বর্ণনায় কিছু একই ব্যক্তি আছেন, কিন্তু ধর্মতাত্ত্বিক দাবি ভিন্ন। এক করে না দেখে সম্মানের সঙ্গে শেখাও।")],
      prompt:tr("What do you notice about Maryam's strength? How can neighbours respect different beliefs?","মরিয়মের শক্তি সম্পর্কে কী দেখলে? প্রতিবেশীরা ভিন্ন বিশ্বাসকে কীভাবে সম্মান করতে পারে?"),url:"https://quran.com/19/16-36"}
  };

  const wudu = [
    ["face","Wash the face","মুখ ধোও"],["arms","Wash the arms to the elbows","কনুইসহ হাত ধোও"],
    ["head","Wipe the head","মাথা মাসেহ করো"],["feet","Wash the feet to the ankles","টাখনুসহ পা ধোও"]
  ];
  const salah = {
    stand:[["Stand — qiyam","দাঁড়ানো — কিয়াম"],["A person stands and recites words of prayer. Many Muslims recite Surah Al-Fatihah.","মানুষ দাঁড়িয়ে নামাজের কথা পড়েন। অনেকে সূরা আল-ফাতিহা পড়েন।"]],
    bow:[["Bow — ruku‘","রুকু"],["The person bows and remembers God.","নামাজি রুকু করে আল্লাহকে স্মরণ করেন।"]],
    rise:[["Rise from bowing","রুকু থেকে ওঠা"],["The person stands upright again before going down.","মাটিতে যাওয়ার আগে নামাজি আবার সোজা হয়ে দাঁড়ান।"]],
    prostrate:[["Prostrate — sujud","সিজদা"],["A rak‘ah usually includes two prostrations.","এক রাকাতে সাধারণত দুটি সিজদা থাকে।"]],
    "prostrate-again":[["Sujud again","আবার সিজদা"],["After a short sitting, the person makes a second prostration.","একটু বসার পর দ্বিতীয় সিজদা করা হয়।"]],
    sit:[["Sit and recite","বসে তাশাহহুদ পড়া"],["At certain points, the person sits and recites. Details depend on the prayer.","কিছু ধাপে নামাজি বসে তাশাহহুদ পড়েন। নামাজভেদে বিস্তারিত ভিন্ন।"]]
  };
  const pillars = [
    ["shahadah","Shahadah","শাহাদাহ","Faith: God is one and Muhammad is God's messenger.","ঈমান: আল্লাহ এক এবং মুহাম্মদ তাঁর রাসুল—এই সাক্ষ্য।"],
    ["salah","Salah","সালাহ","The five daily ritual prayers.","দিনে পাঁচ ওয়াক্ত ফরজ নামাজ।"],
    ["zakat","Zakat","যাকাত","Required giving for Muslims who meet its conditions.","শর্ত পূরণকারী মুসলিমের জন্য ফরজ দান।"],
    ["sawm","Sawm","সাওম","Fasting in Ramadan for those expected and able to fast.","যাদের জন্য রোজা প্রযোজ্য ও সম্ভব, তাঁদের রমজানের রোজা।"],
    ["hajj","Hajj","হজ","Pilgrimage to Makkah once for those who are able.","সামর্থ্যবানদের জীবনে একবার মক্কায় হজ।"]
  ];
  const days = {
    before:[["Suhoor","সাহরি"],["A little before sunrise","সূর্য ওঠার একটু আগে"],["Some people who are fasting wake before dawn to eat and drink. This meal is called suhoor.","রোজাদারদের কেউ কেউ ভোরের আগে খেতে ও পান করতে ওঠেন। এই খাবারকে সাহরি বলে।"],"🌙"],
    day:[["Daytime","দিনের বেলা"],["A day of worship and care","ইবাদত ও যত্নের দিন"],["A person who is fasting avoids food and drink until sunset. Many people also work, study, pray, read Qur’an, and try to be patient and kind.","রোজাদার সূর্যাস্ত পর্যন্ত খাবার ও পানীয় থেকে বিরত থাকেন। অনেকে কাজ, পড়াশোনা, নামাজ ও কুরআন পড়েন এবং ধৈর্য ধরেন।"],"☀️"],
    sunset:[["Iftar","ইফতার"],["When the sun goes down","সূর্য ডোবার সময়"],["Iftar is the meal that ends a day's fast after sunset. Families may eat different foods; there is no one menu.","সূর্যাস্তের পর রোজা ভাঙার খাবার ইফতার। পরিবারে খাবার ভিন্ন হয়; একটাই মেনু নেই।"],"🌇"],
    night:[["Evening","সন্ধ্যা"],["Time with family or community","পরিবার বা সমাজের সঙ্গে সময়"],["Some Muslims pray, visit family, share food, or attend optional Taraweeh prayers. Routines differ.","কেউ নামাজ পড়েন, পরিবারকে দেখতে যান, খাবার ভাগ করেন বা ঐচ্ছিক তারাবি পড়েন। রুটিন ভিন্ন।"],"✨"]
  };
  const neighbourQuiz = [
    {q:["Your friend is fasting and lunch is happening. What could you do?","তোমার বন্ধু রোজা রেখেছে, এখন দুপুরের খাবার। কী করতে পারো?"],o:[["Tell them they must eat.","তাকে খেতেই হবে বলো।"],["Ask if they'd like company, and respect their answer.","সঙ্গ চাই কি না জিজ্ঞেস করো, উত্তরকে সম্মান করো।"],["Ask them to explain Islam to everyone.","সবাইকে ইসলাম বোঝাতে বলো।"]],c:1,f:["Offer kindness without pressure. Your friend chooses what to share.","চাপ না দিয়ে মমতা দেখাও। কী বলবে, বন্ধু নিজে ঠিক করবে।"]},
    {q:["A neighbour invites you to a mosque. What is a thoughtful first step?","প্রতিবেশী মসজিদে যেতে বললেন। আগে কী করা ভালো?"],o:[["Ask your host about visitor guidance and follow it.","অতিথিদের নিয়ম আয়োজককে জিজ্ঞেস করে মেনে চলো।"],["Assume every mosque has the same rules.","ধরে নাও সব মসজিদের নিয়ম এক।"],["Walk into a prayer area without asking.","না জিজ্ঞেস করে নামাজের জায়গায় ঢুকে পড়ো।"]],c:0,f:["Mosques differ, so asking your host is respectful. Visitors can observe without joining prayer.","মসজিদের নিয়ম ভিন্ন হতে পারে, তাই আয়োজককে জিজ্ঞেস করা ভালো। নামাজে যোগ না দিয়েও দেখা যায়।"]},
    {q:["A neighbour says they are celebrating Eid. What could you say?","প্রতিবেশী বললেন, তাঁরা ঈদ করছেন। কী বলতে পারো?"],o:[["Eid Mubarak! Would you like to tell me about your plans?","ঈদ মোবারক! তোমার পরিকল্পনা সম্পর্কে বলবে?"],["You must celebrate exactly like my friend.","আমার বন্ধুর মতোই তোমাকে ঈদ করতে হবে।"],["I know every Muslim does the same thing.","সব মুসলিম একইভাবে ঈদ করেন—আমি জানি।"]],c:0,f:["A warm greeting and open question let your neighbour choose what to share.","সুন্দর শুভেচ্ছা ও খোলা প্রশ্ন প্রতিবেশীকে নিজের মতো বলার সুযোগ দেয়।"]}
  ];
  const reviewItems = [
    {q:["What does halal mean?","হালাল মানে কী?"],o:[["A special Ramadan meal","রমজানের বিশেষ খাবার"],["Something permitted in Islam","ইসলামে অনুমোদিত বিষয়"],["A kind of prayer rug","এক ধরনের জায়নামাজ"]],c:1,why:["Halal means permitted. Food is one example.","হালাল মানে অনুমোদিত। খাবার একটি উদাহরণ।"]},
    {q:["What is wudu?","ওজু কী?"],o:[["Washing before prayer for many Muslims","অনেক মুসলিমের নামাজের আগে ধোয়া"],["The meal after a fast","রোজার পরের খাবার"],["A mosque tower","মসজিদের মিনার"]],c:0,why:["Wudu is washing to prepare for prayer.","নামাজের প্রস্তুতিতে ধোয়ার নাম ওজু।"]},
    {q:["What is sadaqah?","সদকা কী?"],o:[["A required prayer","একটি ফরজ নামাজ"],["Voluntary giving or kindness","স্বেচ্ছায় দান বা মমতা"],["The month after Ramadan","রমজানের পরের মাস"]],c:1,why:["Sadaqah is voluntary giving; helpful actions can be part of it.","সদকা স্বেচ্ছামূলক দান; সাহায্যের কাজও এর অংশ হতে পারে।"]},
    {q:["Why does Ramadan move through the seasons?","রমজান বিভিন্ন ঋতুতে আসে কেন?"],o:[["The Islamic calendar follows the moon.","ইসলামী ক্যালেন্ডার চাঁদ অনুসরণ করে।"],["It starts on the same solar date.","এটি একই সৌর তারিখে শুরু হয়।"],["School schedules change it.","স্কুলের সময়সূচি তারিখ বদলায়।"]],c:0,why:["The lunar calendar is shorter than the solar calendar.","চান্দ্র বছর সৌর বছরের চেয়ে ছোট।"]},
    {q:["What may be part of Eid al-Fitr?","ঈদুল ফিতরে কী থাকতে পারে?"],o:[["Prayer, family visits, and sharing food","নামাজ, পরিবারকে দেখা ও খাবার ভাগ করা"],["One menu for everyone","সবার জন্য এক মেনু"],["A rule that everyone dresses alike","সবাই একই পোশাক পরবেন—এমন নিয়ম"]],c:0,why:["Eid customs differ from family to family.","পরিবারভেদে ঈদের রীতি আলাদা।"]}
  ];
  const wordMeanings = [
    ["Salah","সালাহ","صلاة","Muslim daily prayer.","মুসলিমদের দৈনিক নামাজ।"],
    ["Wudu","ওজু","وضوء","Washing before prayer for many Muslims.","অনেক মুসলিমের নামাজের আগে ওজু।"],
    ["Sawm","সাওম","صوم","Fasting, including the Ramadan fast.","রমজানের রোজাসহ উপবাস।"],
    ["Iftar","ইফতার","إفطار","The evening meal that breaks a fast.","রোজা ভাঙার সন্ধ্যার খাবার।"],
    ["Suhoor","সাহরি","سحور","A meal before dawn for people who are fasting.","রোজাদারদের ভোরের আগের খাবার।"],
    ["Dua","দোয়া","دعاء","A personal prayer or request to God.","আল্লাহর কাছে ব্যক্তিগত প্রার্থনা বা আবেদন।"]
  ];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const pick = (a) => a && typeof a === "object" ? a[language] : a;
  const mix = (a) => { const b=[...a]; for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];} return b; };

  function translateStatic() {
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const n=walker.currentNode;
      if(n.__en===undefined)n.__en=n.nodeValue;
      const original=n.__en, key=original.trim();
      if(!key)continue;
      const left=original.startsWith(" ")?" ":"", right=original.endsWith(" ")?" ":"";
      n.nodeValue=language==="bn"&&staticBn.has(key)?left+staticBn.get(key)+right:original;
    }
  }
  function renderLessons(){
    $$(".lesson-card").forEach((card,i)=>{
      const id=card.dataset.lessonId, x=lessons[id]; if(!x)return;
      $(".lesson-number",card).textContent=String(i+1).padStart(2,"0");
      $(".lesson-tag",card).textContent=x[language==="bn"?3:2];
      $("h3",card).textContent=x[language==="bn"?1:0];
      $(".lesson-summary",card).textContent=x[language==="bn"?5:4][age==="young"?0:age==="older"?1:2];
      const details=$("details",card), source=$(".source-line",card), href=sources[id];
      $("summary",details).textContent=language==="bn"?"পাঠটি খোলো":"Open this lesson";
      const box=$(".lesson-detail",details); box.replaceChildren();
      const p=document.createElement("p"); p.textContent=language==="bn"?x[7]:x[6]; box.append(p);
      if(age==="older"){const deeper=document.createElement("p"); deeper.textContent=language==="bn"?x[9]:x[8]; box.append(deeper);}
      if(age==="grown"){const note=document.createElement("p"); note.className="grownup-note"; note.innerHTML="<strong>"+(language==="bn"?"বড়দের জন্য বিস্তারিত: ":"Grown-up detail: ")+"</strong>"+esc(language==="bn"?x[9]:x[8]); box.append(note);}
      const activity=document.createElement("div"); activity.className="think-box"; activity.innerHTML="<strong>"+(language==="bn"?"চেষ্টা করো: ":"Try it: ")+"</strong>"+esc(language==="bn"?x[11]:x[10]); box.append(activity);
      if(href){const line=document.createElement("p");line.className="source-line";line.append(language==="bn"?"সূত্র: ":"Explore: ");const a=document.createElement("a");a.href=href[0];a.target="_blank";a.rel="noopener noreferrer";a.textContent=href[1];line.append(a);box.append(line);}
      else if(source)box.append(source.cloneNode(true));
    });
  }
  function renderStory(){
    const s=stories[storyKey];
    $$(".story-tab").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.story===storyKey)));
    $("#story-reference").textContent=pick(s.ref);$("#story-heading").textContent=pick(s.title);
    $("#story-copy").textContent=s.copy[age==="young"?0:age==="older"?1:2][language==="bn"?1:0];
    $("#story-prompt-label").textContent=language==="bn"?"একসঙ্গে কথা বলো:":"Talk together:";
    $("#story-prompt").textContent=pick(s.prompt);$("#story-source").href=s.url;
    $("#story-source").textContent=(language==="bn"?"পড়ো ":"Read ")+pick(s.ref);
  }
  function renderWudu(){
    const list=$("#wudu-order-list");list.replaceChildren();
    order.forEach((id,i)=>{
      const step=wudu.find(v=>v[0]===id),li=document.createElement("li");li.className="order-item";
      const n=document.createElement("span");n.textContent=String(i+1);n.setAttribute("aria-hidden","true");
      const name=document.createElement("span");name.textContent=step[language==="bn"?2:1];
      const up=document.createElement("button");up.type="button";up.className="move-button";up.textContent="↑";up.disabled=i===0;
      up.setAttribute("aria-label",(language==="bn"?"উপরে সরাও: ":"Move up: ")+step[language==="bn"?2:1]);up.addEventListener("click",()=>moveWudu(i,-1));
      const down=document.createElement("button");down.type="button";down.className="move-button";down.textContent="↓";down.disabled=i===order.length-1;
      down.setAttribute("aria-label",(language==="bn"?"নিচে সরাও: ":"Move down: ")+step[language==="bn"?2:1]);down.addEventListener("click",()=>moveWudu(i,1));
      li.append(n,name,up,down);list.append(li);
    });
  }
  function moveWudu(i,d){const j=i+d;if(j<0||j>=order.length)return;[order[i],order[j]]=[order[j],order[i]];$("#wudu-feedback").textContent="";renderWudu();}
  function renderSalah(key="stand"){
    $$(".salah-step").forEach(b=>b.setAttribute("aria-selected",String(b.dataset.salahStep===key)));
    const data=salah[key]||salah.stand;$("#salah-step-title").textContent=data[0][language==="bn"?1:0];$("#salah-step-copy").textContent=data[1][language==="bn"?1:0];
  }
  function renderPillars(){
    const wb=$("#pillar-words"),mb=$("#pillar-meanings");wb.replaceChildren();mb.replaceChildren();
    pillars.forEach(item=>{const b=document.createElement("button");b.type="button";b.className="match-button";b.textContent=item[language==="bn"?2:1];b.disabled=matched.has(item[0]);b.dataset.matched=String(matched.has(item[0]));b.setAttribute("aria-pressed",String(selected===item[0]));b.addEventListener("click",()=>{selected=item[0];renderPillars();$("#pillar-feedback").textContent=language==="bn"?"এবার এর অর্থ বেছে নাও।":"Now choose its meaning.";});wb.append(b);});
    pillarOrder.map(id=>pillars.find(x=>x[0]===id)).forEach(item=>{const b=document.createElement("button");b.type="button";b.className="match-button";b.textContent=item[language==="bn"?4:3];b.disabled=matched.has(item[0]);b.dataset.matched=String(matched.has(item[0]));b.addEventListener("click",()=>{if(!selected){$("#pillar-feedback").textContent=language==="bn"?"আগে একটি নাম বেছে নাও।":"Choose one pillar word first.";return;}if(selected===item[0]){matched.add(item[0]);selected=null;renderPillars();$("#pillar-feedback").textContent=matched.size===5?(language==="bn"?"পাঁচটিই মিলেছে। দারুণ!":"You matched all five. Great learning!"):(language==="bn"?"মিলেছে! ":"That matches. ")+matched.size+" / 5";}else $("#pillar-feedback").textContent=language==="bn"?"এটি নয়। অন্য অর্থটি চেষ্টা করো।":"Not that one. Try another meaning.";});mb.append(b);});
  }
  function renderChallenge(){
    const x=neighbourQuiz[challenge];$("#quiz-count").textContent=language==="bn"?"৩টির মধ্যে চ্যালেঞ্জ "+(challenge+1):"Challenge "+(challenge+1)+" of 3";$("#quiz-question").textContent=x.q[language==="bn"?1:0];
    const box=$("#quiz-options");box.replaceChildren();x.o.forEach((o,i)=>{const b=document.createElement("button");b.type="button";b.textContent=o[language==="bn"?1:0];b.addEventListener("click",()=>{if(answered)return;answered=true;$$("button",box).forEach((k,n)=>{k.disabled=true;if(n===x.c)k.classList.add("correct");});$("#quiz-feedback").textContent=x.f[language==="bn"?1:0];$("#quiz-next").hidden=false;$("#quiz-next").textContent=challenge===2?(language==="bn"?"আবার খেলো":"Play again"):(language==="bn"?"পরের পরিস্থিতি →":"Next moment →");});box.append(b);});
    answered=false;$("#quiz-feedback").textContent="";$("#quiz-next").hidden=true;$("#quiz-next").textContent=challenge===2?(language==="bn"?"আবার খেলো":"Play again"):(language==="bn"?"পরের পরিস্থিতি →":"Next moment →");
  }
  function renderDay(key="before"){
    const x=days[key];$$(".day-stop").forEach(b=>{const on=b.dataset.stop===key;b.setAttribute("aria-selected",String(on));if(on)$("#day-panel").setAttribute("aria-labelledby",b.id);});
    $("#day-heading").textContent=x[0][language==="bn"?1:0];$("#day-kicker").textContent=x[1][language==="bn"?1:0];$("#day-copy").textContent=x[2][language==="bn"?1:0];$(".day-illustration").textContent=x[3];
  }
  function renderWords(){
    $$(".word-card").forEach((card,i)=>{const w=wordMeanings[i];$(".word",card).textContent=w[language==="bn"?1:0];$(".word-arabic",card).textContent=w[2];$(".word-hint",card).textContent=language==="bn"?"অর্থ দেখতে চাপ দাও":"Tap to reveal";$(".word-answer",card).textContent=w[language==="bn"?4:3];});
  }
  function renderReview(){
    const x=reviewItems[review];$("#remember-question").textContent=x.q[language==="bn"?1:0];const box=$("#remember-options");box.replaceChildren();
    x.o.forEach((o,i)=>{const b=document.createElement("button");b.type="button";b.textContent=o[language==="bn"?1:0];b.addEventListener("click",()=>{if(reviewDone)return;reviewDone=true;$$("button",box).forEach((k,n)=>{k.disabled=true;if(n===x.c)k.classList.add("correct");});$("#remember-feedback").textContent=x.why[language==="bn"?1:0];$("#remember-next").hidden=false;});box.append(b);});
    reviewDone=false;$("#remember-feedback").textContent="";$("#remember-next").hidden=true;
  }
  function renderAll(){
    document.documentElement.lang=language;document.title=language==="bn"?"রমজান শেখার পাড়া | ঘরোয়া":"Ramadan Learning Street | Ghoroaa";document.querySelector('meta[name="description"]').content=language==="bn"?"মুসলিম ও অমুসলিম শিশু, পরিবার ও প্রতিবেশীদের জন্য ইসলাম ও রমজান শেখার মজার জায়গা।":"A friendly, practical introduction to Islam and Ramadan for Muslim and non-Muslim children, families, and curious neighbours.";translateStatic();
    $(".hero-photo img").alt=language==="bn"?"ঘরোয়ার টেবিলে একসঙ্গে খাবার":"A shared meal at a Ghoroaa table";$(".brand").setAttribute("aria-label",language==="bn"?"ঘরোয়ার মূল পাতা":"Ghoroaa home");
    const lang=$("#language-toggle");lang.textContent=language==="en"?"বাংলা":"English";lang.setAttribute("aria-label",language==="en"?"Switch page language to Bangla":"Switch page language to English");
    $(".audience-band").setAttribute("aria-label",language==="bn"?"পড়ার বয়স বেছে নাও":"Choose a reading level");$(".age-switch").setAttribute("aria-label",language==="bn"?"পড়ার বয়স বেছে নাও":"Reading level");$(".filter-row").setAttribute("aria-label",language==="bn"?"শেখার কার্ড বাছাই":"Filter learning cards");$(".story-tabs").setAttribute("aria-label",language==="bn"?"কুরআনের গল্প বেছে নাও":"Qur’an story choices");$(".salah-steps").setAttribute("aria-label",language==="bn"?"এক রাকাতের ধাপ":"Parts of a prayer unit");$(".day-stops").setAttribute("aria-label",language==="bn"?"রমজানের এক দিনের সময়":"Stops in one possible Ramadan day");$("#wudu-order-list").setAttribute("aria-label",language==="bn"?"ওজুর কাজ সাজাও":"Wudu actions to arrange");
    const stationSources=$$(".lab-source a");if(stationSources[0])stationSources[0].textContent=language==="bn"?"কুরআন ৫:৬":"Qur’an 5:6";if(stationSources[1])stationSources[1].textContent=language==="bn"?"সূরা আল-ফাতিহা":"Surah Al-Fatihah";
    renderLessons();renderStory();renderWudu();renderSalah($(".salah-step[aria-selected=true]")?.dataset.salahStep||"stand");renderPillars();renderChallenge();renderDay($(".day-stop[aria-selected=true]")?.dataset.stop||"before");renderWords();renderReview();
    $("#filter-empty").textContent=language==="bn"?"এ পাড়ায় এখনো কার্ড নেই। অন্য বিষয় বেছে নাও।":"No cards on this street yet. Choose another street to explore.";
  }
  function init(){
    $$(".age-button").forEach(b=>b.addEventListener("click",()=>{age=b.dataset.agePick;$$(".age-button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));renderLessons();renderStory();renderSalah($(".salah-step[aria-selected=true]")?.dataset.salahStep||"stand");}));
    $("#language-toggle").addEventListener("click",()=>{language=language==="en"?"bn":"en";renderAll();});
    $("#contrast-toggle").addEventListener("click",()=>{document.body.classList.toggle("high-contrast");$("#contrast-toggle").setAttribute("aria-pressed",String(document.body.classList.contains("high-contrast")));});
    $("#text-toggle").addEventListener("click",()=>{document.body.classList.toggle("large-type");$("#text-toggle").setAttribute("aria-pressed",String(document.body.classList.contains("large-type")));});
    $$(".filter-button").forEach(b=>b.addEventListener("click",()=>{filter=b.dataset.filter;$$(".filter-button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));let count=0;$$(".lesson-card").forEach(card=>{card.hidden=filter!=="all"&&card.dataset.topic!==filter;if(!card.hidden)count++;});$("#filter-empty").hidden=count>0;}));
    $$(".story-tab").forEach(b=>b.addEventListener("click",()=>{storyKey=b.dataset.story;renderStory();}));
    $("#wudu-shuffle").addEventListener("click",()=>{order=mix(wudu.map(x=>x[0]));$("#wudu-feedback").textContent="";renderWudu();});
    $("#wudu-check").addEventListener("click",()=>{const ok=wudu.every((x,i)=>order[i]===x[0]);$("#wudu-feedback").textContent=ok?(language==="bn"?"কুরআন ৫:৬-এ উল্লেখিত ক্রমটি পেয়েছ। কিছু বিস্তারিত ভিন্নভাবে শেখানো হয়।":"You found the order listed in Qur’an 5:6. Some details are taught differently."):(language==="bn"?"কুরআন ৫:৬ দেখো: মুখ, হাত, মাথা মাসেহ, পা।":"Look at Qur’an 5:6: face, arms, wipe the head, feet.");});
    $$(".salah-step").forEach(b=>b.addEventListener("click",()=>renderSalah(b.dataset.salahStep)));
    $("#pillar-reset").addEventListener("click",()=>{matched.clear();selected=null;pillarOrder=mix(pillars.map(x=>x[0]));renderPillars();$("#pillar-feedback").textContent=language==="bn"?"আগে একটি নাম বেছে নাও।":"Choose one pillar word first.";});
    $("#quiz-next").addEventListener("click",()=>{challenge=(challenge+1)%3;renderChallenge();});
    $$(".day-stop").forEach(b=>b.addEventListener("click",()=>renderDay(b.dataset.stop)));
    $$(".word-card").forEach(card=>card.addEventListener("click",()=>{const show=card.getAttribute("aria-expanded")!=="true";card.setAttribute("aria-expanded",String(show));$(".word-answer",card).hidden=!show;$(".word-hint",card).textContent=show?(language==="bn"?"লুকাতে চাপ দাও":"Tap to hide"):(language==="bn"?"অর্থ দেখতে চাপ দাও":"Tap to reveal");}));
    $("#remember-next").addEventListener("click",()=>{review=(review+1)%reviewItems.length;renderReview();});
    document.addEventListener("keydown",e=>{if(!e.target.matches(".salah-step,.story-tab,.day-stop"))return;const tabs=[...e.target.parentElement.querySelectorAll('[role="tab"]')],i=tabs.indexOf(e.target);if(e.key==="ArrowRight"||e.key==="ArrowDown"){e.preventDefault();tabs[(i+1)%tabs.length].focus();}if(e.key==="ArrowLeft"||e.key==="ArrowUp"){e.preventDefault();tabs[(i-1+tabs.length)%tabs.length].focus();}});
    order=mix(wudu.map(x=>x[0]));pillarOrder=mix(pillars.map(x=>x[0]));renderAll();
  }
  init();
})()
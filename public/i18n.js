/* i18n.js - app language: English (default), Hinglish (the text already in the code), Assamese, Bengali.
 * It swaps the app's own words on screen by EXACT match, so study content is never translated.
 * Phase 1 screens: login, course / Kid mode / parent screens, side menu, Home, Settings, Mentor. Choice is kept on this phone.
 * To translate one more sentence add a row: [text in the app, English, Assamese, Bengali]. '' for English = already English. */
(function (g) {
  'use strict';
  const d = g.document, KEY = 'orbit.uilang', LANGS = { en: 'English', hg: 'Hinglish', as: 'অসমীয়া', bn: 'বাংলা' };
  const ROWS = [
    // login
    ['Shuru karne ke liye log in karo', 'Log in to get started', 'আৰম্ভ কৰিবলৈ লগ ইন কৰক', 'শুরু করতে লগ ইন করুন'],
    ['Google se ek tap me login. Tumhare favourite, pinned aur settings har phone par saath rahenge.', 'One tap login with Google. Your saved items, pins and settings stay with you on every phone.', 'Google ৰে এটা টেপতে লগ ইন। আপোনাৰ ছেভ, পিন আৰু ছেটিং সকলো ফোনতে লগত থাকিব।', 'Google দিয়ে এক ট্যাপে লগ ইন। আপনার সেভ, পিন ও সেটিংস সব ফোনে সঙ্গে থাকবে।'],
    ['Google se Continue', 'Continue with Google', 'Google ৰে আগবাঢ়ক', 'Google দিয়ে এগিয়ে যান'],
    ['Free contents', '', 'বিনামূলীয়া পাঠ', 'বিনামূল্যের পাঠ'],
    ['Bina login ke sirf ready-made notes.', 'Without login you get only ready-made notes.', 'লগ ইন নকৰাকৈ কেৱল তৈয়াৰী টোকা পাব।', 'লগ ইন ছাড়া শুধু তৈরি নোট পাবেন।'],
    // course and Kid mode
    ['Apna course chuno', 'Choose your course', 'আপোনাৰ পাঠ্যক্ৰম বাছক', 'আপনার কোর্স বেছে নিন'],
    ['School', '', 'বিদ্যালয়', 'স্কুল'], ['Custom', '', 'নিজৰ বাছনি', 'নিজের পছন্দ'], ['Board', '', 'ব’ৰ্ড', 'বোর্ড'], ['Kid', '', 'শিশু', 'শিশু'],
    ['Coming soon', '', 'সোনকালে আহিব', 'শীঘ্রই আসছে'], ['Back', '', 'উভতি যাওক', 'ফিরে যান'], ['← Wapas', '← Back', '← উভতি যাওক', '← ফিরে যান'],
    ['Assam board', '', 'অসম ব’ৰ্ড', 'আসাম বোর্ড'], ['Central board', '', 'কেন্দ্ৰীয় ব’ৰ্ড', 'কেন্দ্রীয় বোর্ড'],
    ['Kid mode', '', 'শিশু ম’ড', 'শিশু মোড'],
    ['Kid mode mein sirf Bolo page khulta hai. Is phone par kaun hai?', 'Kid mode opens only the Bolo page. Who is using this phone?', 'শিশু ম’ডত কেৱল Bolo পৃষ্ঠা খোলে। এই ফোনটো কোনে ব্যৱহাৰ কৰিছে?', 'শিশু মোডে শুধু Bolo পাতা খোলে। এই ফোন কে ব্যবহার করছেন?'],
    ['Main bachcha hoon', 'I am a child', 'মই শিশু', 'আমি শিশু'], ['I am parent', 'I am a parent', 'মই অভিভাৱক', 'আমি অভিভাবক'],
    ['I am mentor', 'I am a mentor', 'মই মেণ্টৰ', 'আমি মেন্টর'], ['Kid for developer', '', 'ডেভেলপাৰৰ বাবে Kid', 'ডেভেলপারের জন্য Kid'],
    ['Parent of', '', 'কাৰ অভিভাৱক', 'কার অভিভাবক'], ['Not Kid', '', 'ডাঙৰ ছাত্ৰ', 'বড় শিক্ষার্থী'],
    // menu and Home
    ['Home', '', 'মূল পৃষ্ঠা', 'হোম'], ['My Courses', '', 'মোৰ পাঠ্যক্ৰম', 'আমার কোর্স'], ['Saved', '', 'ছেভ কৰা', 'সেভ করা'], ['Videos', '', 'ভিডিঅ’', 'ভিডিও'],
    ['Lab aur 3D', 'Lab and 3D', 'লেব আৰু 3D', 'ল্যাব ও 3D'], ['Exam', '', 'পৰীক্ষা', 'পরীক্ষা'], ['Meri progress', 'My progress', 'মোৰ অগ্ৰগতি', 'আমার অগ্রগতি'],
    ['Mentor', '', 'মেণ্টৰ', 'মেন্টর'], ['Refer karo', 'Refer a friend', 'বন্ধুক জনাওক', 'বন্ধুকে জানান'], ['Upgrade', '', 'আপগ্ৰেড', 'আপগ্রেড'],
    ['Settings', '', 'ছেটিংছ', 'সেটিংস'], ['Account', '', 'একাউণ্ট', 'অ্যাকাউন্ট'], ['Subjects', '', 'বিষয়সমূহ', 'বিষয়সমূহ'],
    ['Course badlo', 'Change course', 'পাঠ্যক্ৰম সলনি কৰক', 'কোর্স বদলান'],
    ['Menu', '', 'মেনু', 'মেনু'], ['Menu kholo', 'Open menu', 'মেনু খোলক', 'মেনু খুলুন'], ['Menu band karo', 'Close menu', 'মেনু বন্ধ কৰক', 'মেনু বন্ধ করুন'],
    // settings
    ['App language', '', 'এপৰ ভাষা', 'অ্যাপের ভাষা'], ['Diagram type', '', 'ডায়েগ্ৰামৰ ধৰণ', 'ডায়াগ্রামের ধরন'], ['Auto', '', 'স্বয়ংক্ৰিয়', 'স্বয়ংক্রিয়'],
    ['Flow diagram', '', 'ফ্ল’ ডায়েগ্ৰাম', 'ফ্লো ডায়াগ্রাম'], ['Labelled diagram', '', 'নামাংকিত ডায়েগ্ৰাম', 'চিহ্নিত ডায়াগ্রাম'], ['Comparison', '', 'তুলনা', 'তুলনা'], ['Mind map', '', 'মাইণ্ড মেপ', 'মাইন্ড ম্যাপ'], ['Chart / graph', '', 'চাৰ্ট / গ্ৰাফ', 'চার্ট / গ্রাফ'], ['Table', '', 'তালিকা', 'টেবিল'],
    ['Naya diagram is type mein banega. Diagram ke neeche wale icon se naya banao.', 'New diagrams are made in this type. Use the icon below a diagram to make a new one.', 'নতুন ডায়েগ্ৰাম এই ধৰণত হ’ব। নতুনকৈ বনাবলৈ ডায়েগ্ৰামৰ তলৰ আইকনটো টিপক।', 'নতুন ডায়াগ্রাম এই ধরনে হবে। নতুন বানাতে ডায়াগ্রামের নিচের আইকন চাপুন।'],
    ['Theme', '', 'থীম', 'থিম'], ['Light', '', 'পোহৰ', 'হালকা'], ['Dark', '', 'আন্ধাৰ', 'গাঢ়'], ['Jonaki app', '', 'Jonaki এপ', 'Jonaki অ্যাপ'],
    ['Is browser me install window abhi available nahi hai. Chrome ya Edge ke menu me', 'The install window is not available in this browser right now. In the Chrome or Edge menu choose', 'এই ব্ৰাউজাৰত ইনষ্টল উইণ্ড’ এতিয়া উপলব্ধ নহয়। Chrome বা Edge ৰ মেনুত বাছক', 'এই ব্রাউজারে ইনস্টল উইন্ডো এখন নেই। Chrome বা Edge এর মেনুতে বেছে নিন'],
    ['(ya', '(or', '(বা', '(অথবা'], [') chuno. Agar Jonaki pehle se installed hai, to wahi se kholo.', '). If Jonaki is already installed, open it from there.', ')। Jonaki আগতেই ইনষ্টল থাকিলে তাৰ পৰাই খোলক।', ')। Jonaki আগেই ইনস্টল থাকলে সেখান থেকে খুলুন।'],
    ['Default translation language', '', 'অনুবাদৰ ডিফল্ট ভাষা', 'অনুবাদের ডিফল্ট ভাষা'],
    ['Translate icon aur "Translate question" pehle isi language mein translate karenge. Baad mein chip se badal sakte ho.', 'The translate icon and "Translate question" use this language first. You can change it later with the chips.', 'অনুবাদ আইকন আৰু "Translate question" এ প্ৰথমে এই ভাষাত অনুবাদ কৰিব। পিছত সলাব পাৰিব।', 'অনুবাদ আইকন ও "Translate question" প্রথমে এই ভাষায় অনুবাদ করবে। পরে বদলাতে পারবেন।'],
    ['Answer ke neeche image', 'Image below answers', 'উত্তৰৰ তলত ছবি', 'উত্তরের নিচে ছবি'], ['On', '', 'অন', 'চালু'], ['Off', '', 'অফ', 'বন্ধ'],
    ['On: Science answer ke neeche internet se related image aati hai (jab mil sake). Off: koi image nahi dikhegi.', 'On: Science answers show a related image from the internet when one is found. Off: no images.', 'অন: বিজ্ঞানৰ উত্তৰৰ তলত ইণ্টাৰনেটৰ পৰা সম্পৰ্কিত ছবি দেখা যায় (পালে)। অফ: কোনো ছবি নেদেখুৱায়।', 'চালু: বিজ্ঞানের উত্তরের নিচে ইন্টারনেট থেকে প্রাসঙ্গিক ছবি আসে (পাওয়া গেলে)। বন্ধ: কোনো ছবি দেখাবে না।'],
    ['Kam data mode', 'Low data mode', 'কম ডাটা ম’ড', 'কম ডেটা মোড'],
    ['On: video aur image band, sirf text, kam internet kharch hoga. Auto: phone ka Data Saver on ho to apne aap on. Off: sab normal.', 'On: no videos or images, text only, uses less internet. Auto: turns on with your phone\'s Data Saver. Off: everything as usual.', 'অন: ভিডিঅ’ আৰু ছবি বন্ধ, কেৱল লিখনি, কম ইণ্টাৰনেট। স্বয়ংক্ৰিয়: ফোনৰ Data Saver অন থাকিলে নিজে অন হয়। অফ: সকলো সাধাৰণ।', 'চালু: ভিডিও ও ছবি বন্ধ, শুধু লেখা, কম ইন্টারনেট। স্বয়ংক্রিয়: ফোনের Data Saver চালু থাকলে নিজে চালু হয়। বন্ধ: সব স্বাভাবিক।'],
    ['Recall AI: bolne ka tareeka', 'Recall AI: how you speak', 'Recall AI: কোৱাৰ ধৰণ', 'Recall AI: বলার পদ্ধতি'], ['AI ko recording bhejo', 'Send recording to AI', 'AI লৈ ৰেকৰ্ডিং পঠাওক', 'AI-কে রেকর্ডিং পাঠান'], ['Text mein badlo', 'Turn into text', 'লিখনিলৈ সলাওক', 'লেখায় বদলান'],
    ['AI ko recording bhejo: aapki awaaz AI (Gemini) ko jati hai, Hindi, English, Assamese aur Bengali mein achha chalta hai. Text mein badlo: browser bole hue ko box mein text likhta hai, aap use theek karke bhejte ho, sirf text AI ko jata hai (Chrome ya Edge).', 'Send recording to AI: your voice goes to the AI (Gemini); works well in Hindi, English, Assamese and Bengali. Turn into text: the browser writes what you say in a box, you correct it, and only the text goes to the AI (Chrome or Edge).', 'AI লৈ ৰেকৰ্ডিং পঠাওক: আপোনাৰ মাত AI (Gemini) লৈ যায়; হিন্দী, ইংৰাজী, অসমীয়া আৰু বাংলাত ভাল চলে। লিখনিলৈ সলাওক: ব্ৰাউজাৰে কোৱা কথা লিখে, আপুনি শুধৰাই পঠায়, কেৱল লিখনিহে AI লৈ যায় (Chrome বা Edge)।', 'AI-কে রেকর্ডিং পাঠান: আপনার কণ্ঠ AI (Gemini)-এর কাছে যায়; হিন্দি, ইংরেজি, অসমীয়া ও বাংলায় ভালো চলে। লেখায় বদলান: ব্রাউজার আপনার কথা লেখে, আপনি ঠিক করে পাঠান, শুধু লেখা AI-এর কাছে যায় (Chrome বা Edge)।'],
    ['"Suno" button: awaaz', '"Listen" button: voice', '"শুনক" বুটাম: মাত', '"শুনুন" বোতাম: কণ্ঠ'], ['Phone ki awaaz, na ho to AI', 'Phone voice, else AI', 'ফোনৰ মাত, নাথাকিলে AI', 'ফোনের কণ্ঠ, না থাকলে AI'], ['Hamesha AI awaaz', 'Always AI voice', 'সদায় AI মাত', 'সবসময় AI কণ্ঠ'], ['Sirf phone ki awaaz', 'Phone voice only', 'কেৱল ফোনৰ মাত', 'শুধু ফোনের কণ্ঠ'],
    ['AI awaaz sirf tab chalti hai jab parent ki Gemini key lagi ho (BYOAK), uska kharcha parent ki key se hota hai. Assamese ke liye aksar phone mein awaaz nahi hoti, isliye wahan AI awaaz kaam aati hai.', 'The AI voice works only when a parent\'s Gemini key is added (BYOAK), and its cost is on that key. Phones often have no Assamese voice, so the AI voice helps there.', 'অভিভাৱকৰ Gemini key লগোৱা থাকিলেহে (BYOAK) AI মাত চলে, খৰচ সেই key ৰ পৰা হয়। বহু ফোনত অসমীয়া মাত নাথাকে, তেতিয়া AI মাত কামত আহে।', 'অভিভাবকের Gemini key লাগানো থাকলে (BYOAK) তবেই AI কণ্ঠ চলে, খরচ সেই key থেকে হয়। অনেক ফোনে অসমীয়া কণ্ঠ থাকে না, তখন AI কণ্ঠ কাজে লাগে।'],
    ['Parent ki Gemini key aur AI ke advanced features.', 'Parent\'s Gemini key and advanced AI features.', 'অভিভাৱকৰ Gemini key আৰু AI ৰ উন্নত সুবিধা।', 'অভিভাবকের Gemini key ও AI-এর উন্নত সুবিধা।'],
    ['Jonaki ke baare me', 'About Jonaki', 'Jonaki ৰ বিষয়ে', 'Jonaki সম্পর্কে'], ['Jonaki kya hai', 'What is Jonaki', 'Jonaki কি', 'Jonaki কী'], ['Faculty', '', 'শিক্ষকমণ্ডলী', 'শিক্ষকমণ্ডলী'], ['Developer', '', 'ডেভেলপাৰ', 'ডেভেলপার'], ['Topper', '', 'টপাৰ', 'টপার'],
    // mentor page
    ['Mentor tumhe padhai ke sandesh bhej sakta hai: tumhari screen par sawaal ya kaam aayega, aur tum photo ya awaaz se jawab de sakte ho.', 'A mentor can send you study messages: a question or task appears on your screen and you can answer with a photo or your voice.', 'মেণ্টৰে আপোনালৈ পঢ়াৰ বাৰ্তা পঠাব পাৰে: স্ক্ৰীনত প্ৰশ্ন বা কাম আহিব, ফটো বা মাতেৰে উত্তৰ দিব পাৰিব।', 'মেন্টর আপনাকে পড়ার বার্তা পাঠাতে পারেন: স্ক্রিনে প্রশ্ন বা কাজ আসবে, ছবি বা কণ্ঠে উত্তর দিতে পারবেন।'],
    ['Code banao aur apne mentor ko do. Mentor ke code daalne ke baad yahan tumhe use manzoor karna hoga.', 'Make a code and give it to your mentor. After the mentor enters it, approve them here.', 'এটা ক’ড বনাই মেণ্টৰক দিয়ক। মেণ্টৰে ক’ড দিয়াৰ পিছত ইয়াত অনুমোদন কৰিব লাগিব।', 'একটি কোড বানিয়ে মেন্টরকে দিন। মেন্টর কোড দেওয়ার পর এখানে অনুমোদন করতে হবে।'],
    ['Mentor code banao', 'Make mentor code', 'মেণ্টৰ ক’ড বনাওক', 'মেন্টর কোড বানান'], ['Ye code apne mentor ko do', 'Give this code to your mentor', 'এই ক’ডটো মেণ্টৰক দিয়ক', 'এই কোডটি মেন্টরকে দিন'],
    ['Code copy karo', 'Copy code', 'ক’ড কপি কৰক', 'কোড কপি করুন'], ['Naya code', 'New code', 'নতুন ক’ড', 'নতুন কোড'], ['Abhi koi mentor juda nahi hai.', 'No mentor connected yet.', 'এতিয়ালৈ কোনো মেণ্টৰ সংযুক্ত নাই।', 'এখনও কোনো মেন্টর যুক্ত নেই।'],
    ['Request aayi hai: pehchano to manzoor karo.', 'You have a request: approve it if you know the person.', 'অনুৰোধ আহিছে: চিনি পালে অনুমোদন কৰক।', 'অনুরোধ এসেছে: চিনলে অনুমোদন করুন।'],
    ['Manzoor kiya hua mentor tumhe sandesh bhej sakta hai. Tum jab chaho use hata sakte ho.', 'An approved mentor can send you messages. You can remove them any time.', 'অনুমোদিত মেণ্টৰে বাৰ্তা পঠাব পাৰে। যিকোনো সময়তে আঁতৰাব পাৰিব।', 'অনুমোদিত মেন্টর বার্তা পাঠাতে পারেন। যখন খুশি সরাতে পারবেন।'],
    ['judna chahta hai', 'wants to connect', 'সংযুক্ত হ’ব বিচাৰে', 'যুক্ত হতে চান'], ['Manzoor karo', 'Approve', 'অনুমোদন কৰক', 'অনুমোদন করুন'], ['Hatao', 'Remove', 'আঁতৰাওক', 'সরান'], ['Mana karo', 'Decline', 'নাকচ কৰক', 'প্রত্যাখ্যান করুন'],
    ['Taaza karo', 'Refresh', 'সতেজ কৰক', 'রিফ্রেশ করুন'], ['Mentor band karo', 'Turn off mentor', 'মেণ্টৰ বন্ধ কৰক', 'মেন্টর বন্ধ করুন'], ['Load ho raha hai…', 'Loading…', 'ল’ড হৈ আছে…', 'লোড হচ্ছে…'],
    ['Code ban gaya. Ye code mentor ko do.', 'Code made. Give it to your mentor.', 'ক’ড হ’ল। মেণ্টৰক দিয়ক।', 'কোড তৈরি। মেন্টরকে দিন।'], ['Mentor band ho gaya.', 'Mentor turned off.', 'মেণ্টৰ বন্ধ হ’ল।', 'মেন্টর বন্ধ হয়েছে।'],
    ['Is mentor ko hata dein? Wo ab sandesh nahi bhej payega.', 'Remove this mentor? They will not be able to send messages.', 'এই মেণ্টৰক আঁতৰাবনে? তেওঁ আৰু বাৰ্তা পঠাব নোৱাৰিব।', 'এই মেন্টরকে সরাবেন? তিনি আর বার্তা পাঠাতে পারবেন না।'],
    ['Kya tum is mentor ko jaante ho? Ye tumhe padhai ke sandesh bhej sakega.', 'Do you know this mentor? They will be able to send you study messages.', 'আপুনি এই মেণ্টৰক চিনে নেকি? তেওঁ পঢ়াৰ বাৰ্তা পঠাব পাৰিব।', 'আপনি কি এই মেন্টরকে চেনেন? তিনি পড়ার বার্তা পাঠাতে পারবেন।'],
    ['Mentor band karein? Mentor aur uske sandesh sab hat jayenge.', 'Turn off mentor? Mentors and their messages will be removed.', 'মেণ্টৰ বন্ধ কৰিবনে? মেণ্টৰ আৰু বাৰ্তা সকলো আঁতৰিব।', 'মেন্টর বন্ধ করবেন? মেন্টর ও বার্তা সব মুছে যাবে।'],
    ['Naya code banane par purane code se jude mentor hat jayenge. Pakka?', 'A new code removes mentors connected with the old one. Continue?', 'নতুন ক’ডে পুৰণা ক’ডৰ মেণ্টৰক আঁতৰাব। নিশ্চিতনে?', 'নতুন কোড পুরোনো কোডের মেন্টরদের সরিয়ে দেবে। নিশ্চিত?'],
    // parent box and dashboard (written in English in parentlink.js)
    ['Parent', '', 'অভিভাৱক', 'অভিভাবক'], ['My parent is my mentor', '', 'মোৰ অভিভাৱকেই মোৰ মেণ্টৰ', 'আমার অভিভাবকই আমার মেন্টর'],
    ['Your parent can see whether you were online yesterday, how long you studied and whether you finished your Mission. The code is needed only once.', '', 'কালি আপুনি অনলাইন আছিল নে, কিমান সময় পঢ়িলে আৰু Mission সম্পূৰ্ণ হ’ল নে, সেয়া অভিভাৱকে চাব পাৰে। ক’ড এবাৰহে লাগে।', 'গতকাল আপনি অনলাইনে ছিলেন কি না, কতক্ষণ পড়েছেন ও Mission শেষ হয়েছে কি না, অভিভাবক দেখতে পারেন। কোড একবারই লাগে।'],
    ["On your parent's phone: Kid > I am parent > Not Kid, then this code (valid for 15 minutes)", '', 'অভিভাৱকৰ ফোনত: শিশু > মই অভিভাৱক > ডাঙৰ ছাত্ৰ, তাৰ পিছত এই ক’ড (১৫ মিনিটলৈ)', 'অভিভাবকের ফোনে: শিশু > আমি অভিভাবক > বড় শিক্ষার্থী, তারপর এই কোড (১৫ মিনিট পর্যন্ত)'],
    ["Code from your child's phone (Mentor page > My parent is my mentor)", '', 'সন্তানৰ ফোনৰ ক’ড (মেণ্টৰ পৃষ্ঠা > মোৰ অভিভাৱকেই মোৰ মেণ্টৰ)', 'সন্তানের ফোনের কোড (মেন্টর পাতা > আমার অভিভাবকই আমার মেন্টর)'],
    ['Connect', '', 'সংযোগ কৰক', 'যুক্ত করুন'], ['← Course screen', '', '← পাঠ্যক্ৰম স্ক্ৰীন', '← কোর্স স্ক্রিন'], ['Refresh', '', 'সতেজ কৰক', 'রিফ্রেশ করুন'], ['Add another child', '', 'আন এটি সন্তান যোগ কৰক', 'আরেকটি সন্তান যোগ করুন'],
    ['(connected)', '', '(সংযুক্ত)', '(যুক্ত)'], ['wants to connect', '', 'সংযুক্ত হ’ব বিচাৰে', 'যুক্ত হতে চান'], ['Approve', '', 'অনুমোদন কৰক', 'অনুমোদন করুন'], ['Remove', '', 'আঁতৰাওক', 'সরান'],
    ["Open the Mentor page on your child's phone and tap", '', 'সন্তানৰ ফোনত মেণ্টৰ পৃষ্ঠা খুলি টিপক', 'সন্তানের ফোনে মেন্টর পাতা খুলে চাপুন'],
    ['There is no data for yesterday because you connected today. It will show from tomorrow.', '', 'আজি সংযোগ কৰা বাবে কালিৰ তথ্য নাই। কাইলৈৰ পৰা দেখা যাব।', 'আজ যুক্ত হওয়ায় গতকালের তথ্য নেই। আগামীকাল থেকে দেখাবে।'],
    ['Online yesterday', '', 'কালি অনলাইন আছিল', 'গতকাল অনলাইনে ছিল'], ['Not online yesterday', '', 'কালি অনলাইন নাছিল', 'গতকাল অনলাইনে ছিল না'], ['Studied yesterday', '', 'কালিৰ পঢ়া', 'গতকালের পড়া'], ["Yesterday's Mission", '', 'কালিৰ Mission', 'গতকালের Mission'],
    ['Last 7 days', '', 'যোৱা ৭ দিন', 'গত ৭ দিন'], ['minutes', '', 'মিনিট', 'মিনিট'], ['Yest.', '', 'কালি', 'কাল'],
    ['Sun', '', 'দেও', 'রবি'], ['Mon', '', 'সোম', 'সোম'], ['Tue', '', 'মঙ্গল', 'মঙ্গল'], ['Wed', '', 'বুধ', 'বুধ'], ['Thu', '', 'বৃহ', 'বৃহ'], ['Fri', '', 'শুক্ৰ', 'শুক্র'], ['Sat', '', 'শনি', 'শনি']
  ];
  // sentences with a number or a name in them: [pattern, English, Assamese, Bengali]
  const RULES = [
    [/^(\d+) chapters?$/, m => m[1] + (m[1] === '1' ? ' chapter' : ' chapters'), m => m[1] + ' টা অধ্যায়', m => m[1] + 'টি অধ্যায়'],
    [/^(.+) · Class (\d+) · (\w+) medium$/, m => m[0], m => m[1] + ' · শ্ৰেণী ' + m[2] + ' · ' + m[3] + ' মাধ্যম', m => m[1] + ' · শ্রেণি ' + m[2] + ' · ' + m[3] + ' মাধ্যম'],
    [/^(Completed|Not completed) · (\d)\/3$/, m => m[0], m => (m[1] === 'Completed' ? 'সম্পূৰ্ণ' : 'অসম্পূৰ্ণ') + ' · ' + m[2] + '/3', m => (m[1] === 'Completed' ? 'সম্পূর্ণ' : 'অসম্পূর্ণ') + ' · ' + m[2] + '/3'],
    [/^Last online yesterday: (.+)$/, m => m[0], m => 'কালি শেষবাৰ অনলাইন: ' + m[1], m => 'গতকাল শেষবার অনলাইন: ' + m[1]]
  ];
  let lang = 'en';
  try { const v = g.localStorage.getItem(KEY); if (LANGS[v]) lang = v; } catch (e) {}
  const col = { en: 1, as: 2, bn: 3 }[lang], MAP = new Map(ROWS.map(r => [r[0], r]));
  function t(s) {
    if (!col) return s;
    const k = String(s).trim().replace(/\s+/g, ' '); if (!k) return s;
    let out = null; const r = MAP.get(k);
    if (r) out = r[col] || null; else for (const rule of RULES) { const m = k.match(rule[0]); if (m) { out = rule[col](m); break; } }
    if (out === null) return s;
    const a = String(s).match(/^\s*/)[0], b = String(s).match(/\s*$/)[0];
    return a + out + b;
  }
  // Inside #app only the phase 1 screens are translated; lessons, questions and games are left alone.
  function appAllowed() {
    try { return !USER || !COURSE || VIEW === 'settings' || VIEW === 'mentor' || (VIEW === 'home' && NAV.page === 'home'); } catch (e) { return true; }
  }
  const skip = e => !e || !!e.closest('script,style,textarea,.seofoot,[data-noi18n]') || (!!e.closest('#app') && !appAllowed());
  const ATTRS = ['placeholder', 'aria-label', 'title'];
  function text(n) { if (skip(n.parentElement)) return; const v = t(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; }
  function walk(n) {
    if (n.nodeType === 3) return text(n);
    if (n.nodeType !== 1) return;
    for (const e of [n, ...n.querySelectorAll('[placeholder],[aria-label],[title]')]) for (const a of ATTRS) { const v = e.getAttribute(a); if (v && !skip(e)) { const x = t(v); if (x !== v) e.setAttribute(a, x); } }
    const w = d.createTreeWalker(n, 4); let x; while ((x = w.nextNode())) text(x);
  }
  const pickerHTML = () => `<div class="chips" role="group" aria-label="App language" data-noi18n style="justify-content:center;margin-top:14px">${Object.keys(LANGS).map(k => `<button class="chip" data-uilang="${k}" aria-pressed="${k === lang}">${LANGS[k]}</button>`).join('')}</div>`;
  d.addEventListener('click', e => {
    const b = e.target && e.target.closest ? e.target.closest('[data-uilang]') : null; if (!b || b.dataset.uilang === lang) return;
    try { g.localStorage.setItem(KEY, b.dataset.uilang); } catch (x) { return; }
    g.location.reload();
  });
  if (col) {
    d.documentElement.lang = lang;
    const ask = g.confirm; if (ask) g.confirm = m => ask.call(g, t(m));
    new g.MutationObserver(list => { for (const m of list) { if (m.type === 'characterData') text(m.target); else if (m.type === 'attributes') walk(m.target); else m.addedNodes.forEach(walk); } })
      .observe(d.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    if (d.body) walk(d.body);
  }
  g.I18N = { t, pickerHTML, lang: () => lang, _rows: ROWS };
})(window);

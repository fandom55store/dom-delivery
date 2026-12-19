// Read-only snapshot of the active products on the store (title, page handle, price in EGP), 2026-12-19.
// Regenerate when prices change; the game never talks to the store and holds no token.
// Framed prints are left out: their price depends on the size.
const G={
 hoodie:['هودي',[
  ["Berserk skin","berserk-skin",1095],["Bizarre Bloodline Zip Hoodie","bizarre-bloodline-zip-hoodie",1099],["Black Basic Hoodie","black-basic-hoodie",699],
  ["Black Toji","hoodie-toji",899],["Embroidery Berserk","embroidery-berserk",999],["Eren Freedom","eren-freedom",1049],["Exclusive Naruto","exclusive-naruto",1095],
  ["Exclusive Sasuke","exclusive-sasuke",999],["Freedom Black Hoodie","freedom-black-hoodie",1149],["GEAR 5 ULTIMATE","gear-5-ultimate",999],
  ["Geto Embroidery","geto-embroidery",1049],["Gojo Summer","gojo-summer-hoodie",799],["Golden Dominance Zip Hoodie","golden-dominance-zip-hoodie",1099],
  ["Gon — The Price of the Vow","gon-the-price-of-the-vow",1095],["Grand Line — Patched Edition","grand-line-patched-edition",1095],["Green PINE","green-pine",999],
  ["Green zipper","green-zipper",749],["Grimmjow Embroidered","grimmjow-embroidered",899],["Gyro Zeppeli","gyro-zeppeli",1049],["HxH mission Chimera","hxh-mission-chimera",999],
  ["Ichigo Full Embroidery","ichigo-full-embroidery",999],["JOTARO","jotaro",999],["Killua — Zoldyck Bloodline","killua-zoldyck-bloodline",1195],
  ["Kurapika — Scarlet Judgment","kurapika-scarlet-judgment",1095],["Levi’s Embroidery","levi-s-embroidery",1049],["Mahito","mahito",1049],
  ["Mortal Skin — Zip Hoodie","mortal-sin-double-zip-hoodie",1149],["Musashi Miyamoto Hoodie","musashi-miyamoto-hoodie",1049],["Navy MIDNIGHT","navy-midnight",999],
  ["Patched One Piece Hoodie","patched-one-piece-hoodie",1095],["Pink Basic Hoodie","pink-basic-hoodie",699],["Pink Zipper","pink-zipper",749],["Rambling AOT","rambling-aot",1049],
  ["Red zipper","red-zipper",749],["Spiders Hoodie","spiders-hoodie",1195],["Strawhat Solidarity hoodie","strawhat-solidarity-hoodie",999],["Titan Hoodie","titan-hoodie",999],
  ["ULTIMATE BERSERK HOODIE V1","ultimate-berserk-hoodie-v1",999],["ULTIMATE BERSERK HOODIE V2","ultimate-berserk-hoodie-v2",1149],["Ulquiorra Cifer","ulquiorra-cifer",999],
  ["White Basic Hoodie","white-basic-hoodie",699],["White Toji","white-toji",899],["Yuji Vessel Hoodie","yuji-vessel-hoodie",1149],
  ["ZORO — SANTORYU Hoodie","zoro-santoryu-hoodie",1149],["Zipper - Brown","zipper-brown",749],["Zoro — King of Hell Zip Hoodie","zoro-king-of-hell-zip-hoodie",1149]]],
 jacket:['جاكيت',[
  ["Freedom Black Jacket","freedom-jacket-black",1149],["Freedom mint-green Jacket","freedom-jacket-mint-green-%F0%9F%92%9A",1149],
  ["Guts Puffer Jacket - Berserk","guts-puffer-jacket-berserk",1499]]],
 sticker:['ستيكر',[
  ["Blade Skull","blade-skull",15],["Blindfolded Sorcerer Sprint","blindfolded-sorcerer-sprint",15],["Brutal Crest Mark","brutal-crest-mark",15],["Crimson Cloud","crimson-cloud",15],
  ["Crimson Crescent Blade","crimson-crescent-blade",15],["Crossed Reaper Sigil","crossed-reaper-sigil",15],["Cursed Arm Manifestation","cursed-arm-manifestation",15],
  ["Hollow Mask Icon","crossed-reaper-sigil-copy",15],["Hunter License Card","hunter-license-card",15],["Hunter Logo","hunter-logo",15],["Joyful Ascension","joyful-ascension",15],
  ["Scarlet Core Symbol","scarlet-core-symbol",15],["Winged Vanguard","winged-vanguard",15]]],
 knit:['تريكو',[
  ["D. WILL KNIT","d-will-knit",949],["Godspeed Knit","godspeed-knit",1049],["HAND OF FATE KNIT","hand-of-fate-knit",999],["The Gate Keeper","solo-kint-the-gate-keeper",1049],
  ["Zoro Third Blade","zoro-third-blade-knit",999]]],
 sweat:['سويت شيرت',[
  ["AOT Green Zip-Up","aot-zip-up-black-copy",999],["AOT zip up Black","aot-zip-up-black",999],["Berserk Fleece","berserk-flecee",999,"فليس"],
  ["Blue Lock Sweater","blue-lock-sweater",899],["Paradis Quarter Zip-Up","paradis-quarter-zip-up",999],["Purple Basic Sweatshirt","purple-basic-sweatshirt",799],
  ["Ryuk Embroidered","ryuk-embroidered",849],["Vinland Saga","vinland-saga",949],["Yuta","yuta",849]]],
 tee:['تيشيرت',[
  ["99 Killua Long Sleeve","99-killua-long-sleeve-t-shirt",750],["Aki Hayakawa","aki-hayakawa-t-shirt",750],["Armor of Agony","armor-of-agony-t-shirt",750],
  ["Asta Red","asta-red-t-shirt",750],["BAKI HANMA // THE OGRE'S BLOOD","baki-hanma-the-ogres-blood-t-shirt",750],
  ["BELLION // THE GRAND MARSHAL","bellion-the-grand-marshal-t-shirt",750],["BERSERK: FATE & BETRAYAL","berserk-fate-and-betrayal-t-shirt",750],
  ["Basic Baby Blue Tee","basic-baby-blue-t-shirt",450],["Basic Black Tee","basic-black-t-shirt",450],["Basic Brown Tee","basic-brown-t-shirt",450],
  ["Basic Gray Tee","basic-gray-t-shirt",450],["Basic Green Tee","basic-green-t-shirt",450],["Basic Pink Tee","basic-pink-t-shirt",450],["Basic Red Tee","basic-red-t-shirt",450],
  ["Basic White Tee","basic-white-t-shirt",450],["Basic Yellow Tee","basic-yellow-t-shirt",450],["Beige Basic","beige-basic",700],["Berserk ARMOR","berserk-armor-t-shirt",750],
  ["Berserk Custom","berserk-cusotm-t-shirt",750],["Berserk Special Back","berserk-spacial-back-t-shirt",750],["Berserk v4","berserk-v4-t-shirt",750],
  ["Berserk-D","berserk-d-t-shirt",750],["Black Tokyo ghoul","black-tokyo-ghoul-t-shirt",750],["Bleach v1","bleach-v1-t-shirt",750],["Blind Faith","blind-faith-t-shirt",750],
  ["Brown Basic","brown-basic",700],["Byakuya Kuchiki Bankai","byakuya-kuchiki-bankai-t-shirt",750],["CHAINSAW MAN-PREMIUM EDITION","chainsaw-man-premium-edition-t-shirt",750],
  ["Crimson Sacrifice","crimson-sacrifice-t-shirt",750],["Custom Gon Tee","custom-gon-t-shirt",750],["Custom Killua Tee","custom-killua-t-shirt",750],
  ["EREN: THE FOUNDER","eren-the-founder-t-shirt",750],["Eclipse.04","eclipse-04-t-shirt",750],["Eren Yeager typo","eren-yeager-typo-t-shirt",750],
  ["Eren Yeager v1","eren-yeager-v1-t-shirt",750],["Eren tataki","eren-tataki-t-shirt",750],["FEITAN.EXE","feitan-exe-t-shirt",750],["Forest Division","forest-division-t-shirt",750],
  ["Frieren \"Beyond Journey's End\" WHITE","2-white",700],["GUTS ACID","guts-acid-t-shirt",750],["Gaara","gara-t-shirt",750],["Goku","goku-t-shirt",750],
  ["Gray Basic","gray-basic",700],["Green Basic","green-basic",700],["Green Gon","green-gon-t-shirt",750],
  ["Griffith Band of the Hawk BLack","griffith-band-of-the-hawk-black-t-shirt",750],["Griffith Hawk of Light BLACK","griffith-hawk-of-light-black-t-shirt",750],
  ["Griffith Hawk of Light WHITE","griffith-hawk-of-light-white-t-shirt",750],["Gyomei Tee Red","gyomei-red-t-shirt",750],["Hisoka tee","hisoka-t-shirt",750],
  ["Hollow State","hollow-state-t-shirt",750],["IGRIS Legendary","igris-legendary-t-shirt",750],["JJK","jjk-t-shirt",750],["JOJO","jojo-t-shirt",750],
  ["Kaiju No. 8","kijon-8-t-shirt",750],["Kenpachi Zaraki","kenpachi-zaraki-t-shirt",750],["Killua 99 Navy","killua-99-navy-t-shirt",750],
  ["Killua 99 White","killua-99-white-t-shirt",750],["Kurapika","kurapika-t-shirt",750],["LEGENDARY BROLY TEE","legendary-proliy-t-shirt",750],
  ["LUFFY - STRAW HAT","luffy-straw-hat-t-shirt",750],["LUFFY THUNDER","luffy-thunder-t-shirt",750],["LUFFY: THE GOLDEN BOY","luffy-the-golden-boy-t-shirt",750],
  ["Luffy Gear5","luffy-gear5-t-shirt",750],["MAKIMA // THE CONTROL DEVIL","makima-the-control-devil-t-shirt",750],
  ["Mahoraga \"Eight-Handled Sword\" WHITE","mahoraga-eight-handled-sword-white-t-shirt",750],["Midoriya","midoriya-t-shirt",750],["Musashi Miyamoto","musashi-miyamoto-t-shirt",750],
  ["Muzan Oversized T-shirt","muzan-stone-washed-oversized-t-shirt",750],["Naruto","naruto-t-shirt",750],["Naruto acid","naruto-acid-t-shirt",750],
  ["Neon Genesis Evangelion","neo",700],["One For all","one-for-all-t-shirt",750],["PLUS ULTRA","plus-ultra-t-shirt",750],["Path to Freedom Tee","path-to-freedom-t-shirt",750],
  ["Phantom Troupe spiders","phantom-troupe-spiders-t-shirt",750],["Remains - Attack on Titan","remains-attack-on-titan-t-shirt",750],["Shadow Monarch","shadow-monarch-t-shirt",750],
  ["Solo V2","solo-v2-t-shirt",750],["Sorcerer Killer","sorcerer-killer-t-shirt",750],["Sukuna Lava","sukuna-lava-t-shirt",750],["Sukuna v1","sukuna-v1-t-shirt",750],
  ["TANJIRO - PREMIUM Tee","tanjiro-premium-t-shirt",750],["THE FRACTURED SOUL // EREN JAEGER","the-fractured-soul-eren-jaeger-t-shirt",750],
  ["TOJI: ZENIN REJECT","toji-zenin-reject-t-shirt",750],["TOMIOKA T-SHIRT","tomioka-t-shirt",750],["The Duality Tee // Guts & Griffith","the-duality-guts-and-griffith-t-shirt",750],
  ["The Henley Long Sleeve – Black","the-henley-long-sleeve-black",850],["The Henley Long Sleeve – White","the-henley-long-sleeve-white",850],
  ["The Six Eyes Awakening Tee","the-six-eyes-awakening-t-shirt",750],["Tokyo Ghoul \"Kagune Spine\"","tokyo-ghoul",750],["True Warrior","true-warrior-t-shirt",750],
  ["Ultimate Berserk tee","ultimate-berserk-t-shirt",750],["Unchained","unchained-t-shirt",750],["VEGETA-Ultra Ego","vgeta-ultra-ego-t-shirt",750],
  ["White Monster","white-monstar-t-shirt",750],["Winds of Rage Tee","winds-of-rage-t-shirt",750],["Yhwach Quincy King","yhwach-quincy-king-t-shirt",750],
  ["ZORO - THREE SWORDS","zoro-three-swords-t-shirt",750],["Zenitsu","zenitsu-t-shirt",750],["Zoro Ashura Mode","zoro-ashura-mode-t-shirt",750],
  ["Zoro Exclusive","zoro-exclusive-t-shirt",750],["Zoro Fandom Edition","zoro-fandom-edition-t-shirt",750],["berserk hand","berserk-hand-t-shirt",750],
  ["bluelock black","bluelock-black-t-shirt",750],["bluelock white","bluelock-white-t-shirt",750],["limitless","limitless-t-shirt",750]]],
 cap:['كاب',[
  ["Akatsuki cap","naruoto-cap",220],["BANKAI Cap","bankai-cap",220],["Berserk Cap","cap-berserk",220],["Death Note Cap","death-note-cap",270],["Frieren cap","frieren-cap",270],
  ["Hidden Leaf cap","hidden-leaf-cap",220],["HxH cap","hxh-cap",270],["One piece cap","one-piece-cap",270],["Soul Eater Cap","soul-eater-cap",270],["Sukuna Cap","sukuna-cap",220],
  ["Survey Corps Cap","survey-corps-cap",270],["Uchiha clan cap","uchiha-clan-cap",220]]],
 key:['ميدالية',[
  ["ATTACK ON TITAN","attack-on-titan",60],["BERSERK","berserk",60],["LUFFY STRAW HAT","luffy-straw-hat",60]]],
 jeans:['جينز',[
  ["Balloon Jeans — Black","balloon-jeans-black",999],["Ice Wash Balloon Jeans — Pale Blue","ice-wash-balloon-jeans-pale-blue",999],
  ["Vintage Wash Balloon Jeans — Faded Indigo","vintage-wash-balloon-jeans-faded-indigo",999],["Vintage Wash Balloon Jeans — Light Blue","vintage-wash-balloon-jeans-light-blue",999],
  ["Vintage Wash Balloon Jeans — Washed Olive","vintage-wash-balloon-jeans-washed-olive",999]]],
 pants:['بنطلون',[
  ["Basic Pants","basic-pants",600],["Berserk Piping Barrel Summer","berserk-piping-barrel",900],["Chains Pants","chains-pants",849],["Demon Slayer Pants","demon-slayer-pants",750],
  ["Heavy Straight Pants - Black","straight-leg-pants-black",790],["Heavy Straight Pants - Gray","straight-leg-pants-gray",790],
  ["Light Straight Pants - Black","summer-straight-pants-black",750],["Light Straight Pants - Brown","summer-straight-pants-brown",680],
  ["Light Straight Pants - Gray","summer-straight-pants-gray",680],["Naruto Straight Pants","straight-pants-naruto",785],["Sasuke Straight Pants","straight-pants-naruto-1",680],
  ["Sweat Pants Sasuke","pants-sasuke",450],["Sweatpants - Black","sweatpants-black",799],["Sweatpants - Brown","sweatpants-brown",799],
  ["The Utility Jogger Black Heavy","the-utility-jogger-black-heavy",870],["The Utility Jogger Black summer","the-utility-jogger-black",870],
  ["The Utility Jogger Gray Heavy","the-utility-jogger-gray-heavy",870],["The Utility Jogger Silver summer","the-utility-jogger-silver",870],["Zoro Pants","zoro-pants",750]]],
 lamp:['لمبة ظل',[
  ["Batman shadow Lamp","bat-man-shadow-lamp",1200],["Goku Super Saiyajin shadow lamp","goku-super-saiyajin-shadow-lamp",1200],
  ["Luffy Gear 5 Shadow Lamp","luffy-gear-5-shadow-lamp",1200],["Pain (Naruto)- Shadow Lamp","pain-naruto-shadow-lamp",1200],
  ["Uchiha Itachi Shadow Lamp","uchiha-itachi-shadow-lamp",1200],["Zoro Shadow Lamp","zoro-shadow-shadow-lamp",1200]]],
 socks:['شراب',[
  ["Socks AOT","socks-aot",100],["Socks Banki","socks-banki",100],["Socks Berserk","bereserk",100],["Socks Bleach","bleach",100],["Socks Death Note","death-note",100],
  ["Socks HunterXHunter","hunterxhunter",100],["Socks JJK","jjk",100],["Socks Naruto","naruto-1",100],["Socks Vinland Saga","vinland-saga-1",100]]]
};
export const SHELF=Object.fromEntries(Object.entries(G).map(([type,[kind,rows]])=>[type,rows.map(([title,handle,price,k])=>({type,title,handle,price,kind:k||kind,url:'https://thefandom.co/products/'+handle}))]));
export const PRODUCTS=Object.values(SHELF).flat();

// ==UserScript==
// @name         Telegram NFT Web Tool
// @namespace    http://tampermonkey.net/
// @version      1.1
// @author       @sheldygg
// @match        https://t.me/nft/*
// @downloadURL https://raw.githubusercontent.com/sheldygg/telegram-nft-web-info-extender/main/index.js
// @updateURL https://raw.githubusercontent.com/sheldygg/telegram-nft-web-info-extender/main/index.js
// @homepage  https://t.me/base64
// @grant        GM_xmlhttpRequest
// @connect      toncenter.com
// @require      https://cdn.jsdelivr.net/npm/tonweb@0.0.66/dist/tonweb.js
// Initial code taken from https://raw.githubusercontent.com/meowearmuff/Telegram-NFT-Web-Tool/main/script.js
// ==/UserScript==

(function() {
    'use strict';

    var config = {
        "backdrops": true,
        "collection": true,
        "id": true
    }

    var backdrops = {
        "Black": ["#363738", "#0e0f0f", "#6c6868", "#8c8f91"],
        "Electric Purple": ["#ca70c6", "#9662d4", "#620fb4", "#ebceff"],
        "Lavender": ["#b789e4", "#8a5abc", "#5b10ab", "#e8d1ff"],
        "Cyberpunk": ["#858ff3", "#865fd3", "#4318a6", "#e0d9ff"],
        "Electric Indigo": ["#a980f3", "#5b62d8", "#3722ab", "#d8d8ff"],
        "Neon Blue": ["#7596f9", "#6862e4", "#2828bc", "#cfddff"],
        "Navy Blue": ["#6c9edd", "#5c6ec9", "#1239a2", "#d3e1ff"],
        "Sapphire": ["#58a3c8", "#5379c2", "#0d45b6", "#c1deff"],
        "Sky Blue": ["#58b4c8", "#538bc2", "#07609b", "#cde8fd"],
        "Azure Blue": ["#5db1cb", "#448bab", "#025074", "#b5ecff"],
        "Pacific Cyan": ["#5abea6", "#3d95ba", "#02648d", "#b6efff"],
        "Aquamarine": ["#60b195", "#46abb4", "#035f67", "#c7fdfe"],
        "Pacific Green": ["#6fc793", "#3b9c84", "#006149", "#c6fff0"],
        "Emerald": ["#78c585", "#42a171", "#006532", "#b9f9d9"],
        "Mint Green": ["#7ecb82", "#459e5a", "#026b22", "#bdffcc"],
        "Malachite": ["#95b457", "#3d9755", "#046b06", "#c2efbe"],
        "Shamrock Green": ["#8ab163", "#559345", "#126b00", "#d5fbc8"],
        "Lemongrass": ["#aeb85a", "#559345", "#466a07", "#d8f2c2"],
        "Light Olive": ["#c2af64", "#887e45", "#594c04", "#f5ebbc"],
        "Satin Gold": ["#bf9b47", "#8d7739", "#5d3b00", "#fee4a9"],
        "Pure Gold": ["#ccab41", "#987b32", "#703c00", "#ffe5ab"],
        "Amber": ["#dab345", "#b1802a", "#7a3100", "#ffedc7"],
        "Caramel": ["#d09932", "#b77431", "#7d3600", "#ffd9b3"],
        "Orange": ["#d19a3a", "#c06f47", "#9d3907", "#ffe1c3"],
        "Carrot Juice": ["#db9867", "#c76f4f", "#8e2100", "#ffd7ca"],
        "Coral Red": ["#da896b", "#c4654f", "#891200", "#ffd9d2"],
        "Persimmon": ["#e7a75a", "#c5675f", "#ad0e00", "#ffe4d7"],
        "Strawberry": ["#dd8e6f", "#b75a60", "#a90c0c", "#ffd3d3"],
        "Raspberry": ["#e07b85", "#b65980", "#890638", "#ffd6e6"],
        "Mystic Pearl": ["#d08b6d", "#b05770", "#9b0526", "#fedde0"],
        "Fandango": ["#e28ab6", "#a4588b", "#8e054e", "#ffc7eb"],
        "Dark Lilac": ["#b17da5", "#8c577a", "#652852", "#f0c4e2"],
        "English Violet": ["#b186bb", "#875a91", "#54225f", "#e6c7ed"],
        "Moonstone": ["#7eb1b4", "#588390", "#164552", "#daf5fd"],
        "Pine Green": ["#6ba97c", "#3e7970", "#0b4833", "#d8f5e5"],
        "Hunter Green": ["#8fae78", "#4b825b", "#1c491f", "#d8f5de"],
        "Pistachio": ["#97b07c", "#5c814c", "#28471b", "#d9f2c9"],
        "Khaki Green": ["#adb070", "#6b7d54", "#39501b", "#d3e6bb"],
        "Desert Sand": ["#b39f82", "#7e735b", "#504429", "#f2e5cd"],
        "Cappuccino": ["#b1907e", "#7c6356", "#4a3226", "#ebd4c8"],
        "Rosewood": ["#b77a77", "#814c52", "#551c22", "#edcacd"],
        "Ivory White": ["#bab6b1", "#a19d97", "#665f52", "#f5f4f2"],
        "Platinum": ["#b2aea7", "#88847e", "#3d382d", "#e9e7e2"],
        "Roman Silver": ["#a3a8b5", "#7c808a", "#3f4550", "#dadfe2"],
        "Steel Grey": ["#97a2ac", "#63727c", "#334552", "#dfe4e8"],
        "Silver Blue": ["#80a4b8", "#607c91", "#15374b", "#c9e4f4"],
        "Burgundy": ["#a35e66", "#6d414a", "#340307", "#e7bcc0"],
        "Indigo Dye": ["#537991", "#416479", "#031b29", "#c2dcee"],
        "Midnight Blue": ["#5c6985", "#354057", "#030a18", "#bfcce0"],
        "Onyx Black": ["#4d5254", "#313638", "#000000", "#a9abad"],
        "Battleship Grey": ["#8c8c85", "#6c6c66", "#2b2a20", "#cfcec4"],
        "Purple": ["#ae6cae", "#844784", "#470c47", "#f3cbf3"],
        "Grape": ["#9d74c1", "#794da0", "#3e0a6b", "#e0bdfe"],
        "Cobalt Blue": ["#6088cf", "#5162b8", "#13247c", "#c2d3f5"],
        "French Blue": ["#5c9bc4", "#37739a", "#073b5c", "#c1e3f9"],
        "Turquoise": ["#5ec0b8", "#3d928e", "#11534c", "#bdf8f2"],
        "Jade Green": ["#55c49c", "#3b9977", "#044931", "#befee7"],
        "Copper": ["#d08656", "#9d6531", "#602901", "#f4d8be"],
        "Chestnut": ["#be6f54", "#994838", "#601508", "#fec6b9"],
        "Chocolate": ["#a46e58", "#74443b", "#3e0a02", "#e4b6ac"],
        "Marine Blue": ["#4e689c", "#3b4b7a", "#010821", "#bbcbf2"],
        "Tactical Pine": ["#44826b", "#2f6369", "#002624", "#b7e6d3"],
        "Gunship Green": ["#558a65", "#3d6657", "#07261d", "#b5e0d4"],
        "Dark Green": ["#516341", "#2b452f", "#000501", "#bfd1a9"],
        "Seal Brown": ["#664d45", "#47362e", "#0a0605", "#d4bcb5"],
        "Rifle Green": ["#64695c", "#4b5241", "#0f120b", "#c3c7bd"],
        "Ranger Green": ["#5f7849", "#3c4f3b", "#102209", "#b7c4b5"],
        "Camo Green": ["#75944d", "#547341", "#163701", "#cfe8b9"],
        "Feldgrau": ["#899288", "#5e6b63", "#1c261f", "#dee9e1"],
        "Gunmetal": ["#4c5d63", "#2f3b42", "#04080a", "#b6c5cc"],
        "Deep Cyan": ["#31b5aa", "#189599", "#004f4f", "#d1fffd"],
        "Mexican Pink": ["#e36692", "#c9497c", "#750230", "#ffd6e6"],
        "Tomato": ["#e6793e", "#d44e3f", "#800b00", "#ffccbd"],
        "Fire Engine": ["#f05f4f", "#c43949", "#690009", "#ffb7a6"],
        "Celtic Blue": ["#45b8ed", "#3886d9", "#003e85", "#c2e7ff"],
        "Old Gold": ["#b58d38", "#946925", "#4f3302", "#ffdd8c"],
        "Burnt Sienna": ["#d66f3c", "#b54b2d", "#6b0902", "#ffccb0"],
        "Carmine": ["#e0574a", "#a8383b", "#4f0100", "#ffb7ad"],
        "Mustard": ["#d4980d", "#c47712", "#7a2500", "#ffde9c"],
        "French Violet": ["#c260e6", "#914ed9", "#4a018a", "#ebc7ff"]
    }
    var name2address = {
        "Astral Shard": [
            "5933629604416717361",
            "0:c845e95e3a44f1083e20fd7126f318f42d8360ebecccb13180030080faf11b90"
        ],
        "B-Day Candle": [
            "5782984811920491178",
            "0:b01057d46db47edb67e7dd583152906297b6f0050a841e6ef081061b598f5cd3"
        ],
        "Berry Box": [
            "5882252952218894938",
            "0:78c77b13d4355d383cdacb71fee1524874ea284b9fa44e0c8a7183195a880f3a"
        ],
        "Big Year": [
            "6028283532500009446",
            "0:f1f92a901213fd4737e2d9ca9d7a14d552f41b02bb14cf55fbb7eba5f0888a66"
        ],
        "Bonded Ring": [
            "5870661333703197240",
            "0:8c06079134e8d9a3a03f1a91781bae954c0f15e2fa528ad219cc93f7433e193b"
        ],
        "Bow Tie": [
            "5895544372761461960",
            "0:e9c49e95030500fad5fac3c0029e80092eb3f784a5a689e065ef5bafd7fa8a44"
        ],
        "Bunny Muffin": [
            "5935936766358847989",
            "0:37fa2d485058d6c8385a228086758501e27b76218693dd3fbde421cfad2bd5dc"
        ],
        "Candy Cane": [
            "6003373314888696650",
            "0:cb33ae6dd2c852ee064083494c96d187621b14f783f3b0c24785889b99157b91"
        ],
        "Cookie Heart": [
            "6001538689543439169",
            "0:53f4f6d9051e8519c6414a7c20a3e0cba5cd2beff5fff1d9611b9500eaff65f6"
        ],
        "Crystal Ball": [
            "5841336413697606412",
            "0:2d81b8521cea93c63b912cb38069be93eba14f71059335dfc34f7560086d7eb4"
        ],
        "Cupid Charm": [
            "5868561433997870501",
            "0:342418950a3760aa48878989888135016d923a98d6e74b29aa7f41c50bb161c6"
        ],
        "Desk Calendar": [
            "5782988952268964995",
            "0:4c71f300665314af55b75fc91d130ddf24c5006961f8f9772613947945f14863"
        ],
        "Diamond Ring": [
            "5868503709637411929",
            "0:9687594f96dc93c025b10979b8ba62f9b4f6685d1f244c8713fa977426aa1a74"
        ],
        "Durov’s Cap": [
            "5915521180483191380",
            '0:fd8a466aeb13e02a3ce67411b41b44bcd11bd42636f0807acf6570ca73fc2c13'
        ],
        "Easter Egg": [
            "5773668482394620318",
            "0:309cfedd19f13f58ed318828ae964017506d4ad5b587d6f13593ae13e06fbb82"
        ],
        "Electric Skull": [
            "5846192273657692751",
            "0:0e6182626fc2bafbdd538de39845b584b5bb512475caa1696d9d42f075aa9dee"
        ],
        "Eternal Candle": [
            "5821205665758053411",
            "0:7364b348af89627b4a537eb6d1b003493ad158c18e609a78117ecf3845ab39f9"
        ],
        "Eternal Rose": [
            "5882125812596999035",
            "0:ee9b2ddb9d96335786d258c492664997ab1e745ee1f977d4655ffc848b614d96"
        ],
        "Evil Eye": [
            "5825480571261813595",
            "0:d0e838d169b4d8480c5fdb1ad9b27b17b6a7089b56e3f5d179c7f87c94d8d63e"
        ],
        "Flying Broom": [
            "5837063436634161765",
            "0:46da8d25a7ee8ecbce8d184266ef5ec17930c0c3f17910b920697da5f54b1f6a"
        ],
        "Gem Signet": [
            "5859442703032386168",
            "0:2ab45e6d64880d65a97cd0287374f32f64237c3846c909524f9ffd3134f82140"
        ],
        "Genie Lamp": [
            "5933531623327795414",
            "0:add82df2091357dbaec1de5ea1d50b14e9a826e1981301becda551a214a9415c"
        ],
        "Ginger Cookie": [
            "5983484377902875708",
            "0:427bbe46d00863a82eb807b1ff0473f4c207ce357ff1f7caecce6b04c2774354"
        ],
        "Hanging Star": [
            "5915733223018594841",
            "0:7cccbcc438540adea4f231880f0fc06ece63706e59e8baa681f343d6facd84ee"
        ],
        "Heart Locket": [
            "5868455043362980631",
            "0:b85c4ba5c5bd392dee6017a7ac32d0d64f95d9ead97394c05018db2a7dfc6974"
        ],
        "Heroic Helmet": [
            "5895328365971244193",
            "0:2544ea639b5935996df4afad6a471de5607b1991329755289a1c42213a59d803"
        ],
        "Hex Pot": [
            "5825801628657124140",
            "0:7a02d04f3ae4ed42697ca1203b5fc66a27942670e618aa8cfddac4185c6510af"
        ],
        "Holiday Drink": [
            "6003735372041814769",
            "0:793f764fd8f8cb20e379d98d52340bb1d5da38f993aa316a2d5d2f9f74ca6a1d"
        ],
        "Homemade Cake": [
            "5783075783622787539",
            "0:9e7eb8e1083dbfec7448af6966c2df596aa786fed76c781bc00c2ebaf37de405"
        ],
        "Hypno Lollipop": [
            "5825895989088617224",
            "0:bae58cba374e2f1e8782274ca8e2a965e5ebbe65a59b4b99f1b1d8a5c729a199"
        ],
        "Ion Gem": [
            "5843762284240831056",
            "0:cbec731b71ad05b9fae31c5711a222e4122397917a0efef1f681550df09369e2"
        ],
        "Ionic Dryer": [
            "5933937398953018107",
            "0:8454b05b8332f9221f5bccc92778b8baf31cce7a560ddcd12e826ff88194e9b8"
        ],
        "Jack-in-the-Box": [
            "6005659564635063386",
            "0:38d3542aa57b419f021a0db163c1de725df3f6998882bac6c9dd9730f5e5d1f4"
        ],
        "Jelly Bunny": [
            "5915502858152706668",
            "0:30cee6dea09c27aa6981b933e99d44aead1cd63c1f0447371fcf1e7967662313"
        ],
        "Jester Hat": [
            "5933590374185435592",
            "0:812bf241012000e57573d43d7b3e7fbe91068c5a6d1bf7045e56db047513b84e"
        ],
        "Jingle Bells": [
            "6001473264306619020",
            "0:9e86b919b4a0ed55ed2acaf040b2b1f1de15be86ba10c83ad2fcc64e39562d87"
        ],
        "Jolly Chimp": [
            "6005880141270483700",
            "0:9e4d224e3d73ff492bce8c82d8fa4ba2e1b187526b1af94ed35cfe038d400d4e"
        ],
        "Joyful Bundle": [
            "5870862540036113469",
            "0:8170c3e9123289cac4dbe77e0dbeddc55d0824cd5ca169a043232adc68a0f53e"
        ],
        "Kissed Frog": [
            "5845776576658015084",
            "0:d3ae8fa88096d2ee8f8e043e9bb76372b0fb7b4a71a6e737ee457181d6713fad"
        ],
        "Light Sword": [
            "5897581235231785485",
            "0:d1adfc39a60202e1ee8d69f500c79d99f589baab5936eb1c5a5d1feac742ca24"
        ],
        "Lol Pop": [
            "5170594532177215681",
            "0:bace389df2f24d116a9c5e4d745e3b1d0cb44a6dc3d9cdb1eeb2e116e85a2439"
        ],
        "Loot Bag": [
            "5868659926187901653",
            "0:84f340259fc61f95d9d02f058cbce7e5a0b1a098f6347860c9cfdb9f1b7811ba"
        ],
        "Love Candle": [
            "5915550639663874519",
            "0:ea1f04b353823f538e2f48cf440cfe07186296cbdc968dbce4a426b72bc88c04"
        ],
        "Love Potion": [
            "5868348541058942091",
            "0:fbc83bb658281df54cf1d5d17f0d09162bb219249e0ca7d33d835ac651489013"
        ],
        "Low Rider": [
            "6014675319464657779",
            "0:c23eaed0494bc29aaee4061983ba5c5575e147285735c13f4c4319deb1a9e5d4"
        ],
        "Lunar Snake": [
            "6028426950047957932",
            "0:b696c532d522b1244241c23e5909f5672cfbc0a83ab2e5cdba5e0f314bfa434d"
        ],
        "Lush Bouquet": [
            "5871002671934079382",
            "0:3694772f6565bf6cdff634c2ab90452ff71cfa7f1f304c4e6ea5af2ed677996f"
        ],
        "Mad Pumpkin": [
            "5841632504448025405",
            "0:5d94a84bcdecd814c0964964c29e1a4a0b5bb273368150e8f712d3e371ab54b1"
        ],
        "Magic Potion": [
            "5846226946928673709",
            "0:2d154f46ac67e2c78506f433a2bcde7c431be004951a019fe97590590a66e12a"
        ],
        "Mini Oscar": [
            "5879737836550226478",
            "0:99c7114c4becb585c1800cbe843c1eeeb0db2d42a0fdbbec81698a5755532bef"
        ],
        "Moon Pendant": [
            "5998981470310368313",
            "0:bba0f6be8090d9e894705b4596e161ff5639fb8a82a67c374522d0fb9d814675"
        ],
        "Nail Bracelet": [
            "5870720080265871962",
            "0:198ee50999b3fe578472a308dec61edb21c74daeba23af458a4a9760801d336e"
        ],
        "Neko Helmet": [
            "5933793770951673155",
            "0:5ac82636c19c2b54113135f2cbf2ff4ad261cd9ab4139ed665760a58891c01fd"
        ],
        "Party Sparkler": [
            "6003643167683903930",
            "0:9ad48d3d7c4f54a1357a6b033a402f7e7e4bf9d61a228b6e30d6d26815f8a01b"
        ],
        "Perfume Bottle": [
            "5913517067138499193",
            "0:c9b0df4e24184a199a16656b64129ce409f22ed7a67d5334d66d88de2e9b8775"
        ],
        "Pet Snake": [
            "6023917088358269866",
            "0:412d116d0bfdcf2f1369597e677dc8706a993b796706dddccaa316d5e9c5b3a9"
        ],
        "Plush Pepe": [
            "5936013938331222567",
            "0:46fa0e9a864014196a5e7d66f1f83ffdb10f2859bbf2ea9baeabbf14d9ce0d50"
        ],
        "Precious Peach": [
            "5933671725160989227",
            "0:388b9f22b92f4351846d519f7bb19a399a791b898501a565d039eddd11409c3f"
        ],
        "Record Player": [
            "5856973938650776169",
            "0:ebe319f9fc6a02cc3c6118931e93b7efde79ba5bb6e146f9434818dc359ba5e7"
        ],
        "Restless Jar": [
            "5870784783948186838",
            "0:f270e8242f071f3c3a2487cabed83214cd584f7ad745b999b0ac56053fa8b59d"
        ],
        "Sakura Flower": [
            "5167939598143193218",
            "0:8305b4186efde7f754f0cb00510fd62b24db8d5666c3dd2a6ba6aea15880c756"
        ],
        "Santa Hat": [
            "5983471780763796287",
            "0:1a4c847ba09ca8c038ae9982d5374a1eeb590613723a10f127ed68073c6b9601"
        ],
        "Scared Cat": [
            "5837059369300132790",
            "0:13b9419dbeb8cbbd3584e69a5514e542a94d9d9422d49ca4ecbb49f52589bd95"
        ],
        "Sharp Tongue": [
            "5841689550203650524",
            "0:70dad3b951a27873f617b7723ccb9283d24dfbb2d699c5e755d8ee479abca22b"
        ],
        "Signet Ring": [
            "5936085638515261992",
            "0:ab180f6c942a24b200fe3724438ed1f248a3744ecf24ea176e78991491965d0f"
        ],
        "Skull Flower": [
            "5839038009193792264",
            "0:5a38bf261f9632c245e3929b3ae57d4e2cf347ee99ece1871f2e6695a456a834"
        ],
        "Sleigh Bell": [
            "5981026247860290310",
            "0:5c3713024f210791c43970addf3bfdc46e37fa25c039249fce255e27a4337eeb"
        ],
        "Snake Box": [
            "6023679164349940429",
            "0:5b50ac7909a944972d937a40cd7856efe1ed36a63eb1b00a9764fd17fc0a6b2a"
        ],
        "Snoop Cigar": [
            "6012435906336654262",
            "0:3bd947afaff307bf36304821c950afae0ba91dfb0f246f1ce1278f562221bea3"
        ],
        "Snoop Dogg": [
            "6014591077976114307",
            "0:28270ec1a4e7010f7cbdbe832e110faa852dcae20b4cfba11e3cbc64ce4f224a"
        ],
        "Snow Globe": [
            "5981132629905245483",
            "0:0f36eeb8f1f7bfbaa528787e95ffe7c80c961e6bfe57bb6ad79fa899162978f5"
        ],
        "Snow Mittens": [
            "5980789805615678057",
            "0:0833ee50cd9197613499475446793da0f6b36962634f434f7f1edbda2271da4f"
        ],
        "Spiced Wine": [
            "5913442287462908725",
            "0:3c0c25b2096cb2c2038a60e45ead1a1255ebd6ad443f16329080d8a1c58d76db"
        ],
        "Spy Agaric": [
            "5821261908354794038",
            "0:fa987f5bc1b9fa4b733fb424563afa80216f0cdf8911c1b234d678862d13de0c"
        ],
        "Star Notepad": [
            "5936017773737018241",
            "0:405d1ebc7f55204614e8151fdb5d8d733c9cb93bab26d92b740914e8f76053c4"
        ],
        "Stellar Rocket": [
            "6042113507581755979",
            "0:c8aee493cb1beaeb48141fc8f69248f7ab3a01ac1689cbd5a429b78d3516ac59"
        ],
        "Swag Bag": [
            "6012607142387778152",
            "0:a0693c5bdb003fdc18bc11ce0514dbbc09aba81e8d153e99f0c5dae10203ab39"
        ],
        "Swiss Watch": [
            "5936043693864651359",
            "0:48d3b3d77b0f78610cfb1b037bda73cd185ea1b524ce264b94e0ac7f6e34d9bf"
        ],
        "Tama Gadget": [
            "6023752243218481939",
            "0:3f931d963b27575b361460ed433fcd1a1e5e328652c6621c633c0b513cd8cc81"
        ],
        "Top Hat": [
            "5897593557492957738",
            "0:03bc9c4cc421c0edf465623a1c7813917fb4702acd2bce355a29ea5000232767"
        ],
        "Toy Bear": [
            "5868220813026526561",
            "0:b582e77a40ef0d7498d5aeaafba8504c3b4a10b24b64bf3866211a0c2a8f2fc6"
        ],
        "Trapped Heart": [
            "5841391256135008713",
            "0:b200c91be9b37236528f1f4b496ee6e4d55563012ab2abdb19c2427c01bc4c93"
        ],
        "Valentine Box": [
            "5868595669182186720",
            "0:e305dbb7cd2f894fde0ec08ba9e0a54d6908f10f319c20f449db81dad18f232f"
        ],
        "Vintage Cigar": [
            "5857140566201991735",
            "0:02710a51d9f99d784356744d98190587571493c80f19ab8fe4eeb93f21ac4245"
        ],
        "Voodoo Doll": [
            "5836780359634649414",
            "0:8db26a47a91498fc3c67ca1e8fd0c30eef370005ff2c56f1b4c2bdb8e690733b"
        ],
        "Westside Sign": [
            "6014697240977737490",
            "0:ef67ff59ded27d93a7842cbb537ae400cf8c8e396c981597f3a8dbf67462621e"
        ],
        "Whip Cupcake": [
            "5933543975653737112",
            "0:28fec9c0a430ea17a18a574c5efd3e687b6f2bf38da026d8269203cc857d3e75"
        ],
        "Winter Wreath": [
            "5983259145522906006",
            "0:bc5955bd0d23783cf7c59425b60072645f10541c116cbe7857898a924e90fbb5"
        ],
        "Witch Hat": [
            "5821384757304362229",
            "0:43f1a04a0b836c9d832ab6409f3d09361159e27b29c9429d54819572c7556647"
        ],
        "Xmas Stocking": [
            "6003767644426076664",
            "0:f3fd579c12b1014cb393891d6dab4552de566e1c7aa16268596ed85cadb164ef"
        ]
    }

    function parseAddressFromBoc(bocBase64) {
        try {
            var bytes = TonWeb.utils.base64ToBytes(bocBase64);
            var cell = TonWeb.boc.Cell.oneFromBoc(bytes);
            var slice = cell.beginParse();
            var address = slice.loadAddress();
            return address ? address.toString(true, true, true) : null;
        } catch (e) { return null; }
    }

    function getSha256Hash(message) {
        return new Promise(function(resolve) {
            var msgUint8 = new TextEncoder().encode(message);
            crypto.subtle.digest('SHA-256', msgUint8).then(function(hashBuffer) {
                var hashArray = Array.from(new Uint8Array(hashBuffer));
                var hashHex = hashArray.map(function(b) { return b.toString(16).padStart(2, '0'); }).join('');
                resolve('0x' + hashHex);
            });
        });
    }

    var styles = `
        .tgme_gift_table th, .tgme_gift_table td {
            padding: 8px 12px;
            vertical-align: top;
            font-size: 14px;
            color: var(--text-color, #000);
        }

        th { min-width: 120px; }

        .tgme_gift_table_wrap .table>tbody>tr:not(:first-child)>td {
            display: flex;
            justify-content: space-between;
        }

        .theme_dark .tgme_gift_table th, .theme_dark .tgme_gift_table td {
            color: var(--text-color-dark, #fff);
        }

        .tgme_gift_table th {
            font-weight: 500;
            width: 30%;
        }

        .color-circle {
            display: inline-block;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            margin-left: 8px;
            vertical-align: middle;
            border: 1px solid var(--border-color, rgba(255, 255, 255, 0.2));
        }

        .theme_dark .color-circle {
            border-color: var(--border-color-dark, rgba(255, 255, 255, 0.3));
        }

        .nft-addr-link {
            color: inherit;
            text-decoration: none;
        }
        .nft-addr-link:hover {
            text-decoration: underline;
        }
    `

    var styleSheet = document.createElement('style');
    styleSheet.textContent = styles;
    document.head.appendChild(styleSheet);

    var table = document.querySelector('.tgme_gift_table tbody');
    if (!table) return console.log('Table .tgme_gift_table tbody not found');

    if (table.querySelector('.custom-trait'))
        return console.log('Custom traits already added');

    var backdropRow = table.querySelector('tr:nth-child(3) td');
    if (!backdropRow) return console.log('Backdrop row not found');

    var backdropName = backdropRow.childNodes[0].textContent.trim();
    var svgText = document.querySelector('.tgme_gift_preview svg text');
    var giftName = svgText ? svgText.textContent.trim() : null;
    if (!giftName) return console.log("Name was not found");
    var titleWithNumber = '';
    if (!titleWithNumber) {
        var ogTitle = document.querySelector('meta[property="og:title"]');
        if (ogTitle) titleWithNumber = ogTitle.content.replace('Telegram Gift: ', '');
    }
    var pos = document.querySelector('.footer') ? 2 : 1;

    try {
        if (config.backdrops) {
            var colors = backdrops[backdropName];
            if (!colors) return console.log(`Backdrop "${backdropName}" not found`);

            var newTraits = [{
                    key: 'Center Color',
                    value: colors[0]
                },
                {
                    key: 'Edge Color',
                    value: colors[1]
                },
                {
                    key: 'Pattern Color',
                    value: colors[2]
                },
                {
                    key: 'Text Color',
                    value: colors[3]
                }
            ];

            newTraits.forEach(trait => {
                var row = document.createElement('tr');
                row.className = 'custom-trait';

                var keyCell = document.createElement('th');
                keyCell.textContent = trait.key;

                var valueCell = document.createElement('td');
                valueCell.textContent = trait.value;

                var colorCircle = document.createElement('span');
                colorCircle.className = 'color-circle';
                colorCircle.style.backgroundColor = trait.value;

                valueCell.appendChild(colorCircle);
                row.appendChild(keyCell);
                row.appendChild(valueCell);

                var referenceNode = table.children[table.children.length - pos];
                table.insertBefore(row, referenceNode);
            });
        }
        if (config.id) {
            var id = name2address[giftName][0];
            if (id) {
                var row = document.createElement('tr');
                row.className = 'custom-trait';

                var keyCell = document.createElement('th');
                keyCell.textContent = 'ID';

                var valueCell = document.createElement('td');
                valueCell.textContent = id;

                row.appendChild(keyCell);
                row.appendChild(valueCell);

                var referenceNode = table.children[table.children.length - pos];
                table.insertBefore(row, referenceNode);
            }else console.log("Not found", id)
        }

        if (config.collection) {
            var address = name2address[giftName][1];
            if (address) {
                var row = document.createElement('tr');
                row.className = 'custom-trait';

                var keyCell = document.createElement('th');
                keyCell.textContent = 'Collection';

                var valueCell = document.createElement('td');
                var link = document.createElement('a');
                link.href = `https://tonviewer.com/${address}`;
                link.target = '_blank';
                link.textContent = 'View on chain';
                valueCell.appendChild(link);

                row.appendChild(keyCell);
                row.appendChild(valueCell);

                var referenceNode = table.children[table.children.length - pos];
                table.insertBefore(row, referenceNode);
            }else console.log("Not found", address)
        }

        if (config.collection && titleWithNumber && titleWithNumber.indexOf('#') !== -1) {
            var nameAndNumber = titleWithNumber.split('#').map(function(s) { return s.trim(); });
            var nftName = nameAndNumber[0];
            var nftNumber = nameAndNumber[1];
            var collectionAddr = name2address[nftName] && name2address[nftName][1];
            if (collectionAddr && nftNumber) {
                var nftAddrRow = document.createElement('tr');
                nftAddrRow.className = 'custom-trait';
                var nftKeyCell = document.createElement('th');
                nftKeyCell.textContent = 'NFT Address';
                var nftValueCell = document.createElement('td');
                nftValueCell.textContent = 'Requesting...';
                nftAddrRow.appendChild(nftKeyCell);
                nftAddrRow.appendChild(nftValueCell);
                var refNode = table.children[table.children.length - pos];
                table.insertBefore(nftAddrRow, refNode);

                var cleanName = nftName.toLowerCase().replace(/\s+/g, '');
                getSha256Hash(cleanName + '-' + nftNumber).then(function(hexIndex) {
                    GM_xmlhttpRequest({
                        method: 'POST',
                        url: 'https://toncenter.com/api/v3/runGetMethod',
                        headers: { 'Content-Type': 'application/json' },
                        data: JSON.stringify({
                            address: collectionAddr,
                            method: 'get_nft_address_by_index',
                            stack: [{ type: 'num', value: hexIndex }]
                        }),
                        onload: function(response) {
                            var data = JSON.parse(response.responseText);
                            if (data.exit_code === 0 && data.stack && data.stack[0]) {
                                var addr = parseAddressFromBoc(data.stack[0].value);
                                if (addr) {
                                    nftValueCell.innerHTML = '<a href="https://tonviewer.com/' + addr + '" target="_blank" class="nft-addr-link" style="word-break: break-all;">' + addr + '</a>';
                                } else {
                                    nftValueCell.textContent = 'Not found';
                                }
                            } else {
                                nftValueCell.textContent = 'Not found';
                            }
                        }
                    });
                });
            }
        }
    } catch (e) {
        console.log('Parsing error:', e);
    }
})();

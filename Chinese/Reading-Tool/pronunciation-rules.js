(function (root, factory) {
    const api = factory();
    if (typeof module === 'object' && module.exports) module.exports = api;
    if (root) root.ReadingPronunciationRules = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    const VERSION = '1.10.0';

    // Teacher-approved defaults. Phrase rules below take precedence when the
    // surrounding text establishes another reading.
    const COMMON_DEFAULTS = {
        '著': '˙ㄓㄜ',
        '和': 'ㄏㄢˋ',
        '得': '˙ㄉㄜ',
        '誰': 'ㄕㄟˊ',
        // 複數詞綴「們」的語音讀輕聲；ㄇㄣˊ 只留給「圖們江」等專有名詞。
        '們': '˙ㄇㄣ',
        // 名詞詞尾「子」多為輕聲（孩子、桌子）；本義的「子」由下方 ZI3_PHRASES 覆寫。
        '子': '˙ㄗ',
        // 「麗」的美好、華美義讀 ㄌㄧˋ；ㄌㄧˊ 只用於「高麗」系列，見 LI2_PHRASES。
        '麗': 'ㄌㄧˋ',
        // 以下為 2026-09-02 第二批：整句候選最常誤判、且臺灣讀音明確的字。
        // 有例外語境者以 CONTEXTUAL_EXCEPTIONS 的詞語清單覆寫，不做整字替換。
        '麼': '˙ㄇㄜ',
        '嗎': '˙ㄇㄚ',
        '妳': 'ㄋㄧˇ',
        '於': 'ㄩˊ',
        '只': 'ㄓˇ',
        '幾': 'ㄐㄧˇ',
        '處': 'ㄔㄨˋ',
        '間': 'ㄐㄧㄢ',
        '許': 'ㄒㄩˇ',
        // 「還」的副詞義（還有、還可以、還在）遠多於歸還義，見 HUAN2_PHRASES。
        '還': 'ㄏㄞˊ',
        // 「為」的介詞義（因為、為了、為什麼）為預設；動詞與判斷義見 WEI2_PHRASES。
        '為': 'ㄨㄟˋ',
    };

    const KINSHIP_REDUPLICATIONS = {
        '媽媽': '˙ㄇㄚ', '爸爸': '˙ㄅㄚ', '爺爺': '˙ㄧㄝ', '奶奶': '˙ㄋㄞ',
        '公公': '˙ㄍㄨㄥ', '婆婆': '˙ㄆㄛ', '哥哥': '˙ㄍㄜ', '姐姐': '˙ㄐㄧㄝ',
        '姊姊': '˙ㄗ', '弟弟': '˙ㄉㄧ', '妹妹': '˙ㄇㄟ', '伯伯': '˙ㄅㄛ',
        '叔叔': '˙ㄕㄨ', '姑姑': '˙ㄍㄨ', '舅舅': '˙ㄐㄧㄡ', '姨姨': '˙ㄧ',
        '嬸嬸': '˙ㄕㄣ', '太太': '˙ㄊㄞ',
    };


    // 名詞詞尾「頭」讀輕聲（2026-09-30，CF 指示）。
    // 不能做成「詞尾頭一律輕聲」的通則——教育部《國語辭典簡編本》裡
    // 鏡頭、源頭、盡頭、眉頭、肩頭、老頭、龍頭、山頭、彈頭 等仍讀本調 ㄊㄡˊ，
    // 動詞片語（點頭、搖頭、低頭、抬頭、回頭、從頭）也是本調，因此逐詞查證列舉。
    // 辭典並列兩讀者（對頭、風頭）不收，交由教師自行裁定。
    const TOU_NEUTRAL_PHRASES = [
        '念頭', '石頭', '木頭', '骨頭', '饅頭', '磚頭', '芋頭', '舌頭', '枕頭',
        '罐頭', '拳頭', '指頭', '碼頭', '額頭', '鋤頭', '斧頭', '苦頭', '甜頭',
        '丫頭', '來頭', '看頭', '兆頭', '苗頭',
        '裡頭', '外頭', '上頭', '下頭', '前頭', '後頭',
    ];

    const HIGH_RISK_CHARS = new Set([
        '著', '和', '得', '誰', '一', '不', '樂', '長', '種', '重', '數', '行',
        '還', '調', '應', '乾', '差', '場', '興', '模', '彈', '給', '切', '中',
        '覺', '省', '喔', '盡', '們', '子', '麗',
        '麼', '嗎', '妳', '於', '只', '幾', '處', '間', '許', '為',
    ]);

    const phraseRule = (id, phrase, targets) => ({ id, phrase, targets });
    const targetChar = (id, phrases, char, zhuyin) => phrases.map(phrase => {
        const offset = phrase.indexOf(char);
        if (offset < 0) throw new Error(`Rule ${id} cannot find ${char} in ${phrase}`);
        return phraseRule(id, phrase, [{ offset, zhuyin }]);
    });

    const CLASSIFIER_PRECEDERS = new Set(Array.from('一二三四五六七八九十百千萬兩两每各這那哪幾'));
    const JIN4_PHRASES = [
        '用盡', '盡力', '盡情', '盡頭', '盡興', '盡歡', '意猶未盡',
        '想盡辦法', '盡可能', '盡量', '盡快', '盡責', '盡忠', '盡心',
    ];
    const YI_HUI_ER_SPEECH = ['義', '毀', 'ㄦ'];

    // 「們」的本音 ㄇㄣˊ 只出現在專有名詞；其餘複數詞綴一律輕聲。
    const MEN2_PHRASES = ['圖們江', '圖們'];

    // 「麗」讀 ㄌㄧˊ 的語境只有韓國古國名「高麗」系列。
    // 2026-09-02 依教育部《重編國語辭典修訂本》2021（臺灣學術網路第六版）更正：
    // 高麗菜為 ㄍㄠ ㄌㄧˋ ㄘㄞˋ，不隨「高麗」讀 ㄌㄧˊ。
    const LI2_PHRASES = ['高句麗', '高麗參', '高麗'];
    const LI4_PHRASES = ['高麗菜'];

    // 「種」讀 ㄓㄨㄥˇ 的名詞／量詞語境。動詞語境（種花、種高麗菜）由
    // isPlantingZhong4At 以結構判斷，不必逐一列舉作物名。
    const ZHONG3_PHRASES = [
        '種類', '種子', '種族', '種籽', '種畜', '種馬', '種苗', '種源', '種姓', '種種',
        '品種', '物種', '良種', '育種', '火種', '人種', '絕種', '播種', '變種', '配種',
        '選種', '留種', '樹種', '菌種', '雜種', '語種', '兵種', '劇種', '機種', '車種',
        '各種', '這種', '那種', '一種',
    ];
    // 「種」緊接在數量詞、指示詞或「有」之後就是量詞，不是動詞
    // （「有種孤零零的感覺」＝有一種感覺）。「別」不列入：「別種花」多指不要種花。
    const ZHONG3_PRECEDERS = new Set(Array.from('一二三四五六七八九十百千萬兩两每各這那哪幾某同此另多數少全有'));

    const MA3_PHRASES = ['嗎啡'];
    const WU1_PHRASES = ['於菟'];
    const JI1_PHRASES = ['幾乎', '庶幾', '幾微'];
    // 「許」只有伐木聲的「許許」讀 ㄏㄨˇ。
    const HU3_PHRASES = ['許許'];
    // 「還」讀 ㄏㄨㄢˊ 的歸還、報復義。
    const HUAN2_PHRASES = [
        '還給', '歸還', '償還', '返還', '退還', '交還', '奉還', '討還', '發還',
        '還錢', '還債', '還書', '還原', '還俗', '還鄉', '還手', '還嘴', '還擊',
        '還價', '生還', '還魂', '以牙還牙', '以眼還眼', '還來就菊花',
    ];
    // 「為」讀 ㄨㄟˊ 的動詞（成為、作為、稱為）與判斷、文言義。
    const WEI2_PHRASES = [
        '認為', '成為', '作為', '稱為', '行為', '以為', '身為', '視為', '名為',
        '化為', '分為', '列為', '改為', '選為', '評為', '譽為', '稱之為', '為之',
        '為人', '為主', '為止', '為難', '為首', '為期', '為政', '為師', '為善',
        '為伍', '為敵', '為生', '為業', '為榮', '為傲', '為妙', '為上', '為限',
        '何者為', '則為', '即為', '習以為常', '不以為然', '融為一體', '化險為夷',
        '所作所為', '人為', '無為', '有為', '大有可為', '為所欲為',
        '不為所動', // 簡編本 ㄅㄨˋ ㄨㄟˊ ㄙㄨㄛˇ ㄉㄨㄥˋ；CF 2026-12-25 確認（六下4）
    ];
    // 「處」的動詞義（處理、相處、居處）讀 ㄔㄨˇ；名詞的地方義讀 ㄔㄨˋ。
    const CHU3_PHRASES = [
        '處理器', '處理', '處罰', '處置', '處分', '處境', '處事', '處世', '處方',
        '處決', '處女', '處於', '相處', '獨處', '共處', '身處', '處變不驚',
        '設身處地', '和平共處', '處之泰然', '處心積慮',
    ];
    // 「間」的隔開、離間義讀 ㄐㄧㄢˋ；時間、空間、量詞義讀 ㄐㄧㄢ。
    const JIAN4_PHRASES = [
        '間隔', '間斷', '間接', '間諜', '間歇', '間或', '離間', '相間',
        '挑撥離間', '間不容髮',
    ];

    // 「子」讀本音 ㄗˇ 的語境：本義（子女、種子）、諸子人名、學術詞與
    // 教師已在 115 課次核定的讀法（女子、妻子）。未列出的名詞詞尾走輕聲預設。
    // 兒子、日子、鼻子、瓜子、孫子不列入：教育部辭典 2021 首列均為 ㄗˇ（兩讀詞），
    // 但 CF 2026-09-02 裁定依課堂讀法標 ˙ㄗ。妻子相反，官方首列即為 ㄑㄧ ㄗˇ。
    // 見 ADR-0024「教師裁定」節；測試已逐一鎖定，勿依辭典回改。
    const ZI3_PHRASES = [
        '子女', '子孫', '子彈', '子弟', '子民', '子宮', '子夜', '子時', '子音', '子句',
        '子曰', '子路', '子貢',
        '孔子', '孟子', '老子', '莊子', '荀子', '墨子', '君子', '弟子', '學子',
        '才子', '遊子', '赤子', '天子', '王子', '太子', '皇子', '公子',
        '女子', '男子', '父子', '母子', '妻子', '親子',
        '種子', '蓮子', '愛玉子', '分子', '原子', '電子', '粒子', '量子', '精子', '卵子',
    ];

    // === 台灣腔讀音層（2026-09-30） ===
    // pinyin-pro 的詞庫依據大陸普通話，整句候選會把「期」算成 qī、
    // 「垃圾」算成 lājī。這一層把只是「陳腔 vs 台腔」、在台灣並非破音的字
    // 拉回教育部辭典的讀法。每一筆都需引教育部官方辭典（dict.revised / dict.concised），
    // 禁止憑記憶新增；反例見下方 TAIWAN_READING_EXCEPTIONS。
    // 套用時機：緊接在 COMMON_DEFAULTS 之後、PHRASE_RULES 之前，
    // 因此多音字的詞語規則與結構判斷仍能覆寫它。
    // 來源：教育部《國語辭典簡編本》2021（https://dict.concised.moe.edu.tw/）。
    // 簡編本是教育部明訂給中小學使用的版本（重編本頁面自己標註
    // 「適用於語文研究者，中小學階段建議使用簡編本」），因此兩典不一致時一律以簡編本為準。
    // 每一筆都是 2026-09-30 逐詞查證過、且確實與 pinyin-pro 輸出不同的項目；
    // 查證結果與 pinyin-pro 相同者（液、哺、型、熙、癌、俗、瑰、仔…）不列入，避免無效覆寫。
    const TAIWAN_CHAR_READINGS = {
        '期': 'ㄑㄧˊ',      // 星期 ㄒㄧㄥ ㄑㄧˊ（pinyin-pro：ㄑㄧ）
        '崖': 'ㄧㄞˊ',      // 懸崖 ㄒㄩㄢˊ ㄧㄞˊ（pinyin-pro：ㄧㄚˊ）
        '企': 'ㄑㄧˋ',      // 企鵝 ㄑㄧˋ ㄜˊ；企業 ㄑㄧˋ ㄧㄝˋ（pinyin-pro：ㄑㄧˇ）
        '垃': 'ㄌㄜˋ',      // 垃圾 ㄌㄜˋ ㄙㄜˋ（pinyin-pro：ㄌㄚ）
        '圾': 'ㄙㄜˋ',      // 同上（pinyin-pro：ㄐㄧ）
        '蝸': 'ㄍㄨㄚ',      // 蝸牛 ㄍㄨㄚ ㄋㄧㄡˊ（pinyin-pro：ㄨㄛ）
        '暫': 'ㄓㄢˋ',      // 暫時 ㄓㄢˋ ㄕˊ（pinyin-pro：ㄗㄢˋ）
        '質': 'ㄓˊ',        // 品質 ㄆㄧㄣˇ ㄓˊ；質問 ㄓˊ ㄨㄣˋ（pinyin-pro：ㄓˋ）
        '夾': 'ㄐㄧㄚˊ',    // 夾克 ㄐㄧㄚˊ ㄎㄜˋ（pinyin-pro：ㄐㄧㄚ）
        '擊': 'ㄐㄧˊ',      // 攻擊 ㄍㄨㄥ ㄐㄧˊ（pinyin-pro：ㄐㄧ）
        '惜': 'ㄒㄧˊ',      // 珍惜 ㄓㄣ ㄒㄧˊ；可惜 ㄎㄜˇ ㄒㄧˊ（pinyin-pro：ㄒㄧ）
        '息': 'ㄒㄧˊ',      // 消息 ㄒㄧㄠ ㄒㄧˊ；休息 ㄒㄧㄡ ㄒㄧˊ（pinyin-pro：ㄒㄧ）
        '跡': 'ㄐㄧ',        // 蹤跡 ㄗㄨㄥ ㄐㄧ（pinyin-pro：ㄐㄧˋ）
        '蹟': 'ㄐㄧ',        // 古蹟 ㄍㄨˇ ㄐㄧ（pinyin-pro：ㄐㄧˋ）
        '酵': 'ㄒㄧㄠˋ',    // 發酵 ㄈㄚ ㄒㄧㄠˋ（pinyin-pro：ㄐㄧㄠˋ）
        '攜': 'ㄒㄧ',        // 攜帶 ㄒㄧ ㄉㄞˋ（pinyin-pro：ㄒㄧㄝˊ）
        '曝': 'ㄆㄨˋ',      // 曝光 ㄆㄨˋ ㄍㄨㄤ（pinyin-pro：ㄅㄠˋ）
        '究': 'ㄐㄧㄡˋ',    // 研究 ㄧㄢˊ ㄐㄧㄡˋ（pinyin-pro：ㄐㄧㄡ）
        '危': 'ㄨㄟˊ',      // 危險 ㄨㄟˊ ㄒㄧㄢˇ（pinyin-pro：ㄨㄟ）
        '擁': 'ㄩㄥˇ',      // 擁抱 ㄩㄥˇ ㄅㄠˋ（pinyin-pro：ㄩㄥ）
        '髮': 'ㄈㄚˇ',      // 頭髮 ㄊㄡˊ ㄈㄚˇ（pinyin-pro：ㄈㄚˋ）
        '播': 'ㄅㄛˋ',      // 廣播 ㄍㄨㄤˇ ㄅㄛˋ（pinyin-pro：ㄅㄛ）
        // 2026-09-30 CF 裁定採簡編本：括 在簡編本一律 ㄍㄨㄚ
        // （單字ㄍㄨㄚ、包括ㄅㄠ ㄍㄨㄚ、概括ㄍㄞˋ ㄍㄨㄚ、括號ㄍㄨㄚ ㄏㄠˋ、
        // 總括ㄗㄨㄥˇ ㄍㄨㄚ、囊括ㄋㄤˊ ㄍㄨㄚ），與重編本／一般教學的 ㄎㄨㄛˋ 不同。
        '括': 'ㄍㄨㄚ',      // 包括 ㄅㄠ ㄍㄨㄚ（pinyin-pro：ㄎㄨㄛˋ）
    };

    // 只在特定詞語成立的台灣讀音（該字本身是真破音字）。
    const TAIWAN_PHRASE_READINGS = [
    ];

    // TAIWAN_CHAR_READINGS 的反例：該字在這些詞裡不該被改寫。
    const TAIWAN_READING_EXCEPTIONS = [
    ];

    // Browser speech synthesis reads the source character, not the displayed
    // Zhuyin. These homophones are the approved TTS layer for corrected
    // polyphonic readings; ordinary readings continue to use the source char.
    const TTS_HOMOPHONES = {
        '一|ㄧˊ': '宜', '一|ㄧˋ': '義',
        '不|ㄅㄨˊ': '轐',
        '數|ㄕㄨˇ': '暑',
        '喔|ㄨㄛˋ': '握',
        '省|ㄒㄧㄥˇ': '醒',
        '給|ㄐㄧˇ': '己',
        '行|ㄒㄧㄥˊ': '形', '行|ㄏㄤˊ': '航',
        '長|ㄔㄤˊ': '常', '長|ㄓㄤˇ': '掌',
        '重|ㄔㄨㄥˊ': '蟲',
        '種|ㄓㄨㄥˋ': '眾',
        '應|ㄧㄥˋ': '映',
        '調|ㄊㄧㄠˊ': '條',
        '樂|ㄩㄝˋ': '悅',
        '彈|ㄊㄢˊ': '談',
        '差|ㄔㄚ': '查',
        '乾|ㄍㄢ': '甘',
        '場|ㄔㄤˊ': '常',
        '還|ㄏㄨㄢˊ': '環',
        '覺|ㄐㄧㄠˋ': '叫',
        '興|ㄒㄧㄥ': '星',
        '中|ㄓㄨㄥ': '終',
        '和|ㄏㄜˊ': '何', '和|ㄏㄢˋ': '漢',
        '盡|ㄐㄧㄣˋ': '進',
        '得|ㄉㄜˊ': '德', '得|˙ㄉㄜ': '的',
        '著|ㄓㄨˋ': '注', '著|ㄓㄨㄛˊ': '卓', '著|ㄓㄠ': '招',
        // 2026-10-23 CF 回報：語音把「漂來」「垃圾」念錯。
        // 「垃圾」CF 以美佳語音逐一試聽：肋瑟（肋被念 ㄌㄟˋ）不行，「勒色」才正確。
        // 勒、色雖是破音字，屬教師耳測確認的例外，不要依單音字原則改回。
        '漂|ㄆㄧㄠ': '飄', '垃|ㄌㄜˋ': '勒', '圾|ㄙㄜˋ': '色',
        // 2026-10-24 CF：〈阿塱壹古道〉「浪花一曲曲」的曲要念 ㄑㄩˇ（音同取）。
        '曲|ㄑㄩˇ': '取',

        // === 2026-09-30 補齊：53 課語料稽核出的破音字缺口 ===
        // 這批組合在課文檔裡有正確注音、卻沒有讀音備註，是「顯示對、念錯」的主因。
        // 每個同音字都經教育部《國語辭典簡編本》查證，且本身必須是「單音字」——
        // 同音字若自己也是破音字（號ㄏㄠˋ/ㄏㄠˊ、瞭ㄌㄧㄠˇ/ㄌㄧㄠˋ、噢ㄛ/ㄩˇ），
        // 語音合成一樣會猜錯，等於沒修，因此一律不採用。
        '為|ㄨㄟˊ': '圍',
        '個|ㄍㄜˋ': '各',
        '好|ㄏㄠˋ': '浩',
        '角|ㄐㄩㄝˊ': '決',
        '處|ㄔㄨˇ': '楚',
        '都|ㄉㄨ': '嘟',
        '空|ㄎㄨㄥˋ': '控',
        '假|ㄐㄧㄚˋ': '架',
        '分|ㄈㄣˋ': '份',
        '差|ㄔㄚˋ': '岔',
        '答|ㄉㄚ': '搭',
        '肚|ㄉㄨˇ': '賭',
        '更|ㄍㄥ': '耕',
        '調|ㄉㄧㄠˋ': '掉',
        '倒|ㄉㄠˇ': '導',
        '喝|ㄏㄜˋ': '賀',
        '朝|ㄓㄠ': '招',
        '彈|ㄉㄢˋ': '蛋',
        '少|ㄕㄠˋ': '紹',
        '背|ㄅㄟˋ': '備',
        '相|ㄒㄧㄤˋ': '像',
        '子|ㄗˇ': '紫',
    };

    // 稽核確認「找不到可用單音同音字」的組合。引擎不會硬湊，改為標示出來，
    // 讓教師知道這些位置只能靠語音合成自己判斷，必要時自行指定備註。
    // 輕聲（˙開頭）不列入：找不到輕聲同音字，且臺灣語音對疊詞輕聲通常正確。
    const SPEECH_HOMOPHONE_GAPS = new Set([
        '了|ㄌㄧㄠˇ', '喔|ㄛ', '得|ㄉㄟˇ', '切|ㄑㄧㄝ',
        '著|ㄓㄠˊ', '佛|ㄈㄛˊ', '划|ㄏㄨㄚˊ',
    ]);

    // 動詞「種」：未被詞語規則認領、前面不是數量／指示詞，且後面接著漢字受詞，
    // 例如「種高麗菜」「種下希望」「菜種好了」。作物名無法窮舉，故採結構判斷。
    // 助動詞「得」（必須）只出現在謂語開頭：前面是句界或主語／副詞。
    // 「記得、進得去、難過得想哭」的前字是動詞或形容詞，屬補語或輕聲，不得誤判。
    const DEI3_PRECEDERS = new Set(Array.from('我你妳他她它牠們家這那就還也都可真才'));
    const DEI3_FOLLOWERS = new Set(Array.from('走先再去做把從用有靠想等花帶穿等留回上下開'));
    function isDei3At(chars, index) {
        if (chars[index] !== '得') return false;
        // 斷詞標記「|」不算鄰字（如「我||得||去」），往外找真正的前後字。
        let after = index + 1;
        while (chars[after] === '|') after++;
        let before = index - 1;
        while (chars[before] === '|') before--;
        if (!DEI3_FOLLOWERS.has(chars[after] || '')) return false;
        const previous = chars[before] || '';
        if (!previous || /[^\u3400-\u9fff]/.test(previous)) return true;
        return DEI3_PRECEDERS.has(previous);
    }

    function isPlantingZhong4At(chars, index) {
        if (chars[index] !== '種') return false;
        if (ZHONG3_PRECEDERS.has(chars[index - 1] || '')) return false;
        for (let next = index + 1; next < chars.length; next++) {
            const char = chars[next];
            if (char === '|' || /\s/.test(char)) continue;
            return /[\u3400-\u9fff]/.test(char);
        }
        return false;
    }

    function isClassifierGeAt(chars, index) {
        if (chars[index] !== '個') return false;
        const previous = chars[index - 1] || '';
        const previousTwo = chars[index - 2] || '';
        return CLASSIFIER_PRECEDERS.has(previous)
            || (previous === '個' && CLASSIFIER_PRECEDERS.has(previousTwo));
    }

    // 逐位置稽核用的教師預設：覆蓋率極高、例外可窮舉的字才列入。
    // 「子」不在此表——名詞詞尾以外的語境太多，只稽核 ZI3_PHRASES 的本音位置。
    const CONTEXTUAL_CHAR_DEFAULTS = {
        '們': '˙ㄇㄣ', '麗': 'ㄌㄧˋ', '麼': '˙ㄇㄜ', '嗎': '˙ㄇㄚ', '妳': 'ㄋㄧˇ',
        '於': 'ㄩˊ', '只': 'ㄓˇ', '幾': 'ㄐㄧˇ', '處': 'ㄔㄨˋ', '間': 'ㄐㄧㄢ',
        '許': 'ㄒㄩˇ',
        // 「還」的副詞義（還有、還可以、還在）遠多於歸還義，見 HUAN2_PHRASES。
        '還': 'ㄏㄞˊ',
        // 「為」的介詞義（因為、為了、為什麼）為預設；動詞與判斷義見 WEI2_PHRASES。
        '為': 'ㄨㄟˋ',
    };

    const CONTEXTUAL_EXCEPTIONS = [
        { char: '們', zhuyin: 'ㄇㄣˊ', phrases: MEN2_PHRASES },
        { char: '麗', zhuyin: 'ㄌㄧˊ', phrases: LI2_PHRASES },
        { char: '麗', zhuyin: 'ㄌㄧˋ', phrases: LI4_PHRASES },
        { char: '子', zhuyin: 'ㄗˇ', phrases: ZI3_PHRASES },
        { char: '嗎', zhuyin: 'ㄇㄚˇ', phrases: MA3_PHRASES },
        { char: '於', zhuyin: 'ㄨ', phrases: WU1_PHRASES },
        { char: '幾', zhuyin: 'ㄐㄧ', phrases: JI1_PHRASES },
        { char: '處', zhuyin: 'ㄔㄨˇ', phrases: CHU3_PHRASES },
        { char: '間', zhuyin: 'ㄐㄧㄢˋ', phrases: JIAN4_PHRASES },
        { char: '許', zhuyin: 'ㄏㄨˇ', phrases: HU3_PHRASES },
        { char: '還', zhuyin: 'ㄏㄨㄢˊ', phrases: HUAN2_PHRASES },
        { char: '為', zhuyin: 'ㄨㄟˊ', phrases: WEI2_PHRASES },
    ];

    function expectedContextualReadings(text) {
        const chars = Array.from(text || '');
        const expected = {};
        for (let index = 0; index < chars.length; index++) {
            if (isClassifierGeAt(chars, index)) expected[index] = '˙ㄍㄜ';
            if (chars[index] === '一' && chars.slice(index, index + 3).join('') === '一會兒') {
                expected[index] = 'ㄧˋ';
                expected[index + 1] = 'ㄏㄨㄟˇ';
                expected[index + 2] = 'ㄦ';
            }
        }
        // 覆蓋率極高的教師預設先逐位置寫入，再由例外詞語清單覆寫。
        chars.forEach((char, index) => {
            if (CONTEXTUAL_CHAR_DEFAULTS[char]) expected[index] = CONTEXTUAL_CHAR_DEFAULTS[char];
        });
        // 長詞優先：高麗菜(3) 必須蓋過高麗(2)，不能依 CONTEXTUAL_EXCEPTIONS 的陣列順序決定。
        const claimed = new Set();
        CONTEXTUAL_EXCEPTIONS
            .flatMap(({ char, zhuyin, phrases }) => phrases.map(phrase => ({ char, zhuyin, phrase })))
            .sort((a, b) => b.phrase.length - a.phrase.length)
            .forEach(({ char, zhuyin, phrase }) => {
                let start = 0;
                while (start <= chars.length - phrase.length) {
                    const found = text.indexOf(phrase, start);
                    if (found < 0) break;
                    const target = found + phrase.indexOf(char);
                    if (!claimed.has(target)) {
                        expected[target] = zhuyin;
                        claimed.add(target);
                    }
                    start = found + Math.max(1, phrase.length);
                }
            });
        JIN4_PHRASES.forEach(phrase => {
            let start = 0;
            while (start <= chars.length - phrase.length) {
                const found = text.indexOf(phrase, start);
                if (found < 0) break;
                const jinIndex = found + phrase.indexOf('盡');
                expected[jinIndex] = 'ㄐㄧㄣˋ';
                start = found + Math.max(1, phrase.length);
            }
        });
        return expected;
    }

    function expectedSpeechOverrides(text, readings = []) {
        const chars = Array.from(text || '');
        const expected = {};
        chars.forEach((char, index) => {
            const phoneChar = TTS_HOMOPHONES[`${char}|${normalizeZhuyin(readings[index] || '')}`];
            if (phoneChar) expected[index] = phoneChar;
        });
        let start = 0;
        while (start <= chars.length - 3) {
            const found = String(text || '').indexOf('一會兒', start);
            if (found < 0) break;
            YI_HUI_ER_SPEECH.forEach((phoneChar, offset) => {
                expected[found + offset] = phoneChar;
            });
            start = found + 3;
        }
        return expected;
    }

    // Rules are intentionally phrase-bound. They are distilled from the 115
    // lesson corrections plus common classroom vocabulary; they must not turn
    // into a blind per-character replacement table.
    const PHRASE_RULES = [
        ...targetChar('he-he2', ['和尚', '和平', '和諧', '和好', '和氣', '和睦', '和解', '和談', '和聲', '和弦'], '和', 'ㄏㄜˊ'),
        ...targetChar('he-he2-after', ['溫和', '柔和', '緩和', '調和', '祥和', '平和', '共和', '總和'], '和', 'ㄏㄜˊ'),
        ...targetChar('he-huo2', ['和麵', '和泥'], '和', 'ㄏㄨㄛˊ'),
        ...targetChar('he-huo-neutral', ['暖和'], '和', '˙ㄏㄨㄛ'),
        ...targetChar('he-hu2', ['和牌'], '和', 'ㄏㄨˊ'),

        ...targetChar('zhe-zhu4', ['著名', '著作', '著者', '著書', '著述', '著稱', '原著', '名著', '土著', '顯著', '卓著', '所著'], '著', 'ㄓㄨˋ'),
        ...targetChar('zhe-zhao2', ['著迷', '睡著', '找著', '猜著', '著火', '著涼', '著魔'], '著', 'ㄓㄠˊ'),
        // 簡編本「著急」為 ㄓㄠ ㄐㄧˊ（2026-10-23 CF 指定）。
        ...targetChar('zhe-zhao1', ['著急'], '著', 'ㄓㄠ'),
        ...targetChar('zhe-zhuo2', ['附著', '黏著', '執著', '著地', '著陸'], '著', 'ㄓㄨㄛˊ'),
        phraseRule('sleep-unable', '睡不著覺', [
            { offset: 2, zhuyin: 'ㄓㄠˊ' },
            { offset: 3, zhuyin: 'ㄐㄧㄠˋ' },
        ]),
        phraseRule('yi-hui-er', '一會兒', [
            { offset: 0, zhuyin: 'ㄧˋ' },
            { offset: 1, zhuyin: 'ㄏㄨㄟˇ' },
            { offset: 2, zhuyin: 'ㄦ' },
        ]),
        ...targetChar('jin-jin4', JIN4_PHRASES, '盡', 'ㄐㄧㄣˋ'),
        ...targetChar('zi-zi3', ZI3_PHRASES, '子', 'ㄗˇ'),
        ...targetChar('men-men2', MEN2_PHRASES, '們', 'ㄇㄣˊ'),
        ...targetChar('li-li2', LI2_PHRASES, '麗', 'ㄌㄧˊ'),
        ...targetChar('li-li4-cabbage', LI4_PHRASES, '麗', 'ㄌㄧˋ'),
        ...targetChar('ma-ma3', MA3_PHRASES, '嗎', 'ㄇㄚˇ'),
        ...targetChar('yu-wu1', WU1_PHRASES, '於', 'ㄨ'),
        ...targetChar('ji-ji1', JI1_PHRASES, '幾', 'ㄐㄧ'),
        ...targetChar('chu-chu3', CHU3_PHRASES, '處', 'ㄔㄨˇ'),
        ...targetChar('jian-jian4', JIAN4_PHRASES, '間', 'ㄐㄧㄢˋ'),
        ...targetChar('xu-hu3', HU3_PHRASES, '許', 'ㄏㄨˇ'),
        ...targetChar('hai-huan2', HUAN2_PHRASES, '還', 'ㄏㄨㄢˊ'),
        ...targetChar('wei-wei2', WEI2_PHRASES, '為', 'ㄨㄟˊ'),

        // 同長度詞語以陣列順序決勝，因此固定輕聲詞必須排在「得X」清單之前，
        // 否則「懂得分辨」會被「得分」搶走。可能補語（做得到）同理。
        ...targetChar('de-neutral-fixed', [
            '禁不得', '經不得', '受不得', '忍不得', '捨不得', '巴不得',
            '值得', '懂得', '記得', '覺得', '曉得', '免得', '省得', '樂得',
            '做得到', '做得好', '看得到', '聽得到', '找得到', '買得到', '吃得到',
            '進得去', '出得來', '受得了', '來得及', '等得到', '猜得到',
        ], '得', '˙ㄉㄜ'),
        ...targetChar('de-de2-front', ['得到', '得意', '得獎', '得分', '得手', '得名', '得知', '得救', '得罪', '得利', '得病'], '得', 'ㄉㄜˊ'),
        ...targetChar('de-de2-back', ['取得', '獲得', '贏得', '博得', '難得', '所得', '心得', '自得'], '得', 'ㄉㄜˊ'),
        ...targetChar('de-de2-result', ['不得', '得出'], '得', 'ㄉㄜˊ'),

        ...targetChar('music-yue4', ['音樂', '樂器', '樂團', '樂曲', '樂隊', '樂譜', '樂手', '樂章', '樂壇', '樂理', '樂聲', '聲樂', '器樂', '民樂', '國樂', '管樂', '弦樂', '爵士樂'], '樂', 'ㄩㄝˋ'),
        ...targetChar('happy-le4', ['快樂', '歡樂', '樂意', '樂趣', '樂園', '樂觀', '樂事'], '樂', 'ㄌㄜˋ'),
        ...targetChar('long-chang2', ['長頸鹿', '長度', '機翼長度', '漫長', '細長', '長條', '長圓', '一樣長', '又高又長', '長五十八公尺'], '長', 'ㄔㄤˊ'),
        ...targetChar('grow-zhang3', ['長大', '成長', '生長', '長高', '長出', '校長', '家長', '師長', '年長'], '長', 'ㄓㄤˇ'),
        ...targetChar('plant-zhong4', ['種樹', '種花', '種菜', '種田', '種出', '種在', '栽種', '耕種', '親自種', '誰種', '所種', '種的南瓜'], '種', 'ㄓㄨㄥˋ'),
        ...targetChar('kind-zhong3', ZHONG3_PHRASES, '種', 'ㄓㄨㄥˇ'),
        phraseRule('kind-zhong3-reduplication', '種種', [
            { offset: 0, zhuyin: 'ㄓㄨㄥˇ' },
            { offset: 1, zhuyin: 'ㄓㄨㄥˇ' },
        ]),
        ...targetChar('again-chong2', ['重陽', '重疊', '重複', '重新', '重來', '重逢', '重播', '重建'], '重', 'ㄔㄨㄥˊ'),
        ...targetChar('weight-zhong4', ['重要', '重量', '重大', '重點', '重視', '尊重', '慎重', '嚴重'], '重', 'ㄓㄨㄥˋ'),
        phraseRule('count-shu3-double', '來數數', [
            { offset: 1, zhuyin: 'ㄕㄨˇ' },
            { offset: 2, zhuyin: 'ㄕㄨˇ' },
        ]),
        phraseRule('count-shu3-a-count', '數一數', [
            { offset: 0, zhuyin: 'ㄕㄨˇ' },
            { offset: 2, zhuyin: 'ㄕㄨˇ' },
        ]),
        ...targetChar('count-shu3', ['數數', '數不清', '數得清', '細數'], '數', 'ㄕㄨˇ'),
        ...targetChar('number-shu4', ['數學', '數字', '數量', '次數', '人數', '少數', '多數'], '數', 'ㄕㄨˋ'),
        ...targetChar('line-hang2', ['一行人', '行列', '行業', '銀行', '排行'], '行', 'ㄏㄤˊ'),
        ...targetChar('walk-xing2', ['三人同行', '行走', '行動', '步行', '旅行', '可行', '實行'], '行', 'ㄒㄧㄥˊ'),
        ...targetChar('tiao2', ['調味', '調味料', '調侃', '調整', '調和', '協調'], '調', 'ㄊㄧㄠˊ'),
        ...targetChar('diao4', ['調查', '聲調', '曲調', '音調', '格調'], '調', 'ㄉㄧㄠˋ'),
        ...targetChar('ying4', ['反應', '回應', '應對', '答應', '應用', '適應', '呼應'], '應', 'ㄧㄥˋ'),
        ...targetChar('ying1', ['應該', '應當', '應有'], '應', 'ㄧㄥ'),
        ...targetChar('gan1', ['乾又熱', '乾冰', '餅乾', '乾燥', '曬乾', '烘乾', '乾淨', '乾杯', '乾脆', '乾枯'], '乾', 'ㄍㄢ'),
        ...targetChar('qian2', ['乾坤'], '乾', 'ㄑㄧㄢˊ'),
        ...targetChar('cha1', ['差別', '溫差', '不差', '絲毫不差', '差異', '相差', '落差', '誤差', '時差'], '差', 'ㄔㄚ'),
        ...targetChar('cha4', ['差勁'], '差', 'ㄔㄚˋ'),
        ...targetChar('chai1', ['出差', '差事', '差遣'], '差', 'ㄔㄞ'),
        ...targetChar('ci1', ['參差'], '差', 'ㄘ'),
        ...targetChar('field-chang2', ['場圃', '晒穀場', '曬穀場'], '場', 'ㄔㄤˊ'),
        ...targetChar('xing1', ['興建', '興奮', '興盛', '復興', '振興', '興起', '興辦', '興學'], '興', 'ㄒㄧㄥ'),
        ...targetChar('xing4', ['高興', '興趣', '助興', '掃興'], '興', 'ㄒㄧㄥˋ'),
        ...targetChar('mu2', ['模樣'], '模', 'ㄇㄨˊ'),
        // CF 2026-12-25 裁定「一模一樣」採簡編本 ㄇㄛˊ（三下2）；「模樣」未裁定，維持原讀法。
        ...targetChar('mo2-yimoyiyang', ['一模一樣'], '模', 'ㄇㄛˊ'),
        ...targetChar('mo2', ['模型', '模仿', '模擬', '模範'], '模', 'ㄇㄛˊ'),
        ...targetChar('tan2', ['彈電吉他', '彈吉他', '彈琴', '彈奏', '彈鋼琴'], '彈', 'ㄊㄢˊ'),
        ...targetChar('dan4', ['子彈', '彈珠', '彈簧', '炸彈'], '彈', 'ㄉㄢˋ'),
        ...targetChar('ji3', ['給予', '供給', '補給', '自給自足'], '給', 'ㄐㄧˇ'),
        ...targetChar('qie1', ['切成', '切開', '切菜', '切片', '切斷'], '切', 'ㄑㄧㄝ'),
        ...targetChar('qie4', ['一切', '親切', '急切', '密切'], '切', 'ㄑㄧㄝˋ'),
        ...targetChar('zhong1', ['生命中', '心中', '其中', '空中', '水中', '家中'], '中', 'ㄓㄨㄥ'),
        ...targetChar('zhong4-hit', ['中獎', '命中', '擊中', '中毒'], '中', 'ㄓㄨㄥˋ'),
        ...targetChar('jiao4', ['睡覺', '午覺', '一覺', '睡不著覺'], '覺', 'ㄐㄧㄠˋ'),
        ...targetChar('jue2', ['覺得', '感覺', '發覺', '自覺'], '覺', 'ㄐㄩㄝˊ'),
        ...targetChar('xing3-reflect', ['省思', '反省', '自省'], '省', 'ㄒㄧㄥˇ'),
        phraseRule('rooster-wo4', '喔喔啼', [
            { offset: 0, zhuyin: 'ㄨㄛˋ' },
            { offset: 1, zhuyin: 'ㄨㄛˋ' },
        ]),
        ...targetChar('taiwan-rest-xi2', ['休息'], '息', 'ㄒㄧˊ'),
    ].sort((a, b) => b.phrase.length - a.phrase.length);

    const normalizeZhuyin = value => {
        const text = String(value || '').trim();
        return text.endsWith('˙') ? `˙${text.slice(0, -1)}` : text;
    };

    const PINYIN_INITIALS = {
        b:'ㄅ', p:'ㄆ', m:'ㄇ', f:'ㄈ', d:'ㄉ', t:'ㄊ', n:'ㄋ', l:'ㄌ',
        g:'ㄍ', k:'ㄎ', h:'ㄏ', j:'ㄐ', q:'ㄑ', x:'ㄒ', zh:'ㄓ', ch:'ㄔ',
        sh:'ㄕ', r:'ㄖ', z:'ㄗ', c:'ㄘ', s:'ㄙ', '':'',
    };
    const PINYIN_FINALS = {
        a:'ㄚ', o:'ㄛ', e:'ㄜ', ai:'ㄞ', ei:'ㄟ', ao:'ㄠ', ou:'ㄡ',
        an:'ㄢ', en:'ㄣ', ang:'ㄤ', eng:'ㄥ', er:'ㄦ',
        i:'ㄧ', ia:'ㄧㄚ', ie:'ㄧㄝ', iao:'ㄧㄠ', iu:'ㄧㄡ', ian:'ㄧㄢ',
        in:'ㄧㄣ', iang:'ㄧㄤ', ing:'ㄧㄥ', iong:'ㄩㄥ',
        u:'ㄨ', ua:'ㄨㄚ', uo:'ㄨㄛ', uai:'ㄨㄞ', ui:'ㄨㄟ', uan:'ㄨㄢ',
        un:'ㄨㄣ', uang:'ㄨㄤ', ueng:'ㄨㄥ', ong:'ㄨㄥ',
        v:'ㄩ', ve:'ㄩㄝ', van:'ㄩㄢ', vn:'ㄩㄣ', '':'',
    };
    const PINYIN_TONES = { 0:'˙', 1:'', 2:'ˊ', 3:'ˇ', 4:'ˋ', 5:'˙' };
    const Y_FINALS = {
        yi:'i', ya:'ia', ye:'ie', yao:'iao', you:'iu', yan:'ian', yin:'in',
        yang:'iang', ying:'ing', yong:'iong', yu:'v', yue:'ve', yuan:'van', yun:'vn',
    };
    const W_FINALS = {
        wu:'u', wa:'ua', wo:'uo', wai:'uai', wei:'ui', wan:'uan', wen:'un',
        wang:'uang', weng:'ueng',
    };

    function pinyinSyllableToZhuyin(pyNum) {
        if (!pyNum) return '';
        const match = String(pyNum).match(/^([a-züv]+)([0-5])$/i);
        let base = match ? match[1].toLowerCase() : String(pyNum).toLowerCase();
        const tone = match ? Number(match[2]) : 1;
        base = base.replace(/ü/g, 'v');

        let initial = '';
        let final = base;
        if (Y_FINALS[base]) final = Y_FINALS[base];
        else if (W_FINALS[base]) final = W_FINALS[base];
        else {
            const doubleInitial = base.slice(0, 2);
            if (['zh', 'ch', 'sh'].includes(doubleInitial)) {
                initial = doubleInitial;
                final = base.slice(2);
            } else if (Object.prototype.hasOwnProperty.call(PINYIN_INITIALS, base.slice(0, 1))) {
                initial = base.slice(0, 1);
                final = base.slice(1);
            }
        }
        if (['j', 'q', 'x'].includes(initial) && final.startsWith('u')) final = `v${final.slice(1)}`;
        if (['zh', 'ch', 'sh', 'r', 'z', 'c', 's'].includes(initial) && final === 'i') final = '';

        const symbols = `${PINYIN_INITIALS[initial] ?? ''}${PINYIN_FINALS[final] ?? ''}`;
        if (!symbols) return '';
        const toneMark = PINYIN_TONES[tone] ?? '';
        return toneMark === '˙' ? `˙${symbols}` : `${symbols}${toneMark}`;
    }

    const toneOf = zhuyin => {
        const value = normalizeZhuyin(zhuyin);
        if (!value) return 0;
        if (value.startsWith('˙')) return 5;
        if (value.endsWith('ˊ')) return 2;
        if (value.endsWith('ˇ')) return 3;
        if (value.endsWith('ˋ')) return 4;
        return 1;
    };

    const isHanzi = char => /[\u3400-\u9fff]/.test(char || '');
    const contextAt = (text, index, radius = 8) => text
        .slice(Math.max(0, index - radius), Math.min(text.length, index + radius + 1))
        .replace(/\|/g, '')
        .replace(/\n/g, ' ');

    function apply(text, baseReadings) {
        const chars = Array.from(text || '');
        const sourceReadings = chars.map((_, index) => normalizeZhuyin(baseReadings?.[index] || ''));
        const readings = sourceReadings.slice();
        const decisions = new Map();
        const phraseMatched = new Set();

        const setReading = (index, zhuyin, rule, confidence = 'deterministic') => {
            if (index < 0 || index >= chars.length || !isHanzi(chars[index])) return;
            readings[index] = normalizeZhuyin(zhuyin);
            decisions.set(index, {
                index,
                char: chars[index],
                zhuyin: readings[index],
                rule,
                confidence,
                context: contextAt(text, index),
            });
        };

        chars.forEach((char, index) => {
            if (COMMON_DEFAULTS[char]) {
                setReading(index, COMMON_DEFAULTS[char], `default-${char}`, char === '誰' ? 'locked' : 'default');
            }
        });

        // 台灣腔讀音層：先逐字拉回台腔，再用反例詞語還原。
        const taiwanExcepted = new Set();
        TAIWAN_READING_EXCEPTIONS.forEach(({ char, phrases }) => {
            phrases.forEach(phrase => {
                let start = 0;
                while (start <= chars.length - phrase.length) {
                    const found = text.indexOf(phrase, start);
                    if (found < 0) break;
                    taiwanExcepted.add(found + phrase.indexOf(char));
                    start = found + Math.max(1, phrase.length);
                }
            });
        });
        chars.forEach((char, index) => {
            if (!TAIWAN_CHAR_READINGS[char] || taiwanExcepted.has(index)) return;
            setReading(index, TAIWAN_CHAR_READINGS[char], `tw-reading-${char}`, 'default');
        });
        TAIWAN_PHRASE_READINGS.forEach(({ phrase, char, zhuyin }) => {
            let start = 0;
            while (start <= chars.length - phrase.length) {
                const found = text.indexOf(phrase, start);
                if (found < 0) break;
                setReading(found + phrase.indexOf(char), zhuyin, `tw-phrase-${phrase}`, 'deterministic');
                start = found + Math.max(1, phrase.length);
            }
        });

        PHRASE_RULES.forEach(rule => {
            let start = 0;
            while (start <= text.length - rule.phrase.length) {
                const found = text.indexOf(rule.phrase, start);
                if (found < 0) break;
                rule.targets.forEach(target => {
                    const index = found + target.offset;
                    // Longer phrases are sorted first and carry more context.
                    // Do not let a shorter overlapping phrase overwrite them.
                    if (!phraseMatched.has(index)) {
                        setReading(index, target.zhuyin, rule.id);
                        phraseMatched.add(index);
                    }
                });
                start = found + Math.max(1, rule.phrase.length);
            }
        });

        // 助動詞「得」：詞語規則沒認領的位置才做結構判斷。
        chars.forEach((char, index) => {
            if (char !== '得' || phraseMatched.has(index)) return;
            if (isDei3At(chars, index)) setReading(index, 'ㄉㄟˇ', 'de-dei3-modal');
        });

        // 動詞「種」：詞語規則沒認領的位置才做結構判斷，避免蓋掉品種、種類等名詞語境。
        chars.forEach((char, index) => {
            if (char !== '種') return;
            // 數量／指示詞前件的訊號強過「種＋作物」詞語規則：
            // 「三種花」是三個種類，不是在種花，因此可以覆寫已命中的詞語規則。
            if (ZHONG3_PRECEDERS.has(chars[index - 1] || '')) {
                setReading(index, 'ㄓㄨㄥˇ', 'zhong3-classifier');
                phraseMatched.add(index);
                return;
            }
            if (phraseMatched.has(index)) return;
            if (isPlantingZhong4At(chars, index)) {
                setReading(index, 'ㄓㄨㄥˋ', 'zhong4-planting-verb');
            }
        });

        // 量詞「個」在「一個、每個、這個、那個、哪個、幾個」等
        // 語境通常讀輕聲；「個人、個性、個子」沒有量詞前件時不套用。
        chars.forEach((char, index) => {
            if (char !== '個') return;
            if (isClassifierGeAt(chars, index)) {
                setReading(index, '˙ㄍㄜ', 'ge-classifier-neutral');
            }
        });

        const nextReadable = index => {
            for (let next = index + 1; next < chars.length; next++) {
                if (chars[next] === '|' || /\s/.test(chars[next])) continue;
                return isHanzi(chars[next]) ? next : -1;
            }
            return -1;
        };
        const numeralChars = new Set(Array.from('〇○零一二三四五六七八九十百千萬億兩两'));
        // 百千萬億是數量倍數，「一百、一千、一萬」仍依語流變調；
        // 只有序數、數字序列、年份、分數才保留本調。
        const multiplierChars = new Set(Array.from('百千萬億'));
        const isNumericOne = index => {
            const previous = chars[index - 1] || '';
            const next = chars[index + 1] || '';
            if (text.slice(Math.max(0, index - 2), index + 1) === '秋千一') return false;
            const nextIsNumeral = numeralChars.has(next) && !multiplierChars.has(next);
            return previous === '第' || previous === '之' || previous === '萬'
                || numeralChars.has(previous) || nextIsNumeral
                || /[0-9]/.test(previous) || /[0-9]/.test(next);
        };

        chars.forEach((char, index) => {
            if (char === '不') {
                const next = nextReadable(index);
                const reading = next >= 0 && toneOf(readings[next]) === 4 ? 'ㄅㄨˊ' : 'ㄅㄨˋ';
                setReading(index, reading, next >= 0 && toneOf(readings[next]) === 4 ? 'bu-before-fourth' : 'bu-base');
            }
            if (char === '一') {
                if (isNumericOne(index)) {
                    setReading(index, 'ㄧ', 'yi-numeric-exception');
                    return;
                }
                const next = nextReadable(index);
                // 表面標成輕聲的量詞「個」仍以底層第四聲參與「一」的變調，
                // 因此「一個」保留 `ㄧˊ`，不會因輕聲標示而退回本調。
                const nextTone = next >= 0
                    ? (isClassifierGeAt(chars, next) ? 4 : toneOf(readings[next]))
                    : 0;
                if (nextTone === 4) setReading(index, 'ㄧˊ', 'yi-before-fourth');
                else if ([1, 2, 3].includes(nextTone)) setReading(index, 'ㄧˋ', 'yi-before-first-second-third');
                else setReading(index, 'ㄧ', 'yi-base');
            }
        });

        // 名詞詞尾「頭」輕聲：長詞優先（水龍頭不可被龍頭影響），逐詞比對。
        TOU_NEUTRAL_PHRASES.forEach(phrase => {
            let start = 0;
            while (start <= text.length - phrase.length) {
                const found = text.indexOf(phrase, start);
                if (found < 0) break;
                const target = found + phrase.indexOf('頭');
                setReading(target, '˙ㄊㄡ', 'tou-neutral-suffix');
                phraseMatched.add(target);
                start = found + Math.max(1, phrase.length);
            }
        });

        Object.entries(KINSHIP_REDUPLICATIONS).forEach(([term, zhuyin]) => {
            let start = 0;
            while (start <= text.length - term.length) {
                const found = text.indexOf(term, start);
                if (found < 0) break;
                setReading(found + 1, zhuyin, 'kinship-reduplication');
                phraseMatched.add(found + 1);
                start = found + term.length;
            }
        });

        const reviewItems = [];
        chars.forEach((char, index) => {
            if (!HIGH_RISK_CHARS.has(char)) return;
            const decision = decisions.get(index);
            const defaultConflictsWithContext = decision?.confidence === 'default'
                && ['著', '得', '子'].includes(char)
                && sourceReadings[index]
                && sourceReadings[index] !== COMMON_DEFAULTS[char];
            const missingReading = !readings[index];
            if (defaultConflictsWithContext || missingReading) {
                reviewItems.push({
                    index,
                    char,
                    zhuyin: readings[index],
                    context: contextAt(text, index),
                    reason: defaultConflictsWithContext
                        ? '教師預設讀音與整句候選不同，且未命中確定性詞語規則'
                        : '高風險多音字缺少可用的整句候選',
                });
            }
        });

        return {
            version: VERSION,
            readings,
            speechOverrides: expectedSpeechOverrides(text, readings),
            decisions: Array.from(decisions.values()).sort((a, b) => a.index - b.index),
            reviewItems,
        };
    }

    return {
        VERSION,
        COMMON_DEFAULTS,
        KINSHIP_REDUPLICATIONS,
        TOU_NEUTRAL_PHRASES,
        HIGH_RISK_CHARS,
        CLASSIFIER_PRECEDERS,
        JIN4_PHRASES,
        ZI3_PHRASES,
        MEN2_PHRASES,
        LI2_PHRASES,
        LI4_PHRASES,
        ZHONG3_PHRASES,
        HUAN2_PHRASES,
        WEI2_PHRASES,
        TAIWAN_CHAR_READINGS,
        TAIWAN_PHRASE_READINGS,
        TAIWAN_READING_EXCEPTIONS,
        CONTEXTUAL_CHAR_DEFAULTS,
        CONTEXTUAL_EXCEPTIONS,
        TTS_HOMOPHONES,
        SPEECH_HOMOPHONE_GAPS,
        speechHomophoneGapFor: (char, zhuyin) => SPEECH_HOMOPHONE_GAPS.has(`${char}|${normalizeZhuyin(zhuyin)}`),
        PHRASE_RULES,
        expectedContextualReadings,
        expectedSpeechOverrides,
        speechHomophoneFor: (char, zhuyin) => TTS_HOMOPHONES[`${char}|${normalizeZhuyin(zhuyin)}`] || '',
        normalizeZhuyin,
        pinyinSyllableToZhuyin,
        toneOf,
        apply,
    };
});

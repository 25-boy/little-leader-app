/* 小領袖 — 香港直資私小升小題庫與故事資料 */
window.APP_ASSETS = {
  penguin_mascot: './assets/penguin_mascot.webp',
  story_birthday: './assets/story_birthday.webp',
  story_library: './assets/story_library.webp',
  story_supermarket: './assets/story_supermarket.webp',
  story_park_sharing: './assets/story_park_sharing.webp',
  story_rainy_umbrella: './assets/story_rainy_umbrella.webp',
  describe_picnic: './assets/describe_picnic.webp',
  describe_classroom: './assets/describe_classroom.webp'
};

window.STORY_LEVELS = [
  {
    id: 'story-1',
    levelNum: 1,
    type: 'story',
    assetKey: 'story_birthday',
    titleZh: '快樂生日派對',
    titleEn: 'Happy Birthday Party',
    panelsZh: [
      '① 客廳掛滿彩色氣球，小明好期待今日嘅生日會。',
      '② 兩位好朋友帶住生日禮物嚟到門口，媽媽同小明熱情歡迎。',
      '③ 大家圍住士多啤梨生日蛋糕唱生日歌、拍手許願。',
      '④ 小明好有禮貌咁切蛋糕，同媽媽、好朋友一齊開心分享！'
    ],
    panelsEn: [
      '1. The living room is full of colorful balloons and Leo is excited for his birthday.',
      '2. Two friends arrive at the door with wrapped gifts while Mom and Leo welcome them.',
      '3. Everyone gathers around a strawberry birthday cake with candles and claps happily.',
      '4. Leo kindly shares slices of cake with his mom and friends.'
    ],
    chipsZh: ['今日係小明生日', '掛滿彩色氣球', '朋友送禮物', '吹蠟燭唱生日歌', '一齊分享蛋糕', '大家非常開心'],
    chipsEn: ['Today is his birthday', 'colorful balloons', 'friends bring gifts', 'sing happy birthday', 'share the cake', 'everyone is happy'],
    keywordsZh: ['生日', '氣球', '朋友', '禮物', '蛋糕', '蠟燭', '分享', '開心', '媽媽'],
    keywordsEn: ['birthday', 'balloon', 'friend', 'gift', 'cake', 'candle', 'share', 'happy', 'mom'],
    modelZh: '今日係小明嘅生日，屋企掛滿咗彩色嘅氣球同彩旗，佢好興奮！無幾耐，兩位好朋友帶住生日禮物嚟到門口，小明同媽媽好有禮貌咁歡迎佢哋入屋。之後大家圍喺餐枱前面，一齊拍手唱生日歌，祝小明生日快樂。最後小明切開士多啤梨蛋糕，先分俾媽媽同兩位朋友，大家都覺得呢個生日派對好溫馨、好開心！',
    modelEn: 'Today is Leo\'s birthday! His living room is decorated with colorful balloons. Soon, two friends arrive at the door with birthday gifts, and Leo welcomes them politely with his mom. Everyone claps and sings the birthday song around the strawberry cake. Finally, Leo happily shares the cake with his mom and friends. What a wonderful party!'
  },
  {
    id: 'story-2',
    levelNum: 2,
    type: 'story',
    assetKey: 'story_library',
    titleZh: '圖書館小規矩',
    titleEn: 'Quiet in the Library',
    panelsZh: [
      '① 哥哥同妹妹揹住書包，高興咁行入圖書館睇書。',
      '② 哥哥見到恐龍書好興奮、講得太大聲，管理員姐姐溫柔提醒要保持安靜。',
      '③ 佢哋知錯即改，乖乖坐喺木枱度安靜睇故事書。',
      '④ 臨走前佢哋排隊出示圖書證借書，有禮貌咁多謝姐姐。'
    ],
    panelsEn: [
      '1. A boy and a girl walk happily into a cozy library with their backpacks.',
      '2. The boy gets excited about a dinosaur book, and the librarian gently reminds him to stay quiet.',
      '3. Both children sit quietly at a wooden table and read picture books politely.',
      '4. They line up at the desk with their library cards to borrow books.'
    ],
    chipsZh: ['行入圖書館', '睇見恐龍書', '講得太大聲', '提醒要保持安靜', '乖乖坐低睇書', '排隊借書講多謝'],
    chipsEn: ['enter the library', 'dinosaur book', 'be quiet', 'librarian reminds', 'read quietly', 'borrow books politely'],
    keywordsZh: ['圖書館', '恐龍', '大聲', '安靜', '管理員', '提醒', '睇書', '借書', '禮貌'],
    keywordsEn: ['library', 'dinosaur', 'loud', 'quiet', 'librarian', 'read', 'book', 'borrow', 'polite'],
    modelZh: '星期六朝早，哥哥同妹妹一齊去圖書館睇書。哥哥喺書架見到一本好鍾意嘅恐龍書，忍唔住好大聲指住嚟講。圖書館姐姐行過嚟微笑住擺出「噓」嘅手勢，溫柔提醒佢哋圖書館要保持安靜。哥哥唔好意思咁點點頭，即刻同妹妹安安靜靜坐喺枱度睇書。最後佢哋拎住圖書證去櫃檯借書，仲有禮貌咁講多謝！',
    modelEn: 'On Saturday morning, a brother and sister visit the library. The boy gets so excited when he sees a dinosaur book that he speaks loudly. A kind librarian smiles and gently reminds them to keep quiet. The children quickly sit down and read quietly together. Before leaving, they borrow their books politely at the counter.'
  },
  {
    id: 'story-3',
    levelNum: 3,
    type: 'story',
    assetKey: 'story_supermarket',
    titleZh: '超市跌咗橙',
    titleEn: 'Oranges at the Supermarket',
    panelsZh: [
      '① 妹妹陪媽媽去超級市場買生果同餸菜。',
      '② 妹妹行得太急，唔小心撞跌咗架上面好多個鮮橙。',
      '③ 妹妹無逃走，即刻同媽媽、店員姐姐一齊蹲低執返啲橙入籃。',
      '④ 店員姐姐讚妹妹好乖好有責任感，佢哋開心俾錢返屋企。'
    ],
    panelsEn: [
      '1. A little girl goes grocery shopping with her mom in a bright supermarket.',
      '2. She accidentally bumps into a pile of oranges and they roll onto the floor.',
      '3. She immediately kneels down with her mom and a staff member to pick them up.',
      '4. The smiling staff gives her a thumbs-up as they check out politely.'
    ],
    chipsZh: ['去超級市場', '唔小心撞跌啲橙', '滾到周圍都係', '主動講對唔住', '一齊執返入籃', '店員姐姐讚佢乖'],
    chipsEn: ['supermarket with mom', 'accidentally knocked', 'oranges rolled', 'say sorry', 'pick them up together', 'thumbs up'],
    keywordsZh: ['超市', '超級市場', '媽媽', '橙', '唔小心', '撞跌', '執', '幫忙', '對唔住', '讚'],
    keywordsEn: ['supermarket', 'mom', 'orange', 'accident', 'drop', 'pick', 'help', 'sorry', 'polite'],
    modelZh: '今日妹妹陪媽媽去超級市場買生果，妹妹行過生果架嘅時候，唔小心撞跌咗成堆鮮橙，橙滾到一地都係，妹妹嚇咗一跳。不過佢好勇敢講對唔住，仲即刻同媽媽、超市姐姐一齊蹲低，慢慢將啲橙全部執返入竹籃度。結帳嘅時候，店員姐姐豎起手指公讚妹妹做錯事識得主動彌補，真係好乖！',
    modelEn: 'Today a little girl went to the supermarket with her mom. By accident, she bumped into a display of oranges and they rolled everywhere! Instead of running away, she said sorry and helped her mom and the kind staff pick up every orange into a basket. At the cashier, the staff gave her a big thumbs-up for being responsible!'
  },
  {
    id: 'story-4',
    levelNum: 4,
    type: 'story',
    assetKey: 'story_park_sharing',
    titleZh: '沙池分享樂',
    titleEn: 'Sharing in the Sandbox',
    panelsZh: [
      '① 哥哥喺公園沙池玩泥頭車，隔離有個細佬坐喺度好孤單。',
      '② 哥哥留意到細佬冇玩具玩，睇落有啲唔開心。',
      '③ 哥哥主動遞把紅色小鏟俾細佬，邀請佢一齊玩。',
      '④ 兩個小朋友合作砌咗座好靚嘅沙堡，開心得舉高手歡呼！'
    ],
    panelsEn: [
      '1. A boy plays with his yellow dump truck in a park sandbox while a smaller child watches sadly.',
      '2. The boy notices the younger child sitting alone without toys.',
      '3. He smiles and shares his red toy shovel, inviting the child to play together.',
      '4. Together they build a big sandcastle and cheer happily!'
    ],
    chipsZh: ['公園沙池玩泥頭車', '見到細佬好孤單', '主動關心佢', '分享紅色小鏟', '一齊砌大沙堡', '分享更加開心'],
    chipsEn: ['playing in sandbox', 'looks lonely', 'notices him', 'shares red shovel', 'build a sandcastle', 'happy together'],
    keywordsZh: ['公園', '沙池', '泥頭車', '孤單', '分享', '鏟', '一齊', '沙堡', '開心', '合作'],
    keywordsEn: ['park', 'sandbox', 'truck', 'lonely', 'share', 'shovel', 'together', 'sandcastle', 'happy'],
    modelZh: '天朗氣清嘅下晝，哥哥喺公園沙池玩黃色泥頭車。佢轉頭見到隔離有個細啲嘅小朋友自己坐喺度，冇玩具玩，樣子好孤單。哥哥好有愛心，主動拎起把紅色小鏟遞俾佢，問佢：「不如我哋一齊砌沙堡啦！」最後兩個小朋友合作砌咗座插住小紅旗嘅大沙堡，一齊玩比自己一個玩開心好多呢！',
    modelEn: 'On a sunny afternoon, a boy was playing with his yellow toy truck in the park sandbox. He noticed a younger child sitting alone looking sad. Being kind, he offered his red shovel and invited him to play together. They worked as a team to build a wonderful sandcastle with shells and a flag. Sharing made them both so happy!'
  },
  {
    id: 'story-5',
    levelNum: 5,
    type: 'story',
    assetKey: 'story_rainy_umbrella',
    titleZh: '下雨共撐一把傘',
    titleEn: 'Sharing an Umbrella in the Rain',
    panelsZh: [
      '① 放學突然落大雨，妹妹著住黃色雨衣擔住藍傘，見到同學無帶遮。',
      '② 妹妹行過去笑住舉起把傘，話可以一齊行返屋企。',
      '③ 兩位同學喺大雨中一齊撐住同一把藍傘，開開心心行路。',
      '④ 平安返到同學屋企門口，同學媽媽好感激咁向妹妹揮手講多謝。'
    ],
    panelsEn: [
      '1. After school it starts raining; a girl with a blue umbrella sees her classmate has no umbrella.',
      '2. She walks over warmly and offers to share her umbrella.',
      '3. The two friends walk happily together under the blue umbrella past puddles.',
      '4. They reach his home safely and his grateful mom waves thank you.'
    ],
    chipsZh: ['放學落大雨', '同學唔記得帶遮', '好擔心淋濕', '主動借傘一齊行', '平安返到屋企', '互助友愛'],
    chipsEn: ['raining after school', 'forgot his umbrella', 'offers to share', 'walk together', 'arrive home safely', 'kind classmate'],
    keywordsZh: ['放學', '落雨', '大雨', '雨傘', '遮', '同學', '分享', '一齊', '媽媽', '多謝', '幫'],
    keywordsEn: ['school', 'rain', 'umbrella', 'classmate', 'share', 'walk', 'together', 'home', 'thank'],
    modelZh: '放學嘅時候天空突然落起大雨！美美著住黃色雨衣、擔起藍色雨傘，見到同學仔企喺屋簷下面好擔心，原來佢唔記得帶遮。美美好樂於助人，即刻行過去笑住話：「我哋一齊擔遮行啦！」兩個人喺雨中一齊撐住一把傘返屋企。到達門口時，同學媽媽好感激美美，向佢揮手講多謝！',
    modelEn: 'When school ended, it suddenly began to rain heavily. Mei wore her yellow raincoat and opened her blue umbrella, then noticed her classmate looked worried without an umbrella. She kindly walked over and offered to share her umbrella. They walked happily together through the rain until reaching his home, where his mom warmly thanked Mei.'
  }
];

window.DESCRIBE_LEVELS = [
  {
    id: 'desc-1',
    levelNum: 9,
    type: 'describe',
    assetKey: 'describe_picnic',
    titleZh: '香港公園週末大野餐',
    titleEn: 'Weekend Picnic in a Hong Kong Park',
    promptZh: '請細心觀察呢幅香港公園野餐圖，試試講出圖中有咩人、喺邊度、做緊咩，仲可以數下動物同食物呀！',
    promptEn: 'Look closely at this sunny Hong Kong park picnic! Describe who is there, what they are doing, and what animals or food you can count.',
    checklist: [
      { id: 'w1', labelZh: '一家四口喺紅白格仔野餐墊上', labelEn: 'Family of 4 on checkered picnic mat' },
      { id: 'w2', labelZh: '爸爸食緊三文治、媽媽拎住西瓜', labelEn: 'Dad eating sandwich & Mom holding watermelon' },
      { id: 'w3', labelZh: '哥哥放緊黃色星星風箏', labelEn: 'Boy flying a yellow star kite' },
      { id: 'w4', labelZh: '妹妹摸緊可愛嘅哥基小狗', labelEn: 'Girl petting a cute corgi dog' },
      { id: 'w5', labelZh: '池塘有三隻白鴨、花叢有兩隻蝴蝶', labelEn: '3 white ducks in pond & 2 butterflies' }
    ],
    chipsZh: ['晴朗嘅週末', '香港公園草地', '一家四口去野餐', '食西瓜同三文治', '放星星風箏', '摸小狗', '三隻白鴨游水'],
    chipsEn: ['sunny weekend', 'family picnic', 'watermelon and sandwiches', 'yellow star kite', 'cute corgi dog', 'three white ducks', 'two butterflies'],
    keywordsZh: ['公園', '野餐', '爸爸', '媽媽', '西瓜', '三文治', '風箏', '狗', '鴨', '蝴蝶', '開心'],
    keywordsEn: ['park', 'picnic', 'dad', 'mom', 'watermelon', 'sandwich', 'kite', 'dog', 'duck', 'butterfly', 'happy'],
    modelZh: '呢幅圖畫畫咗一個天朗氣清嘅週末，一家四口嚟到香港嘅公園草地野餐。佢哋坐喺紅白格仔野餐布上面，爸爸正開開心心食緊三文治，媽媽就拎住一塊紅卜卜嘅西瓜。左邊嘅哥哥放緊一隻好高嘅黃色星星風箏，右邊嘅妹妹笑住摸一隻可愛嘅棕色哥基犬。後面池塘入面有三隻白色鴨仔游緊水，花叢仲有兩隻橙色蝴蝶飛嚟飛去，成個畫面好溫馨熱鬧！',
    modelEn: 'This picture shows a happy family of four having a weekend picnic on the green grass in a Hong Kong park. Dad is eating a sandwich and Mom is holding a slice of juicy watermelon on a red-and-white checkered blanket. The boy is flying a bright yellow star kite, while the girl is gently petting a cute corgi dog. Nearby, three white ducks are swimming in the pond and two orange butterflies are flying over the flowers!'
  },
  {
    id: 'desc-2',
    levelNum: 10,
    type: 'describe',
    assetKey: 'describe_classroom',
    titleZh: '快樂幼稚園課室探索',
    titleEn: 'Cheerful Kindergarten Classroom',
    promptZh: '睇下呢間溫馨嘅幼稚園課室！唔同角落嘅小朋友做緊咩呢？試試由左至右有條理咁形容出嚟！',
    promptEn: 'Look at this cozy kindergarten classroom! Describe what the teacher and children are doing in each corner from left to right.',
    checklist: [
      { id: 'c1', labelZh: '老師坐喺彩虹地氈同三位小朋友講故事', labelEn: 'Teacher reading a storybook to 3 kids on rainbow rug' },
      { id: 'c2', labelZh: '中間圓枱有兩位小朋友一齊砌積木塔', labelEn: '2 children building a wooden block tower' },
      { id: 'c3', labelZh: '右邊小女孩喺畫架上畫紅色大花朵', labelEn: 'Girl painting a red flower on an easel' },
      { id: 'c4', labelZh: '窗邊魚缸入面有兩條橙色金魚', labelEn: '2 orange goldfish in a bowl by the window' },
      { id: 'c5', labelZh: '窗台放咗四盆綠色小盆栽', labelEn: 'Potted plants on the sunny windowsill' }
    ],
    chipsZh: ['明亮嘅幼稚園課室', '老師講故事', '坐喺彩虹地氈', '一齊砌彩色積木', '畫一朵紅色花', '窗邊有兩條金魚'],
    chipsEn: ['bright classroom', 'teacher reading story', 'rainbow rug', 'building block tower', 'painting a red flower', 'two goldfish'],
    keywordsZh: ['課室', '幼稚園', '老師', '故事', '地氈', '積木', '畫畫', '花', '金魚', '開心'],
    keywordsEn: ['classroom', 'teacher', 'story', 'rug', 'block', 'paint', 'flower', 'goldfish', 'happy'],
    modelZh: '呢度係一間好光猛整齊嘅幼稚園課室。左邊有一位親切嘅老師坐喺彩虹地氈上面，拎住一本大故事書講故事，三位小朋友都好留心咁聽。中間圓枱有兩位小朋友合作砌緊一座彩色木積木高塔。右邊有個著住藍色圍裙嘅女仔，好專心喺畫架上畫一朵紅色太陽花。望向窗邊，仲有個透明魚缸養咗兩條橙色金魚，同學仔個個都學得好開心！',
    modelEn: 'This is a bright and tidy kindergarten classroom. On the left, a kind teacher is reading a big storybook to three attentive children sitting on a rainbow rug. In the middle, two children are building a tall wooden block tower together. On the right, a girl in a blue apron is painting a big red flower on an easel. By the sunny window, there is a fishbowl with two orange goldfish!'
  }
];

window.INTERVIEW_MODES = [
  {
    id: 'dss-dbs',
    category: 'dss',
    icon: '🦁',
    shortName: '男拔附小',
    titleZh: '拔萃男書院附屬小學（模擬風格）',
    titleEn: 'DBSPD Style · Instructions & Confidence',
    tags: ['多步指令', '故事分享', '自信反應'],
    examFocus: '重視專注聆聽多步驟指令、清晰大聲回應、正面面對勝負與團隊精神。',
    descZh: '模擬熱門男校直資面試重點：多步指令聽從、最愛故事書分享、團隊逆境解難',
    lang: 'zh',
    questions: [
      {
        qZh: '小領袖你好呀！老師考下你記性：請先用右手摸一摸自己隻左耳仔，再放低隻手，講出你最鍾意嘅一種交通工具同點解鍾意佢！',
        qEn: 'Multi-step instruction check! Follow the actions carefully, then name your favourite transport and why.',
        followUpZh: '反應好快呀！如果你設計一架未來交通工具，佢會有咩特別功能？',
        keywords: ['摸', '耳', '完成', '做好', '巴士', '港鐵', '火車', '飛機', '消防車', '船', '鍾意', '因為', '快', '載'],
        chips: ['老師你好！我已經摸完左耳仔喇', '我最鍾意搭港鐵／飛機', '因為佢行得好快又平穩', '可以帶我同屋企人去唔同地方'],
        modelZh: '老師你好！（先用右手輕摸左耳再放低）我做完動作喇！我最鍾意嘅交通工具係港鐵，因為佢唔會塞車、行得好準時又涼爽，可以好快帶我同爸爸媽媽去香港唔同地方玩！'
      },
      {
        qZh: '你平時最鍾意睇邊一本故事書呀？可唔可以講下入面最吸引你嘅情節，如果係你，你會點做？',
        qEn: 'Which storybook do you love most? Share a favourite part and what you would do as the character.',
        followUpZh: '你講得好生動！呢本書教識咗你咩道理呢？',
        keywords: ['故事', '書', '主角', '最鍾意', '勇敢', '幫', '分享', '因為', '學識', '如果', '我會'],
        chips: ['我最鍾意睇《……》呢本故事書', '入面最精彩係主角好勇敢幫朋友', '如果我係佢，我都會主動伸出援手', '呢本書教我要有愛心同唔放棄'],
        modelZh: '我最鍾意睇《三隻小豬》！最吸引我嘅係豬大哥好勤力，用磚頭慢慢砌屋唔偷懶，最後成功保護到細佬。如果我係佢，我都會一早提議兄弟一齊合作砌磚屋，咁大家就最安全！'
      },
      {
        qZh: '喺操場同隊友玩接力賽嘅時候，你哋嗰組輸咗，有個隊友唔開心喊咗出嚟，你會點安慰佢？',
        qEn: 'Your team lost a relay game and a teammate starts crying. How will you comfort them?',
        followUpZh: '好有領袖風範！下次再比賽，你會點鼓勵成組一齊進步？',
        keywords: ['唔緊要', '安慰', '盡力', '一齊', '加油', '下次', '練習', '開心', '贏輸', '紙巾'],
        chips: ['我會遞紙巾俾佢同輕輕拍佢膊頭', '同佢講「唔緊要呀，我哋已經盡晒力！」', '比賽最緊要係大家一齊玩得開心', '下次一齊再練習，一定會越嚟越叻！'],
        modelZh: '我會行過去遞張紙巾俾佢，溫柔咁講：「唔好喊啦，其實我哋成組已經跑得好盡力好叻㗎喇！比賽有贏有輸，最緊要係一齊享受過程，下次我哋再一齊練跑加油！」'
      }
    ]
  },
  {
    id: 'dss-spcc',
    category: 'dss',
    icon: '🎻',
    shortName: '聖保羅男女附小',
    titleZh: '聖保羅男女中學附屬小學（模擬風格）',
    titleEn: 'SPCCPS Style · Problem-Solving & Trilingual',
    tags: ['高階解難', '品德關懷', '中英思維'],
    examFocus: '著重高階解難思考、設身處地同理心、禮貌談吐與中英雙語自信表達。',
    descZh: '模擬頂尖男女直資面試重點：關愛長者創意發明、日常禮儀應變、英語香港介紹',
    lang: 'zh',
    questions: [
      {
        qZh: '如果你係小小發明家，老師俾你設計一件「幫到公公婆婆生活更輕鬆」嘅新發明，你會設計咩？點樣運作呢？',
        qEn: 'Imagine you are a young inventor designing something to help elderly grandparents. What would you invent?',
        followUpZh: '好窩心嘅構思！你會幫呢件發明改個咩名？',
        keywords: ['發明', '機械人', '幫', '公公', '婆婆', '長者', '提醒', '食藥', '拎餸', '安全', '舒服', '因為'],
        chips: ['我想發明一個「愛心小機械人」', '佢可以幫公公婆婆拎重嘢同扶佢哋行路', '仲會準時提醒佢哋飲水同食藥', '等長輩每日都安全又開心'],
        modelZh: '我想發明一部「太陽能愛心拐杖機械人」！佢識得自動照亮夜晚條路，見到地面有水會發聲提醒公公婆婆小心滑倒，仲可以幫佢哋拎餸同按時提醒飲暖水，好安全又貼心！'
      },
      {
        qZh: '假日同屋企人去酒樓飲茶，隔籬枱位叔叔唔小心倒瀉茶整濕咗你隻鞋，你同屋企人會點反應呢？',
        qEn: 'At dim sum, someone at the next table accidentally spills tea on your shoe. How do you react?',
        followUpZh: '如果茶好熱，你第一時間要保護自己做咩先？',
        keywords: ['冷靜', '唔發脾氣', '退後', '安全', '燙', '唔緊要', '禮貌', '紙巾', '抹', '原諒'],
        chips: ['我會即刻縮開腳，避免被熱茶燙親', '同叔叔禮貌講「唔緊要，我知道你唔係特登」', '用乾淨紙巾幫手抹返乾隻鞋', '保持冷靜唔好大聲發脾氣'],
        modelZh: '我首先會即刻向後退一步確保唔會俾熱茶燙親，再冷靜有禮貌咁同叔叔講：「唔緊要呀叔叔，我知道你唔係特登嘅！」然後請媽媽幫我用紙巾抹乾隻鞋，唔會怪責人。'
      },
      {
        qZh: 'English Bonus: If a friend from another country visits Hong Kong, where will you take them and why?',
        qEn: '雙語切換題：請試試用簡單英文介紹一個香港好去處俾外國朋友！',
        followUpZh: 'That sounds so fun! What Hong Kong snack would you share with your friend?',
        keywords: ['hong kong', 'park', 'peak', 'ferry', 'zoo', 'beach', 'dim sum', 'take', 'because', 'beautiful', 'fun', 'like'],
        chips: ['I will take my friend to Victoria Peak or Star Ferry.', 'Hong Kong is very beautiful!', 'We can eat yummy dim sum together.', 'I hope my friend has a happy trip!'],
        modelZh: 'I will take my friend to ride the Star Ferry and visit Hong Kong Park! We can see the tall buildings, cute birds, and eat yummy dim sum together. I am sure they will love Hong Kong!'
      }
    ]
  },
  {
    id: 'dss-yw',
    category: 'dss',
    icon: '🦉',
    shortName: '英華小學',
    titleZh: '英華小學（模擬風格）',
    titleEn: 'Ying Wa Style · Reading & Life Curiosity',
    tags: ['閱讀習慣', '生活觀察', '自然真誠'],
    examFocus: '重視真誠自然對答（忌死背）、熱愛閱讀、留意身邊香港生活細節與好奇心。',
    descZh: '模擬校長親切傾偈風格：課外閱讀分享、港鐵／社區細心觀察、突發停電安全應變',
    lang: 'zh',
    questions: [
      {
        qZh: '你好呀！唔使緊張，當同校長傾下偈咁啦！你平時搭港鐵或者雙層巴士嘅時候，有冇留意到車廂入面有啲咩特別標誌或者規矩？',
        qEn: 'Relaxed chat! What signs or rules have you noticed when riding the MTR or a bus in Hong Kong?',
        followUpZh: '你觀察得好細心喎！點解車廂入面唔可以飲食呢？',
        keywords: ['港鐵', '巴士', '唔可以', '食嘢', '飲水', '關愛座', '讓座', '扶手', '排隊', '黃線', '乾淨', '安全'],
        chips: ['我見過「不准飲食」同「關愛座」標誌', '等車要喺黃線後面排隊，先落後上', '車入面唔食嘢係為咗保持乾淨唔整污糟', '企喺度要捉實扶手確保安全'],
        modelZh: '我有留意到呀！港鐵車廂有「不准飲食」標誌，因為怕倒瀉飲品整污糟地方同令人滑倒；仲有「關愛座」提醒大家讓座俾婆婆同有需要嘅人，等車亦要守規矩排隊先落後上！'
      },
      {
        qZh: '如果今晚食緊飯嗰陣，屋企突然停電變得黑漆漆，你會唔會驚？你覺得應該點做先最安全？',
        qEn: 'If the power suddenly goes out at home during dinner, what should you do to stay safe?',
        followUpZh: '好冷靜！平時屋企可以預備邊幾樣物品應付停電？',
        keywords: ['唔驚', '冷靜', '唔亂跑', '坐定', '爸爸', '媽媽', '電筒', '手電筒', '安全', '蠟燭', '小心'],
        chips: ['我會保持冷靜，坐定定唔好周圍亂跑', '叫爸爸媽媽一齊開手機電筒或者手電筒', '唔會自己亂掂插蘇或者點火', '可以一邊等恢復供電一邊傾偈講故事'],
        modelZh: '我唔會驚同亂跑，因為黑漆漆好易撞親！我會先坐喺原地，請爸爸媽媽開手電筒照明，唔會亂掂電掣，仲可以同屋企人玩手影遊戲等恢復供電！'
      },
      {
        qZh: '如果聽日放假可以由你做「一日小話事人」，你會點安排屋企人全日嘅活動呀？',
        qEn: 'If you are the "Little Leader for a Day" tomorrow, how will you plan a fun family day?',
        followUpZh: '安排得動靜皆宜！媽媽最鍾意邊個環節呢？',
        keywords: ['朝早', '下晝', '夜晚', '爸爸', '媽媽', '公園', '圖書館', '野餐', '一齊', '開心', '休息', '食飯'],
        chips: ['朝早我會帶大家去飲茶同去公園行山', '下晝去圖書館靜靜睇故事書', '夜晚返屋企一齊整沙律食健康晚餐', '有動有靜，爸爸媽媽都會好開心！'],
        modelZh: '朝早我會先同爸爸媽媽去公園踩單車吸收新鮮空氣，中午食完飯去圖書館借書一齊睇；夜晚我會幫手洗菜同媽媽一齊整愛心晚餐，等大家都放鬆又開心！'
      }
    ]
  },
  {
    id: 'dss-spcps',
    category: 'dss',
    icon: '🧭',
    shortName: '聖保羅書院小學',
    titleZh: '聖保羅書院小學（模擬風格）',
    titleEn: 'SPCPS Style · Teamwork & Math Logic',
    tags: ['團隊合作', '生活數理', '邏輯解說'],
    examFocus: '重視小組合作精神、清晰說出推理步驟、遵守規則以及面對困難的堅持力。',
    descZh: '模擬名校小組與邏輯思維題：組員分歧協調、10 元買文具數學推理、克服困難經驗',
    lang: 'zh',
    questions: [
      {
        qZh: '分組玩砌高塔遊戲時，你有個想法，但另一位組員好堅持要用佢嘅方法，兩邊意見唔同，你會點解決？',
        qEn: 'During a group tower-building game, a teammate disagrees with your idea. How do you solve it together?',
        followUpZh: '好識溝通！點解團隊合作比自己一個人做更好呢？',
        keywords: ['傾', '聆聽', '輪流', '結合', '合作', '試', '唔爭拗', '一齊', '好處', '同意'],
        chips: ['我會先細心聽完佢嘅想法', '唔會同佢嗌交或者搶積木', '建議將我哋兩個嘅好主意結合埋一齊試', '大家分工合作，高塔就會砌得又高又穩！'],
        modelZh: '我會先靜心聽下佢點解想咁砌，再禮貌講出我嘅意見。不如我哋將兩個方法合二為一：用佢嘅方法做穩固底座，用我嘅方法砌上面，分工合作就唔使爭，仲可以砌得更靚！'
      },
      {
        qZh: '生活數理題：媽媽俾咗 10 蚊你去文具店，鉛筆 3 蚊、擦膠 4 蚊、貼紙 5 蚊。你想買邊兩樣？總共要俾幾多錢，仲剩幾多錢？',
        qEn: 'Math reasoning: You have $10. Pencil $3, Eraser $4, Stickers $5. Pick two items—how much total and change?',
        followUpZh: '計得好準呀！剩返嘅錢你會點樣處理呢？',
        keywords: ['鉛筆', '擦膠', '貼紙', '7', '七', '8', '八', '9', '九', '剩', '3', '2', '1', '儲', '夠'],
        chips: ['我想買鉛筆（3 蚊）同擦膠（4 蚊）', '3 加 4 等於 7 蚊', '10 減 7 仲剩返 3 蚊', '剩返嘅錢我會放入豬仔錢罌儲起！'],
        modelZh: '我想買一支鉛筆（3 蚊）同一個擦膠（4 蚊），因為返學寫字最實用！3 加 4 等於 7 蚊，用 10 蚊減 7 蚊，仲剩返 3 蚊，我會將剩返嘅錢儲入錢罌！'
      },
      {
        qZh: '你以前有冇試過學一樣新本領（例如踩單車、綁鞋帶、游水）覺得好難想放棄？你最後點樣做到嘅？',
        qEn: 'Have you ever learned something tricky and wanted to give up? How did you overcome it?',
        followUpZh: '好有毅力呀！成功嗰一刻你心情係點？',
        keywords: ['練習', '唔放棄', '堅持', '跌', '再試', '爸爸', '媽媽', '教', '慢慢', '成功', '開心', '自豪'],
        chips: ['我學踩單車／綁鞋帶嗰陣起初好多次都失敗', '但我冇放棄，每日堅持練習十分鐘', '仲虛心請教爸爸媽媽點樣平衡', '最後成功做到嗰陣覺得好有成功感！'],
        modelZh: '我初初學綁鞋帶嗰陣成日打唔到蝴蝶結，覺得好難。但我冇放棄，請媽媽慢慢示範一次，再每日自己練習五次，練咗一個星期終於識自己綁鞋帶，我覺得好自豪！'
      }
    ]
  },
  {
    id: 'dss-tsl',
    category: 'dss',
    icon: '🌟',
    shortName: '陳守仁小學',
    titleZh: '保良局陳守仁小學（EMI 模擬風格）',
    titleEn: 'PLK Camões TSL Style · Lively English Oral',
    tags: ['全英語 EMI', '活潑表達', '多元文化'],
    examFocus: '全英語自然對答（EMI）、活潑大方展現自信、對不同文化與生活事物充滿興趣。',
    descZh: '模擬人氣 EMI 直資小學全英語面試：房間觀察描述、美食文化分享、主動歡迎新同學',
    lang: 'en',
    questions: [
      {
        qZh: 'Hello little leader! Look around you right now—can you name three things you see and tell me which one you like best?',
        qEn: '全英語觀察表達：講出你身邊見到嘅 3 樣物品，並解釋最鍾意邊一樣！',
        followUpZh: 'Great observation! What colour is your favourite item?',
        keywords: ['hello', 'see', 'book', 'table', 'chair', 'pen', 'window', 'toy', 'like', 'best', 'because', 'colour', 'color'],
        chips: ['Hello teacher! I can see a table, a book, and a window.', 'I like the storybook best.', 'Because it has colourful pictures and fun stories!', 'Thank you!'],
        modelZh: 'Hello teacher! I can see a wooden table, a bright window, and a storybook. I like the storybook best because it has colourful pictures and teaches me new English words every day!'
      },
      {
        qZh: 'What is your favourite food from Hong Kong or another country? Can you tell me how it tastes?',
        qEn: '多元文化美食題：用英文介紹你最鍾意嘅香港或外國食物同味道！',
        followUpZh: 'Yummy! Who do you like to eat that food with?',
        keywords: ['favourite', 'favorite', 'food', 'sushi', 'pizza', 'dim sum', 'noodle', 'egg tart', 'sweet', 'yummy', 'crispy', 'delicious', 'family'],
        chips: ['My favourite food is Hong Kong egg tarts / sushi.', 'It tastes sweet, warm, and crispy!', 'I love eating it with my family on weekends.', 'It makes me very happy!'],
        modelZh: 'My favourite Hong Kong food is egg tarts, and I also love Japanese sushi! Egg tarts taste warm, sweet, and crispy outside. I love sharing them with my parents at weekend tea time!'
      },
      {
        qZh: 'Imagine a new classmate joins your class today and feels very shy. What will you say and do to help?',
        qEn: '品德互動英語題：新同學第一日返學好怕醜，你會點用英文歡迎同幫佢？',
        followUpZh: 'What a warm welcome! What game would you invite them to play?',
        keywords: ['hello', 'welcome', 'name', 'friend', 'play', 'together', 'smile', 'share', 'kind', 'show', 'help'],
        chips: ['I will smile and say, "Hello! Welcome to our class!"', 'I will tell them my name and ask theirs.', 'I will invite them to play blocks or draw together.', 'Then they will not feel lonely!'],
        modelZh: 'I will walk over with a big smile and say, "Hello! Welcome to our class! My name is Mia. Would you like to play LEGO and draw pictures with me?" Being friendly helps new classmates feel happy!'
      }
    ]
  },
  {
    id: 'dss-creative',
    category: 'dss',
    icon: '🚀',
    shortName: '真道／優才書院',
    titleZh: '真道／優才書院（創意邏輯風格）',
    titleEn: 'Logos / G.T. Style · Creative Thinking',
    tags: ['創意發散', '公平邏輯', '多角度思考'],
    examFocus: '考驗發散式想像力（一物多用）、公平分配邏輯以及有條理地表達獨特觀點。',
    descZh: '模擬創意直資特色題：紙杯 3 種神奇用途、動物會說話想像題、5 粒糖分俾 3 個人點分最公平',
    lang: 'zh',
    questions: [
      {
        qZh: '創意大挑戰！一個普通紙杯除咗用嚟飲水之外，仲可以變身做邊 3 樣有趣或者有用嘅嘢呢？',
        qEn: 'Divergent thinking! Besides drinking water, name 3 creative uses for a paper cup!',
        followUpZh: '哇，好有創意呀！你最想親手整邊一樣？',
        keywords: ['種花', '盆栽', '筆筒', '傳聲筒', '電話', '玩具', '手工', '帽', '印章', '裝', '燈籠'],
        chips: ['第一可以當筆筒裝顏色筆', '第二可以穿條繩做「紙杯傳聲筒電話」', '第三可以加泥土種小豆芽做小盆栽', '仲可以畫花紋整成可愛小燈籠！'],
        modelZh: '一個紙杯可以有好多用途！第一，可以當筆筒整理蠟筆；第二，用兩個紙杯加一條綿繩做成「傳聲筒電話」同朋友玩；第三，可以放泥土種綠豆做環保小盆栽！'
      },
      {
        qZh: '思考邏輯題：老師手上有 5 粒糖，但現場有 3 位小朋友，點樣分先至最公平又令大家都開心呢？',
        qEn: 'Fairness & creative math: How can 3 kids fairly share 5 candies so everyone is happy?',
        followUpZh: '呢個辦法好聰明又大方！點解大家會服氣呢？',
        keywords: ['每人一粒', '剩兩粒', '切開', '猜包剪揼', '分享', '一齊', '公平', '老師', '留', '輪流'],
        chips: ['首先每位小朋友各分 1 粒，大家都一定有得食', '剩返嘅 2 粒可以請老師幫手切開平均分享', '或者請老師食 1 粒多謝老師，最後 1 粒留俾最幫到手嘅同學', '大家一齊商量最公平！'],
        modelZh: '我會先每位小朋友分 1 粒，確保個個都有份。剩返 2 粒有兩個好辦法：一係將其中 1 粒送俾辛苦嘅老師，最後 1 粒由老師切開三份一齊分享；或者 2 粒都切開平分，咁就最公平又溫馨！'
      },
      {
        qZh: '如果聽朝一起身，所有動物都突然識得講人話，你最想同邊一種動物傾偈？你會問佢咩問題？',
        qEn: 'If all animals could talk tomorrow, which animal would you chat with and what would you ask?',
        followUpZh: '估下佢會點樣答你呢？',
        keywords: ['狗', '貓', '企鵝', '海豚', '小鳥', '恐龍', '大象', '問', '點解', '飛', '游水', '開心', '保護'],
        chips: ['我最想同海洋入面嘅小企鵝或者海豚傾偈', '我想問佢喺海底游水見過啲咩靚風景', '仲會問佢點樣可以幫手保護海洋唔好有垃圾', '我想做動物嘅好朋友！'],
        modelZh: '我最想同小海豚傾偈！我會問佢喺大海入面游水係咪好自由、最鍾意同邊啲魚做朋友，仲會問佢：「人類點樣做先可以保護海洋唔會傷害到你哋？」我想幫手愛護地球！'
      }
    ]
  },
  {
    id: 'dss-hkuga',
    category: 'dss',
    icon: '🤝',
    shortName: '港大同學會',
    titleZh: '港大同學會小學（HKUGAPS 模擬風格）',
    titleEn: 'HKUGAPS Style · Empathy, Reading & Life',
    tags: ['閱讀樂趣', '親子互動', '同理心'],
    examFocus: '重視閱讀興趣與主動發問、溫暖親子關係、真誠分享感受及解決生活小難題。',
    descZh: '模擬超人氣男女直資重點：繪本共讀分享、面對朋友唔開心嘅同理心、家庭快樂時光',
    lang: 'zh',
    questions: [
      {
        qZh: '你平時晚上瞓覺前，爸爸媽媽會唔會同你一齊睇故事書呀？可唔可以介紹一個你最難忘嘅故事人物，點解你欣賞佢？',
        qEn: 'Do your parents read bedtime stories with you? Share a memorable character you admire and why!',
        followUpZh: '好溫馨喎！如果個故事可以加多一個新結局，你會點改寫？',
        keywords: ['爸爸', '媽媽', '故事書', '繪本', '主角', '勇敢', '善良', '幫人', '鍾意', '因為', '開心', '一齊'],
        chips: ['每晚瞓覺前爸爸媽媽都會陪我睇繪本', '我最欣賞主角好有愛心同唔怕困難', '因為佢遇到難題都會冷靜諗辦法幫朋友', '同屋企人一齊睇書係我最開心嘅時間！'],
        modelZh: '會呀！每晚瞓前媽媽都會同我一齊睇繪本。我最欣賞《猜猜我有多愛你》入面嘅小兔子，因為佢好識得表達對屋企人嘅愛，令我覺得同爸爸媽媽互相擁抱同講「我愛你」好溫暖！'
      },
      {
        qZh: '如果你見到幼稚園有位同學坐喺角落頭自己一個好唔開心，但又唔肯講發生咩事，你會點做呢？',
        qEn: 'If a classmate sits alone looking sad and refuses to talk, what would you do?',
        followUpZh: '你真係好體貼！如果佢慢慢願意講出嚟，你會點回應佢？',
        keywords: ['陪', '坐', '關心', '溫柔', '問', '唔迫', '紙巾', '畫畫', '分享', '老師', '朋友'],
        chips: ['我會慢慢行過去坐喺佢隔離陪佢', '溫柔問佢「你還好嗎？我可唔可以陪下你？」', '唔會迫佢即刻講，亦唔會笑佢', '可以邀請佢一齊睇圖書或者畫畫，有需要就通知老師'],
        modelZh: '我唔會大聲問或者迫佢講。我會行過去輕輕坐喺佢隔離陪住佢，溫柔咁話：「唔緊要呀，你想講嘅時候我隨時聽你講，不如我哋一齊睇本得意嘅圖畫書？」如果佢仲好唔開心，我就會悄悄話俾老師知。'
      },
      {
        qZh: '如果屋企有兩樣好味嘅點心，但只剩最後一粒燒賣，爸爸、媽媽同你都好鍾意食，你會點處理？',
        qEn: 'Only one last siu mai is left at dim sum and Mom, Dad, and you all love it. What will you do?',
        followUpZh: '爸爸媽媽聽到一定笑到見牙唔見眼！點解你會咁樣安排？',
        keywords: ['分享', '切開', '三份', '爸爸', '媽媽', '讓', '辛苦', '一齊', '開心', '多謝', '叫多一籠'],
        chips: ['我會請侍應或者用筷子小心分開三小份一齊食', '或者優先讓俾辛苦返工照顧我嘅爸爸媽媽', '因為一家人一齊分享味道會特別甜！', '大家都開心先係最重要'],
        modelZh: '我會笑住提議：「不如我哋分成三份一人一啖試下，一齊分享啦！」或者讓俾平日好辛苦照顧我嘅爸爸媽媽食，見到佢哋開心我都好開心！'
      }
    ]
  },
  {
    id: 'dss-puikiu',
    category: 'dss',
    icon: '🏮',
    shortName: '培僑書院',
    titleZh: '培僑書院（一條龍直資模擬風格）',
    titleEn: 'Pui Kiu College Style · Trilingual & Independence',
    tags: ['兩文三語', '中華文化', '生活自理'],
    examFocus: '重視粵普英三語適應力、認識香港與中華傳統節日文化，以及小朋友日常生活自理與責任感。',
    descZh: '模擬人氣一條龍直資面試重點：日常自理能力、傳統節日認識、普通話親切打招呼',
    lang: 'zh',
    questions: [
      {
        qZh: '小朋友，升上小一之後要學識照顧自己喇！可唔可以講出 3 樣你依家已經識得自己完成嘅生活自理事情？',
        qEn: 'Growing up for Primary 1! Name 3 self-care tasks you can already do independently!',
        followUpZh: '哇，好獨立呀！每日起身執書包嘅時候，點樣先唔會漏帶功課？',
        keywords: ['自己', '著衫', '刷牙', '洗面', '執書包', '食飯', '綁鞋帶', '執玩具', '水壺', '手帕', '準時'],
        chips: ['我已經識得自己刷牙洗面同著校服', '食飯唔使大人餵，會自己食乾淨碗飯', '每日瞓前會自己執書包、放好水壺同手帕', '玩完玩具都會主動分類擺返好！'],
        modelZh: '我已經識得自己做好多嘢㗎喇！第一，朝早會自己刷牙洗面同扣好校服鈕；第二，會自己用筷子同匙羹乖乖食完碗飯；第三，每晚會對住手冊自己執書包，唔使媽媽擔心！'
      },
      {
        qZh: '中國傳統節日好熱鬧呀！農曆新年、端午節同中秋節入面，你最鍾意邊一個節日？通常會做啲咩特別活動？',
        qEn: 'Among Lunar New Year, Dragon Boat Festival, and Mid-Autumn Festival, which is your favourite and why?',
        followUpZh: '講得好清楚！見到長輩拜年或者慶祝節日，你會講邊句祝福說話？',
        keywords: ['新年', '拜年', '利是', '年糕', '端午', '龍舟', '糉', '中秋', '月餅', '燈籠', '賞月', '一家人', '團圓'],
        chips: ['我最鍾意農曆新年／中秋節', '新年可以向公公婆婆拜年講「身體健康」', '中秋節可以一家人食月餅、玩燈籠同賞月', '因為全家人團團圓圓一齊慶祝好熱鬧！'],
        modelZh: '我最鍾意中秋節！因為可以同公公婆婆、爸爸媽媽一齊食團圓飯、切月餅同食楊桃，夜晚仲可以去公園提住可愛燈籠賞圓月，氣氛好溫馨！'
      },
      {
        qZh: 'Putonghua 小挑戰：試試用普通話或者清晰有禮貌咁介紹一下你最喜歡嘅水果，同埋點解喜歡食？（廣東話作答亦可加分！）',
        qEn: 'Trilingual readiness! Tell us your favourite fruit and why it is healthy for you.',
        followUpZh: '好棒！除了水果，你每天還會吃什麼健康食物讓身體長高？',
        keywords: ['喜歡', '鍾意', '草莓', '士多啤梨', '蘋果', '西瓜', '香蕉', '橙', '甜', '健康', '維他命', '水果'],
        chips: ['老師你好！我最喜歡吃草莓和蘋果', '它們又香又甜，還有很多維他命', '每天吃水果可以讓身體更健康', '謝謝老師！'],
        modelZh: '老師你好！我最喜歡吃蘋果和草莓，因為蘋果脆脆甜甜的，草莓紅通通的很可愛，而且吃水果有很多維他命，可以讓我每天充滿活力、身體健康，謝謝老師！'
      }
    ]
  },
  {
    id: 'priv-dgjs',
    category: 'private',
    icon: '🎀',
    shortName: '拔萃女小學',
    titleZh: '拔萃女小學（DGJS 模擬風格）',
    titleEn: 'DGJS Style · English Listening, Poise & Logic',
    tags: ['全英語 EMI', '專注指令', '優雅儀態'],
    examFocus: '全英語互動環境，極重視專注聆聽指令、禮貌大方儀態、清晰完整英語表達與故事思考。',
    descZh: '模擬頂尖女校私小風格：英語多步指令專注力、故事書主角對答、優雅分享與解難',
    lang: 'en',
    questions: [
      {
        qZh: 'Good morning, little lady! Let’s play a listening game: First, clap your hands twice, smile gently, and tell me your favourite storybook and why you love it!',
        qEn: '全英語專注指令＋閱讀分享：先拍手兩下再微笑，然後用英文介紹你最鍾意嘅故事書！',
        followUpZh: 'Lovely poise! Who is the kindest character in that story?',
        keywords: ['good', 'morning', 'clap', 'book', 'story', 'favourite', 'favorite', 'love', 'like', 'because', 'kind', 'princess', 'animal', 'thank'],
        chips: ['Good morning, teacher! (Claps twice and smiles)', 'My favourite storybook is The Very Hungry Caterpillar.', 'I love it because the pictures are colourful and it turns into a beautiful butterfly!', 'Thank you, teacher!'],
        modelZh: 'Good morning, teacher! (Claps twice with a bright smile) My favourite storybook is "The Very Hungry Caterpillar" because I love counting all the yummy fruits, and I feel so happy when it turns into a beautiful butterfly. Thank you!'
      },
      {
        qZh: 'Suppose you are painting a picture at school and you accidentally spill a little water on your friend’s drawing. What will you say and do?',
        qEn: '優雅品德與應變題：畫畫時唔小心整濕咗朋友幅畫，你會點樣禮貌補救？',
        followUpZh: 'You are so thoughtful! How can we be more careful next time we paint?',
        keywords: ['sorry', 'apologise', 'apologize', 'tissue', 'dry', 'help', 'draw', 'new', 'careful', 'teacher', 'kind', 'friend'],
        chips: ['I will say "I am very sorry!" right away.', 'I will gently dab the water with a tissue.', 'I will help my friend get a new sheet of paper and draw together.', 'Next time I will put the water cup carefully in the middle.'],
        modelZh: 'I will look at my friend politely and say, "I am really sorry! I did not mean to spill the water." Then I will use tissues to dry the table, help her get clean paper, and offer to share my colours so she feels happy again.'
      },
      {
        qZh: 'If you could invite any animal in the world to have afternoon tea with you, which animal would you choose and what would you serve?',
        qEn: '創意英語想像題：如果可以請一隻動物同你飲下午茶，你會揀邊隻同準備咩食物？',
        followUpZh: 'How delightful! What manners would you teach your animal guest?',
        keywords: ['invite', 'rabbit', 'panda', 'penguin', 'cat', 'dog', 'tea', 'cake', 'carrot', 'bamboo', 'fish', 'fruit', 'share', 'polite'],
        chips: ['I would invite a cute little rabbit / panda to afternoon tea!', 'I would serve fresh carrots, strawberries, and warm cookies.', 'We would say "please" and "thank you" politely.', 'It would be a magical tea party!'],
        modelZh: 'I would love to invite a little white rabbit to afternoon tea! I would serve crunchy carrot sticks, sweet strawberries, and warm chamomile tea. We would chat happily and always remember to say "please" and "thank you"!'
      }
    ]
  },
  {
    id: 'priv-ghs',
    category: 'private',
    icon: '🌹',
    shortName: '德望小學',
    titleZh: '德望小學（GHS 模擬風格）',
    titleEn: 'GHS Style · English Confidence & Love',
    tags: ['全英語 EMI', '愛心品德', '自信表達'],
    examFocus: '強調全英語自然自信溝通、愛與希望（Love, Hope, Joy, Thanksgiving）核心品德與關愛身邊人。',
    descZh: '模擬人氣女校名校風格：英語感恩表達、照顧妹妹／小動物、創意校園生活分享',
    lang: 'en',
    questions: [
      {
        qZh: 'Hello! Today let’s talk about being thankful. Who is someone you want to say "Thank you" to today, and why?',
        qEn: '感恩與表達題：用英文講出一位今日你最想多謝嘅人，以及多謝佢嘅原因！',
        followUpZh: 'That is so sweet! How can you show your love to them tonight?',
        keywords: ['thank', 'mom', 'mum', 'dad', 'grandma', 'teacher', 'love', 'cook', 'care', 'help', 'happy', 'hug', 'because'],
        chips: ['Hello teacher! I want to say thank you to my Mum and Dad.', 'Because they cook healthy food and read stories with me every day.', 'I will give them a big hug and help tidy my toys tonight!', 'Thank you!'],
        modelZh: 'Hello teacher! I want to say a big thank you to my Mum and Dad because they take such good care of me, prepare yummy meals, and always encourage me. Tonight I will give them a warm hug and draw a thank-you card!'
      },
      {
        qZh: 'What do you like doing most during playtime at kindergarten? Do you prefer playing alone or with friends?',
        qEn: '英語日常互動題：講出喺幼稚園遊戲時間最鍾意玩咩，同埋點解鍾意同朋友一齊玩！',
        followUpZh: 'Wonderful! What makes someone a really good friend?',
        keywords: ['play', 'friend', 'friends', 'together', 'share', 'blocks', 'draw', 'sing', 'slide', 'fun', 'kind', 'happy', 'because'],
        chips: ['I love playing with my friends during playtime!', 'We like singing songs, drawing, and building castles together.', 'Playing with friends is more fun because we can share ideas.', 'A good friend is kind and listens carefully.'],
        modelZh: 'I love playing with my friends during playtime! We enjoy building colourful castles, drawing rainbows, and singing together. Playing with friends is much more fun because we can share toys and help each other!'
      },
      {
        qZh: 'Look at a rainy day outside: Some children feel bored when it rains. What fun indoor activities can you think of?',
        qEn: '樂觀解難英語題：落雨唔可以去公園玩，你會諗到邊啲有趣嘅室內活動？',
        followUpZh: 'You are so cheerful and creative! Which activity would you do with your family?',
        keywords: ['rain', 'rainy', 'read', 'book', 'draw', 'paint', 'bake', 'cook', 'lego', 'blocks', 'puzzle', 'music', 'family', 'fun'],
        chips: ['On a rainy day, I can read storybooks and do puzzles!', 'I can paint a rainbow or bake cookies with my Mum.', 'We can also play board games and sing cheerful songs at home.', 'Rainy days can still be full of joy!'],
        modelZh: 'Even on a rainy day we can have lots of joy! I can build puzzles, paint a bright rainbow, read picture books, or help Mum bake little cupcakes at home. Spending cozy time with family makes rainy days wonderful!'
      }
    ]
  },
  {
    id: 'priv-sfaps',
    category: 'private',
    icon: '🌷',
    shortName: '聖方濟各英文',
    titleZh: '聖方濟各英文小學（SFAPS 模擬風格）',
    titleEn: 'SFAPS Style · Bilingual, Manners & Knowledge',
    tags: ['中英雙語', '禮貌常識', '條理表達'],
    examFocus: '深受家長歡迎的熱門英文私小，重視中英雙語清晰朗讀與對答、良好家教禮儀與生活常識。',
    descZh: '模擬熱門英文私小重點：英語日常情景、香港社區職業常識、有禮貌守規矩處境題',
    lang: 'zh',
    questions: [
      {
        qZh: '日常生活常識題：社區入面有好多默默幫我哋嘅英雄，例如消防員、醫生、清潔工姐姐。如果見到佢哋，你會點樣多謝佢哋？佢哋平時幫我哋做咩呢？',
        qEn: 'Community helpers! How do firefighters, doctors, or cleaners help us, and how can we thank them?',
        followUpZh: '講得好好！大個咗你最想做邊一份職業去幫助社會？',
        keywords: ['消防員', '救火', '醫生', '護士', '醫病', '清潔', '乾淨', '多謝', '微笑', '禮貌', '垃圾', '幫'],
        chips: ['消防員好勇敢，會幫我哋救火同救人', '清潔工姐姐每日幫社區掃地，令街道乾乾淨淨', '我見到佢哋會笑住講「唔該晒／多謝你！」', '我自己亦會將垃圾放入垃圾桶，唔好整污糟地方'],
        modelZh: '社區入面每一位工作人員都好值得尊重！醫生幫病人治病、消防員勇敢救火，清潔工姐姐每日幫我哋保持街道衛生。我見到佢哋會微笑講「多謝你，辛苦晒！」，自己亦會做好垃圾分類幫輕佢哋！'
      },
      {
        qZh: 'English Quick Chat: Can you tell me what you do every morning before coming to school?',
        qEn: '英文生活流程題：試試按次序用英文講出朝早返學前會做邊幾件事（First, Then, Finally）！',
        followUpZh: 'Very organized! What is your favourite healthy breakfast?',
        keywords: ['wake', 'brush', 'teeth', 'wash', 'face', 'uniform', 'breakfast', 'milk', 'bread', 'bag', 'school', 'first', 'then'],
        chips: ['First, I wake up and brush my teeth.', 'Then, I wash my face and put on my school uniform.', 'Next, I eat a yummy breakfast with milk.', 'Finally, I pack my school bag and say good morning!'],
        modelZh: 'First, I wake up early and brush my teeth. Then, I wash my face and put on my neat uniform by myself. Next, I eat eggs and drink warm milk for breakfast. Finally, I carry my school bag happily to school!'
      },
      {
        qZh: '去餐廳食飯嘅時候，等咗好耐嘢食都未嚟，你開始有啲肚餓同悶，你會點樣表現有禮貌呢？',
        qEn: 'At a restaurant, the food takes a long time and you feel hungry. How do you wait politely?',
        followUpZh: '好有耐性！點解喺餐廳唔可以周圍跑或者大聲叫？',
        keywords: ['耐性', '靜靜', '坐定', '唔跑', '唔嘈', '禮貌', '傾偈', '睇書', '畫畫', '危險', '侍應'],
        chips: ['我會乖乖坐喺位上耐心等，唔會敲枱或者發脾氣', '唔會喺餐廳周圍跑，因為好易撞到拎熱湯嘅叔叔阿姨', '我可以同爸爸媽媽輕聲傾偈或者睇自己帶嚟嘅小圖書', '嘢食嚟到時我會講「唔該晒」！'],
        modelZh: '我會乖乖坐定定耐心等，絕對唔會喺餐廳跑嚟跑去或者敲餐具，因為侍應叔叔拎住熱湯行過會好危險！我可以輕聲同爸爸媽媽玩猜謎語或者睇小圖書，嘢食送嚟時會微笑講「唔該晒」！'
      }
    ]
  },
  {
    id: 'priv-cps',
    category: 'private',
    icon: '🎨',
    shortName: '啟思小學',
    titleZh: '啟思小學（CPS · IB 探究風格）',
    titleEn: 'CPS Style · IB Inquiry & Eco-Creativity',
    tags: ['IB 探究', '環保愛地球', '好奇發問'],
    examFocus: '著名 IB 探究式私小，最欣賞小朋友充滿好奇心、主動問「點解」、關愛地球環境與豐富想像力。',
    descZh: '模擬 IB 探究面試風格：關愛地球環保點子、自然現象好奇心、動手藝術創意表達',
    lang: 'zh',
    questions: [
      {
        qZh: 'IB 環保小探險家！我哋嘅地球依家越嚟越熱、海洋又有好多塑膠垃圾，小朋友喺日常生活入面可以做邊 3 件事保護地球？',
        qEn: 'IB Eco-Inquiry! What 3 everyday actions can kids take to protect our Earth and oceans?',
        followUpZh: '好有環保意識呀！你喺屋企最常做邊一樣環保習慣？',
        keywords: ['環保', '自備', '水壺', '環保袋', '熄燈', '慳水', '回收', '垃圾', '膠袋', '循環', '地球', '海洋'],
        chips: ['第一，出街自備水壺同環保袋，少用即棄膠樽膠袋', '第二，離開房間隨手熄燈，洗手唔好開太大水喉', '第三，將廢紙同膠樽洗乾淨放入三色回收箱', '愛護地球由小朋友做起！'],
        modelZh: '小朋友都可以做環保小領袖！第一，我每日出街會自備水壺同手帕，減少用膠樽同紙巾；第二，離開房記得熄燈同慳水；第三，將紙盒同膠樽做回收分類，一齊保護海洋小動物！'
      },
      {
        qZh: '好奇心大探索：你有冇試過望住大自然（例如天上嘅雲、彩虹、螞蟻搬家或者植物發芽），心入面好想問「點解」？可唔可以分享一個你最想探究嘅問題？',
        qEn: 'Curiosity check! Share a "Why?" question about nature that you really want to investigate!',
        followUpZh: '呢個問題好有科學家精神！你會點樣去搵答案呢？',
        keywords: ['點解', '好奇', '彩虹', '雲', '雨', '花', '樹', '螞蟻', '星星', '恐龍', '睇書', '實驗', '問', '觀察'],
        chips: ['我好好奇「點解落完雨出太陽先會有彩虹？」', '或者「點解螞蟻咁細隻都可以搬到比自己重嘅食物？」', '我想去圖書館搵百科全書同用放大鏡觀察', '仲可以同老師同學一齊做小實驗搵答案！'],
        modelZh: '我一直好好奇：「點解毛毛蟲瞓喺繭入面，出嚟就會變成一隻識飛嘅靚蝴蝶？」我想同爸爸媽媽去公園細心觀察，再睇自然科學圖書同做記錄畫出佢嘅成長過程！'
      },
      {
        qZh: 'English IB Spark: If you could paint a giant mural on our school wall, what would you draw so every student smiles every morning?',
        qEn: '創意藝術英語題：如果俾你喺學校牆壁畫一幅巨型壁畫，你會畫咩令每個同學每日都笑住返學？',
        followUpZh: 'What a joyful mural! Which colours would you use the most?',
        keywords: ['draw', 'paint', 'rainbow', 'sun', 'tree', 'flower', 'friends', 'animal', 'penguin', 'earth', 'happy', 'smile', 'colour', 'color'],
        chips: ['I would paint a giant rainbow, a smiling sun, and happy friends!', 'I would add green trees, cute penguins, and colourful flowers.', 'Everyone holding hands around a happy Earth!', 'Seeing bright colours every morning will make everyone smile!'],
        modelZh: 'I would paint a giant bright rainbow over a green Earth, with children from everywhere holding hands, cute animals, and flying kites! Every morning when classmates see those happy colours, they will feel excited to learn together!'
      }
    ]
  },
  {
    id: 'intro',
    category: 'general',
    icon: '👋',
    titleZh: '自我介紹與家庭',
    titleEn: 'Self-Intro & Family',
    descZh: '直資私小必考暖身題：禮貌問好、介紹自己、興趣同屋企人',
    lang: 'zh',
    questions: [
      {
        qZh: '早晨呀小朋友！請問你叫咩名？今年幾多歲，平時放假最鍾意同屋企人做咩呢？',
        qEn: 'Good morning! What is your name, how old are you, and what do you love doing with your family?',
        followUpZh: '哇，聽落好開心喎！咁你最鍾意食爸爸媽媽煮嘅邊樣餸呢？',
        keywords: ['早晨', '老師', '叫', '歲', '鍾意', '爸爸', '媽媽', '公園', '睇書', '玩', '畫畫', '屋企'],
        chips: ['老師早晨！我叫……', '我今年五歲', '放假我最鍾意同爸爸媽媽去公園', '我仲鍾意睇故事書同畫畫'],
        modelZh: '老師早晨！我叫陳小寶，今年五歲，喺快樂幼稚園讀高班。平時放假我最鍾意同爸爸媽媽去公園踩單車同埋去圖書館睇恐龍故事書，我覺得好開心！'
      },
      {
        qZh: '你屋企有邊啲成員呀？平時你喺屋企會幫爸爸媽媽做啲咩家務呢？',
        qEn: 'Who lives in your home, and what chores do you help your parents with?',
        followUpZh: '你好獨立好乖呀！執玩具嘅時候會點樣分類呢？',
        keywords: ['爸爸', '媽媽', '哥哥', '姐姐', '細佬', '妹妹', '幫手', '執', '玩具', '抹', '淋花', '摺衫', '擺碗'],
        chips: ['我屋企有爸爸媽媽同我', '我會自己執好玩具', '食完飯會幫手拎碗去廚房', '我仲識自己執書包'],
        modelZh: '我屋企有爸爸、媽媽、妹妹同埋我四個人。我每日都會自己執好玩具同書包，食完飯仲會幫媽媽抹枱同拎碗去廚房，做個乖巧嘅小幫手！'
      },
      {
        qZh: '你點解想嚟我哋學校讀小一呀？你覺得自己有咩優點呢？',
        qEn: 'Why would you like to study at our primary school? What are your strengths?',
        followUpZh: '如果你喺新學校識到新朋友，你會點樣同佢打招呼？',
        keywords: ['學校', '靚', '大', '老師', '友善', '圖書館', '鍾意', '學習', '幫人', '禮貌', '乖', '朋友'],
        chips: ['我覺得呢間學校好靚好大', '老師好親切', '我鍾意同同學分享', '我好留心聽書同樂於助人'],
        modelZh: '因為我見到呢間學校有好大嘅操場同圖書館，老師又好親切！我覺得自己嘅優點係有禮貌、鍾意睇書，仲好樂於幫助身邊嘅同學，好希望可以喺度讀書！'
      }
    ]
  },
  {
    id: 'situation',
    category: 'general',
    icon: '🧩',
    titleZh: '生活處境解難',
    titleEn: 'Situational Problem-Solving',
    descZh: '高頻考題：商場走失、同學搶玩具、整爛嘢、唔識做功課點應對',
    lang: 'zh',
    questions: [
      {
        qZh: '如果你同媽媽行商場，一轉頭唔見咗媽媽，你會點算好呢？',
        qEn: 'If you get separated from your mom in a shopping mall, what would you do?',
        followUpZh: '好聰明！記唔記得爸爸或者媽媽嘅電話號碼呀？如果有陌生人話帶你搵媽媽，你會跟佢走嗎？',
        keywords: ['唔喊', '冷靜', '原地', '保安', '職員', '服務台', '電話', '陌生人', '唔跟', '幫忙'],
        chips: ['我唔會驚同亂跑', '企喺原地等媽媽', '搵著制服嘅保安叔叔或服務台姐姐幫手', '絕對唔會跟陌生人走'],
        modelZh: '我首先會保持冷靜唔好亂跑，企喺原地等一陣。如果仲未見到媽媽，我會搵著住制服嘅商場保安叔叔或者顧客服務台姐姐，請佢哋廣播同打媽媽電話，而且我一定唔會跟陌生人離開！'
      },
      {
        qZh: '喺課室玩緊積木嘅時候，有個同學突然搶走咗你件玩具，你會點處理？',
        qEn: 'If a classmate suddenly grabs your toy while you are playing, what would you do?',
        followUpZh: '如果佢依然唔肯還，你下一步會點做？',
        keywords: ['唔打', '禮貌', '講', '輪流', '分享', '一齊', '老師', '冷靜', '問'],
        chips: ['我唔會推佢或者喊', '溫柔同佢講我都玩緊', '問佢不如我哋輪流或者一齊砌', '如果佢唔肯，我就請老師幫手'],
        modelZh: '我唔會發脾氣或者推同學。我會好有禮貌咁同佢講：「呢件積木我玩緊呀，不如我哋一齊砌，或者我玩多五分鐘就輪到你呀？」如果佢仲係搶走，我就會舉手請老師幫忙調解。'
      },
      {
        qZh: '如果你唔小心整爛咗好朋友心愛嘅故事書，你會點做呢？',
        qEn: 'What if you accidentally tore your best friend\'s favorite storybook?',
        followUpZh: '真係好誠實！下次睇書嘅時候可以點樣小心啲？',
        keywords: ['誠實', '對唔住', '講', '膠紙', '修補', '賠', '買', '承認', '唔呃'],
        chips: ['我會即刻誠實同佢講對唔住', '唔會隱瞞或者話唔係我整', '用透明膠紙小心幫佢癡返好', '請爸爸媽媽幫手買一本新嘅俾佢'],
        modelZh: '我會即刻誠實向好朋友講對唔住，承認係我唔小心整爛嘅，絕對唔會講大話。之後我會同佢一齊用透明膠紙修補好，如果整唔返，我會同媽媽講買一本新嘅送返俾佢，下次睇書亦會輕力啲翻頁。'
      }
    ]
  },
  {
    id: 'creative',
    category: 'general',
    icon: '✨',
    titleZh: '創意聯想與品德',
    titleEn: 'Creativity & Values',
    descZh: '直資神校最愛開放式提問，考驗想像力、邏輯同同理心',
    lang: 'zh',
    questions: [
      {
        qZh: '如果你可以擁有一種超能力，你最想要咩超能力？你會用佢嚟做咩呢？',
        qEn: 'If you could have one superpower, what would it be and how would you use it?',
        followUpZh: '好有創意呀！呢個超能力仲可以幫到邊啲人呢？',
        keywords: ['飛', '幫', '動物', '地球', '醫好', '變', '開心', '分享', '因為', '世界'],
        chips: ['我想識得同小動物傾偈', '或者我想識得飛上天', '因為我可以幫助有需要嘅人同保護大自然', '令大家都好開心'],
        modelZh: '我最想要「聽得明動物說話」嘅超能力！因為如果有流浪小狗或者受傷嘅小鳥，我就知道佢哋肚餓定唔舒服，可以第一時間幫佢哋同照顧佢哋，令所有小動物都幸福！'
      },
      {
        qZh: '如果你見到巴士上有位婆婆企喺度，佢拎住好多餸好攰，你坐緊位會點做？',
        qEn: 'If you see an elderly grandma standing on the bus carrying heavy bags, what will you do?',
        followUpZh: '企喺車上面嘅時候，小朋友要記得點樣保護自己安全？',
        keywords: ['讓座', '婆婆', '扶手', '禮貌', '安全', '幫', '坐', '請'],
        chips: ['我會即刻起身讓座俾婆婆', '有禮貌講「婆婆請坐」', '我自己會捉實扶手企穩', '關愛長輩好應該'],
        modelZh: '我會好有禮貌咁起身同婆婆講：「婆婆，你坐呢度啦！」主動讓座俾佢休息。之後我會企喺媽媽隔離，雙手緊緊捉實扶手保持安全！'
      }
    ]
  },
  {
    id: 'english',
    category: 'general',
    icon: '🌍',
    titleZh: 'English Oral Interview',
    titleEn: 'English Oral Mock Interview',
    descZh: '全英語模擬對答：Greeting、Favourite Things、Daily Life 禮貌回應',
    lang: 'en',
    questions: [
      {
        qZh: 'Good morning! Can you tell me your name and what your favourite animal is? Why do you like it?',
        qEn: '英文面試題：介紹英文名同最鍾意嘅動物（加一句原因更高分！）',
        followUpZh: 'Wonderful! What sound does that animal make, or what does it eat?',
        keywords: ['good', 'morning', 'name', 'is', 'like', 'love', 'favourite', 'favorite', 'because', 'cute', 'penguin', 'dog', 'cat', 'panda', 'rabbit', 'thank'],
        chips: ['Good morning, teacher!', 'My name is...', 'My favourite animal is the penguin.', 'I like it because it is cute and smart.'],
        modelZh: 'Good morning, teacher! My name is Lucas. My favourite animal is the penguin because it is very cute, loves swimming in the ocean, and always helps its friends. Thank you!'
      },
      {
        qZh: 'What do you like to eat for breakfast, and what is your favourite fruit?',
        qEn: '英文面試題：講出你早餐鍾意食咩，同埋最鍾意嘅生果',
        followUpZh: 'Yummy! Is fruit healthy for our body?',
        keywords: ['breakfast', 'eat', 'bread', 'egg', 'milk', 'fruit', 'apple', 'banana', 'strawberry', 'watermelon', 'healthy', 'yummy', 'like'],
        chips: ['I like to eat bread and eggs for breakfast.', 'I drink warm milk.', 'My favourite fruit is strawberries.', 'They are sweet and healthy!'],
        modelZh: 'For breakfast, I like to eat toast, eggs, and drink a glass of milk. My favourite fruit is watermelon because it is sweet, juicy, and very healthy!'
      },
      {
        qZh: 'If your friend falls down in the playground, what will you say and do?',
        qEn: '英文處境題：如果朋友喺操場跌親，你會講咩同做咩？',
        followUpZh: 'You are such a kind friend! Who can you call for help?',
        keywords: ['help', 'ask', 'okay', 'ok', 'teacher', 'kind', 'stand', 'up', 'care', 'sorry', 'band'],
        chips: ['I will ask, "Are you okay?"', 'I will help my friend stand up.', 'I will tell the teacher right away.', 'I want to be a kind friend.'],
        modelZh: 'I will walk over and ask gently, "Are you okay?" Then I will help my friend get up carefully and tell the teacher right away so my friend can get help.'
      }
    ]
  }
];

window.DIFFICULTY_META = {
  easy: {
    id: 'easy',
    icon: '🌱',
    labelZh: '易',
    fullZh: '易 · 入門 (K2)',
    fullEn: 'Easy (Starter)',
    descZh: '親切基礎題・全提示詞引導・適合暖身與建立自信',
    coinBonus: 4,
    scoreBoost: 8,
    hideChips: false
  },
  medium: {
    id: 'medium',
    icon: '⭐',
    labelZh: '中',
    fullZh: '中 · 標準 (K3)',
    fullEn: 'Medium (Standard)',
    descZh: '香港直資私小常考標準難度・完整句式與邏輯訓練',
    coinBonus: 5,
    scoreBoost: 0,
    hideChips: false
  },
  hard: {
    id: 'hard',
    icon: '🔥',
    labelZh: '高',
    fullZh: '高 · 挑戰名校',
    fullEn: 'Hard (Challenge)',
    descZh: '名校進階思考題・先獨立作答（可按需睇提示）・額外金幣獎賞！',
    coinBonus: 8,
    scoreBoost: -6,
    hideChips: true
  }
};

window.SUBJECTS = [
  {
    id: 'zh',
    nameZh: '中文',
    nameEn: 'Chinese',
    icon: '📖',
    cls: 'zh',
    descZh: '量詞配對、反義詞、禮貌用語、句子重組與成語推理',
    questions: [
      /* EASY (3) */
      {
        diff: 'easy',
        prompt: '下面邊一種係「水果」類嘅詞語？',
        visual: '🍓 🥦 🚗 ✏️',
        speakLang: 'zh-HK',
        options: ['西蘭花', '士多啤梨（草莓）', '消防車', '擦膠'],
        answer: 1,
        explain: '士多啤梨（草莓）屬於水果，西蘭花係蔬菜，消防車係交通工具，擦膠係文具。'
      },
      {
        diff: 'easy',
        prompt: '「高」嘅相反詞（反義詞）係咩呢？',
        visual: '🦒 ⟷ 🐣',
        speakLang: 'zh-HK',
        options: ['大', '矮', '快', '多'],
        answer: 1,
        explain: '長頸鹿好「高」，小雞好「矮」，「高」同「矮」係一對反義詞！'
      },
      {
        diff: 'easy',
        prompt: '如果唔小心撞到人，我哋應該即刻講咩禮貌說話？',
        visual: '🙇‍♂️ 💬',
        speakLang: 'zh-HK',
        options: ['多謝你', '對唔住，唔好意思', '早唞', '生日快樂'],
        answer: 1,
        explain: '唔小心撞到人要主動講「對唔住／唔好意思」，做個有禮貌嘅小朋友！'
      },
      /* MEDIUM (3) */
      {
        diff: 'medium',
        prompt: '請選出正確嘅量詞：枱上面有一（　）故事書。',
        visual: '📚',
        speakLang: 'zh-HK',
        options: ['本', '條', '隻', '棵'],
        answer: 0,
        explain: '書本、簿同雜誌通常用「本」，所以係「一本故事書」！'
      },
      {
        diff: 'medium',
        prompt: '落雨喇！媽媽拎住一（　）藍色雨傘。',
        visual: '☂️ 🌧️',
        speakLang: 'zh-HK',
        options: ['把', '張', '粒', '架'],
        answer: 0,
        explain: '有手柄嘅物品（例如雨傘、剪刀、牙刷）都係用「把」：一把雨傘！'
      },
      {
        diff: 'medium',
        prompt: '邊一句係最通順、最完整嘅句子？',
        visual: '🐧 🐟',
        speakLang: 'zh-HK',
        options: ['小企鵝喺大海開心游水。', '游水大海小企鵝喺。', '大海小企鵝開心。', '喺游水小企鵝大海。'],
        answer: 0,
        explain: '「邊個（小企鵝）＋ 喺邊度（喺大海）＋ 點樣做咩（開心游水）」最清晰完整！'
      },
      /* HARD (3) */
      {
        diff: 'hard',
        prompt: '關聯詞挑戰：（　）出面落大雨，（　）我哋改喺屋企睇故事書。',
        visual: '🌧️ ➔ 🏠📖',
        speakLang: 'zh-HK',
        options: ['因為……所以……', '雖然……但是……', '如果……就……', '不但……而且……'],
        answer: 0,
        explain: '「落大雨」係原因，「改喺屋企睇書」係結果，所以用因果關聯詞「因為……所以……」！'
      },
      {
        diff: 'hard',
        prompt: '直資高階量詞：草地上面有兩（　）大樹，天空飛過一（　）小鳥。',
        visual: '🌳🌳   🐦🐦🐦',
        speakLang: 'zh-HK',
        options: ['棵、群', '條、本', '把、架', '張、粒'],
        answer: 0,
        explain: '植物大樹用「棵」（兩棵大樹），好多隻小鳥一齊飛用「群」（一群小鳥）！'
      },
      {
        diff: 'hard',
        prompt: '四字詞語理解：小明主動幫跌倒嘅同學執書包，佢真係好（　）！',
        visual: '🤝 🎒 😊',
        speakLang: 'zh-HK',
        options: ['樂於助人', '半途而廢', '自私自利', '手忙腳亂'],
        answer: 0,
        explain: '「樂於助人」形容非常樂意幫助別人，係升小面試最常用嘅正面品德詞語！'
      }
    ]
  },
  {
    id: 'en',
    nameZh: '英文',
    nameEn: 'English',
    icon: '🔤',
    cls: 'en',
    descZh: 'Phonics 首音、生活詞彙、介詞、單複數與高階句式',
    questions: [
      /* EASY (3) */
      {
        diff: 'easy',
        prompt: 'Which word starts with the letter "P" sound (like Penguin)?',
        visual: '🐧 ➔ ❓',
        speakLang: 'en-GB',
        speakText: 'Which word starts with the letter P sound, like Penguin?',
        options: ['Panda 🐼', 'Apple 🍎', 'Dog 🐶', 'Bus 🚌'],
        answer: 0,
        explain: 'Panda starts with the /p/ sound, just like Penguin! (P-p-panda!)'
      },
      {
        diff: 'easy',
        prompt: 'When a teacher gives you a sticker, what should you say?',
        visual: '👩‍🏫 ⭐ 👧',
        speakLang: 'en-GB',
        speakText: 'When a teacher gives you a sticker, what should you say?',
        options: ['Thank you, teacher!', 'Good night!', 'Excuse me!', 'See you yesterday!'],
        answer: 0,
        explain: 'Always smile and say "Thank you, teacher!" when receiving something.'
      },
      {
        diff: 'easy',
        prompt: 'Choose the opposite of "BIG": An elephant is big, and an ant is ___.',
        visual: '🐘 ⟷ 🐜',
        speakLang: 'en-GB',
        speakText: 'An elephant is big, and an ant is...',
        options: ['tall', 'small', 'fast', 'hot'],
        answer: 1,
        explain: 'The opposite of "big" is "small"! (大 ⟷ 細)'
      },
      /* MEDIUM (3) */
      {
        diff: 'medium',
        prompt: 'Look at the picture: Where is the cat? The cat is ___ the box.',
        visual: '🐱📦（小貓喺紙箱上面）',
        speakLang: 'en-GB',
        speakText: 'Where is the cat? The cat is on, under, or in the box?',
        options: ['on', 'under', 'behind', 'between'],
        answer: 0,
        explain: 'When something sits on top of a box, we say "on the box"!'
      },
      {
        diff: 'medium',
        prompt: 'Count the apples! There are three ___.',
        visual: '🍎 🍎 🍎',
        speakLang: 'en-GB',
        speakText: 'Count the apples! There are three...',
        options: ['apple', 'apples', 'bananas', 'oranges'],
        answer: 1,
        explain: 'More than one apple needs an "s" at the end: three apples!'
      },
      {
        diff: 'medium',
        prompt: 'Which colour do you get when you mix Red 🔴 and Yellow 🟡?',
        visual: '🔴 + 🟡 = ❓',
        speakLang: 'en-GB',
        speakText: 'Which colour do you get when you mix Red and Yellow?',
        options: ['Blue', 'Orange', 'Green', 'Purple'],
        answer: 1,
        explain: 'Red + Yellow = Orange! 紅色加黃色會變成橙色！'
      },
      /* HARD (3) */
      {
        diff: 'hard',
        prompt: 'Phonics Rhyming Challenge: Which word rhymes with "CAT"?',
        visual: '🐱 cat ➔ ❓',
        speakLang: 'en-GB',
        speakText: 'Which word rhymes with cat? Hat, dog, cup, or sun?',
        options: ['Hat 🎩', 'Dog 🐶', 'Cup ☕', 'Sun ☀️'],
        answer: 0,
        explain: '"Cat" and "Hat" both end with the "-at" sound! (名校英文面試常考押韻詞！)'
      },
      {
        diff: 'hard',
        prompt: 'Grammar Challenge: Yesterday, Mia ___ a yummy watermelon at the park.',
        visual: '📅 Yesterday · 🍉',
        speakLang: 'en-GB',
        speakText: 'Yesterday, Mia ate, eat, or eating a yummy watermelon at the park?',
        options: ['ate', 'eat', 'eating', 'eats'],
        answer: 0,
        explain: '"Yesterday" means the past, so we use the past tense "ate" (eat → ate)!'
      },
      {
        diff: 'hard',
        prompt: 'Reading Logic: "I have four legs, I bark, and I love bones." Who am I?',
        visual: '🦴 🐾 ❓',
        speakLang: 'en-GB',
        speakText: 'I have four legs, I bark, and I love bones. Who am I?',
        options: ['A puppy 🐶', 'A duck 🦆', 'A fish 🐟', 'A butterfly 🦋'],
        answer: 0,
        explain: 'Dogs/puppies have four legs, bark ("woof!"), and love bones!'
      }
    ]
  },
  {
    id: 'math',
    nameZh: '數理思維',
    nameEn: 'Maths & Logic',
    icon: '🧮',
    cls: 'math',
    descZh: '圖形規律、生活加減、天平輕重、兩步應用與邏輯代換',
    questions: [
      /* EASY (3) */
      {
        diff: 'easy',
        prompt: '小領袖原本有 5 條魚，媽媽再俾多 3 條佢，依家一共有幾多條魚？',
        visual: '🐟🐟🐟🐟🐟  ➕  🐟🐟🐟  = ❓',
        speakLang: 'zh-HK',
        options: ['7 條', '8 條', '9 條', '6 條'],
        answer: 1,
        explain: '5 加 3 等於 8！一齊數：5、6、7、8，一共有 8 條魚！'
      },
      {
        diff: 'easy',
        prompt: '數數邊同角：下面邊一個形狀有 3 條邊、3 隻角？',
        visual: '🔺 🟦 ⚪ ⭐',
        speakLang: 'zh-HK',
        options: ['🔺 三角形', '🟦 正方形', '⚪ 圓形', '⭐ 星形'],
        answer: 0,
        explain: '三角形有 3 條直邊同 3 隻角，正方形有 4 條邊，圓形係彎曲冇角嘅！'
      },
      {
        diff: 'easy',
        prompt: '樹上面有 9 隻小鳥，飛走咗 4 隻，樹上仲剩返幾多隻小鳥？',
        visual: '🐦×9  ➖  4 隻飛走',
        speakLang: 'zh-HK',
        options: ['4 隻', '5 隻', '6 隻', '3 隻'],
        answer: 1,
        explain: '9 減 4 等於 5，樹上仲剩返 5 隻小鳥！'
      },
      /* MEDIUM (3) */
      {
        diff: 'medium',
        prompt: '搵出圖形規律！下一個應該係咩圖案？',
        visual: '🔴 🔵 ⭐ 🔴 🔵 ⭐ 🔴 🔵 ❓',
        speakLang: 'zh-HK',
        options: ['⭐ 星星', '🔴 紅圓形', '🔵 藍圓形', '🟢 綠圓形'],
        answer: 0,
        explain: '規律係「紅、藍、星」三個一組不斷重複，所以藍圓形後面係「⭐ 星星」！'
      },
      {
        diff: 'medium',
        prompt: '天平邏輯題：西瓜比蘋果重，蘋果又比士多啤梨重。邊一種水果最重？',
        visual: '🍉 > 🍎   且   🍎 > 🍓',
        speakLang: 'zh-HK',
        options: ['🍉 西瓜', '🍎 蘋果', '🍓 士多啤梨', '一樣重'],
        answer: 0,
        explain: '西瓜重過蘋果，蘋果又重過士多啤梨，所以「🍉 西瓜」係最重嘅！'
      },
      {
        diff: 'medium',
        prompt: '排隊順序題：小領袖排喺第 3 位，佢前面有幾多位小朋友？',
        visual: '🧒 👧 🐧 👦',
        speakLang: 'zh-HK',
        options: ['1 位', '2 位', '3 位', '4 位'],
        answer: 1,
        explain: '排第 3 位即係前面有第 1 位同第 2 位，所以前面有 2 位小朋友！'
      },
      /* HARD (3) */
      {
        diff: 'hard',
        prompt: '名校等量代換題：1 個西瓜嘅重量 ＝ 2 個蘋果；咁 2 個西瓜 ＝ 幾個蘋果？',
        visual: '🍉 = 🍎🍎  ➔  🍉🍉 = ❓🍎',
        speakLang: 'zh-HK',
        options: ['3 個蘋果', '4 個蘋果', '5 個蘋果', '6 個蘋果'],
        answer: 1,
        explain: '1 個西瓜等於 2 個蘋果，2 個西瓜就係 2 ＋ 2 ＝ 4 個蘋果！（直資面試超級經典題！）'
      },
      {
        diff: 'hard',
        prompt: '兩步排隊推理：一條隊入面，小明前面有 3 個人，後面有 2 個人。成條隊一共有幾多人？',
        visual: '👤👤👤 ➕ 👦(小明) ➕ 👤👤',
        speakLang: 'zh-HK',
        options: ['5 人', '6 人', '7 人', '4 人'],
        answer: 1,
        explain: '記得要數埋小明自己！前面 3 人 ＋ 小明 1 人 ＋ 後面 2 人 ＝ 6 個人！'
      },
      {
        diff: 'hard',
        prompt: '進階數列規律：2, 4, 6, 8, ( ？ ) — 下一個雙數係幾多？',
        visual: '2 ➔ 4 ➔ 6 ➔ 8 ➔ ❓',
        speakLang: 'zh-HK',
        options: ['9', '10', '11', '12'],
        answer: 1,
        explain: '每一個數都係加 2（兩個兩個數：2、4、6、8、10），所以下一個數係 10！'
      }
    ]
  },
  {
    id: 'gk',
    nameZh: '常識',
    nameEn: 'Gen Knowledge',
    icon: '🌏',
    cls: 'gk',
    descZh: '香港社區交通、節日文化、安全急救與自然科學探究',
    questions: [
      /* EASY (3) */
      {
        diff: 'easy',
        prompt: '喺香港遇到緊急火警或者需要警察、救護車幫忙，要打邊個免費電話？',
        visual: '🚒 🚓 🚑 📞',
        speakLang: 'zh-HK',
        options: ['999', '100', '123', '888'],
        answer: 0,
        explain: '香港緊急求助熱線係 999，小朋友要記住，不過唔可以貪玩亂打呀！'
      },
      {
        diff: 'easy',
        prompt: '食飯前、去完洗手間之後，點樣洗手先最乾淨衛生？',
        visual: '🧼 🫧 👐',
        speakLang: 'zh-HK',
        options: ['用梘液徹底搓手至少 20 秒再用清水沖淨', '淨係用水沖一秒', '唔使洗手用衫抹', '淨係洗手指公'],
        answer: 0,
        explain: '用梘液洗勻手心、手背、指縫同手腕至少 20 秒，可以趕走細菌保持健康！'
      },
      {
        diff: 'easy',
        prompt: '下面邊一種動物係生活喺寒冷南極、唔識飛但好叻游水？',
        visual: '❄️ 🌊',
        speakLang: 'zh-HK',
        options: ['🐧 企鵝', '🦁 獅子', '🐪 駱駝', '🦒 長頸鹿'],
        answer: 0,
        explain: '企鵝雖然係鳥類但唔識飛，佢嘅翼好似船槳咁，喺冰冷海水游水超級快！'
      },
      /* MEDIUM (3) */
      {
        diff: 'medium',
        prompt: '中秋節嘅時候，我哋通常會食咩傳統應節食物同玩咩呢？',
        visual: '🌕 🏮',
        speakLang: 'zh-HK',
        options: ['食月餅、玩燈籠', '食糉子、睇龍舟', '食湯圓、貼揮春', '食聖誕火雞'],
        answer: 0,
        explain: '中秋節人月兩團圓，大家會賞月、食月餅同提燈籠！'
      },
      {
        diff: 'medium',
        prompt: '過馬路見到「綠色人仔」燈開始閃下閃下，我哋應該點做？',
        visual: '🚦 🚶‍♂️',
        speakLang: 'zh-HK',
        options: ['唔好衝出去，企喺安全島等下一次綠燈', '即刻跑過去', '一邊玩電話一邊行', '唔理紅綠燈直接行'],
        answer: 0,
        explain: '「綠色人仔」閃動代表就快轉紅燈，仲未開始過馬路就要企定等下一次綠燈，安全第一！'
      },
      {
        diff: 'medium',
        prompt: '邊一種交通工具係喺香港維多利亞港海上面航行嘅？',
        visual: '🌊 🏙️',
        speakLang: 'zh-HK',
        options: ['⛴️ 天星小輪', '🚇 港鐵', '🚃 電車（叮叮）', '🚌 雙層巴士'],
        answer: 0,
        explain: '天星小輪係香港好有代表性嘅海上交通工具，往返中環、灣仔同尖沙咀！'
      },
      /* HARD (3) */
      {
        diff: 'hard',
        prompt: '香港三色環保回收箱入面，「藍色」、「黃色」、「啡色」分別回收邊類物品？',
        visual: '🟦 🟨 🟫 ♻️',
        speakLang: 'zh-HK',
        options: ['廢紙、鋁罐金屬、塑膠膠樽', '廚餘、電池、玻璃', '舊衫、玩具、書本', '全部都係放膠袋'],
        answer: 0,
        explain: '記住口訣：「藍廢紙、黃鋁罐、啡膠樽」！香港直資同 IB 學校極常考環保分類！'
      },
      {
        diff: 'hard',
        prompt: '自然科學小實驗：將一粒冰塊放喺太陽底下，佢會點樣變化？',
        visual: '🧊 ➕ ☀️ ➔ ❓',
        speakLang: 'zh-HK',
        options: ['受熱融化成液態嘅水', '會越變越大嚿', '會變成石頭', '完全唔會有變化'],
        answer: 0,
        explain: '冰塊吸收熱力會融化成水；如果再繼續加熱煮滾，仲會變成水蒸氣升上天空！'
      },
      {
        diff: 'hard',
        prompt: '香港區旗上面有一朵白色嘅五瓣花，佢係香港嘅市花，叫咩名呢？',
        visual: '🇭🇰 🌸',
        speakLang: 'zh-HK',
        options: ['洋紫荊', '玫瑰花', '太陽花', '荷花'],
        answer: 0,
        explain: '香港特別行政區區旗上嘅白色花朵係「洋紫荊」，係香港最具代表性嘅花！'
      }
    ]
  },
  {
    id: 'pth',
    nameZh: '普通話',
    nameEn: 'Putonghua',
    icon: '🎤',
    cls: 'pth',
    descZh: '普通話語音聽辨、粵普詞彙對照與日常完整句對話',
    questions: [
      /* EASY (3) */
      {
        diff: 'easy',
        prompt: '用普通話向老師問好「早上好」，廣東話係咩意思？',
        visual: '🔊「老師，早上好！」',
        speakLang: 'zh-CN',
        speakText: '老師，早上好！',
        options: ['老師，早晨！', '老師，晚安！', '老師，再見！', '老師，對不起！'],
        answer: 0,
        explain: '「早上好」就係廣東話嘅「早晨」，見面問好非常有禮貌！'
      },
      {
        diff: 'easy',
        prompt: '當人哋幫咗你，用普通話講多謝應該講咩？',
        visual: '🔊 禮貌答謝',
        speakLang: 'zh-CN',
        speakText: '謝謝你！',
        options: ['謝謝你！', '不客氣！', '沒關係！', '再見！'],
        answer: 0,
        explain: '答謝別人要講「謝謝你」(xiè xie nǐ)，對方會回應「不客氣」！'
      },
      {
        diff: 'easy',
        prompt: '聽一聽普通話「草莓」，係指邊一種水果？',
        visual: '🔊「草莓」(cǎo méi)',
        speakLang: 'zh-CN',
        speakText: '草莓',
        options: ['🍌 香蕉', '🍓 士多啤梨', '🍉 西瓜', '🍇 提子'],
        answer: 1,
        explain: '廣東話「士多啤梨」，普通話叫做「草莓」(cǎo méi)！'
      },
      /* MEDIUM (3) */
      {
        diff: 'medium',
        prompt: '聽一聽普通話詞語「冰淇淋」，廣東話係指邊一樣嘢食？',
        visual: '🔊「冰淇淋」(bīng qí lín)',
        speakLang: 'zh-CN',
        speakText: '冰淇淋',
        options: ['🍦 雪糕', '🍞 麵包', '🍎 蘋果', '🥛 牛奶'],
        answer: 0,
        explain: '普通話「冰淇淋」就係廣東話嘅「雪糕」！跟住讀一次：bīng qí lín！'
      },
      {
        diff: 'medium',
        prompt: '普通話「洗澡」喺廣東話入面平時叫咩？',
        visual: '🔊「洗澡」(xǐ zǎo)',
        speakLang: 'zh-CN',
        speakText: '我每天晚上都會洗澡。',
        options: ['沖涼', '刷牙', '瞓覺', '食飯'],
        answer: 0,
        explain: '廣東話「沖涼」喺普通話叫做「洗澡」(xǐ zǎo)！'
      },
      {
        diff: 'medium',
        prompt: '聽一聽普通話「公共汽車」，係指邊種交通工具？',
        visual: '🔊「公共汽車」(gōng gòng qì chē)',
        speakLang: 'zh-CN',
        speakText: '公共汽車',
        options: ['🚌 巴士', '✈️ 飛機', '🚲 單車', '🚢 輪船'],
        answer: 0,
        explain: '香港平時講「巴士」，普通話係「公共汽車」或者「公交車」！'
      },
      /* HARD (3) */
      {
        diff: 'hard',
        prompt: '粵普高階對照：普通話「橡皮擦」喺香港廣東話係指邊樣文具？',
        visual: '🔊「橡皮擦」(xiàng pí cā)',
        speakLang: 'zh-CN',
        speakText: '請借我一塊橡皮擦，謝謝！',
        options: ['擦膠', '間尺', '鉛筆刨', '剪刀'],
        answer: 0,
        explain: '香港講「擦膠」，普通話叫做「橡皮」或者「橡皮擦」！'
      },
      {
        diff: 'hard',
        prompt: '普通話句子聽辨：「請問洗手間在哪裡？」廣東話係想問咩？',
        visual: '🔊「請問洗手間在哪裡？」',
        speakLang: 'zh-CN',
        speakText: '請問洗手間在哪裡？',
        options: ['唔該，請問廁所喺邊度？', '唔該，請問依家幾點？', '唔該，呢個幾多錢？', '唔該，可唔可以幫我開門？'],
        answer: 0,
        explain: '「哪裡」係「邊度」，「洗手間」係廁所，問路前加「請問」非常有禮貌！'
      },
      {
        diff: 'hard',
        prompt: '粵普高階對照：普通話「長頸鹿的脖子很長」，其中「脖子」係指身體邊個部位？',
        visual: '🦒 🔊「脖子」(bó zi)',
        speakLang: 'zh-CN',
        speakText: '長頸鹿的脖子很長。',
        options: ['頸', '腳', '耳朵', '尾巴'],
        answer: 0,
        explain: '廣東話「條頸」，喺普通話叫做「脖子」(bó zi)！'
      }
    ]
  }
];

window.PENGUIN_SHOP = [
  { id: 'grad', emoji: '🎓', nameZh: '博士小方帽', cost: 0, desc: '預設入學小博士造型' },
  { id: 'crown', emoji: '👑', nameZh: '面試小皇冠', cost: 10, desc: '閃亮亮自信小王者' },
  { id: 'rocket', emoji: '🚀', nameZh: '太空探索徽章', cost: 15, desc: '數理思維小天才專屬' },
  { id: 'rainbow', emoji: '🌈', nameZh: '彩虹故事星', cost: 15, desc: '看圖講故事滿分之星' },
  { id: 'medal', emoji: '🏅', nameZh: '五科全能獎牌', cost: 25, desc: '中英數普常全能學霸' },
  { id: 'heart', emoji: '💖', nameZh: '禮貌愛心襟章', cost: 12, desc: '最有禮貌嘅小領袖' }
];

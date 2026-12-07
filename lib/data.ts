export type Accent = "四縣腔" | "海陸腔";
export type Lesson = { hanzi: string; pinyin: string; meaning: string; scene: string; accent: Accent };
export const lessons: Lesson[] = [
  { hanzi: "今晡日愛在屋下上班。", pinyin: "gimˊ buˊ ngidˋ oiˋ coiˇ vugˋ haˊ songˊ banˊ", meaning: "今天要在家遠距上班。", scene: "遠距工作", accent: "四縣腔" },
  { hanzi: "這隻案仔當趕，愛遽遽做好。", pinyin: "liaˋ zagˋ onˋ eˋ dongˊ gonˋ, oiˋ kiagˋ kiagˋ zoˋ hoˋ", meaning: "這個案子很趕，要趕快完成。", scene: "辦公室救急", accent: "四縣腔" },
  { hanzi: "愛一杯微糖微冰个珍珠奶茶。", pinyin: "oiˋ idˋ biˊ viˊ tongˇ viˊ benˊ geˇ zinˊ zuˊ naiˊ caˇ", meaning: "我要一杯微糖微冰的珍珠奶茶。", scene: "手搖飲點餐", accent: "四縣腔" },
  { hanzi: "你食飽吂？最近好無？", pinyin: "ngiˇ siidˋ bauˋ mangˇ? zuiˋ gimˋ hoˋ moˇ?", meaning: "你吃飽了嗎？最近好嗎？", scene: "問候長輩", accent: "四縣腔" },
  { hanzi: "拜六愛轉屋下食飯。", pinyin: "baiˋ liugˋ oiˋ zonˋ vugˋ haˊ siidˋ fanˊ", meaning: "星期六要回家吃飯。", scene: "週末返鄉", accent: "四縣腔" }
];
export const feedItems = [
  { category: "巷弄散步", title: "台北巷仔內个客家私房菜", description: "跟著在地人，用客語點一桌暖心个菜。", duration: "3 分鐘", color: "sage", words: ["粄條", "福菜", "鹹豬肉"] },
  { category: "生活客語", title: "用客語點手搖飲攻略", description: "微糖、少冰、珍珠加一份，講得自然又有自信。", duration: "2 分鐘", color: "peach", words: ["微糖", "少冰", "珍珠"] },
  { category: "音樂推薦", title: "耳機裡个客語獨立樂團", description: "下班路上聽一首歌，熟悉客語个節奏。", duration: "4 分鐘", color: "blue", words: ["好聽", "唱歌", "共下"] },
  { category: "辦公室日常", title: "茶水間破冰術：一句就有話題", description: "從一杯茶開始，練習自在講一句客語。", duration: "3 分鐘", color: "gold", words: ["食茶", "歇睏", "仰般"] }
];
export const scenes = ["打電話問候媽媽", "週末返鄉吃飯", "過年圍爐防身術"];
export const quickReplies = [
  { hanzi: "最近工作還順利無？", pinyin: "zuiˋ gimˋ gungˊ zoˇ hanˇ sunˋ liˊ moˇ?", meaning: "最近工作還順利嗎？" },
  { hanzi: "有食飽、有睡好，莫愁慮。", pinyin: "iuˊ siidˋ bauˋ, iuˊ soiˋ hoˋ, mogˋ seuˇ liˊ.", meaning: "有吃飽、有睡好，別擔心。" },
  { hanzi: "過幾日就轉去看你。", pinyin: "goˋ gidˋ ngidˋ qiuˇ zonˋ hiˋ konˊ ngiˇ.", meaning: "過幾天就回去看你。" }
];

import { Grade, MathTopic } from './types';

export const LEVEL_THRESHOLDS = 100;

export const GRADES: Grade[] = [
  // Elementary
  { id: 'e1', name: '小学1年生', category: 'elementary', shortName: '小1' },
  { id: 'e2', name: '小学2年生', category: 'elementary', shortName: '小2' },
  { id: 'e3', name: '小学3年生', category: 'elementary', shortName: '小3' },
  { id: 'e4', name: '小学4年生', category: 'elementary', shortName: '小4' },
  { id: 'e5', name: '小学5年生', category: 'elementary', shortName: '小5' },
  { id: 'e6', name: '小学6年生', category: 'elementary', shortName: '小6' },
  // Junior High
  { id: 'j1', name: '中学1年生', category: 'junior_high', shortName: '中1' },
  { id: 'j2', name: '中学2年生', category: 'junior_high', shortName: '中2' },
  { id: 'j3', name: '中学3年生', category: 'junior_high', shortName: '中3' },
  // High School
  { id: 'h1', name: '高校1年生', category: 'high_school', shortName: '高1' },
  { id: 'h2', name: '高校2年生', category: 'high_school', shortName: '高2' },
  { id: 'h3', name: '高校3年生', category: 'high_school', shortName: '高3' },
];

// Helper to assign consistent colors
const COLORS = {
  blue: 'bg-blue-50 text-blue-600 border-blue-100',
  green: 'bg-green-50 text-green-600 border-green-100',
  orange: 'bg-orange-50 text-orange-600 border-orange-100',
  purple: 'bg-purple-50 text-purple-600 border-purple-100',
  pink: 'bg-pink-50 text-pink-600 border-pink-100',
  teal: 'bg-teal-50 text-teal-600 border-teal-100',
  yellow: 'bg-yellow-50 text-yellow-600 border-yellow-100',
};

export const GRADE_TOPICS: Record<string, MathTopic[]> = {
  // --- 小学1年生（啓林館準拠） ---
  'e1': [
    // 1学期
    { id: 'e1-1-num', name: 'なかまづくりと かず', iconKey: 'count', description: '1から10までの かず', color: COLORS.blue },
    { id: 'e1-1-ord', name: 'なんばんめ', iconKey: 'train', description: 'まえから なんにんめ？', color: COLORS.green },
    { id: 'e1-1-add', name: 'たしざん(1)', iconKey: 'calc', description: 'あわせて いくつ（こたえが10まで）', color: COLORS.orange },
    { id: 'e1-1-sub', name: 'ひきざん(1)', iconKey: 'calc', description: 'のこりは いくつ（10までのかず）', color: COLORS.purple },
    // 2学期
    { id: 'e1-2-shape', name: 'かたちあそび', iconKey: 'shape', description: 'いろいろな かたち', color: COLORS.teal },
    { id: 'e1-2-num20', name: '10より おおきいかず', iconKey: 'count', description: '10といくつ？', color: COLORS.blue },
    { id: 'e1-2-calc3', name: '3つの かずの けいさん', iconKey: 'calc', description: 'ふえたり へったり', color: COLORS.pink },
    { id: 'e1-2-len', name: 'どちらが ながい', iconKey: 'ruler', description: 'ながさくらべ', color: COLORS.yellow },
    { id: 'e1-2-add', name: 'たしざん(2)', iconKey: 'calc', description: 'くりあがりの ある たしざん', color: COLORS.orange },
    { id: 'e1-2-sub', name: 'ひきざん(2)', iconKey: 'calc', description: 'くりさがりの ある ひきざん', color: COLORS.purple },
    // 3学期
    { id: 'e1-3-big', name: 'おおきい かず', iconKey: 'count', description: '100までの かず', color: COLORS.blue },
    { id: 'e1-3-clock', name: 'なんじ・なんじはん', iconKey: 'clock', description: 'とけいを よもう', color: COLORS.green },
    { id: 'e1-3-vol', name: 'どちらが おおい', iconKey: 'volume', description: 'みずの かさ', color: COLORS.teal },
  ],

  // --- 小学2年生（啓林館準拠） ---
  'e2': [
    // 1学期
    { id: 'e2-1-graph', name: 'グラフと ひょう', iconKey: 'graph', description: 'わかりやすく せいりしよう', color: COLORS.blue },
    { id: 'e2-1-time', name: '時こくと 時間', iconKey: 'clock', description: 'なんじ なんぷん、かかったじかん', color: COLORS.green },
    { id: 'e2-1-add', name: 'たし算の ひっ算', iconKey: 'calc', description: '2けたの たしざん', color: COLORS.orange },
    { id: 'e2-1-sub', name: 'ひき算の ひっ算', iconKey: 'calc', description: '2けたの ひきざん', color: COLORS.purple },
    { id: 'e2-1-len', name: '長さ（cm, mm）', iconKey: 'ruler', description: 'ものさしを つかおう', color: COLORS.teal },
    // 2学期
    { id: 'e2-2-big', name: '1000までの 数', iconKey: 'count', description: '3けたの かず', color: COLORS.blue },
    { id: 'e2-2-addsub', name: '大きな数の ひっ算', iconKey: 'calc', description: '3けたの けいさん', color: COLORS.orange },
    { id: 'e2-2-vol', name: '水のかさ（L, dL）', iconKey: 'volume', description: 'リットル、デシリットル', color: COLORS.teal },
    { id: 'e2-2-mul1', name: 'かけ算(1)', iconKey: 'calc', description: '2,3,4,5のだん', color: COLORS.pink },
    { id: 'e2-2-mul2', name: 'かけ算(2)', iconKey: 'calc', description: '6,7,8,9,1のだん', color: COLORS.purple },
    { id: 'e2-2-shape', name: '長方形と 正方形', iconKey: 'shape', description: 'はこ、さいころの かたち', color: COLORS.green },
    // 3学期
    { id: 'e2-3-len', name: '長い長さ（m）', iconKey: 'ruler', description: 'メートル', color: COLORS.teal },
    { id: 'e2-3-big2', name: '10000までの 数', iconKey: 'count', description: '4けたの かず', color: COLORS.blue },
    { id: 'e2-3-frac', name: '分数', iconKey: 'fraction', description: 'はんぶん（1/2）', color: COLORS.orange },
  ],

  // --- 他学年（既存維持） ---
  'e3': [
    { id: 'e3-div', name: 'わり算', iconKey: 'calc', description: 'なかよくわけよう', color: COLORS.blue },
    { id: 'e3-dec', name: '小数', iconKey: 'fraction', description: '0.1 みたいなかず', color: COLORS.green },
    { id: 'e3-frac', name: '分数', iconKey: 'fraction', description: 'ピザをわけよう', color: COLORS.orange },
  ],
  'e4': [
    { id: 'e4-dec', name: '小数のしくみ', iconKey: 'fraction', description: '小数のたし算・ひき算', color: COLORS.blue },
    { id: 'e4-frac', name: '分数の計算', iconKey: 'fraction', description: '同じ分母の計算', color: COLORS.green },
    { id: 'e4-area', name: '面積', iconKey: 'shape', description: '広さをはかろう', color: COLORS.purple },
  ],
  'e5': [
    { id: 'e5-dec-mul', name: '小数のかけ算', iconKey: 'calc', description: '小数 × 整数など', color: COLORS.blue },
    { id: 'e5-frac-add', name: '分数のたし算', iconKey: 'fraction', description: '通分（つうぶん）しよう', color: COLORS.orange },
    { id: 'e5-avg', name: '平均', iconKey: 'graph', description: 'ならすといくつ？', color: COLORS.teal },
    { id: 'e5-pct', name: '割合', iconKey: 'fraction', description: 'パーセントの計算', color: COLORS.pink },
  ],
  'e6': [
    { id: 'e6-frac-mul', name: '分数のかけ算・わり算', iconKey: 'calc', description: '分数同士の計算', color: COLORS.blue },
    { id: 'e6-ratio', name: '比（ひ）', iconKey: 'scale', description: 'A : B の関係', color: COLORS.green },
    { id: 'e6-vol', name: '体積', iconKey: 'shape', description: '立体の大きさ', color: COLORS.purple },
  ],
  'j1': [
    { id: 'j1-posneg', name: '正の数・負の数', iconKey: 'calc', description: 'マイナスの世界の計算', color: COLORS.blue },
    { id: 'j1-eq', name: '方程式', iconKey: 'pencil', description: 'xの値を求めよう', color: COLORS.green },
    { id: 'j1-func', name: '比例・反比例', iconKey: 'graph', description: 'y = ax の関係', color: COLORS.orange },
    { id: 'j1-geo', name: '平面図形・空間図形', iconKey: 'shape', description: '図形の性質と移動', color: COLORS.teal },
  ],
  'j2': [
    { id: 'j2-calc', name: '式の計算', iconKey: 'pencil', description: '単項式と多項式', color: COLORS.blue },
    { id: 'j2-eq', name: '連立方程式', iconKey: 'calc', description: '2つの式から解を導く', color: COLORS.purple },
    { id: 'j2-func', name: '一次関数', iconKey: 'graph', description: '直線のグラフ', color: COLORS.pink },
    { id: 'j2-prob', name: '確率', iconKey: 'count', description: '起こりやすさを数える', color: COLORS.orange },
  ],
  'j3': [
    { id: 'j3-poly', name: '多項式の展開', iconKey: 'calc', description: '乗法公式と因数分解', color: COLORS.blue },
    { id: 'j3-root', name: '平方根', iconKey: 'calc', description: 'ルートの計算', color: COLORS.green },
    { id: 'j3-quad', name: '二次方程式', iconKey: 'pencil', description: '解の公式を使おう', color: COLORS.purple },
    { id: 'j3-sim', name: '相似', iconKey: 'shape', description: '拡大・縮小の関係', color: COLORS.teal },
  ],
  'h1': [
    { id: 'h1-quad', name: '二次関数', iconKey: 'graph', description: '放物線の最大・最小', color: COLORS.blue },
    { id: 'h1-trig', name: '三角比', iconKey: 'shape', description: 'sin, cos, tan', color: COLORS.orange },
    { id: 'h1-data', name: 'データの分析', iconKey: 'graph', description: '分散と標準偏差', color: COLORS.green },
    { id: 'h1-set', name: '集合と論理', iconKey: 'count', description: '必要条件・十分条件', color: COLORS.purple },
  ],
  'h2': [
    { id: 'h2-exp', name: '指数・対数関数', iconKey: 'graph', description: 'logと指数の関係', color: COLORS.blue },
    { id: 'h2-diff', name: '微分法', iconKey: 'graph', description: '接線の傾きと増減', color: COLORS.pink },
    { id: 'h2-int', name: '積分法', iconKey: 'calc', description: '面積を求める', color: COLORS.teal },
    { id: 'h2-seq', name: '数列', iconKey: 'count', description: '規則的な数の並び', color: COLORS.orange },
  ],
  'h3': [
    { id: 'h3-comp', name: '複素数平面', iconKey: 'graph', description: '虚数単位 i の世界', color: COLORS.purple },
    { id: 'h3-lim', name: '極限', iconKey: 'calc', description: 'lim の計算', color: COLORS.blue },
    { id: 'h3-curve', name: 'いろいろな曲線', iconKey: 'graph', description: '媒介変数表示', color: COLORS.green },
  ],
};
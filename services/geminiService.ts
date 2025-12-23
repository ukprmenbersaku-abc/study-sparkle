import { GeneratedProblem, MathTopic, UserSettings } from '../types';

// Helper for random number generation
const rand = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

// Helper to convert simple text to hiragana (Mock implementation for demo)
const toHiragana = (text: string, mode: 'standard' | 'hiragana'): string => {
    if (mode === 'standard') return text;
    return text
        // Grade 1 vocab
        .replace(/車/g, 'くるま').replace(/小鳥/g, 'ことり').replace(/風船/g, 'ふうせん')
        .replace(/羽/g, 'わ').replace(/台/g, 'だい').replace(/個/g, 'こ')
        .replace(/割れてしまいました/g, 'われてしまいました').replace(/飛んでいきました/g, 'とんでいきました')
        .replace(/走っていきました/g, 'はしっていきました').replace(/残りは/g, 'のこりは')
        .replace(/左から/g, 'ひだりから').replace(/番目/g, 'ばんめ')
        .replace(/筒/g, 'つつ').replace(/形/g, 'かたち')
        .replace(/時計/g, 'とけい').replace(/短い針/g, 'みじかい はり').replace(/長い針/g, 'ながい はり')
        .replace(/間/g, 'あいだ').replace(/分/g, 'ふん').replace(/時/g, 'じ')
        // Grade 2 vocab addition
        .replace(/表/g, 'ひょう').replace(/数/g, 'かず').replace(/一番/g, 'いちばん')
        .replace(/多い/g, 'おおい').replace(/少ない/g, 'すくない')
        .replace(/午前/g, 'ごぜん').replace(/午後/g, 'ごご').replace(/時間/g, 'じかん')
        .replace(/長さ/g, 'ながさ').replace(/直角/g, 'ちょっかく').replace(/長方形/g, 'ちょうほうけい')
        .replace(/正方形/g, 'せいほうけい').replace(/半分/g, 'はんぶん');
};

// --- Grade 1 Generators (Keeping existing logic) ---
const genE1Num = (settings: UserSettings): GeneratedProblem => {
  const type = Math.random() > 0.5 ? 'count' : 'split';
  if (type === 'count') {
    const num = rand(1, 10);
    const item = pick(['🍎', '🐶', '⚽', '🚗', '🐱']);
    const items = Array(num).fill(item).join(' ');
    const q = `したの えは いくつ ありますか？\n\n${items}`;
    return {
      question: q, type: 'numeric', correctAnswer: num.toString(),
      hint: 'ひとつずつ、ゆびで さして かぞえてみてね。', explanation: `${item} は ${num}こ ありましたね！せいかいです！`
    };
  } else {
    const total = rand(3, 10);
    const part1 = rand(1, total - 1);
    const part2 = total - part1;
    return {
      question: `${total} は、 ${part1} と いくつ？`, type: 'numeric', correctAnswer: part2.toString(),
      hint: `${part1} から かぞえすすめて みよう。`, explanation: `${part1} と ${part2} で ${total} になります。よくできました！`
    };
  }
};
const genE1Ord = (settings: UserSettings): GeneratedProblem => {
  const items = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻'];
  const targetIdx = rand(0, 4);
  const target = items[targetIdx];
  const list = items.slice(0, 5).join(' ');
  return {
    question: `ひだりから かぞえて ${targetIdx + 1}ばんめは どれですか？\n\n${list}`,
    type: 'multiple-choice', options: items.slice(0, 4), correctAnswer: target,
    hint: 'ひだりから、いーち、にー、さーん... とかぞえてみてね。', explanation: `${targetIdx + 1}ばんめ は ${target} です！せいかい！`
  };
};
const genE1Add1 = (settings: UserSettings): GeneratedProblem => {
  const a = rand(1, 8);
  const b = rand(1, 10 - a);
  const isWordProblem = Math.random() > 0.7;
  if (isWordProblem) {
     const thing = pick(['りんご', 'みかん', 'あめ', 'クッキー']);
     return {
         question: `${thing}が ${a}こ ありました。\n${b}こ もらいました。\nあわせて いくつに なりましたか？`,
         type: 'numeric', correctAnswer: (a + b).toString(),
         hint: 'あわせると、ふえるかな？', explanation: `しきは ${a} + ${b} = ${a+b} だね。せいかい！`
     }
  }
  return {
    question: `${a} + ${b} = ?`, type: 'numeric', correctAnswer: (a + b).toString(),
    hint: 'ゆびを つかって かぞえても いいよ！', explanation: `${a} たす ${b} は ${a + b} です。すごい！`
  };
};
const genE1Sub1 = (settings: UserSettings): GeneratedProblem => {
  const a = rand(2, 10);
  const b = rand(1, a - 1);
  const isWordProblem = Math.random() > 0.7;
  if (isWordProblem) {
     const thing = pick(['小鳥', '車', '風船']);
     const unit = thing === '小鳥' ? '羽' : (thing === '車' ? '台' : '個');
     const action = thing === '小鳥' ? 'とんでいきました' : (thing === '車' ? 'はしっていきました' : 'わ割れてしまいました');
     let q = `${thing}が ${a}${unit} ありました。\n${b}${unit} ${action}。\n残りは いくつですか？`;
     q = toHiragana(q, settings.kanjiMode);
     return {
         question: q, type: 'numeric', correctAnswer: (a - b).toString(),
         hint: 'のこりは いくつかな？ひきざんだね。', explanation: `しきは ${a} - ${b} = ${a-b} だね。せいかい！`
     }
  }
  return {
    question: `${a} - ${b} = ?`, type: 'numeric', correctAnswer: (a - b).toString(),
    hint: 'へると いくつに なるかな？', explanation: `${a} ひく ${b} は ${a - b} です。やったね！`
  };
};
const genE1Shape = (settings: UserSettings): GeneratedProblem => {
  const shapes = [
      { q: 'ボールのような まるい かたちは どれ？', a: '⚾', opts: ['📦', '⚾', '📐', '🥛'] },
      { q: 'サイコロのような しかくい かたちは どれ？', a: '📦', opts: ['⚾', '📦', '✏️', '🎈'] },
      { q: '筒のような 形は どれ？', a: '🥛', opts: ['📦', '📐', '🥛', '🏐'] },
  ];
  const p = pick(shapes);
  return {
      question: toHiragana(p.q, settings.kanjiMode), type: 'multiple-choice', options: p.opts, correctAnswer: p.a,
      hint: 'みまわして にている ものを さがしてみよう。', explanation: 'かたちの とくちょうが わかったね！'
  };
};
const genE1Num20 = (settings: UserSettings): GeneratedProblem => {
    const base = 10;
    const add = rand(1, 9);
    const ans = base + add;
    return {
        question: `10 と ${add} で いくつ？`, type: 'numeric', correctAnswer: ans.toString(),
        hint: '10の たば と バラだよ。', explanation: `10と ${add}で ${ans} になります！`
    };
};
const genE1Calc3 = (settings: UserSettings): GeneratedProblem => {
    const mode = Math.random() > 0.5 ? 'addsub' : 'subadd';
    if (mode === 'addsub') {
        const a = rand(1, 5); const b = rand(1, 5); const c = rand(1, a + b);
        return {
            question: `${a} + ${b} - ${c} = ?`, type: 'numeric', correctAnswer: (a + b - c).toString(),
            hint: `まず ${a} + ${b} を けいさん してみよう。`, explanation: `せいかい！じゅんばんに けいさん できたね。`
        };
    } else {
        const a = rand(5, 10); const b = rand(1, 4); const c = rand(1, 5);
        return {
            question: `${a} - ${b} + ${c} = ?`, type: 'numeric', correctAnswer: (a - b + c).toString(),
            hint: `まず ${a} - ${b} を けいさん してみよう。`, explanation: `せいかい！じゅんばんに けいさん できたね。`
        };
    }
};
const genE1Add2 = (settings: UserSettings): GeneratedProblem => {
    const a = rand(2, 9); const b = rand(11 - a, 9);
    return {
        question: `${a} + ${b} = ?`, type: 'numeric', correctAnswer: (a + b).toString(),
        hint: '10の まとまりを つくって みよう。', explanation: `${a} + ${b} = ${a + b}。くりあがりも バッチリだね！`
    };
};
const genE1Sub2 = (settings: UserSettings): GeneratedProblem => {
    const a = rand(11, 18); const b = rand(a - 9, 9);
    return {
        question: `${a} - ${b} = ?`, type: 'numeric', correctAnswer: (a - b).toString(),
        hint: '10から ひいて、のこりを たすと いいよ。', explanation: `${a} - ${b} = ${a - b}。くりさがりも バッチリ！`
    };
};
const genE1Clock = (settings: UserSettings): GeneratedProblem => {
    const h = rand(1, 12);
    const isHalf = Math.random() > 0.5;
    if (!isHalf) {
        let q = `短い針が ${h}、長い針が 12 を さしています。\n何時 ですか？（すうじ だけ かいてね）`;
        return {
            question: toHiragana(q, settings.kanjiMode), type: 'numeric', correctAnswer: h.toString(),
            hint: 'ながい はりが 12の ときは 「○じ」 ピッタリだよ。', explanation: `${h}じ です！ とけいが よめるね！`
        };
    } else {
        let q = `短い針が ${h} と ${h === 12 ? 1 : h + 1} の 間、長い針が 6 を さしています。\n${h}時 何分 ですか？（ふん の すうじ だけ かいてね）`;
        return {
            question: toHiragana(q, settings.kanjiMode), type: 'numeric', correctAnswer: "30",
            hint: 'ながい はりが 6の ときは 「はん（30ぷん）」 だよ。', explanation: `${h}じ 30ぷん（${h}じ はん） です！ すごい！`
        };
    }
};

// --- Grade 2 Generators ---

// e2-1-graph: グラフと表
const genE2Graph = (settings: UserSettings): GeneratedProblem => {
    const items = ['🍎', '🍊', '🍌'];
    const counts = [rand(2, 5), rand(3, 6), rand(1, 4)];
    const targetIdx = rand(0, 2);
    const target = items[targetIdx];
    
    // Build visual representation
    let display = "";
    items.forEach((item, idx) => {
        display += item.repeat(counts[idx]) + "\n";
    });

    const isMost = Math.random() > 0.5;
    if (isMost) {
        let q = `つぎの なかで、いちばん 多い ものは どれですか？\n\n${display}`;
        const maxIdx = counts.indexOf(Math.max(...counts));
        return {
            question: toHiragana(q, settings.kanjiMode),
            type: 'multiple-choice',
            options: items,
            correctAnswer: items[maxIdx],
            hint: 'かずを かぞえて くらべてみよう。',
            explanation: `いちばん おおいのは ${items[maxIdx]} でした！`
        };
    } else {
        let q = `${target} は いくつ ありますか？\n\n${display}`;
        return {
            question: toHiragana(q, settings.kanjiMode),
            type: 'numeric',
            correctAnswer: counts[targetIdx].toString(),
            hint: `${target} だけを かぞえてね。`,
            explanation: `${target} は ${counts[targetIdx]}こ ありました！`
        };
    }
};

// e2-1-time: 時刻と時間
const genE2Time = (settings: UserSettings): GeneratedProblem => {
    const mode = Math.random() > 0.5 ? 'read' : 'duration';
    if (mode === 'read') {
        // e.g., 9:15, 2:45
        const h = rand(1, 12);
        const m = pick([15, 45]);
        let q = `短い針が ${h}の近く、長い針が ${m === 15 ? 3 : 9} を さしています。\n何時 何分 ですか？（例: 3:15）`;
        return {
            question: toHiragana(q, settings.kanjiMode),
            type: 'numeric',
            correctAnswer: `${h}:${m}`,
            hint: 'ながい はりが 3なら15ふん、9なら45ふんだよ。',
            explanation: `${h}じ ${m}ふん です！ とけいの よみかた バッチリだね。`
        };
    } else {
        // Simple duration
        const h = rand(1, 10);
        let q = `いまは ${h}時です。 1時間 たつと 何時に なりますか？`;
        return {
            question: toHiragana(q, settings.kanjiMode),
            type: 'numeric',
            correctAnswer: (h + 1).toString(),
            hint: 'みじかい はりが 1つ すすむよ。',
            explanation: `${h}じ の 1じかん あとは ${h+1}じ です！`
        };
    }
};

// e2-1-add: たし算のひっ算 (2 digits)
const genE2AddV = (settings: UserSettings): GeneratedProblem => {
    const a = rand(15, 75);
    const b = rand(15, 99 - a);
    return {
        question: `ひっさんで けいさん しましょう。\n\n  ${a}\n+ ${b}\n-----`,
        type: 'numeric',
        correctAnswer: (a + b).toString(),
        hint: '一のくらい から じゅんばんに たしていくよ。',
        explanation: `${a} + ${b} = ${a+b} です。 くらいを そろえて かけたかな？`
    };
};

// e2-1-sub: ひき算のひっ算 (2 digits)
const genE2SubV = (settings: UserSettings): GeneratedProblem => {
    const a = rand(30, 99);
    const b = rand(11, a - 10);
    return {
        question: `ひっさんで けいさん しましょう。\n\n  ${a}\n- ${b}\n-----`,
        type: 'numeric',
        correctAnswer: (a - b).toString(),
        hint: '一のくらい から ひきざん するよ。',
        explanation: `${a} - ${b} = ${a-b} です。 せいかい！`
    };
};

// e2-1-len: 長さ (cm, mm)
const genE2Len = (settings: UserSettings): GeneratedProblem => {
    const cm = rand(2, 9);
    let q = `${cm}cm は 何mm ですか？`;
    return {
        question: toHiragana(q, settings.kanjiMode),
        type: 'numeric',
        correctAnswer: (cm * 10).toString(),
        hint: '1cm は 10mm だよ。',
        explanation: `1cm = 10mm なので、 ${cm}cm = ${cm*10}mm です！`
    };
};

// e2-2-big: 1000までの数
const genE2Big = (settings: UserSettings): GeneratedProblem => {
    const hundreds = rand(2, 9);
    let q = `100を ${hundreds}こ あつめた 数は いくつ？`;
    return {
        question: toHiragana(q, settings.kanjiMode),
        type: 'numeric',
        correctAnswer: (hundreds * 100).toString(),
        hint: '100, 200, 300... と かぞえてみよう。',
        explanation: `100が ${hundreds}こで ${hundreds * 100} になります。`
    };
};

// e2-2-addsub: 大きな数のひっ算 (3 digits)
const genE2AddBig = (settings: UserSettings): GeneratedProblem => {
    const isAdd = Math.random() > 0.5;
    if (isAdd) {
        const a = rand(100, 500);
        const b = rand(100, 400);
        return {
            question: `${a} + ${b} = ?`,
            type: 'numeric',
            correctAnswer: (a + b).toString(),
            hint: '百のくらい どうしを たそう。',
            explanation: `${a} + ${b} = ${a+b} です！`
        };
    } else {
        const a = rand(500, 900);
        const b = rand(100, 400);
        return {
            question: `${a} - ${b} = ?`,
            type: 'numeric',
            correctAnswer: (a - b).toString(),
            hint: '百のくらい どうしを ひこう。',
            explanation: `${a} - ${b} = ${a-b} です！`
        };
    }
};

// e2-2-vol: 水のかさ (L, dL)
const genE2Vol = (settings: UserSettings): GeneratedProblem => {
    const l = rand(1, 5);
    let q = `${l}L (リットル) は 何dL (デシリットル) ですか？`;
    return {
        question: toHiragana(q, settings.kanjiMode),
        type: 'numeric',
        correctAnswer: (l * 10).toString(),
        hint: '1L = 10dL だよ。',
        explanation: `${l}L は ${l * 10}dL です。 10ばい になるんだね。`
    };
};

// e2-2-mul1 & mul2: かけ算 (Kuku)
const genE2Mul = (settings: UserSettings, tables: number[]): GeneratedProblem => {
    const a = pick(tables);
    const b = rand(1, 9);
    return {
        question: `九九の けいさん\n\n${a} × ${b} = ?`,
        type: 'numeric',
        correctAnswer: (a * b).toString(),
        hint: `${a}の だん を おもいだして！`,
        explanation: `${a} かける ${b} は ${a * b} です。`
    };
};

// e2-2-shape: 長方形と正方形
const genE2Shape = (settings: UserSettings): GeneratedProblem => {
    let q = 'さいころの 形は どれですか？';
    return {
        question: toHiragana(q, settings.kanjiMode),
        type: 'multiple-choice',
        options: ['正方形(せいほうけい)', '長方形(ちょうほうけい)', '直角三角形(ちょっかくさんかくけい)', 'まる'],
        correctAnswer: '正方形(せいほうけい)',
        hint: 'ましかく の かたち だよ。',
        explanation: 'さいころの かたちは 正方形（立方体）といいます。'
    };
};

// e2-3-len: 長い長さ (m)
const genE2LenM = (settings: UserSettings): GeneratedProblem => {
    let q = 'きょうしつの 長さを はかるのに べんりな ものさしは？';
    return {
        question: toHiragana(q, settings.kanjiMode),
        type: 'multiple-choice',
        options: ['1mのものさし', '15cmのじょうぎ', 'けしゴム', 'えんぴつ'],
        correctAnswer: '1mのものさし',
        hint: 'ながい ところを はかる ときは、 ながい ものさしが いいね。',
        explanation: '1m (メートル) の ものさし を つかうと はかりやすいですね。'
    };
};

// e2-3-big2: 10000までの数
const genE2Big2 = (settings: UserSettings): GeneratedProblem => {
    let q = '1000を 10こ あつめた 数は？';
    return {
        question: toHiragana(q, settings.kanjiMode),
        type: 'numeric',
        correctAnswer: '10000',
        hint: '1000, 2000... 9000 の つぎ だよ。',
        explanation: '10000 (一万) です！ すごい！'
    };
};

// e2-3-frac: 分数
const genE2Frac = (settings: UserSettings): GeneratedProblem => {
    let q = 'ピザを まんなかで 2つに わけました。\n1つぶんを 何と いいますか？';
    return {
        question: toHiragana(q, settings.kanjiMode),
        type: 'multiple-choice',
        options: ['二分の一 (1/2)', '四分の一 (1/4)', '十分の一 (1/10)', '2ばい'],
        correctAnswer: '二分の一 (1/2)',
        hint: '2つに わけた うちの 1つだよ。',
        explanation: '2つに わけた 1つぶんは 「二分の一 (1/2)」 といいます。'
    };
};


// Fallback
const genGeneric = (gradeId: string, settings: UserSettings): GeneratedProblem => {
    const a = rand(1, 50); const b = rand(1, 50);
    return {
        question: `けいさんしよう: ${a} + ${b} = ?`, type: 'numeric', correctAnswer: (a + b).toString(),
        hint: 'ゆっくり けいさん してね', explanation: 'せいかい！'
    };
};

export const generateMathProblem = async (gradeId: string, topic: MathTopic, settings: UserSettings): Promise<GeneratedProblem> => {
  await new Promise(resolve => setTimeout(resolve, 600));

  if (gradeId === 'e1') {
      switch (topic.id) {
          case 'e1-1-num': return genE1Num(settings);
          case 'e1-1-ord': return genE1Ord(settings);
          case 'e1-1-add': return genE1Add1(settings);
          case 'e1-1-sub': return genE1Sub1(settings);
          case 'e1-2-shape': return genE1Shape(settings);
          case 'e1-2-num20': return genE1Num20(settings);
          case 'e1-2-calc3': return genE1Calc3(settings);
          case 'e1-2-len': 
              let q = 'えんぴつ と ノート、長さを くらべるには どうする？';
              return { 
                  question: toHiragana(q, settings.kanjiMode), type: 'multiple-choice',
                  options: ['はしをそろえる', 'おもさをはかる', 'いろをみる', 'においをかぐ'], correctAnswer: 'はしをそろえる',
                  hint: 'どちらが ながいか みるには、スタートを いっしょに するよ。', explanation: 'はしを そろえて くらべるのが せいかい！'
              };
          case 'e1-2-add': return genE1Add2(settings);
          case 'e1-2-sub': return genE1Sub2(settings);
          case 'e1-3-big': 
              const n = rand(20, 99);
              let q3 = `${n} は 10が いくつと、1が いくつ？`;
              return {
                  question: toHiragana(q3, settings.kanjiMode), type: 'multiple-choice',
                  options: [`10が${Math.floor(n/10)}こ、1が${n%10}こ`, `10が${n%10}こ、1が${Math.floor(n/10)}こ`, `10が${Math.floor(n/10)+1}こ`, `全部で1が${n}こだけ`],
                  correctAnswer: `10が${Math.floor(n/10)}こ、1が${n%10}こ`, hint: 'じゅうの くらい の すうじ を みてね。', explanation: 'くらい の いみ が よく わかっているね！'
              };
          case 'e1-3-clock': return genE1Clock(settings);
          case 'e1-3-vol':
              let q4 = 'コップと バケツ、水が たくさん 入るのは どっち？';
              return {
                  question: toHiragana(q4, settings.kanjiMode), type: 'multiple-choice',
                  options: ['バケツ', 'コップ', 'おなじ', 'わからない'], correctAnswer: 'バケツ',
                  hint: 'おおきい ほうに たくさん はいるよ。', explanation: 'バケツの ほうが おおきいから たくさん はいるね！'
              };
          default: return genE1Add1(settings);
      }
  }

  // --- Grade 2 Router ---
  if (gradeId === 'e2') {
      switch (topic.id) {
          case 'e2-1-graph': return genE2Graph(settings);
          case 'e2-1-time': return genE2Time(settings);
          case 'e2-1-add': return genE2AddV(settings);
          case 'e2-1-sub': return genE2SubV(settings);
          case 'e2-1-len': return genE2Len(settings);
          case 'e2-2-big': return genE2Big(settings);
          case 'e2-2-addsub': return genE2AddBig(settings);
          case 'e2-2-vol': return genE2Vol(settings);
          case 'e2-2-mul1': return genE2Mul(settings, [2, 3, 4, 5]);
          case 'e2-2-mul2': return genE2Mul(settings, [1, 6, 7, 8, 9]);
          case 'e2-2-shape': return genE2Shape(settings);
          case 'e2-3-len': return genE2LenM(settings);
          case 'e2-3-big2': return genE2Big2(settings);
          case 'e2-3-frac': return genE2Frac(settings);
          default: return genE2AddV(settings);
      }
  }

  // Generic for others (existing logic)
  const x = rand(10, 99); const y = rand(2, 20);
  if (topic.name.includes('かけ算')) {
      return { question: `${x} × ${y} = ?`, type: 'numeric', correctAnswer: (x * y).toString(), hint: 'ひっさんで けいさん してみよう', explanation: 'せいかい！' };
  }
  if (topic.name.includes('わり算')) {
      const divisor = rand(2, 9); const quotient = rand(2, 20); const dividend = divisor * quotient;
      return { question: `${dividend} ÷ ${divisor} = ?`, type: 'numeric', correctAnswer: quotient.toString(), hint: 'くく を おもいだして ね', explanation: 'バッチリ！' };
  }
  return genGeneric(gradeId, settings);
};
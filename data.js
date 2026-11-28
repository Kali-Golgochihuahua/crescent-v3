const ATTR_SKILLS = {
  "炎": "🔥 おすすめ：黒魔(サポファイア系) / 赤魔(サポヴァルファイア) / 砲撃士(ほうげき)",
  "氷": "❄️ おすすめ：黒魔(サポブリザド系) / 時魔・白魔・魔法剣士(氷属性付与)",
  "風": "🌪️ おすすめ：青魔(サポエアロラ/エアロガ) / 風水士(かまいたち) / 赤魔(サポヴァルエアロ)",
  "雷": "⚡ おすすめ：黒魔(サポサンダー系) / 召喚・魔法剣士(雷属性付与)"
};

const CE_DATA = {
  north: [
    { id:"n1", name:"タイニーメイジ", attr:"雷", trigger:"時間湧き", drop:"", tip:"赤＝離れる／青＝吹き飛ばし\nコメットは人形の数が多い順に破壊" },
    { id:"n2", name:"ペイルマギア", attr:"雷", trigger:"時間湧き", drop:"青魔道士", tip:"死のルーレットは紫床待機で外周安置へ行きやすい" },
    { id:"n3", name:"マギ・ネクロマンサー", attr:"風", trigger:"時間湧き", drop:"ネクロ", tip:"赤→紫で爆発。黒は十字。魔法陣は前後直線" },
    { id:"n4", name:"アブダクター", attr:"雷", trigger:"ベラドンナ等", drop:"", tip:"赤＝離れる／緑＝タゲサ内。急な移動＋前方全面注意" },
    { id:"n5", name:"メタモルファ", attr:"風", trigger:"時間湧き", drop:"", tip:"扇風機＝近づく／犬＝離れる。3番目→1番目へ移動" },
    { id:"n6", name:"マギ・ヒュドラ", attr:"氷", trigger:"調査中", drop:"", tip:"扇は3つめ安置から視線を見て移動。全体攻撃が痛い" },
    { id:"n7", name:"アトラス・カーバンクル", attr:"氷", trigger:"調査中", drop:"", tip:"ルビーの光・ソニックハウルなど全体攻撃が多め" },
    { id:"n8", name:"アルゴル", attr:"炎", trigger:"時間湧き", drop:"", tip:"呪声・金切り声の全体連打に軽減と戻し重視" },
    { id:"n9", name:"ルブルムドラゴン", attr:"炎", trigger:"ビッグホーン", drop:"", tip:"全体攻撃なし。沼を踏まずに避けるだけ" },
    { id:"n10", name:"アルバデル", attr:"炎", trigger:"時間湧き", drop:"", tip:"弱点：炎。本と床範囲の安置を見て回避" },
    { id:"n11", name:"アラバスターブレード", attr:"雷", trigger:"時間湧き", drop:"", tip:"開幕の石剣衝波とホーリーの全体攻撃に注意" },
    { id:"n12", name:"エルムギガース", attr:"雷", trigger:"調査中", drop:"", tip:"エンシェントエアロが多発する回避重視戦" },
    { id:"n13", name:"カロフィステリ・ダブル", attr:"炎", trigger:"ブラックガード", drop:"", tip:"髪型・範囲予兆を見て前後左右を回避" },
    { id:"n14", name:"クレセント・アルケニー", attr:"氷", trigger:"ヘルハウンド", drop:"", tip:"床範囲をしっかり回避。全体はインプロージョン程度" },
    { id:"n15", name:"ペレキュス", attr:"雷", trigger:"ワモーラ", drop:"", tip:"弱点：雷。前方・周囲の予兆を見て丁寧に回避" }
  ],
  south: [
    { id:"s1", name:"黒の連隊", attr:"", trigger:"パンサー", drop:"狩人", tip:"ひたすら範囲攻撃を避け続ける" },
    { id:"s2", name:"ランパントライオン", attr:"", trigger:"ファン", drop:"予言士", tip:"玉入り岩と空の岩の位置を記憶" },
    { id:"s3", name:"クレセント・バーサーカー", attr:"", trigger:"ブラックガード", drop:"バーサーカー", tip:"横薙ぎに注意して背側面へ" },
    { id:"s4", name:"ネオガルラ", attr:"", trigger:"ガルラ", drop:"", tip:"「！」がついた鳥の直線突進から退避" },
    { id:"s5", name:"コイントートス", attr:"", trigger:"ケートス", drop:"", tip:"お金拾いは無理せず回避優先" },
    { id:"s6", name:"ニーム・ペタロドゥス", attr:"", trigger:"Lペタロドゥス", drop:"", tip:"エクサは外周を追いつつ反転" },
    { id:"s7", name:"セキュリティ・コマンドー", attr:"", trigger:"ウグラナイト", drop:"", tip:"雑魚の向きにカメラを合わせると十字回避が楽" },
    { id:"s8", name:"石造りの守護騎士たち", attr:"", trigger:"マロリス", drop:"", tip:"縦の2番目安置待機→横の安置へ" },
    { id:"s9", name:"リペアドライオン", attr:"", trigger:"ステータント", drop:"", tip:"同色の扇が当たった玉から順に爆発" },
    { id:"s10", name:"ヒンキーパンク", attr:"", trigger:"ハルピュイア", drop:"", tip:"「近づく」か「十字」の2択を意識" },
    { id:"s11", name:"水晶竜", attr:"", trigger:"クレイクロウ", drop:"", tip:"予兆を見て丁寧に回避" },
    { id:"s12", name:"ミシカルアイドル", attr:"", trigger:"ビブロス", drop:"", tip:"詠唱猶予あり。ギリギリまで殴りやすい" },
    { id:"s13", name:"デスクロー", attr:"", trigger:"デーモンポーン", drop:"", tip:"バーチカル＝横安置／ホリゾンタル＝縦安置" },
    { id:"s14", name:"マインドフレイア", attr:"", trigger:"モンク", drop:"", tip:"インプは2回移動してから発動" },
    { id:"s15", name:"クロイスターデーモン", attr:"", trigger:"インクステイン", drop:"", tip:"タイダルブレスの半面範囲に注意" }
  ]
};

const JOBS = [
  { id:"pld", name:"ナイト", how:"クエスト / Lv6" }, { id:"mnk", name:"モンク", how:"クエスト / Lv6" },
  { id:"brd", name:"吟遊詩人", how:"クエスト / Lv4" }, { id:"tmg", name:"時魔道士", how:"南・銀1000 / Lv5" },
  { id:"chm", name:"薬師", how:"南・銀1000 / Lv4" }, { id:"can", name:"砲撃士", how:"南・銀1000 / Lv6" },
  { id:"mkn", name:"魔法剣士", how:"南・銀1000 / Lv4" }, { id:"dnc", name:"踊り子", how:"南・銀1000 / Lv4" },
  { id:"thf", name:"シーフ", how:"南・金1600 / Lv6" }, { id:"sam", name:"侍", how:"南・金1600 / Lv5" },
  { id:"geo", name:"風水士", how:"南・金1600 / Lv5" }, { id:"gld", name:"剣闘士", how:"南・金1600 / Lv4" },
  { id:"brs", name:"バーサーカー", how:"南CEドロップ / Lv3" }, { id:"rng", name:"狩人", how:"南CEドロップ / Lv6" },
  { id:"orc", name:"予言士", how:"南CEドロップ / Lv5" }, { id:"nin", name:"忍者", how:"北・白銀1000" },
  { id:"whm", name:"白魔道士", how:"北・白銀1000" }, { id:"blm", name:"黒魔道士", how:"北・白銀1000" },
  { id:"rdm", name:"赤魔道士", how:"北・白銀1000" }, { id:"drg", name:"竜騎士", how:"北・白金1600" },
  { id:"smn", name:"召喚士", how:"北・白金1600" }, { id:"nec", name:"ネクロマンサー", how:"北CEドロップ" },
  { id:"blu", name:"青魔道士", how:"北CEドロップ" }
];

const BLU_SPELLS = [
  { id:"b1", name:"ミサイル", lv:"青Lv1〜", mob:"北征：機械系モブ / 拠点北西付近" },
  { id:"b2", name:"アクアブレス", lv:"青Lv1〜", mob:"北征：水棲・海岸エリアの雑魚モブ" },
  { id:"b3", name:"エアロラ", lv:"青Lv2〜", mob:"北征：風属性スプライト・鳥系モブ" },
  { id:"b4", name:"マイティガード", lv:"青Lv2〜", mob:"北征：甲殻・亀系モブ（防御強化）" },
  { id:"b5", name:"ホワイトウィンド", lv:"青Lv3〜", mob:"北征：回復系モブ（範囲HP回復）" },
  { id:"b6", name:"エアロガ", lv:"青Lv3〜", mob:"北征：高Lv風属性モブ・CEボス" }
];

const CHEST_ROUTES = [
  { id:"r1", label:"拠点周辺〜中央エリア（銀・銅）" },
  { id:"r2", label:"北西エリア（高所・崖沿い）" },
  { id:"r3", label:"北東エリア（遺跡・奥地）" },
  { id:"r4", label:"南西エリア（海岸・低地）" },
  { id:"r5", label:"南東エリア（外周ルート）" },
  { id:"r6", label:"しあわせウサギ / おねだりポット確認" }
];

const DEFAULT_MACROS = [
  { title:"PT参加希望", text:"/sh ノ" },
  { title:"CE前PT希望", text:"/sh CE参加PTあればお願いします！ ノ" },
  { title:"蘇生お願い", text:"/sh <pos> 付近で倒れています、蘇生お願いします！" },
  { title:"蘇生お礼", text:"/sh 蘇生ありがとうございました！" },
  { title:"うさぎ報告", text:"/sh <pos> にしあわせウサギいました！" }
];

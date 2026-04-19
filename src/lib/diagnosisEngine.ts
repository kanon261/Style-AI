import type { DiagnosisInput, DiagnosisResult, PersonalColorSeason, BodyType, BodyTypeSuggestions, TodayOutfitInput, TodayOutfitResult, Weather, Occasion } from '../types/diagnosis';

interface SeasonData {
  seasonLabel: string;
  type: string;
  comment: string;
  characteristics: string[];
  makeupSuggestions: {
    foundation: string;
    eyeshadow: string;
    lipstick: string;
    blush: string;
  };
  fashionColors: string[];
  fashionStyles: string[];
  ngItems: string[];
  celebrities: string[];
}

const SEASON_DATA: Record<PersonalColorSeason, SeasonData> = {
  spring: {
    seasonLabel: 'スプリング（春）',
    type: 'イエベ春タイプ',
    comment: '明るく温かみのあるイエローベースが特徴。フレッシュで華やかなコーラル・ピーチ系が最高に似合います。透明感を活かしたツヤ肌メイクと明るいビビッドカラーがあなたの魅力を最大限に引き出します。',
    characteristics: [
      '明るくクリアなイエローベースの肌',
      '瞳がブラウン・明るいダークブラウン',
      '髪が明るめのブラウン・ゴールドブラウン',
      '顔立ちが柔らかく愛らしい印象',
      '血色感があり健康的に見える',
      'コーラルやオレンジが顔に溶け込むように馴染む',
    ],
    makeupSuggestions: {
      foundation: 'ピンクベージュ・明るめオークル。透明感を活かしたツヤ仕上げでフレッシュな素肌感に',
      eyeshadow: 'コーラルピンク・ピーチ・ゴールドで明るく愛らしい目元を演出',
      lipstick: 'コーラルピンク・サーモン・オレンジレッドで血色感と華やかさを',
      blush: 'ピーチ・コーラルでリンゴほっぺのようなフレッシュな血色を',
    },
    fashionColors: ['コーラルピンク', 'ピーチ', 'ライトオレンジ', 'イエロー', 'アイボリー', 'ミントグリーン', 'ターコイズ', 'キャメル'],
    fashionStyles: [
      'コーラル×ホワイトの明るいカラーコーデ',
      'フローラル柄ワンピースでスプリング感を全開に',
      'パステルカラーのフレアスカート×白ブラウス',
      'イエローやオレンジのアクセントカラーを取り入れたコーデ',
    ],
    ngItems: [
      'ブルーベースのローズ系・赤紫系カラー（肌がくすんで見える）',
      'ダーク・スモーキーカラー多用のコーデ（フレッシュさが消える）',
      'シルバーアクセサリー（ゴールドの方が断然相性◎）',
    ],
    celebrities: ['石原さとみさん', '橋本環奈さん', '北川景子さん', '有村架純さん', '浜辺美波さん'],
  },
  summer: {
    seasonLabel: 'サマー（夏）',
    type: 'ブルベ夏タイプ',
    comment: '柔らかく洗練されたブルーベースが特徴。ソフトでミルキーなトーンのカラーがあなたの上品な雰囲気を引き立てます。くすみカラーやパステルが特に似合うタイプです。',
    characteristics: [
      'ソフトなピンクベースの肌・赤みが出やすい',
      '瞳がソフトなブラウン・グレイッシュブラウン',
      '髪がアッシュブラウン・ダークブラウン',
      '顔立ちが柔らかく繊細な印象',
      'くすみカラーが肌に溶け込むように馴染む',
      '上品でエレガントなオーラがある',
    ],
    makeupSuggestions: {
      foundation: 'ピンクオークル・ロゼベージュ。セミマット〜ツヤ仕上げで上品な肌を演出',
      eyeshadow: 'グレイッシュピンク・モーブ・ラベンダーで洗練された目元に',
      lipstick: 'モーブピンク・ダスティローズ・ローズレッドで品のある唇に',
      blush: 'ソフトローズ・ピンクで繊細なグラデーション血色を',
    },
    fashionColors: ['ダスティピンク', 'モーブ', 'ラベンダー', 'グレイッシュブルー', 'スモーキーピンク', 'ライトグレー', 'オフホワイト', 'ソフトネイビー'],
    fashionStyles: [
      'グレイッシュトーンでまとめた洗練モノトーンコーデ',
      'ラベンダー×オフホワイトの上品フェミニンスタイル',
      'くすみピンクのワンピース×シルバーアクセでエレガントに',
      'ソフトネイビー×グレーのクールなコントラストコーデ',
    ],
    ngItems: [
      'ビビッドな原色カラー（上品さが崩れる）',
      'イエローベースのオレンジ・コーラル系（肌が赤く見える）',
      'ゴールドアクセサリー多用（シルバーの方が圧倒的に合う）',
    ],
    celebrities: ['新垣結衣さん', '綾瀬はるかさん', '吉高由里子さん', '蒼井優さん', '松岡茉優さん'],
  },
  autumn: {
    seasonLabel: 'オータム（秋）',
    type: 'イエベ秋タイプ',
    comment: '深みと温かみが共存するイエローベースが特徴。アースカラーやスパイシーな色味が驚くほど似合います。マットな質感と落ち着いたカラーであなたのこなれ感を最大限に引き出しましょう。',
    characteristics: [
      '深みのあるゴールドベースの肌',
      '瞳がダークブラウン・濃いブラウン',
      '髪が黒・ダークブラウン',
      '顔立ちにシャープさと温かみが共存',
      'アースカラーが肌に自然に溶け込む',
      '大人っぽく落ち着いた雰囲気',
    ],
    makeupSuggestions: {
      foundation: 'ゴールデンオークル・ダーク系ベージュ。マット〜セミマット仕上げでシックに',
      eyeshadow: 'テラコッタ・ブロンズ・スモーキーブラウン・カーキで深みのある目元に',
      lipstick: 'テラコッタ・バーガンディ・ブラウンレッドで大人の深みを',
      blush: 'ブロンズ・コッパー・テラコッタでヘルシーな彫りの深さを演出',
    },
    fashionColors: ['テラコッタ', 'バーガンディ', 'カーキ', 'マスタード', 'ブラウン', 'オリーブ', 'キャメル', 'ダークオレンジ'],
    fashionStyles: [
      'アースカラーでまとめたこなれた重ね着スタイル',
      'テラコッタ×ブラウンのワントーン秋コーデ',
      'レザーアイテムを取り入れたエッジィなスタイル',
      'マスタード×ダークブラウンのビターな大人コーデ',
    ],
    ngItems: [
      'パステル・ペールトーンのコーデ（深みが損なわれる）',
      'ビビッドなピンク・ラベンダー系メイク（肌色と衝突する）',
      'シルバーアクセサリー（ゴールド・コッパーが断然◎）',
    ],
    celebrities: ['長澤まさみさん', '深田恭子さん', '菜々緒さん', '土屋太鳳さん', '戸田恵梨香さん'],
  },
  winter: {
    seasonLabel: 'ウィンター（冬）',
    type: 'ブルベ冬タイプ',
    comment: 'クリアで鮮明なブルーベースが特徴。ビビッドカラーとモノクロのコントラストが圧倒的に似合います。シャープでモードな印象を活かして、存在感抜群のスタイルを楽しみましょう。',
    characteristics: [
      'クリアでブルーベースの肌・青白い透明感',
      '瞳がブラック・ダークブラウン・強いコントラスト',
      '髪がブラック・真っ黒に近い',
      '顔立ちがシャープでクールな印象',
      'ビビッドカラーやモノクロが肌の透明感を際立てる',
      'ミステリアスで洗練されたオーラ',
    ],
    makeupSuggestions: {
      foundation: 'ピンクオークル・クールベージュ。マット仕上げでシャープな印象に',
      eyeshadow: 'スモーキーブラック・ガンメタ・アイシーピンク・ディープブルーでモードに',
      lipstick: 'ワインレッド・ビビッドレッド・ローズレッド・深みのあるベリー系で存在感を',
      blush: 'ミニマルに。ブロンザーは使わずクールな透明感を大切に',
    },
    fashionColors: ['ブラック', 'ホワイト', 'ビビッドレッド', 'ロイヤルブルー', 'アイシーピンク', 'ディープバーガンディ', 'シルバー', 'ネイビー'],
    fashionStyles: [
      'オールブラックのモードパワードレッシング',
      'ホワイト×ブラックのシャープなモノトーンコーデ',
      'ビビッドレッドをポイントに使った存在感抜群スタイル',
      'ロイヤルブルー×シルバーアクセの洗練ウィンターコーデ',
    ],
    ngItems: [
      'くすみカラー・スモーキーカラー多用（肌がくすんで見える）',
      'アースカラー・テラコッタ系（ブルーベースと相性が悪い）',
      'ゴールドアクセサリー（シルバー・プラチナが最高に合う）',
    ],
    celebrities: ['米倉涼子さん', '仲間由紀恵さん', '上戸彩さん', '沢尻エリカさん', '黒木メイサさん'],
  },
};

const BODY_TYPE_DATA: Record<BodyType, { label: string } & BodyTypeSuggestions> = {
  straight: {
    label: 'ストレートタイプ',
    silhouettes: [
      'Iラインのシンプルなタイトスカート',
      'すっきりとしたテーラードジャケット',
      'Vネックで縦ラインを強調したトップス',
      'ハイウエストのストレートパンツ',
    ],
    fabrics: [
      'シルク・サテンなど光沢感のある上質な素材',
      'コットン・ウールなどしっかりした素材',
      'シンプルな無地・縦ストライプ',
    ],
    ngSilhouettes: [
      'フリルやギャザーの多いボリューミーなトップス',
      'ローウエストのゆるいシルエット',
      'オーバーサイズすぎるビッグシルエット',
    ],
    ngFabrics: [
      'チュールやシフォンなどふわふわした素材',
      '大きな花柄・ボーダー柄',
      'ニット素材の分厚いアイテム',
    ],
  },
  wave: {
    label: 'ウェーブタイプ',
    silhouettes: [
      'フレアスカートやAラインで曲線を活かす',
      'ギャザーやフリルで女性らしいボリュームを',
      'ウエストマークでくびれを強調したスタイル',
      'ショート丈トップス×ハイウエストボトムス',
    ],
    fabrics: [
      'シフォン・レース・チュールなど軽くて繊細な素材',
      'ストレッチ素材でボディラインに沿う',
      '小花柄・ドット柄・繊細な柄',
    ],
    ngSilhouettes: [
      'ボックスシルエットのビッグアイテム',
      '太めのベルトなど直線的なアクセント',
      'ロングVネックやロングIラインシルエット',
    ],
    ngFabrics: [
      '厚手のデニム・ツイード・コーデュロイ',
      '大きな幾何学柄・ストライプ',
      'レザーなど硬い素材',
    ],
  },
  natural: {
    label: 'ナチュラルタイプ',
    silhouettes: [
      'ゆったりとしたオーバーサイズシルエット',
      'Iラインのロング丈スカートやワンピース',
      'ワイドパンツで脚のラインをカバー',
      'レイヤードコーデで抜け感を演出',
    ],
    fabrics: [
      'リネン・コットンなど天然素材',
      'デニム・ツイード・コーデュロイなど素材感のあるもの',
      '大柄・ボタニカル柄・エスニック柄',
    ],
    ngSilhouettes: [
      'ボディコンシャスな細身シルエット',
      'ショート丈でウエストを細く見せるスタイル',
      'ぴったりフィットしたタイトスカート',
    ],
    ngFabrics: [
      'シルク・サテンなど光沢感の強い素材',
      '小さな繊細な柄',
      '薄くてストレッチの効きすぎる素材',
    ],
  },
};

const TODAY_OUTFIT_DATA: Record<PersonalColorSeason, Record<Occasion, Record<Weather, TodayOutfitResult>>> = {
  spring: {
    casual: {
      sunny: { outfit: 'ピーチのオーバーサイズTシャツ×白デニム', colorCombo: ['ピーチ', 'ホワイト', 'キャメル'], tip: '日差しに映えるコーラル系が◎', keyItem: 'ピーチトップス' },
      cloudy: { outfit: 'イエローカーディガン×ライトブルーデニム', colorCombo: ['イエロー', 'ライトブルー', 'アイボリー'], tip: '曇りでも明るい色で気分アップ', keyItem: 'イエローカーデ' },
      rainy: { outfit: 'コーラルのレインコート×ベージュパンツ', colorCombo: ['コーラル', 'ベージュ', 'ホワイト'], tip: '雨の日もパーソナルカラーで華やかに', keyItem: 'コーラルレインコート' },
      cold: { outfit: 'キャメルニット×ライトブラウンパンツ', colorCombo: ['キャメル', 'ライトブラウン', 'アイボリー'], tip: '温かみカラーで寒い日も明るく', keyItem: 'キャメルニット' },
      hot: { outfit: 'ライトオレンジのノースリーブ×白ショートパンツ', colorCombo: ['ライトオレンジ', 'ホワイト', 'ゴールド'], tip: '暑い日は軽やかなトーンで涼しげに', keyItem: 'オレンジノースリーブ' },
    },
    work: {
      sunny: { outfit: 'アイボリーブラウス×キャメルのAラインスカート', colorCombo: ['アイボリー', 'キャメル', 'ゴールド'], tip: '明るめオフィスコーデで好印象', keyItem: 'アイボリーブラウス' },
      cloudy: { outfit: 'コーラルピンクのジャケット×ベージュパンツ', colorCombo: ['コーラルピンク', 'ベージュ', 'ホワイト'], tip: '柔らかピンク系でオフィスを明るく', keyItem: 'コーラルジャケット' },
      rainy: { outfit: 'ライトベージュのトレンチ×ホワイトシャツ', colorCombo: ['ベージュ', 'ホワイト', 'キャメル'], tip: '雨でも清潔感たっぷりのコーデ', keyItem: 'ベージュトレンチ' },
      cold: { outfit: 'アイボリーのタートルニット×ブラウンスカート', colorCombo: ['アイボリー', 'ブラウン', 'キャメル'], tip: '温かみのある色でエレガントに', keyItem: 'アイボリータートル' },
      hot: { outfit: 'ピーチのシアーブラウス×ホワイトパンツ', colorCombo: ['ピーチ', 'ホワイト', 'ゴールド'], tip: '清涼感と上品さを両立', keyItem: 'ピーチシアーブラウス' },
    },
    date: {
      sunny: { outfit: 'フローラルワンピース（コーラル系）×ゴールドサンダル', colorCombo: ['コーラル', 'ピーチ', 'ゴールド'], tip: '春タイプらしいフレッシュな色使いで', keyItem: 'フローラルワンピース' },
      cloudy: { outfit: 'ピーチのフレアスカート×ホワイトニット', colorCombo: ['ピーチ', 'ホワイト', 'ゴールド'], tip: '柔らかく愛らしい雰囲気で好印象', keyItem: 'ピーチフレアスカート' },
      rainy: { outfit: 'サーモンピンクのワンピース×キャメルトート', colorCombo: ['サーモン', 'キャメル', 'アイボリー'], tip: '雨の日もロマンチックな色で', keyItem: 'サーモンワンピース' },
      cold: { outfit: 'コーラルのチェックコート×アイボリーニット', colorCombo: ['コーラル', 'アイボリー', 'ゴールド'], tip: '温かみカラーで可愛らしく', keyItem: 'コーラルコート' },
      hot: { outfit: 'ライトオレンジのサンドレス×ゴールドサンダル', colorCombo: ['ライトオレンジ', 'ゴールド', 'アイボリー'], tip: '夏の日差しに輝く明るいコーデ', keyItem: 'オレンジサンドレス' },
    },
    formal: {
      sunny: { outfit: 'アイボリーのセレモニースーツ×ゴールドアクセ', colorCombo: ['アイボリー', 'ゴールド', 'コーラル'], tip: '明るめのフォーマルで清潔感を演出', keyItem: 'アイボリースーツ' },
      cloudy: { outfit: 'コーラルピンクのドレス×ゴールドヒール', colorCombo: ['コーラルピンク', 'ゴールド', 'アイボリー'], tip: 'フォーマルでも春らしい色を', keyItem: 'コーラルドレス' },
      rainy: { outfit: 'ベージュのフォーマルワンピース×ゴールドアクセ', colorCombo: ['ベージュ', 'ゴールド', 'アイボリー'], tip: '控えめながら品のある仕上がり', keyItem: 'ベージュフォーマル' },
      cold: { outfit: 'アイボリーのフォーマルコート×ゴールドアクセ', colorCombo: ['アイボリー', 'ゴールド', 'キャメル'], tip: '上品な明るさを意識して', keyItem: 'アイボリーコート' },
      hot: { outfit: 'ライトコーラルのドレス×ゴールドサンダル', colorCombo: ['ライトコーラル', 'ゴールド', 'ホワイト'], tip: '夏フォーマルは軽やかな明るさで', keyItem: 'コーラルドレス' },
    },
    outdoor: {
      sunny: { outfit: 'ミントグリーンのTシャツ×ホワイトショートパンツ', colorCombo: ['ミントグリーン', 'ホワイト', 'ゴールド'], tip: '自然の中で映えるフレッシュカラー', keyItem: 'ミントグリーンT' },
      cloudy: { outfit: 'イエローパーカー×ライトデニム', colorCombo: ['イエロー', 'ライトブルー', 'ホワイト'], tip: '曇りでも元気色で気分を上げて', keyItem: 'イエローパーカー' },
      rainy: { outfit: 'コーラルのレインポンチョ×ベージュレギンス', colorCombo: ['コーラル', 'ベージュ', 'ホワイト'], tip: '雨でも明るく楽しく', keyItem: 'コーラルポンチョ' },
      cold: { outfit: 'キャメルのダウン×ライトブラウンパンツ', colorCombo: ['キャメル', 'ライトブラウン', 'アイボリー'], tip: '暖色ダウンで冬の自然の中でも映える', keyItem: 'キャメルダウン' },
      hot: { outfit: 'ライトオレンジのキャップ×ホワイトTシャツ×デニム', colorCombo: ['ライトオレンジ', 'ホワイト', 'ライトブルー'], tip: '明るいアクセントカラーで爽やかに', keyItem: 'オレンジキャップ' },
    },
  },
  summer: {
    casual: {
      sunny: { outfit: 'ダスティピンクのリネンシャツ×ホワイトパンツ', colorCombo: ['ダスティピンク', 'ホワイト', 'シルバー'], tip: 'くすみカラーで上品な日常スタイルに', keyItem: 'ダスティピンクシャツ' },
      cloudy: { outfit: 'ラベンダーのカーディガン×グレーデニム', colorCombo: ['ラベンダー', 'グレー', 'オフホワイト'], tip: '曇りの日もソフトカラーで優しく', keyItem: 'ラベンダーカーデ' },
      rainy: { outfit: 'モーブのレインコート×ライトグレーパンツ', colorCombo: ['モーブ', 'ライトグレー', 'オフホワイト'], tip: 'くすみ系レインコートでもおしゃれに', keyItem: 'モーブレインコート' },
      cold: { outfit: 'グレイッシュピンクのニット×ソフトネイビーパンツ', colorCombo: ['グレイッシュピンク', 'ソフトネイビー', 'シルバー'], tip: '上品なソフトカラーの重ね着で', keyItem: 'グレイッシュニット' },
      hot: { outfit: 'スモーキーピンクのキャミワンピース×シルバーサンダル', colorCombo: ['スモーキーピンク', 'シルバー', 'ライトグレー'], tip: '夏でも涼しげなくすみカラーで品よく', keyItem: 'スモーキーピンクワンピ' },
    },
    work: {
      sunny: { outfit: 'オフホワイトブラウス×ダスティピンクスカート', colorCombo: ['オフホワイト', 'ダスティピンク', 'シルバー'], tip: '柔らかい色合いで上品なオフィスコーデ', keyItem: 'ダスティピンクスカート' },
      cloudy: { outfit: 'ソフトネイビーのジャケット×ライトグレーパンツ', colorCombo: ['ソフトネイビー', 'ライトグレー', 'オフホワイト'], tip: 'クールで洗練されたオフィスルック', keyItem: 'ソフトネイビージャケット' },
      rainy: { outfit: 'グレイッシュブルーのコート×ライトグレーニット', colorCombo: ['グレイッシュブルー', 'ライトグレー', 'シルバー'], tip: '雨の日にも映えるクールカラー', keyItem: 'グレイッシュブルーコート' },
      cold: { outfit: 'モーブのタートルニット×ライトグレースカート', colorCombo: ['モーブ', 'ライトグレー', 'シルバー'], tip: '洗練された色合いで冬のオフィスに', keyItem: 'モーブタートル' },
      hot: { outfit: 'ダスティピンクのシアーブラウス×オフホワイトパンツ', colorCombo: ['ダスティピンク', 'オフホワイト', 'シルバー'], tip: '夏オフィスも清楚で上品に', keyItem: 'ダスティピンクブラウス' },
    },
    date: {
      sunny: { outfit: 'ラベンダーのワンピース×シルバーサンダル', colorCombo: ['ラベンダー', 'シルバー', 'オフホワイト'], tip: '夏らしさと上品さを兼ね備えたコーデ', keyItem: 'ラベンダーワンピース' },
      cloudy: { outfit: 'モーブのフレアスカート×ソフトローズニット', colorCombo: ['モーブ', 'ソフトローズ', 'シルバー'], tip: '柔らかく洗練された印象で', keyItem: 'モーブスカート' },
      rainy: { outfit: 'ダスティピンクのワンピース×シルバーバッグ', colorCombo: ['ダスティピンク', 'シルバー', 'ライトグレー'], tip: '雨の日もエレガントなデートスタイル', keyItem: 'ダスティピンクワンピ' },
      cold: { outfit: 'ソフトローズのコート×ライトグレーニット', colorCombo: ['ソフトローズ', 'ライトグレー', 'シルバー'], tip: '冬デートは上品なソフトカラーで', keyItem: 'ソフトローズコート' },
      hot: { outfit: 'スモーキーピンクのリネンワンピース×シルバーサンダル', colorCombo: ['スモーキーピンク', 'シルバー', 'オフホワイト'], tip: '夏デートは軽やかなくすみカラーで', keyItem: 'スモーキーピンクワンピ' },
    },
    formal: {
      sunny: { outfit: 'ラベンダーのフォーマルドレス×シルバーアクセ', colorCombo: ['ラベンダー', 'シルバー', 'オフホワイト'], tip: 'フォーマルでもサマーらしい上品さを', keyItem: 'ラベンダードレス' },
      cloudy: { outfit: 'ダスティピンクのセレモニースーツ×シルバーアクセ', colorCombo: ['ダスティピンク', 'シルバー', 'オフホワイト'], tip: 'くすみカラーで品のあるフォーマルに', keyItem: 'ダスティピンクスーツ' },
      rainy: { outfit: 'ライトグレーのフォーマルワンピース×シルバー', colorCombo: ['ライトグレー', 'シルバー', 'オフホワイト'], tip: '控えめながら洗練されたフォーマルに', keyItem: 'グレーフォーマル' },
      cold: { outfit: 'モーブのフォーマルコート×シルバーアクセ', colorCombo: ['モーブ', 'シルバー', 'ライトグレー'], tip: '冬のフォーマルは上品な濃さを活かして', keyItem: 'モーブコート' },
      hot: { outfit: 'ソフトローズのドレス×シルバーサンダル', colorCombo: ['ソフトローズ', 'シルバー', 'オフホワイト'], tip: '夏フォーマルはさわやかなくすみ系で', keyItem: 'ソフトローズドレス' },
    },
    outdoor: {
      sunny: { outfit: 'オフホワイトのリネントップス×ライトグレーパンツ', colorCombo: ['オフホワイト', 'ライトグレー', 'シルバー'], tip: '自然の中でも品よくまとめて', keyItem: 'リネントップス' },
      cloudy: { outfit: 'ダスティピンクのパーカー×グレーデニム', colorCombo: ['ダスティピンク', 'グレー', 'シルバー'], tip: 'くすみカラーで自然に馴染む', keyItem: 'ダスティパーカー' },
      rainy: { outfit: 'ラベンダーのアウター×ライトグレーレギンス', colorCombo: ['ラベンダー', 'ライトグレー', 'シルバー'], tip: '雨の日も柔らかな色で', keyItem: 'ラベンダーアウター' },
      cold: { outfit: 'グレイッシュブルーのダウン×オフホワイトパンツ', colorCombo: ['グレイッシュブルー', 'オフホワイト', 'シルバー'], tip: 'クールカラーで冬のアウトドアに', keyItem: 'グレイッシュダウン' },
      hot: { outfit: 'スモーキーピンクのキャップ×オフホワイトTシャツ', colorCombo: ['スモーキーピンク', 'オフホワイト', 'シルバー'], tip: 'くすみカラーで涼しげなアウトドアに', keyItem: 'スモーキーキャップ' },
    },
  },
  autumn: {
    casual: {
      sunny: { outfit: 'テラコッタのニット×ブラウンデニム', colorCombo: ['テラコッタ', 'ブラウン', 'キャメル'], tip: 'アースカラーでこなれ感抜群のコーデに', keyItem: 'テラコッタニット' },
      cloudy: { outfit: 'マスタードのカーディガン×ダークブラウンパンツ', colorCombo: ['マスタード', 'ダークブラウン', 'キャメル'], tip: '秋らしい深みのある配色で', keyItem: 'マスタードカーデ' },
      rainy: { outfit: 'バーガンディのレインコート×カーキパンツ', colorCombo: ['バーガンディ', 'カーキ', 'ブラウン'], tip: '雨の日もリッチなアースカラーで', keyItem: 'バーガンディレインコート' },
      cold: { outfit: 'オリーブのオーバーサイズニット×ブラウンパンツ', colorCombo: ['オリーブ', 'ブラウン', 'キャメル'], tip: 'ボリューミーなニットで温かく秋らしく', keyItem: 'オリーブニット' },
      hot: { outfit: 'キャメルのリネンシャツ×ダークブラウンショートパンツ', colorCombo: ['キャメル', 'ダークブラウン', 'テラコッタ'], tip: '暑い日でもアースカラーで季節感を', keyItem: 'キャメルリネン' },
    },
    work: {
      sunny: { outfit: 'キャメルのジャケット×ブラウンパンツ', colorCombo: ['キャメル', 'ブラウン', 'アイボリー'], tip: '秋らしい深みのあるオフィスコーデ', keyItem: 'キャメルジャケット' },
      cloudy: { outfit: 'バーガンディのブラウス×ダークブラウンスカート', colorCombo: ['バーガンディ', 'ダークブラウン', 'キャメル'], tip: '落ち着いた色合いで仕事もできる女に', keyItem: 'バーガンディブラウス' },
      rainy: { outfit: 'オリーブのトレンチ×ブラウンニット', colorCombo: ['オリーブ', 'ブラウン', 'キャメル'], tip: 'アースカラートレンチで雨の日も映える', keyItem: 'オリーブトレンチ' },
      cold: { outfit: 'ブラウンのタートルニット×カーキスカート', colorCombo: ['ブラウン', 'カーキ', 'キャメル'], tip: '深みのある色合いで冬のオフィスに', keyItem: 'ブラウンタートル' },
      hot: { outfit: 'テラコッタのシアーブラウス×ブラウンパンツ', colorCombo: ['テラコッタ', 'ブラウン', 'キャメル'], tip: 'シアーで涼しくアースカラーで仕事モード', keyItem: 'テラコッタブラウス' },
    },
    date: {
      sunny: { outfit: 'テラコッタのワンピース×キャメルブーツ', colorCombo: ['テラコッタ', 'キャメル', 'ゴールド'], tip: '秋の日差しに映えるアースカラーで', keyItem: 'テラコッタワンピ' },
      cloudy: { outfit: 'バーガンディのスカート×キャメルニット', colorCombo: ['バーガンディ', 'キャメル', 'ゴールド'], tip: '深みカラーでこなれた大人デートに', keyItem: 'バーガンディスカート' },
      rainy: { outfit: 'ダークオレンジのワンピース×ブラウンバッグ', colorCombo: ['ダークオレンジ', 'ブラウン', 'キャメル'], tip: '雨の日もリッチなオータムカラーで', keyItem: 'ダークオレンジワンピ' },
      cold: { outfit: 'オリーブのコート×テラコッタタートルニット', colorCombo: ['オリーブ', 'テラコッタ', 'キャメル'], tip: '冬デートはアースカラーの重ね着で', keyItem: 'オリーブコート' },
      hot: { outfit: 'マスタードのワンピース×ゴールドサンダル', colorCombo: ['マスタード', 'ゴールド', 'ブラウン'], tip: '夏デートも秋カラーで個性を出して', keyItem: 'マスタードワンピ' },
    },
    formal: {
      sunny: { outfit: 'バーガンディのセレモニースーツ×ゴールドアクセ', colorCombo: ['バーガンディ', 'ゴールド', 'ブラウン'], tip: '深みのあるカラーでリッチなフォーマルに', keyItem: 'バーガンディスーツ' },
      cloudy: { outfit: 'ダークブラウンのフォーマルドレス×ゴールドアクセ', colorCombo: ['ダークブラウン', 'ゴールド', 'キャメル'], tip: '落ち着いた深みカラーで品格を', keyItem: 'ブラウンフォーマル' },
      rainy: { outfit: 'オリーブのフォーマルワンピース×ゴールドアクセ', colorCombo: ['オリーブ', 'ゴールド', 'ブラウン'], tip: '控えめだが存在感のある大人フォーマル', keyItem: 'オリーブフォーマル' },
      cold: { outfit: 'キャメルのフォーマルコート×ゴールドアクセ', colorCombo: ['キャメル', 'ゴールド', 'ブラウン'], tip: '冬フォーマルはリッチなキャメルで', keyItem: 'キャメルコート' },
      hot: { outfit: 'テラコッタのドレス×ゴールドサンダル', colorCombo: ['テラコッタ', 'ゴールド', 'キャメル'], tip: '夏フォーマルも深みカラーで大人感を', keyItem: 'テラコッタドレス' },
    },
    outdoor: {
      sunny: { outfit: 'カーキのジャケット×テラコッタTシャツ×ブラウンパンツ', colorCombo: ['カーキ', 'テラコッタ', 'ブラウン'], tip: '自然の中で溶け込むアースカラーで', keyItem: 'カーキジャケット' },
      cloudy: { outfit: 'オリーブパーカー×ダークブラウンデニム', colorCombo: ['オリーブ', 'ダークブラウン', 'キャメル'], tip: 'アウトドアにも馴染む深みカラー', keyItem: 'オリーブパーカー' },
      rainy: { outfit: 'バーガンディのレインポンチョ×カーキレギンス', colorCombo: ['バーガンディ', 'カーキ', 'ブラウン'], tip: '雨の日もリッチなアースカラーで', keyItem: 'バーガンディポンチョ' },
      cold: { outfit: 'キャメルのダウン×ダークブラウンパンツ', colorCombo: ['キャメル', 'ダークブラウン', 'テラコッタ'], tip: 'アースカラーダウンで冬の自然に映える', keyItem: 'キャメルダウン' },
      hot: { outfit: 'マスタードキャップ×カーキTシャツ×ベージュショートパンツ', colorCombo: ['マスタード', 'カーキ', 'ベージュ'], tip: 'アウトドアもアースカラーでスタイリッシュに', keyItem: 'マスタードキャップ' },
    },
  },
  winter: {
    casual: {
      sunny: { outfit: 'オールブラックコーデ×シルバーアクセ', colorCombo: ['ブラック', 'シルバー', 'ホワイト'], tip: 'モノクロで圧倒的な存在感を', keyItem: 'ブラックトップス' },
      cloudy: { outfit: 'ネイビーのTシャツ×ブラックデニム', colorCombo: ['ネイビー', 'ブラック', 'シルバー'], tip: 'ダークカラーのコントラストでシャープに', keyItem: 'ネイビーT' },
      rainy: { outfit: 'ブラックのレインコート×ホワイトパンツ', colorCombo: ['ブラック', 'ホワイト', 'シルバー'], tip: '雨の日もモノクロで格好よく', keyItem: 'ブラックレインコート' },
      cold: { outfit: 'ブラックタートルニット×ホワイトパンツ', colorCombo: ['ブラック', 'ホワイト', 'シルバー'], tip: 'クリーンなコントラストで冬を制す', keyItem: 'ブラックタートル' },
      hot: { outfit: 'ホワイトのノースリーブ×ブラックショートパンツ', colorCombo: ['ホワイト', 'ブラック', 'シルバー'], tip: 'モノクロのコントラストで夏も主役に', keyItem: 'ホワイトノースリーブ' },
    },
    work: {
      sunny: { outfit: 'ブラックのパワースーツ×シルバーアクセ', colorCombo: ['ブラック', 'シルバー', 'ホワイト'], tip: '圧倒的な存在感でオフィスを制す', keyItem: 'ブラックスーツ' },
      cloudy: { outfit: 'ネイビーのジャケット×ブラックパンツ', colorCombo: ['ネイビー', 'ブラック', 'シルバー'], tip: 'クールで洗練された知性派ルック', keyItem: 'ネイビージャケット' },
      rainy: { outfit: 'ブラックのトレンチ×ホワイトシャツ×グレーパンツ', colorCombo: ['ブラック', 'ホワイト', 'グレー'], tip: 'モノトーンで雨の日も格上げコーデ', keyItem: 'ブラックトレンチ' },
      cold: { outfit: 'チャコールグレーのタートル×ブラックスカート', colorCombo: ['チャコール', 'ブラック', 'シルバー'], tip: 'ダークトーンで冬オフィスのパワーコーデ', keyItem: 'チャコールタートル' },
      hot: { outfit: 'ホワイトのシャープなブラウス×ブラックパンツ', colorCombo: ['ホワイト', 'ブラック', 'シルバー'], tip: '夏もモノクロで涼しげに格好よく', keyItem: 'ホワイトブラウス' },
    },
    date: {
      sunny: { outfit: 'ビビッドレッドのワンピース×シルバーヒール', colorCombo: ['ビビッドレッド', 'シルバー', 'ブラック'], tip: '存在感抜群のレッドワンピで主役に', keyItem: 'ビビッドレッドワンピ' },
      cloudy: { outfit: 'ブラック×アイシーピンクのコントラストコーデ', colorCombo: ['ブラック', 'アイシーピンク', 'シルバー'], tip: 'クールとフェミニンの絶妙バランスで', keyItem: 'アイシーピンクトップス' },
      rainy: { outfit: 'ディープバーガンディのワンピース×シルバーバッグ', colorCombo: ['ディープバーガンディ', 'シルバー', 'ブラック'], tip: '雨でも深みある色でモードに', keyItem: 'バーガンディワンピ' },
      cold: { outfit: 'ブラックのコート×ロイヤルブルーニット', colorCombo: ['ブラック', 'ロイヤルブルー', 'シルバー'], tip: '冬デートはビビッドカラー×ブラックで', keyItem: 'ロイヤルブルーニット' },
      hot: { outfit: 'ホワイトのサンドレス×シルバーアクセ', colorCombo: ['ホワイト', 'シルバー', 'アイシーピンク'], tip: '夏デートは白の透明感で存在感を', keyItem: 'ホワイトサンドレス' },
    },
    formal: {
      sunny: { outfit: 'ブラックのフォーマルドレス×シルバーアクセ', colorCombo: ['ブラック', 'シルバー', 'ホワイト'], tip: '王道ブラックフォーマルで圧倒的な存在感', keyItem: 'ブラックドレス' },
      cloudy: { outfit: 'ネイビーのフォーマルスーツ×シルバーアクセ', colorCombo: ['ネイビー', 'シルバー', 'ホワイト'], tip: 'クールなネイビーで品格のあるフォーマルに', keyItem: 'ネイビースーツ' },
      rainy: { outfit: 'ディープバーガンディのフォーマルワンピース×シルバー', colorCombo: ['ディープバーガンディ', 'シルバー', 'ブラック'], tip: '深みのあるカラーでリッチなフォーマル', keyItem: 'バーガンディフォーマル' },
      cold: { outfit: 'ブラックのフォーマルコート×シルバーアクセ', colorCombo: ['ブラック', 'シルバー', 'ホワイト'], tip: '冬フォーマルはブラックで圧倒的な格を', keyItem: 'ブラックコート' },
      hot: { outfit: 'ホワイトのドレス×シルバーサンダル', colorCombo: ['ホワイト', 'シルバー', 'アイシーピンク'], tip: '夏フォーマルはホワイトの清潔感で', keyItem: 'ホワイトドレス' },
    },
    outdoor: {
      sunny: { outfit: 'ブラックのアウター×ホワイトTシャツ×ブラックパンツ', colorCombo: ['ブラック', 'ホワイト', 'シルバー'], tip: 'モノクロのコントラストで自然の中でも映える', keyItem: 'ブラックアウター' },
      cloudy: { outfit: 'ネイビーパーカー×ブラックデニム', colorCombo: ['ネイビー', 'ブラック', 'シルバー'], tip: 'ダークカラーでシャープなアウトドアに', keyItem: 'ネイビーパーカー' },
      rainy: { outfit: 'ブラックのレインポンチョ×ホワイトレギンス', colorCombo: ['ブラック', 'ホワイト', 'シルバー'], tip: '雨の日もモノクロで格好よく', keyItem: 'ブラックポンチョ' },
      cold: { outfit: 'ブラックのダウン×ロイヤルブルーニット', colorCombo: ['ブラック', 'ロイヤルブルー', 'シルバー'], tip: 'ビビッドカラーのポイントで存在感を', keyItem: 'ブラックダウン' },
      hot: { outfit: 'ホワイトキャップ×ネイビーTシャツ×ブラックショートパンツ', colorCombo: ['ホワイト', 'ネイビー', 'ブラック'], tip: 'マリンコントラストで夏のアウトドアに', keyItem: 'ホワイトキャップ' },
    },
  },
};

function determineSeason(input: DiagnosisInput): PersonalColorSeason {
  const { undertone, brightness, eyeColor, hairColor, faceImpression } = input;

  let springScore = 0;
  let summerScore = 0;
  let autumnScore = 0;
  let winterScore = 0;

  if (undertone === 'yellow') {
    springScore += 2;
    autumnScore += 2;
  } else if (undertone === 'blue') {
    summerScore += 2;
    winterScore += 2;
  }

  if (brightness === 'bright') {
    springScore += 2;
    summerScore += 1;
    winterScore += 1;
  } else if (brightness === 'dark') {
    autumnScore += 2;
    winterScore += 2;
  }

  const lightEyeWords = ['明るい', 'ゴールド', 'ハニー', 'ライト'];
  const softEyeWords = ['アッシュ', 'グレー', 'グレイッシュ', 'ソフト'];
  const darkEyeWords = ['ブラック', '黒', '濃い', 'ダーク'];

  if (lightEyeWords.some(w => eyeColor.includes(w))) springScore += 1;
  else if (softEyeWords.some(w => eyeColor.includes(w))) summerScore += 1;
  else if (darkEyeWords.some(w => eyeColor.includes(w))) { autumnScore += 1; winterScore += 1; }

  if (hairColor.includes('明るい') || hairColor.includes('ゴールド') || hairColor.includes('ライト')) springScore += 1;
  else if (hairColor.includes('アッシュ') || hairColor.includes('グレー')) summerScore += 1;
  else if (hairColor.includes('赤み') || (hairColor.includes('ブラウン') && !hairColor.includes('ダーク'))) autumnScore += 1;
  else if (hairColor.includes('ブラック') || hairColor.includes('黒') || hairColor.includes('ダーク')) winterScore += 1;

  if (faceImpression === 'soft') { springScore += 1; summerScore += 1; }
  else if (faceImpression === 'sharp') { autumnScore += 1; winterScore += 1; }

  const scores: Record<PersonalColorSeason, number> = { spring: springScore, summer: summerScore, autumn: autumnScore, winter: winterScore };
  return (Object.keys(scores) as PersonalColorSeason[]).reduce((a, b) => scores[a] >= scores[b] ? a : b);
}

function determineBodyType(input: DiagnosisInput): BodyType {
  if (input.bodyType && input.bodyType !== '') return input.bodyType as BodyType;
  return 'wave';
}

export function generateLocalDiagnosis(input: DiagnosisInput): DiagnosisResult {
  const season = determineSeason(input);
  const bodyType = determineBodyType(input);

  const seasonData = SEASON_DATA[season];
  const bodyData = BODY_TYPE_DATA[bodyType];

  let fashionStyles = [...seasonData.fashionStyles];

  const styleMap: Record<string, string> = {
    'ガーリー': 'フリルやリボンのガーリーアイテムをパーソナルカラーで選んで',
    'カジュアル': 'カジュアルコーデもパーソナルカラーに合った色味を意識して',
    'フェミニン': 'フェミニンなシルエットにパーソナルカラーのトップスを合わせて',
    'ストリート': 'ストリートアイテムもパーソナルカラーで選ぶと垢抜ける',
    'ヴィンテージ': 'ヴィンテージアイテムはパーソナルカラーに近い色味を選ぶのがコツ',
    'ミニマル': 'ミニマルスタイルはパーソナルカラーの定番色だけでワードローブを統一して',
  };

  if (input.style && styleMap[input.style]) {
    fashionStyles = [styleMap[input.style], ...fashionStyles.slice(0, 3)];
  }

  return {
    season,
    seasonLabel: seasonData.seasonLabel,
    bodyType,
    bodyTypeLabel: bodyData.label,
    type: seasonData.type,
    characteristics: seasonData.characteristics,
    makeupSuggestions: seasonData.makeupSuggestions,
    fashionColors: seasonData.fashionColors,
    fashionStyles: fashionStyles.slice(0, 4),
    bodyTypeSuggestions: {
      silhouettes: bodyData.silhouettes,
      fabrics: bodyData.fabrics,
      ngSilhouettes: bodyData.ngSilhouettes,
      ngFabrics: bodyData.ngFabrics,
    },
    ngItems: seasonData.ngItems,
    comment: seasonData.comment,
  };
}

interface BrandItem {
  brand: string;
  itemName: string;
  searchKeyword: string;
}

interface RecommendedItem {
  category: string;
  name: string;
  description: string;
  colors: string[];
  pinterestKeyword: string;
  zozoKeyword: string;
  brandExamples: BrandItem[];
}

const RECOMMENDED_ITEMS: Record<PersonalColorSeason, Record<BodyType, RecommendedItem[]>> = {
  spring: {
    straight: [
      { category: 'トップス', name: 'Vネックシルクブラウス', description: '縦ラインを強調しながらスプリングの艶感を活かす。ピーチやコーラルが特に◎', colors: ['ピーチ', 'コーラルピンク', 'アイボリー'], pinterestKeyword: 'スプリング ストレート Vネックブラウス コーデ', zozoKeyword: 'Vネック サテンブラウス コーラルピンク 長袖', brandExamples: [{ brand: 'ZARA', itemName: 'サテン Vネックブラウス（ピーチ）', searchKeyword: 'ZARA サテンブラウス Vネック ピーチ' }, { brand: 'H&M', itemName: 'ルーズフィット サテンブラウス', searchKeyword: 'H&M サテンブラウス ルーズフィット コーラルピンク' }, { brand: 'ユニクロ', itemName: 'サテンVネックブラウス（長袖）', searchKeyword: 'ユニクロ サテンブラウス Vネック' }] },
      { category: 'ボトムス', name: 'ハイウエストストレートパンツ', description: 'すっきりIラインを作りながらスプリングのキャメルやベージュで温かみを', colors: ['キャメル', 'ベージュ', 'アイボリー'], pinterestKeyword: 'スプリング ストレート ハイウエストパンツ コーデ', zozoKeyword: 'ハイウエスト ストレートパンツ ベージュ センタープレス', brandExamples: [{ brand: 'ユニクロ', itemName: 'センタープレスストレートパンツ（ベージュ）', searchKeyword: 'ユニクロ センタープレス ストレートパンツ ベージュ' }, { brand: 'GU', itemName: 'ハイウエストストレートパンツ（キャメル）', searchKeyword: 'GU ハイウエスト ストレートパンツ キャメル' }, { brand: 'IENA', itemName: 'ウールライクセンタープレスパンツ', searchKeyword: 'IENA センタープレス パンツ ベージュ' }] },
      { category: 'アウター', name: 'テーラードジャケット', description: 'ストレートタイプに似合う王道シルエット。明るいキャメルやコーラルが映える', colors: ['キャメル', 'コーラルピンク', 'アイボリー'], pinterestKeyword: 'スプリング ストレート テーラードジャケット コーデ', zozoKeyword: 'テーラードジャケット キャメル 春 レディース', brandExamples: [{ brand: 'ZARA', itemName: 'ダブルブレストテーラードジャケット（キャメル）', searchKeyword: 'ZARA テーラードジャケット キャメル ダブル' }, { brand: 'ユニクロ', itemName: '感動ジャケット（ライトベージュ）', searchKeyword: 'ユニクロ 感動ジャケット ベージュ' }, { brand: 'UNITED ARROWS', itemName: 'リネン混テーラードジャケット', searchKeyword: 'UNITED ARROWS テーラードジャケット リネン キャメル' }] },
      { category: 'ワンピース', name: 'タイトIラインワンピース', description: '光沢素材でスプリングの華やかさを強調。コーラル・ピーチが肌を活かす', colors: ['コーラル', 'ピーチ', 'アイボリー'], pinterestKeyword: 'スプリング ストレート タイトワンピース コーデ', zozoKeyword: 'タイトワンピース ひざ丈 コーラルオレンジ 光沢', brandExamples: [{ brand: 'MANGO', itemName: 'サテンミディワンピース（テラコッタ）', searchKeyword: 'MANGO サテン ミディワンピース コーラル' }, { brand: 'PROPORTION BODY DRESSING', itemName: 'サテンタイトワンピース', searchKeyword: 'PROPORTION BODY DRESSING サテン タイトワンピース ピーチ' }, { brand: 'ZARA', itemName: 'サテンフィット&フレアドレス', searchKeyword: 'ZARA サテン フィットアンドフレア コーラル ワンピース' }] },
    ],
    wave: [
      { category: 'トップス', name: 'フリル袖ブラウス', description: 'ウェーブタイプの曲線を活かす繊細なフリルをコーラル・ピーチで', colors: ['コーラルピンク', 'ピーチ', 'アイボリー'], pinterestKeyword: 'スプリング ウェーブ フリルブラウス コーデ', zozoKeyword: 'フリルスリーブ ブラウス シフォン ピーチピンク', brandExamples: [{ brand: 'axes femme', itemName: 'フリルスリーブシフォンブラウス（ピンク）', searchKeyword: 'axes femme フリルスリーブ ブラウス ピンク' }, { brand: 'snidel', itemName: 'オーガンジーフリルブラウス', searchKeyword: 'snidel フリル ブラウス オーガンジー ピーチ' }, { brand: 'FRAY I.D', itemName: 'スリーブフリルブラウス（コーラル）', searchKeyword: 'FRAY I.D フリル ブラウス コーラルピンク' }] },
      { category: 'スカート', name: 'フローラル柄フレアスカート', description: '小花柄でスプリング×ウェーブの可愛らしさを最大限に表現', colors: ['コーラル', 'ピーチ', 'イエロー'], pinterestKeyword: 'スプリング ウェーブ フローラル フレアスカート コーデ', zozoKeyword: '花柄 フレアスカート ミモレ丈 オレンジ系', brandExamples: [{ brand: 'MERCURYDUO', itemName: '花柄ミモレフレアスカート', searchKeyword: 'MERCURYDUO 花柄 フレアスカート ミモレ' }, { brand: 'TOCCA', itemName: 'フローラルプリントスカート', searchKeyword: 'TOCCA フローラル スカート コーラル' }, { brand: 'ZARA', itemName: 'フラワープリントサテンスカート', searchKeyword: 'ZARA フラワー サテン スカート ピーチ' }] },
      { category: 'ワンピース', name: 'ウエストマークシフォンワンピース', description: 'くびれを強調しながらスプリングの明るさをシフォン素材で表現', colors: ['ピーチ', 'コーラルピンク', 'ライトオレンジ'], pinterestKeyword: 'スプリング ウェーブ シフォンワンピース コーデ', zozoKeyword: 'ウエストリボン シフォンワンピース ひざ下丈 ピンクオレンジ', brandExamples: [{ brand: 'Ank Rouge', itemName: 'リボンウエストシフォンワンピース', searchKeyword: 'Ank Rouge リボン シフォン ワンピース ピーチ' }, { brand: 'GRACE CONTINENTAL', itemName: 'シフォンウエストマークワンピース', searchKeyword: 'GRACE CONTINENTAL シフォン ウエストマーク コーラルピンク' }, { brand: 'MANGO', itemName: 'チャイニーズカラーシフォンドレス', searchKeyword: 'MANGO シフォン ワンピース ライトオレンジ' }] },
      { category: 'アクセサリー', name: 'ゴールドフープピアス', description: 'スプリングに合うゴールドで小顔効果とフェミニンさを両立', colors: ['ゴールド'], pinterestKeyword: 'スプリング ウェーブ ゴールドピアス コーデ', zozoKeyword: 'ゴールド フープピアス 大きめ サークル', brandExamples: [{ brand: 'agete', itemName: 'K10ゴールドフープピアス', searchKeyword: 'agete ゴールド フープピアス K10' }, { brand: 'ZARA', itemName: '大きめゴールドサークルピアス', searchKeyword: 'ZARA ゴールド サークル フープピアス 大きめ' }, { brand: 'canal４℃', itemName: 'スモールゴールドフープピアス', searchKeyword: 'canal4℃ ゴールド フープピアス' }] },
    ],
    natural: [
      { category: 'トップス', name: 'オーバーサイズリネンシャツ', description: 'ナチュラルタイプに最適な素材感×スプリングのキャメル・ベージュが馴染む', colors: ['キャメル', 'アイボリー', 'ミントグリーン'], pinterestKeyword: 'スプリング ナチュラル リネンシャツ コーデ', zozoKeyword: 'オーバーサイズ リネンシャツ ベージュ 羽織り レディース', brandExamples: [{ brand: 'ユニクロ', itemName: 'プレミアムリネンオーバーサイズシャツ（ナチュラル）', searchKeyword: 'ユニクロ プレミアムリネン オーバーサイズシャツ ベージュ' }, { brand: 'BEAMS BOY', itemName: 'ビッグシルエットリネンシャツ', searchKeyword: 'BEAMS BOY リネン ビッグシャツ アイボリー' }, { brand: 'Spick & Span', itemName: 'リネンコットンビッグシャツ', searchKeyword: 'Spick&Span リネン コットン ビッグシャツ キャメル' }] },
      { category: 'ボトムス', name: 'ワイドリネンパンツ', description: 'ゆったりシルエットでナチュラルらしさ×スプリングカラーで明るく', colors: ['ベージュ', 'アイボリー', 'キャメル'], pinterestKeyword: 'スプリング ナチュラル ワイドパンツ コーデ', zozoKeyword: 'リネン ワイドパンツ ベージュ ゆったり イージーパンツ', brandExamples: [{ brand: 'ユニクロ', itemName: 'リネンコットンワイドパンツ（ベージュ）', searchKeyword: 'ユニクロ リネン ワイドパンツ ベージュ' }, { brand: 'earth music&ecology', itemName: 'リネンライクワイドパンツ', searchKeyword: 'earth music&ecology リネン ワイドパンツ アイボリー' }, { brand: 'ROPE\' PICNIC', itemName: 'リネンイージーワイドパンツ', searchKeyword: 'ROPE PICNIC リネン イージー ワイドパンツ キャメル' }] },
      { category: 'ワンピース', name: 'ロングリネンワンピース', description: 'Iラインロング丈でナチュラルボディを活かしながら、スプリングの温かみを', colors: ['アイボリー', 'ピーチ', 'ミントグリーン'], pinterestKeyword: 'スプリング ナチュラル ロングワンピース コーデ', zozoKeyword: 'リネン ロングワンピース マキシ丈 ナチュラル アイボリー', brandExamples: [{ brand: 'MUJI（無印良品）', itemName: 'フレンチリネンVネックロングワンピース（生成り）', searchKeyword: '無印良品 リネン ロングワンピース 生成り' }, { brand: 'Chaos', itemName: 'リネンマキシワンピース', searchKeyword: 'Chaos リネン マキシ ワンピース アイボリー' }, { brand: 'SLOBE IENA', itemName: 'リネン混ロングワンピース', searchKeyword: 'SLOBE IENA リネン ロングワンピース ナチュラル' }] },
      { category: 'アウター', name: 'コットンデニムジャケット', description: 'デニム素材のナチュラル感×スプリングのライトカラーで爽やかに', colors: ['ライトブルー', 'アイボリー', 'キャメル'], pinterestKeyword: 'スプリング ナチュラル デニムジャケット コーデ', zozoKeyword: 'デニムジャケット ライトブルー ブリーチ レディース', brandExamples: [{ brand: 'LEVI\'S', itemName: 'トラッカージャケット（ライトウォッシュ）', searchKeyword: "LEVI'S トラッカー ジャケット ライトウォッシュ" }, { brand: 'ユニクロ', itemName: 'デニムジャケット（ライトブルー）', searchKeyword: 'ユニクロ デニムジャケット ライトブルー レディース' }, { brand: 'JOURNAL STANDARD', itemName: 'ブリーチデニムジャケット', searchKeyword: 'JOURNAL STANDARD ブリーチ デニム ジャケット' }] },
    ],
  },
  summer: {
    straight: [
      { category: 'トップス', name: 'タック入りサテンブラウス', description: '光沢感でストレートタイプの質感を活かしながら、サマーのくすみピンクで上品に', colors: ['ダスティピンク', 'モーブ', 'オフホワイト'], pinterestKeyword: 'サマー ストレート サテンブラウス コーデ', zozoKeyword: 'サテンブラウス タック 長袖 くすみピンク 光沢', brandExamples: [{ brand: 'MANGO', itemName: 'サテンタックブラウス（ダスティピンク）', searchKeyword: 'MANGO サテン タックブラウス ピンク' }, { brand: 'ZARA', itemName: 'シルクタッチシャツ（スモーキーピンク）', searchKeyword: 'ZARA シルクタッチ シャツ スモーキーピンク' }, { brand: 'Theory', itemName: 'シルクサテンタックブラウス', searchKeyword: 'Theory シルクサテン タックブラウス モーブ' }] },
      { category: 'ボトムス', name: 'ストレートスラックス', description: '縦ラインを強調するすっきりシルエット×サマーのソフトネイビー・グレーが◎', colors: ['ソフトネイビー', 'ライトグレー', 'モーブ'], pinterestKeyword: 'サマー ストレート スラックス コーデ', zozoKeyword: 'センタープレス ストレートスラックス グレー 美脚', brandExamples: [{ brand: 'ユニクロ', itemName: 'センタープレスパンツ（ライトグレー）', searchKeyword: 'ユニクロ センタープレス パンツ ライトグレー' }, { brand: 'UNITED ARROWS', itemName: 'ウールライクストレートスラックス', searchKeyword: 'UNITED ARROWS ウールライク ストレート スラックス グレー' }, { brand: 'PLST', itemName: 'ストレッチスラックスパンツ（ネイビー）', searchKeyword: 'PLST ストレッチ スラックス ネイビー レディース' }] },
      { category: 'アウター', name: 'テーラードジャケット（くすみカラー）', description: 'ストレートに合うクリーンシルエット×サマーカラーで知的エレガントに', colors: ['グレイッシュブルー', 'ライトグレー', 'ダスティピンク'], pinterestKeyword: 'サマー ストレート テーラードジャケット コーデ', zozoKeyword: 'テーラードジャケット スモーキーブルー グレー レディース 春夏', brandExamples: [{ brand: 'ZARA', itemName: 'シングルテーラードジャケット（グレー）', searchKeyword: 'ZARA シングル テーラード ジャケット グレー' }, { brand: 'COS', itemName: 'リラックステーラードジャケット', searchKeyword: 'COS テーラード ジャケット グレイッシュブルー' }, { brand: 'ROPE\' PICNIC', itemName: 'リネンライクジャケット（くすみブルー）', searchKeyword: 'ROPE PICNIC リネンライク ジャケット くすみブルー' }] },
      { category: 'ワンピース', name: 'IラインワンピースA（マット素材）', description: 'ストレートのIライン×サマーのくすみ系ワントーンで洗練された印象に', colors: ['モーブ', 'グレイッシュブルー', 'ライトグレー'], pinterestKeyword: 'サマー ストレート タイトワンピース コーデ', zozoKeyword: 'Iラインワンピース ひざ丈 モーブ くすみカラー 袖あり', brandExamples: [{ brand: 'PROPORTION BODY DRESSING', itemName: 'ストレッチIラインワンピース（モーブ）', searchKeyword: 'PROPORTION BODY DRESSING Iライン ワンピース モーブ' }, { brand: 'DRWCYS', itemName: 'タックシャツワンピース（グレイッシュ）', searchKeyword: 'DRWCYS シャツ ワンピース グレー くすみカラー' }, { brand: 'MANGO', itemName: 'ニットミディドレス（ライトグレー）', searchKeyword: 'MANGO ニット ミディ ドレス ライトグレー' }] },
    ],
    wave: [
      { category: 'トップス', name: 'レース袖ブラウス', description: '繊細なレース素材でウェーブの女性らしさ×サマーの上品さを表現', colors: ['オフホワイト', 'ダスティピンク', 'ラベンダー'], pinterestKeyword: 'サマー ウェーブ レースブラウス コーデ', zozoKeyword: 'レース袖 ブラウス シースルー ダスティピンク 透け感', brandExamples: [{ brand: 'TOCCA', itemName: 'レースブラウス（オフホワイト）', searchKeyword: 'TOCCA レース ブラウス オフホワイト 袖' }, { brand: 'LAISSE PASSE', itemName: 'フレンチスリーブレースブラウス', searchKeyword: 'LAISSE PASSE レース ブラウス フレンチスリーブ ピンク' }, { brand: 'MERCURYDUO', itemName: '袖レースシアーブラウス（ラベンダー）', searchKeyword: 'MERCURYDUO レース シアー ブラウス ラベンダー' }] },
      { category: 'スカート', name: 'チュールフレアスカート', description: 'ウェーブの曲線美×チュール素材のふわふわ感をサマーカラーで', colors: ['ラベンダー', 'ダスティピンク', 'モーブ'], pinterestKeyword: 'サマー ウェーブ チュールスカート コーデ', zozoKeyword: 'チュール フレアスカート ふわふわ ラベンダー ミモレ', brandExamples: [{ brand: 'SNIDEL', itemName: 'チュールレイヤードスカート（ラベンダー）', searchKeyword: 'SNIDEL チュール スカート ラベンダー レイヤード' }, { brand: 'CELFORD', itemName: 'チュールフレアスカート（ダスティピンク）', searchKeyword: 'CELFORD チュール フレアスカート ピンク' }, { brand: 'Ank Rouge', itemName: 'チュールミモレスカート（モーブ）', searchKeyword: 'Ank Rouge チュール ミモレ スカート モーブ' }] },
      { category: 'ワンピース', name: 'ドット柄ウエストマークワンピース', description: '小ドット柄でサマー×ウェーブの繊細さを表現。くびれを活かして', colors: ['ダスティピンク', 'ラベンダー', 'オフホワイト'], pinterestKeyword: 'サマー ウェーブ ドット柄ワンピース コーデ', zozoKeyword: '水玉 ドット ウエストマーク ワンピース ピンク フレア', brandExamples: [{ brand: 'LAISSE PASSE', itemName: 'ドット柄ウエストリボンワンピース', searchKeyword: 'LAISSE PASSE ドット ウエストリボン ワンピース ピンク' }, { brand: 'TOCCA', itemName: 'ポルカドットワンピース（ラベンダー）', searchKeyword: 'TOCCA ドット ワンピース ラベンダー' }, { brand: 'GRACE CONTINENTAL', itemName: 'ドットプリントフレアワンピース', searchKeyword: 'GRACE CONTINENTAL ドット フレア ワンピース ダスティピンク' }] },
      { category: 'アクセサリー', name: 'シルバーパールネックレス', description: 'サマーに似合うシルバー×パールでウェーブの上品さを格上げ', colors: ['シルバー'], pinterestKeyword: 'サマー ウェーブ パールネックレス コーデ', zozoKeyword: 'パールネックレス シルバー 淡水パール ロングネックレス', brandExamples: [{ brand: 'MIKIMOTO', itemName: 'シルバーパールネックレス', searchKeyword: 'MIKIMOTO シルバー パール ネックレス' }, { brand: 'GIVENCHY', itemName: 'パールチェーンネックレス', searchKeyword: 'GIVENCHY パール チェーン ネックレス シルバー' }, { brand: 'canal４℃', itemName: 'コットンパールネックレス（シルバー）', searchKeyword: 'canal4℃ コットン パール ネックレス シルバー' }] },
    ],
    natural: [
      { category: 'トップス', name: 'リネンオーバーシャツ（くすみ系）', description: 'ナチュラルのリネン素材×サマーのグレイッシュトーンでこなれ感', colors: ['グレイッシュブルー', 'ダスティピンク', 'オフホワイト'], pinterestKeyword: 'サマー ナチュラル リネンシャツ コーデ', zozoKeyword: 'リネンシャツ オーバーサイズ くすみブルー グレイッシュ 羽織り', brandExamples: [{ brand: 'ユニクロ', itemName: 'プレミアムリネンシャツ（スモーキーブルー）', searchKeyword: 'ユニクロ プレミアムリネン シャツ グレイッシュブルー' }, { brand: 'BEAMS BOY', itemName: 'リネンオーバーシャツ（くすみブルー）', searchKeyword: 'BEAMS BOY リネン オーバーシャツ くすみブルー' }, { brand: 'MUJI（無印良品）', itemName: 'フレンチリネンビッグシャツ（グレー）', searchKeyword: '無印良品 リネン ビッグシャツ グレー' }] },
      { category: 'ボトムス', name: 'ゆったりコットンワイドパンツ', description: 'ナチュラルらしいゆとり×サマーのソフトカラーで洗練されたゆるっとコーデ', colors: ['ライトグレー', 'ソフトネイビー', 'オフホワイト'], pinterestKeyword: 'サマー ナチュラル ワイドパンツ コーデ', zozoKeyword: 'コットン ワイドパンツ ライトグレー イージーパンツ ゆったり', brandExamples: [{ brand: 'ユニクロ', itemName: 'コットンリラックスワイドパンツ（ライトグレー）', searchKeyword: 'ユニクロ コットン リラックス ワイドパンツ ライトグレー' }, { brand: 'IENA', itemName: 'ライトコットンワイドイージーパンツ', searchKeyword: 'IENA コットン ワイド イージーパンツ グレー' }, { brand: 'COS', itemName: 'ワイドレッグコットンパンツ（ソフトネイビー）', searchKeyword: 'COS コットン ワイドレッグ パンツ ネイビー' }] },
      { category: 'ワンピース', name: 'ロングAラインワンピース', description: 'ゆったりAラインでナチュラルの骨感を自然にカバー×サマーカラーで上品に', colors: ['モーブ', 'ダスティピンク', 'ライトグレー'], pinterestKeyword: 'サマー ナチュラル ロングワンピース コーデ', zozoKeyword: 'Aラインワンピース マキシ丈 くすみカラー モーブ ゆったり', brandExamples: [{ brand: 'TODAYFUL', itemName: 'リネンタイプライターAラインワンピース', searchKeyword: 'TODAYFUL リネン Aライン ワンピース モーブ' }, { brand: 'Chaos', itemName: 'マキシAラインワンピース（ダスティピンク）', searchKeyword: 'Chaos マキシ Aライン ワンピース ピンク' }, { brand: 'MUJI（無印良品）', itemName: 'フレンチリネンAラインワンピース（グレー）', searchKeyword: '無印良品 リネン Aライン ワンピース グレー' }] },
      { category: 'アウター', name: 'ロングカーディガン', description: 'ナチュラルのレイヤードスタイルに最適。サマーのくすみカラーで上品に', colors: ['ラベンダー', 'ライトグレー', 'グレイッシュブルー'], pinterestKeyword: 'サマー ナチュラル ロングカーディガン コーデ', zozoKeyword: 'ロング丈 カーディガン ニット ラベンダー 薄手 春夏', brandExamples: [{ brand: 'ユニクロ', itemName: 'コットンフルオープンカーディガン（ラベンダー）', searchKeyword: 'ユニクロ カーディガン ロング ラベンダー コットン' }, { brand: 'MANGO', itemName: 'ロングオープンカーディガン（ライトグレー）', searchKeyword: 'MANGO ロング カーディガン ライトグレー' }, { brand: 'IENA', itemName: 'ウールライクロングカーディガン', searchKeyword: 'IENA ロング カーディガン グレイッシュブルー' }] },
    ],
  },
  autumn: {
    straight: [
      { category: 'トップス', name: 'シルクタートルネック', description: '光沢素材でストレートの上質感×オータムのブラウン・テラコッタが映える', colors: ['テラコッタ', 'バーガンディ', 'キャメル'], pinterestKeyword: 'オータム ストレート タートルネック コーデ', zozoKeyword: 'タートルネック ニット テラコッタ ブラウン系 秋冬', brandExamples: [{ brand: 'ユニクロ', itemName: 'エクストラファインメリノタートルネック（テラコッタ）', searchKeyword: 'ユニクロ エクストラファインメリノ タートルネック テラコッタ' }, { brand: 'MANGO', itemName: 'リブタートルネックニット（バーガンディ）', searchKeyword: 'MANGO リブ タートルネック バーガンディ' }, { brand: 'Theory', itemName: 'リブタートルプルオーバー（キャメル）', searchKeyword: 'Theory タートルネック ニット キャメル' }] },
      { category: 'ボトムス', name: 'ウールストレートパンツ', description: 'しっかり素材のストレートシルエット×オータムのアースカラーでこなれ感', colors: ['ブラウン', 'カーキ', 'バーガンディ'], pinterestKeyword: 'オータム ストレート ウールパンツ コーデ', zozoKeyword: 'ウール ストレートパンツ ブラウン センタープレス 秋冬', brandExamples: [{ brand: 'ユニクロ', itemName: 'ウールライクパンツ（ブラウン）', searchKeyword: 'ユニクロ ウールライク センタープレス パンツ ブラウン' }, { brand: 'PLST', itemName: 'ウールブレンドストレートパンツ（カーキ）', searchKeyword: 'PLST ウール ストレート パンツ カーキ' }, { brand: 'UNITED ARROWS', itemName: 'ウールセンタープレスパンツ（バーガンディ）', searchKeyword: 'UNITED ARROWS ウール センタープレス パンツ バーガンディ' }] },
      { category: 'アウター', name: 'ウールテーラードジャケット', description: 'ストレートに似合うシャープなジャケット×オータムのキャメル・ブラウンで大人感', colors: ['キャメル', 'ブラウン', 'バーガンディ'], pinterestKeyword: 'オータム ストレート テーラードジャケット コーデ', zozoKeyword: 'ウール テーラードジャケット キャメル ブラウン 秋冬 レディース', brandExamples: [{ brand: 'ZARA', itemName: 'ウールブレンドテーラードジャケット（キャメル）', searchKeyword: 'ZARA ウール テーラードジャケット キャメル 秋冬' }, { brand: 'UNITED ARROWS', itemName: 'ウールテーラードジャケット（ブラウン）', searchKeyword: 'UNITED ARROWS ウール テーラードジャケット ブラウン' }, { brand: 'IENA', itemName: 'ウールジャケット（バーガンディ）', searchKeyword: 'IENA ウール ジャケット バーガンディ 秋冬' }] },
      { category: 'ワンピース', name: 'ニットタイトワンピース', description: 'ウール素材のIラインがストレートに似合う×オータムカラーで深みを', colors: ['バーガンディ', 'テラコッタ', 'ブラウン'], pinterestKeyword: 'オータム ストレート ニットワンピース コーデ', zozoKeyword: 'ニット タイトワンピース バーガンディ Iライン 秋冬', brandExamples: [{ brand: 'MANGO', itemName: 'リブニットミディドレス（バーガンディ）', searchKeyword: 'MANGO リブニット ミディドレス バーガンディ' }, { brand: 'ZARA', itemName: 'ニットタイトワンピース（テラコッタ）', searchKeyword: 'ZARA ニット タイトワンピース テラコッタ' }, { brand: 'LE CIEL BLEU', itemName: 'メリノウールタイトワンピース', searchKeyword: 'LE CIEL BLEU メリノ ウール ワンピース ブラウン' }] },
    ],
    wave: [
      { category: 'トップス', name: 'フリルネックブラウス', description: 'ウェーブの繊細さ×オータムのテラコッタ・バーガンディで大人フェミニンに', colors: ['テラコッタ', 'バーガンディ', 'マスタード'], pinterestKeyword: 'オータム ウェーブ フリルブラウス コーデ', zozoKeyword: 'フリルネック ブラウス テラコッタ 長袖 秋冬', brandExamples: [{ brand: 'FRAY I.D', itemName: 'フリルネックサテンブラウス（テラコッタ）', searchKeyword: 'FRAY I.D フリルネック ブラウス テラコッタ' }, { brand: 'GRACE CONTINENTAL', itemName: 'フリルネックブラウス（バーガンディ）', searchKeyword: 'GRACE CONTINENTAL フリルネック ブラウス バーガンディ' }, { brand: 'SNIDEL', itemName: 'フリルカラーブラウス（マスタード）', searchKeyword: 'SNIDEL フリル カラー ブラウス マスタード' }] },
      { category: 'スカート', name: 'ベロアフレアスカート', description: 'ふんわりフレア×ベロア素材でウェーブ×オータムの豊かな質感を表現', colors: ['バーガンディ', 'ブラウン', 'テラコッタ'], pinterestKeyword: 'オータム ウェーブ ベロアスカート コーデ', zozoKeyword: 'ベロア フレアスカート バーガンディ ミモレ丈 秋冬', brandExamples: [{ brand: 'CELFORD', itemName: 'ベロアフレアスカート（バーガンディ）', searchKeyword: 'CELFORD ベロア フレアスカート バーガンディ' }, { brand: 'Ank Rouge', itemName: 'ベルベットフレアスカート（ブラウン）', searchKeyword: 'Ank Rouge ベルベット フレアスカート ブラウン' }, { brand: 'MERCURYDUO', itemName: 'ベロアフレアミモレスカート（テラコッタ）', searchKeyword: 'MERCURYDUO ベロア フレア ミモレ テラコッタ' }] },
      { category: 'ワンピース', name: 'ギャザーウエストマークワンピース', description: 'ウエストマークのギャザーワンピ×オータムの深みカラーで大人可愛く', colors: ['テラコッタ', 'バーガンディ', 'マスタード'], pinterestKeyword: 'オータム ウェーブ ギャザーワンピース コーデ', zozoKeyword: 'ギャザーワンピース ウエストリボン テラコッタ 秋冬', brandExamples: [{ brand: 'TODAYFUL', itemName: 'ギャザーワンピース（テラコッタ）', searchKeyword: 'TODAYFUL ギャザー ワンピース テラコッタ' }, { brand: 'MANGO', itemName: 'スモックウエストドレス（バーガンディ）', searchKeyword: 'MANGO スモック ウエスト ドレス バーガンディ' }, { brand: 'snidel', itemName: 'ウエストリボンギャザーワンピース（マスタード）', searchKeyword: 'snidel ウエストリボン ギャザー ワンピース マスタード' }] },
      { category: 'アクセサリー', name: 'ゴールドバングル', description: 'オータムのゴールドアクセでウェーブの手首を華やかに飾る', colors: ['ゴールド'], pinterestKeyword: 'オータム ウェーブ ゴールドバングル コーデ', zozoKeyword: 'ゴールド バングル ブレスレット 幅広 アクセサリー', brandExamples: [{ brand: 'agete', itemName: 'K10ゴールドバングル（幅広）', searchKeyword: 'agete K10 ゴールド バングル 幅広' }, { brand: 'ZARA', itemName: 'ゴールドメタルバングル', searchKeyword: 'ZARA ゴールド メタル バングル' }, { brand: 'STAR JEWELRY', itemName: 'K10ゴールドバングル', searchKeyword: 'STAR JEWELRY K10 ゴールド バングル' }] },
    ],
    natural: [
      { category: 'トップス', name: 'デニムシャツ（ヴィンテージウォッシュ）', description: 'ナチュラルのデニム素材×オータムのくすんだカラーでこなれたヴィンテージ感', colors: ['カーキ', 'ブラウン', 'テラコッタ'], pinterestKeyword: 'オータム ナチュラル デニムシャツ コーデ', zozoKeyword: 'デニムシャツ オーバーサイズ ダメージ カーキ ブラウン', brandExamples: [{ brand: 'LEVI\'S', itemName: 'ウエスタンシャツ（ダークウォッシュ）', searchKeyword: "LEVI'S ウエスタン シャツ ダーク ブラウン" }, { brand: 'JOURNAL STANDARD', itemName: 'ヴィンテージウォッシュデニムシャツ（カーキ）', searchKeyword: 'JOURNAL STANDARD ヴィンテージ デニムシャツ カーキ' }, { brand: 'BEAMS BOY', itemName: 'オーバーデニムシャツ（ブラウンウォッシュ）', searchKeyword: 'BEAMS BOY オーバー デニムシャツ ブラウン' }] },
      { category: 'ボトムス', name: 'コーデュロイワイドパンツ', description: 'コーデュロイ素材のゆったりシルエット×オータムカラーで秋の最強コーデ', colors: ['テラコッタ', 'ブラウン', 'カーキ'], pinterestKeyword: 'オータム ナチュラル コーデュロイパンツ コーデ', zozoKeyword: 'コーデュロイ ワイドパンツ テラコッタ ブラウン 秋', brandExamples: [{ brand: 'GU', itemName: 'コーデュロイワイドパンツ（テラコッタ）', searchKeyword: 'GU コーデュロイ ワイドパンツ テラコッタ' }, { brand: 'BEAMS BOY', itemName: 'コーデュロイイージーパンツ（ブラウン）', searchKeyword: 'BEAMS BOY コーデュロイ イージーパンツ ブラウン' }, { brand: 'JOURNAL STANDARD', itemName: 'コーデュロイワイドパンツ（カーキ）', searchKeyword: 'JOURNAL STANDARD コーデュロイ ワイドパンツ カーキ' }] },
      { category: 'ワンピース', name: 'ロングニットワンピース', description: 'ゆったりシルエットのロング丈×オータムの深みカラーで存在感を', colors: ['バーガンディ', 'ブラウン', 'オリーブ'], pinterestKeyword: 'オータム ナチュラル ロングニットワンピース コーデ', zozoKeyword: 'ニット ロングワンピース マキシ丈 バーガンディ オリーブ 秋冬', brandExamples: [{ brand: 'MANGO', itemName: 'リブニットロングドレス（バーガンディ）', searchKeyword: 'MANGO リブニット ロング ドレス バーガンディ' }, { brand: 'ZARA', itemName: 'ニットマキシドレス（ブラウン）', searchKeyword: 'ZARA ニット マキシ ドレス ブラウン' }, { brand: 'Chaos', itemName: 'ウールロングニットワンピース（オリーブ）', searchKeyword: 'Chaos ウール ロング ニットワンピース オリーブ' }] },
      { category: 'アウター', name: 'レザーブルゾン', description: 'ナチュラルタイプのハードな素材感×オータムのブラウン・カーキで最強コーデ', colors: ['ブラウン', 'カーキ', 'ブラック'], pinterestKeyword: 'オータム ナチュラル レザーブルゾン コーデ', zozoKeyword: 'フェイクレザー ブルゾン ジャケット ブラウン レディース 秋冬', brandExamples: [{ brand: 'ZARA', itemName: 'フェイクレザーバイカージャケット（ブラウン）', searchKeyword: 'ZARA フェイクレザー バイカー ジャケット ブラウン' }, { brand: 'JOURNAL STANDARD', itemName: 'レザーブルゾン（カーキ）', searchKeyword: 'JOURNAL STANDARD レザー ブルゾン カーキ' }, { brand: 'IENA', itemName: 'ラムレザーブルゾン（ブラック）', searchKeyword: 'IENA ラムレザー ブルゾン ブラック' }] },
    ],
  },
  winter: {
    straight: [
      { category: 'トップス', name: 'モノクロストライプシャツ', description: '縦ストライプでストレートの縦ラインを強調×ウィンターのモノクロで決まる', colors: ['ブラック', 'ホワイト'], pinterestKeyword: 'ウィンター ストレート ストライプシャツ コーデ', zozoKeyword: 'ストライプシャツ モノクロ 縦縞 長袖 ブラックホワイト', brandExamples: [{ brand: 'ユニクロ', itemName: 'オックスフォードストライプシャツ（ブラック×ホワイト）', searchKeyword: 'ユニクロ オックスフォード ストライプシャツ ブラック' }, { brand: 'MANGO', itemName: 'ピンストライプシャツ（モノクロ）', searchKeyword: 'MANGO ピンストライプ シャツ ブラックホワイト' }, { brand: 'ZARA', itemName: 'クリスプストライプポプリンシャツ', searchKeyword: 'ZARA ストライプ ポプリン シャツ モノクロ' }] },
      { category: 'ボトムス', name: 'ハイウエストタイトスカート', description: 'タイトIラインがストレートに最適×ウィンターのブラック・ネイビーが引き締める', colors: ['ブラック', 'ネイビー', 'ディープバーガンディ'], pinterestKeyword: 'ウィンター ストレート タイトスカート コーデ', zozoKeyword: 'ハイウエスト タイトスカート ブラック ひざ丈 スリット', brandExamples: [{ brand: 'ユニクロ', itemName: 'ストレッチセミタイトスカート（ブラック）', searchKeyword: 'ユニクロ ストレッチ セミタイト スカート ブラック' }, { brand: 'PLST', itemName: 'ハイウエストタイトスカート（ネイビー）', searchKeyword: 'PLST ハイウエスト タイトスカート ネイビー' }, { brand: 'ZARA', itemName: 'ハイライズミディタイトスカート（ブラック）', searchKeyword: 'ZARA ハイライズ ミディ タイトスカート ブラック' }] },
      { category: 'アウター', name: 'シャープなテーラードコート', description: '直線的なシルエットのコート×ウィンターのブラック・ネイビーで圧倒的存在感', colors: ['ブラック', 'ネイビー', 'チャコール'], pinterestKeyword: 'ウィンター ストレート テーラードコート コーデ', zozoKeyword: 'チェスターコート テーラード ブラック ロング丈 ウール 冬', brandExamples: [{ brand: 'MANGO', itemName: 'ウールブレンドチェスターコート（ブラック）', searchKeyword: 'MANGO ウール チェスターコート ブラック' }, { brand: 'ZARA', itemName: 'テーラードコート（ネイビー）', searchKeyword: 'ZARA テーラード コート ネイビー 冬' }, { brand: 'UNITED ARROWS', itemName: 'ウールチェスターコート（チャコール）', searchKeyword: 'UNITED ARROWS ウール チェスターコート チャコール' }] },
      { category: 'ワンピース', name: 'ブラックIラインドレス', description: 'ストレートのシルエット×ウィンターのブラックで最強の存在感を放つ', colors: ['ブラック', 'ネイビー', 'ディープバーガンディ'], pinterestKeyword: 'ウィンター ストレート ブラックワンピース コーデ', zozoKeyword: 'ブラック タイトワンピース ひざ丈 Iライン 長袖 シンプル', brandExamples: [{ brand: 'MANGO', itemName: 'タイトブラックワンピース（ミディ丈）', searchKeyword: 'MANGO タイト ブラック ワンピース ミディ' }, { brand: 'ZARA', itemName: 'ジャージータイトミディドレス（ブラック）', searchKeyword: 'ZARA ジャージー タイト ミディドレス ブラック' }, { brand: 'COS', itemName: 'ニットペンシルドレス（ブラック）', searchKeyword: 'COS ニット ペンシル ドレス ブラック' }] },
    ],
    wave: [
      { category: 'トップス', name: 'レースインナー', description: '繊細なレース素材でウェーブの女性らしさ×ウィンターのモノクロで凛と', colors: ['ホワイト', 'ブラック', 'アイシーピンク'], pinterestKeyword: 'ウィンター ウェーブ レーストップス コーデ', zozoKeyword: 'レーストップス キャミソール シースルー ホワイト フェミニン', brandExamples: [{ brand: 'TOCCA', itemName: 'レースキャミソール（ホワイト）', searchKeyword: 'TOCCA レース キャミソール ホワイト' }, { brand: 'LAISSE PASSE', itemName: 'スカラップレーストップス（ブラック）', searchKeyword: 'LAISSE PASSE スカラップ レース トップス ブラック' }, { brand: 'axes femme', itemName: 'シースルーレースインナー（アイシーピンク）', searchKeyword: 'axes femme シースルー レース インナー ピンク' }] },
      { category: 'スカート', name: 'プリーツミニスカート', description: 'プリーツの揺れがウェーブに似合う×ウィンターのブラック・ネイビーで格好よく', colors: ['ブラック', 'ネイビー', 'ディープバーガンディ'], pinterestKeyword: 'ウィンター ウェーブ プリーツスカート コーデ', zozoKeyword: 'プリーツスカート ミニ ブラック ミディ 細プリーツ', brandExamples: [{ brand: 'ZARA', itemName: 'プリーツミニスカート（ブラック）', searchKeyword: 'ZARA プリーツ ミニスカート ブラック' }, { brand: 'IENA', itemName: 'プリーツスカート（ネイビー）', searchKeyword: 'IENA プリーツ スカート ネイビー' }, { brand: 'snidel', itemName: 'ティアードプリーツスカート（バーガンディ）', searchKeyword: 'snidel ティアード プリーツ スカート バーガンディ' }] },
      { category: 'ワンピース', name: 'フリル×シャープカラーワンピース', description: 'ウェーブのフリルをウィンターのビビッドカラーで引き締めたモードコーデ', colors: ['ブラック', 'ビビッドレッド', 'ロイヤルブルー'], pinterestKeyword: 'ウィンター ウェーブ フリルワンピース コーデ', zozoKeyword: 'フリルワンピース ブラック ひざ丈 袖フリル フェミニン', brandExamples: [{ brand: 'CELFORD', itemName: 'フリルスリーブワンピース（ブラック）', searchKeyword: 'CELFORD フリルスリーブ ワンピース ブラック' }, { brand: 'GRACE CONTINENTAL', itemName: 'フリルヘムワンピース（ビビッドレッド）', searchKeyword: 'GRACE CONTINENTAL フリル ワンピース レッド' }, { brand: 'SNIDEL', itemName: 'バックフリルワンピース（ロイヤルブルー）', searchKeyword: 'SNIDEL フリル ワンピース ブルー' }] },
      { category: 'アクセサリー', name: 'シルバーチェーンネックレス', description: 'ウィンターのシルバーアクセでウェーブのデコルテをスタイリッシュに', colors: ['シルバー'], pinterestKeyword: 'ウィンター ウェーブ シルバーネックレス コーデ', zozoKeyword: 'シルバー チェーンネックレス レイヤード ロング アクセサリー', brandExamples: [{ brand: 'GIVENCHY', itemName: 'シルバーチェーンネックレス', searchKeyword: 'GIVENCHY シルバー チェーン ネックレス' }, { brand: 'TIFFANY', itemName: 'ハードウェアコレクション（シルバー）', searchKeyword: 'TIFFANY シルバー チェーン ネックレス' }, { brand: 'ZARA', itemName: 'シルバーリンクチェーンネックレス', searchKeyword: 'ZARA シルバー リンク チェーン ネックレス' }] },
    ],
    natural: [
      { category: 'トップス', name: 'オーバーサイズブラックTシャツ', description: 'ナチュラルのゆるっとシルエット×ウィンターのブラックで最強カジュアルコーデ', colors: ['ブラック', 'ホワイト', 'ネイビー'], pinterestKeyword: 'ウィンター ナチュラル オーバーサイズTシャツ コーデ', zozoKeyword: 'オーバーサイズ Tシャツ ビッグシルエット ブラック レディース 厚手', brandExamples: [{ brand: 'ユニクロ', itemName: 'ヘビーウェイトラージTシャツ（ブラック）', searchKeyword: 'ユニクロ ヘビーウェイト ラージ Tシャツ ブラック' }, { brand: 'BEAMS BOY', itemName: 'オーバーサイズTシャツ（ブラック）', searchKeyword: 'BEAMS BOY オーバーサイズ Tシャツ ブラック' }, { brand: 'HANES', itemName: 'ビーフィービッグシルエットTシャツ（ブラック）', searchKeyword: 'HANES BEEFY ビッグシルエット Tシャツ ブラック' }] },
      { category: 'ボトムス', name: 'ワイドデニムパンツ（ブラック）', description: 'ナチュラルのゆったりデニム×ウィンターのブラックで今季最強コーデ', colors: ['ブラック', 'ネイビー'], pinterestKeyword: 'ウィンター ナチュラル ワイドデニム コーデ', zozoKeyword: 'ワイドデニム ブラックデニム ストレート ゆったり 黒パンツ', brandExamples: [{ brand: 'LEVI\'S', itemName: 'バギーワイドジーンズ（ブラック）', searchKeyword: "LEVI'S バギー ワイド ジーンズ ブラック" }, { brand: 'ユニクロ', itemName: 'バギーワイドジーンズ（ブラック）', searchKeyword: 'ユニクロ バギー ワイド ジーンズ ブラック' }, { brand: 'GU', itemName: 'ワイドストレートデニム（ブラック）', searchKeyword: 'GU ワイドストレート デニム ブラック' }] },
      { category: 'ワンピース', name: 'ロングニットワンピース（モノトーン）', description: 'ゆったりロング丈×ウィンターのモノクロでナチュラルモードを極める', colors: ['ブラック', 'チャコール', 'ホワイト'], pinterestKeyword: 'ウィンター ナチュラル ロングニットワンピース コーデ', zozoKeyword: 'ニットワンピース ロング ブラック オーバーサイズ 冬', brandExamples: [{ brand: 'MANGO', itemName: 'ケーブルニットロングドレス（ブラック）', searchKeyword: 'MANGO ケーブルニット ロング ドレス ブラック' }, { brand: 'ZARA', itemName: 'ニットロングワンピース（チャコール）', searchKeyword: 'ZARA ニット ロングワンピース チャコール' }, { brand: 'COS', itemName: 'オーバーサイズニットドレス（ブラック）', searchKeyword: 'COS オーバーサイズ ニット ドレス ブラック' }] },
      { category: 'アウター', name: 'ビッグシルエットコート（ブラック）', description: 'ナチュラルのオーバーサイズ×ウィンターのブラックで存在感を圧倒的に', colors: ['ブラック', 'チャコール', 'ネイビー'], pinterestKeyword: 'ウィンター ナチュラル オーバーサイズコート コーデ', zozoKeyword: 'オーバーサイズ コート ビッグシルエット ブラック ロング 冬', brandExamples: [{ brand: 'MANGO', itemName: 'ウールブレンドオーバーサイズコート（ブラック）', searchKeyword: 'MANGO ウール オーバーサイズ コート ブラック' }, { brand: 'ZARA', itemName: 'ビッグシルエットウールコート（チャコール）', searchKeyword: 'ZARA ビッグシルエット ウール コート チャコール' }, { brand: 'COS', itemName: 'ボックスシルエットコート（ネイビー）', searchKeyword: 'COS ボックス コート ネイビー' }] },
    ],
  },
};

export function getRecommendedItems(season: PersonalColorSeason, bodyType: BodyType): RecommendedItem[] {
  return RECOMMENDED_ITEMS[season][bodyType];
}

export function getCelebrities(season: PersonalColorSeason): string[] {
  return SEASON_DATA[season].celebrities;
}

export function generateTodayOutfit(season: PersonalColorSeason, input: TodayOutfitInput): TodayOutfitResult {
  const weather = input.weather as Weather;
  const occasion = input.occasion as Occasion;
  return TODAY_OUTFIT_DATA[season][occasion][weather];
}

export function generateCoupleCompatibility(
  season1: PersonalColorSeason,
  season2: PersonalColorSeason
): { compatibility: string; sharedColors: string[]; coordinateAdvice: string[] } {
  const colors1 = SEASON_DATA[season1].fashionColors;
  const colors2 = SEASON_DATA[season2].fashionColors;
  const shared = colors1.filter(c => colors2.includes(c));

  const sameBase = (
    (season1 === 'spring' || season1 === 'autumn') && (season2 === 'spring' || season2 === 'autumn')
  ) || (
    (season1 === 'summer' || season1 === 'winter') && (season2 === 'summer' || season2 === 'winter')
  );

  const compatibility = sameBase
    ? '相性バツグン！同じベースで自然なカラーコーデが楽しめます'
    : 'お互いの個性が引き立つ、コントラストの効いたペアスタイルが◎';

  const advice = sameBase
    ? [
        '2人でトーンを合わせたペアコーデがよく馴染む',
        'どちらかがベースカラーを担い、もう一方がアクセントカラーを',
        'おそろいカラーで同系色コーデに挑戦してみて',
        '共通の得意カラーをバッグや小物で揃えるだけでも統一感が出る',
      ]
    : [
        'あえて対照的なカラーを組み合わせてコントラストを楽しんで',
        'アクセサリーだけ揃えると統一感が生まれる',
        'どちらかのカラーで全体をまとめ、もう一人がポイントカラーに',
        'モノクロやニュートラルカラーを共通ベースにすると合わせやすい',
      ];

  return {
    compatibility,
    sharedColors: shared.length > 0 ? shared : ['ホワイト', 'ベージュ', 'ブラック'],
    coordinateAdvice: advice,
  };
}

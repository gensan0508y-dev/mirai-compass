// ================================================================
// 未来コンパス — Main Application
// ================================================================

// ── Quiz Data ────────────────────────────────────────────────────
const QUIZ_QUESTIONS = [
  {dim:'EI',cat:'社交エネルギー',color:'#4fc3f7',q:'友達がいる場では、自分のほうから話しかけることが多い？',a:'はい、積極的に話しかける',b:'どちらかというと待つことが多い'},
  {dim:'EI',cat:'社交エネルギー',color:'#4fc3f7',q:'休み時間や放課後は、友達と賑やかに過ごしたい？',a:'はい、みんなといるほうが楽しい',b:'一人や少人数でいたい'},
  {dim:'EI',cat:'社交エネルギー',color:'#4fc3f7',q:'グループ活動や発表は得意なほう？',a:'はい、むしろ好き',b:'苦手・緊張する'},
  {dim:'EI',cat:'社交エネルギー',color:'#4fc3f7',q:'初対面の人ともわりとすぐ打ち解けられる？',a:'はい、比較的話しやすい',b:'じっくり時間が必要なほう'},
  {dim:'SN',cat:'情報スタイル',color:'#81c784',q:'具体的な数字や事実に基づいて考えるほうが好き？',a:'はい、根拠が大事',b:'アイデアや可能性を探すほうが好き'},
  {dim:'SN',cat:'情報スタイル',color:'#81c784',q:'物事を進めるとき、段階的に・手順通りに進めたい？',a:'はい、順番どおりが安心',b:'全体像から考えて自由にやりたい'},
  {dim:'SN',cat:'情報スタイル',color:'#81c784',q:'経験・実践から学ぶのが好き？',a:'はい、実際にやって覚える',b:'理論や概念を理解してから進みたい'},
  {dim:'SN',cat:'情報スタイル',color:'#81c784',q:'現実的で実用的な解決策を好む？',a:'はい、シンプルが一番',b:'新しい方法・独創的なアプローチを試したい'},
  {dim:'TF',cat:'判断スタイル',color:'#ce93d8',q:'物事を決めるとき、論理・合理性を重視する？',a:'はい、筋道を立てて判断する',b:'人の気持ちや状況を重視する'},
  {dim:'TF',cat:'判断スタイル',color:'#ce93d8',q:'友達に指摘するとき、率直に言えるほう？',a:'はい、はっきり言うほうがよい',b:'相手の気持ちを考えて言葉を選ぶ'},
  {dim:'TF',cat:'判断スタイル',color:'#ce93d8',q:'公平なルールや原則を大切にする？',a:'はい、例外なく公平が基本',b:'状況・人間関係に合わせて柔軟に'},
  {dim:'TF',cat:'判断スタイル',color:'#ce93d8',q:'チームでの作業で優先するのは？',a:'目標達成・成果を出すこと',b:'チームの雰囲気と全員の満足'},
  {dim:'JP',cat:'生活スタイル',color:'#ffb74d',q:'計画を立てて、その通りに行動するほうが好き？',a:'はい、計画があると安心',b:'その場の状況に合わせてやるほうが好き'},
  {dim:'JP',cat:'生活スタイル',color:'#ffb74d',q:'部屋や持ち物は整理整頓されているほう？',a:'はい、決まった場所に置く',b:'どちらかというと散らかりやすい'},
  {dim:'JP',cat:'生活スタイル',color:'#ffb74d',q:'課題や締め切りは余裕を持って終わらせたい？',a:'はい、早めに終わらせたい',b:'直前の追い込みで力を発揮する'},
  {dim:'JP',cat:'生活スタイル',color:'#ffb74d',q:'一度決めたことはすっきり実行できる？',a:'はい、決まったら動ける',b:'選択肢を残しておきたくて迷いやすい'},
];

// ── Personality Types ─────────────────────────────────────────────
const TYPES = {
  ISTJ:{emoji:'🛡️',name:'堅実な守護者',en:'Logistician',desc:'責任感が強く、約束やルールをしっかり守る。データや事実を大切にし、着実に物事を進める。信頼性が高く、組織の柱となる存在。',strengths:['責任感','計画力','誠実さ','細部への注意'],growth:['柔軟性','新しい考え方への開放性'],careers:['公務員','会計士','システムエンジニア','税理士','警察官','裁判官'],study:['数学','情報','社会（公民）']},
  ISFJ:{emoji:'🌸',name:'温かい擁護者',en:'Defender',desc:'思いやりがあり、周囲の人を大切にする。地道な努力を惜しまず、チームや組織を裏から支える縁の下の力持ち。',strengths:['思いやり','忍耐力','観察力','サポート力'],growth:['自己主張','変化への対応'],careers:['看護師','保育士','教師','ソーシャルワーカー','栄養士','司書'],study:['家庭科','生物','国語']},
  INFJ:{emoji:'🔮',name:'先見の明を持つ提唱者',en:'Advocate',desc:'深い洞察力と強い信念を持つ。人の可能性を信じ、世界をよりよくしたいという使命感がある理想主義者。',strengths:['洞察力','共感力','創造性','リーダーシップ'],growth:['完璧主義の緩和','他者の意見受け入れ'],careers:['心理士・カウンセラー','社会福祉士','作家・ライター','教師','NPO職員','医師'],study:['現代文','倫理','社会学']},
  INTJ:{emoji:'🔬',name:'戦略家',en:'Architect',desc:'独立した思考力と長期的なビジョンを持つ。効率を重視し、複雑な問題を論理的に解決する。高い基準と探究心を持つ。',strengths:['戦略思考','分析力','自律性','問題解決'],growth:['感情表現','他者への配慮'],careers:['研究者','データサイエンティスト','エンジニア','経営コンサルタント','医師','弁護士'],study:['数学','物理','情報']},
  ISTP:{emoji:'🔧',name:'万能の職人',en:'Virtuoso',desc:'手を動かして作るのが得意な現実主義者。問題の本質を素早く見抜き、シンプルで効果的な解決策を見つける。',strengths:['技術力','観察力','冷静さ','適応力'],growth:['計画性','感情の表現'],careers:['機械エンジニア','パイロット','外科医','ITエンジニア','職人','消防士'],study:['物理','技術','数学']},
  ISFP:{emoji:'🎨',name:'自由な探求者',en:'Adventurer',desc:'美的センスと優しさを持つ。自分の価値観に忠実に、自由に生きることを好む。芸術や自然に強いつながりを感じる。',strengths:['芸術センス','共感力','柔軟性','観察力'],growth:['長期計画','自己主張'],careers:['デザイナー','料理人・シェフ','農業・林業','音楽家','動物看護師','ファッション'],study:['美術','音楽','生物']},
  INFP:{emoji:'📖',name:'夢想する仲介者',en:'Mediator',desc:'強い理想と深い共感力を持つ。人や世界の可能性を信じ、価値観に沿った生き方を模索する詩人のような存在。',strengths:['共感力','創造性','価値観の明確さ','献身性'],growth:['現実的な計画','自己批判の軽減'],careers:['作家・詩人','音楽家','心理士','社会活動家','教師','デザイナー'],study:['国語','音楽','倫理']},
  INTP:{emoji:'💡',name:'論理的な思索家',en:'Logician',desc:'知識への純粋な好奇心を持つ。複雑な理論や概念を理解することを楽しむ。革新的なアイデアを生む思考家。',strengths:['論理的思考','分析力','独創性','知的好奇心'],growth:['実行力','社交性'],careers:['プログラマー','数学者','研究者','エンジニア','哲学者','経済学者'],study:['数学','物理','情報']},
  ESTP:{emoji:'⚡',name:'行動する起業家',en:'Entrepreneur',desc:'今この瞬間を生きるエネルギッシュな行動家。リスクを恐れず飛び込み、スピードと結果を重視する実践家。',strengths:['行動力','交渉力','観察力','適応力'],growth:['長期視野','忍耐力'],careers:['営業職','起業家','スポーツ選手','救急救命士','ブローカー','プロデューサー'],study:['体育','経済','英語']},
  ESFP:{emoji:'🎉',name:'エンターテイナー',en:'Entertainer',desc:'周囲を楽しませることが大好きな明るい存在。人が好きで、その場の雰囲気を盛り上げる天才的な社交家。',strengths:['コミュニケーション','ポジティブ','臨機応変','共感力'],growth:['計画性','集中力'],careers:['芸能・俳優','観光・接客','イベントプランナー','保育士','介護福祉士','スポーツ指導'],study:['音楽','英語','体育']},
  ENFP:{emoji:'🌈',name:'情熱的な広報運動家',en:'Campaigner',desc:'可能性に満ちた世界を見る楽観的なクリエイター。情熱と創造性で人を引きつけ、新しいことへの挑戦を楽しむ。',strengths:['発想力','コミュニケーション','熱意','共感力'],growth:['集中力','継続力'],careers:['マーケター','ライター','教師','広告クリエイター','起業家','社会活動家'],study:['国語','英語','芸術']},
  ENTP:{emoji:'🧩',name:'鋭い討論者',en:'Debater',desc:'知的挑戦を愛するアイデアマン。議論を通じて真理を探求し、現状に疑問を投げかけ変革をもたらす革新者。',strengths:['革新的思考','論争力','戦略性','機転'],growth:['実行力','感情への配慮'],careers:['弁護士','起業家','コンサルタント','プロデューサー','研究者','政治家'],study:['現代文','政治経済','情報']},
  ESTJ:{emoji:'📋',name:'力強い管理者',en:'Executive',desc:'秩序と組織を重んじる生まれながらのリーダー。ルールと責任を明確にし、効率的に目標達成を牽引する。',strengths:['リーダーシップ','組織力','責任感','決断力'],growth:['柔軟性','他者感情への配慮'],careers:['管理職・マネージャー','法律家','行政職','金融・銀行','軍・自衛隊','教師'],study:['数学','社会','英語']},
  ESFJ:{emoji:'🤝',name:'社交的な世話役',en:'Consul',desc:'周囲の人の幸せを気にかける社交的なホスト。チームの調和を保ち、誰もが安心できる環境を作り出す。',strengths:['コミュニケーション','思いやり','組織力','誠実さ'],growth:['批判への耐性','自己主張'],careers:['医療・看護','教育・学校','HR・人事','接客・サービス','栄養士','歯科衛生士'],study:['家庭科','生物','英語']},
  ENFJ:{emoji:'🌟',name:'カリスマ的な主人公',en:'Protagonist',desc:'人を動かすカリスマ性を持つ生まれながらのリーダー。他者の成長を支援し、社会をよりよくすることに情熱を燃やす。',strengths:['リーダーシップ','共感力','コミュニケーション','献身性'],growth:['自己ケア','過干渉の抑制'],careers:['教師・教育者','HR・人材開発','政治家','カウンセラー','NGO・NPO職員','経営者'],study:['国語','社会','英語']},
  ENTJ:{emoji:'👑',name:'大胆な指揮官',en:'Commander',desc:'生まれながらのリーダーで、明確なビジョンと強い意志で目標を達成する。非効率を嫌い、常に改善を求める。',strengths:['リーダーシップ','戦略思考','決断力','意志の強さ'],growth:['忍耐力','感情への配慮'],careers:['経営者・CEO','コンサルタント','弁護士','政治家','プロジェクトマネージャー','起業家'],study:['数学','政治経済','英語']},
};

// ── Career Categories ─────────────────────────────────────────────
const CAREER_CATEGORIES = [
  {id:'tech',    icon:'💻', name:'IT・テクノロジー'},
  {id:'medical', icon:'🏥', name:'医療・福祉'},
  {id:'edu',     icon:'📚', name:'教育・文化'},
  {id:'biz',     icon:'💼', name:'経営・ビジネス'},
  {id:'art',     icon:'🎨', name:'芸術・デザイン'},
  {id:'science', icon:'🔬', name:'理工・研究'},
  {id:'agri',    icon:'🌾', name:'農業・環境'},
  {id:'public',  icon:'🏛️', name:'公共・行政・法律'},
];

// ── Careers Data ──────────────────────────────────────────────────
const CAREERS_DATA = {
  tech:[
    {icon:'👨‍💻',name:'プログラマー',en:'Programmer',desc:'コンピュータプログラムを設計・開発する仕事。Webサービス、アプリ、AIなどを作る。',salary:'25〜80万円/月',work:'チーム・個人',study:['数学','情報'],path:'情報系大学/専門学校 → エンジニア職',appeal:85},
    {icon:'📱',name:'アプリ開発者',en:'App Developer',desc:'スマートフォンアプリを開発する。iOS・Android向けアプリを設計・実装する。',salary:'28〜70万円/月',work:'チーム・個人',study:['数学','情報'],path:'情報系大学 → アプリ開発',appeal:88},
    {icon:'🤖',name:'AIエンジニア',en:'AI Engineer',desc:'人工知能・機械学習システムを開発する。データを分析し、賢いシステムを作る最先端職。',salary:'35〜100万円/月',work:'研究チーム',study:['数学','統計','情報'],path:'理工系大学院 → AI研究・開発',appeal:95},
    {icon:'🔒',name:'セキュリティエンジニア',en:'Security Engineer',desc:'サイバー攻撃からシステムを守る。デジタル社会の守護者として需要が急拡大。',salary:'30〜90万円/月',work:'チーム',study:['情報','数学'],path:'情報系大学 → セキュリティ専門職',appeal:82},
    {icon:'📊',name:'データサイエンティスト',en:'Data Scientist',desc:'大量データから価値ある知見を発見する。統計・機械学習を駆使して社会課題を解く。',salary:'35〜90万円/月',work:'チーム',study:['数学','統計','情報'],path:'理工系・経済系大学 → データ分析職',appeal:90},
    {icon:'☁️',name:'クラウドエンジニア',en:'Cloud Engineer',desc:'AWSやGoogleCloudなどクラウドインフラを設計・管理する。DX推進の中核職。',salary:'30〜80万円/月',work:'チーム',study:['情報','数学'],path:'情報系大学/資格取得 → インフラ職',appeal:80},
    {icon:'🌐',name:'Webデザイナー',en:'Web Designer',desc:'Webサイトの見た目・使いやすさをデザインする。デザインとプログラミング両方が必要。',salary:'20〜55万円/月',work:'個人・チーム',study:['美術','情報'],path:'デザイン系大学/専門 → Web制作',appeal:78},
    {icon:'🎮',name:'ゲームプランナー',en:'Game Planner',desc:'ゲームの企画・設計を担当。システムやストーリーを考え、開発チームをまとめる。',salary:'22〜60万円/月',work:'チーム',study:['情報','国語'],path:'専門学校/大学 → ゲーム会社企画職',appeal:88},
  ],
  medical:[
    {icon:'👨‍⚕️',name:'医師',en:'Doctor',desc:'人の命を救う仕事。診察・診断・治療を行う。社会的な責任と信頼度が最も高い職業の一つ。',salary:'50〜150万円/月',work:'病院・クリニック',study:['生物','化学','数学'],path:'医学部6年 → 研修医 → 専門医',appeal:95},
    {icon:'👩‍⚕️',name:'看護師',en:'Nurse',desc:'患者のケアと回復を支える医療の要。病院・施設・在宅など様々な場所で活躍できる。',salary:'25〜45万円/月',work:'病院・施設',study:['生物','化学'],path:'看護系大学/専門3年 → 看護師免許',appeal:88},
    {icon:'🦷',name:'歯科医師',en:'Dentist',desc:'歯・口腔の診断・治療を行う。開業医として独立できる専門性の高い職業。',salary:'40〜100万円/月',work:'歯科医院',study:['生物','化学'],path:'歯学部6年 → 歯科医師免許',appeal:85},
    {icon:'💊',name:'薬剤師',en:'Pharmacist',desc:'薬の調剤・管理・指導を行う。病院・薬局・製薬会社など多様な職場がある。',salary:'30〜55万円/月',work:'病院・薬局',study:['化学','生物'],path:'薬学部6年 → 薬剤師免許',appeal:82},
    {icon:'🧠',name:'心理士・カウンセラー',en:'Psychologist',desc:'心の問題を抱える人を支援する。学校・病院・企業など様々な場所で活躍。',salary:'20〜45万円/月',work:'多様な場所',study:['倫理','生物'],path:'心理系大学院 → 公認心理師資格',appeal:83},
    {icon:'🏃',name:'理学療法士',en:'Physical Therapist',desc:'怪我や病気で失われた身体機能を回復させる専門家。スポーツ・リハビリ分野で活躍。',salary:'24〜42万円/月',work:'病院・リハビリ',study:['生物','体育'],path:'リハビリ系大学/専門 → 国家資格',appeal:80},
    {icon:'👶',name:'保育士',en:'Nursery Teacher',desc:'乳幼児の保育・発達を支える。子どもの笑顔とともに成長を見守る、やりがいある職業。',salary:'18〜32万円/月',work:'保育園・施設',study:['家庭科','音楽'],path:'保育系大学/専門 → 保育士資格',appeal:82},
    {icon:'🌿',name:'管理栄養士',en:'Registered Dietitian',desc:'食事・栄養の専門家。病院・学校・企業で栄養管理や食育を担当する。',salary:'20〜40万円/月',work:'病院・学校',study:['家庭科','生物'],path:'栄養系大学 → 管理栄養士資格',appeal:78},
    {icon:'🦮',name:'介護福祉士',en:'Care Worker',desc:'高齢者・障害者の日常生活を支える。人生の大切な時間に寄り添う尊い仕事。',salary:'20〜36万円/月',work:'施設・在宅',study:['家庭科','社会'],path:'福祉系大学/専門 → 介護福祉士資格',appeal:75},
    {icon:'🔬',name:'臨床検査技師',en:'Medical Lab Technician',desc:'血液・尿などを検査し医師の診断を支える。正確さと科学的知識が必要な専門職。',salary:'24〜44万円/月',work:'病院・検査センター',study:['生物','化学'],path:'医療技術系大学 → 国家資格',appeal:76},
  ],
  edu:[
    {icon:'📖',name:'教師（学校）',en:'Teacher',desc:'次世代を育てる社会の基盤を担う職業。教科の知識だけでなく、生徒の人間的成長を支える。',salary:'25〜55万円/月',work:'学校',study:['専攻科目全般'],path:'教育系大学 → 教員免許 → 採用試験',appeal:85},
    {icon:'📝',name:'司書',en:'Librarian',desc:'図書館の蔵書管理・調査支援を行う。知識と本を愛する人にとって理想的な職場。',salary:'18〜32万円/月',work:'図書館',study:['国語','情報'],path:'文系大学 → 司書資格',appeal:72},
    {icon:'✈️',name:'日本語教師',en:'Japanese Language Teacher',desc:'外国人に日本語・日本文化を教える。海外で活躍したい人にも向いている国際的な職業。',salary:'18〜40万円/月',work:'学校・海外',study:['国語','英語'],path:'語学系大学 → 日本語教師資格',appeal:76},
    {icon:'🖋️',name:'ライター・編集者',en:'Writer/Editor',desc:'文章で人に伝える仕事。雑誌・Web・書籍など様々な媒体でコンテンツを作る。',salary:'18〜60万円/月',work:'個人・メディア',study:['国語','英語'],path:'文系大学 → メディア・出版社',appeal:80},
    {icon:'📰',name:'ジャーナリスト',en:'Journalist',desc:'社会の真実を取材・報道する。新聞・テレビ・ネットメディアで活躍する情報の最前線。',salary:'25〜60万円/月',work:'メディア',study:['国語','社会','英語'],path:'文系大学 → 新聞社・放送局',appeal:82},
    {icon:'🏛️',name:'学芸員',en:'Curator',desc:'博物館・美術館の資料収集・展示を担当。専門知識と文化を次世代に伝える仕事。',salary:'20〜40万円/月',work:'博物館・美術館',study:['社会','美術'],path:'史学・芸術系大学 → 学芸員資格',appeal:74},
    {icon:'🎯',name:'キャリアカウンセラー',en:'Career Counselor',desc:'人の就職・転職・進路を支援する専門家。面談を通じて個人の可能性を引き出す。',salary:'22〜50万円/月',work:'学校・企業',study:['社会','心理'],path:'文系大学 → キャリアコンサルタント資格',appeal:80},
  ],
  biz:[
    {icon:'📈',name:'経営コンサルタント',en:'Management Consultant',desc:'企業の課題を分析し解決策を提案する。高い専門知識と論理的思考力が必要な花形職業。',salary:'40〜150万円/月',work:'コンサル会社',study:['数学','経済','英語'],path:'有名大学 → コンサルティング会社',appeal:90},
    {icon:'💰',name:'ファイナンシャルプランナー',en:'Financial Planner',desc:'個人・企業の資産・保険・年金を設計する。お金の専門家として幅広く活躍できる。',salary:'25〜70万円/月',work:'銀行・保険・独立',study:['数学','経済'],path:'経済系大学 → FP資格',appeal:80},
    {icon:'🏦',name:'銀行員・証券マン',en:'Banker',desc:'融資・資産運用・証券取引を担当。金融の中心で経済を動かす仕事。',salary:'25〜80万円/月',work:'銀行・証券会社',study:['数学','英語','経済'],path:'経済・商学系大学 → 金融機関',appeal:78},
    {icon:'📣',name:'マーケター',en:'Marketer',desc:'商品・サービスを売れる仕組みを作る。データ分析×創造力で消費者を動かす仕事。',salary:'25〜70万円/月',work:'企業・広告代理店',study:['数学','経済','英語'],path:'商学・経済系大学 → 企業マーケティング部',appeal:85},
    {icon:'🤝',name:'HR・人事担当',en:'Human Resources',desc:'採用・育成・制度設計で人材を活かす。組織の「人」を支える縁の下の力持ち。',salary:'22〜55万円/月',work:'企業',study:['社会','心理','英語'],path:'文系大学 → 企業人事部',appeal:78},
    {icon:'🌏',name:'貿易商社マン',en:'Trading Company',desc:'日本と世界をつなぐビジネスを担う。英語力と交渉力で国際取引を推進する。',salary:'28〜80万円/月',work:'商社・海外出張',study:['英語','経済','地歴'],path:'有名大学 → 総合商社',appeal:88},
    {icon:'🚀',name:'起業家',en:'Entrepreneur',desc:'自ら事業を立ち上げ新しい価値を生む。リスクを取る分、成功すれば大きなやりがいと報酬。',salary:'0〜∞',work:'自分次第',study:['経済','情報','国語'],path:'大学/専門 → 起業・スタートアップ',appeal:92},
    {icon:'⚖️',name:'弁護士',en:'Lawyer',desc:'法律を使って人を守る正義の専門家。企業法務・刑事・家族・労働など幅広い分野で活躍。',salary:'40〜200万円/月',work:'法律事務所・企業',study:['現代文','社会','数学'],path:'大学+法科大学院 → 司法試験合格',appeal:88},
  ],
  art:[
    {icon:'🎨',name:'グラフィックデザイナー',en:'Graphic Designer',desc:'ポスター・ロゴ・パッケージなどのビジュアルを作る。アイデアとデザインの力で人を動かす。',salary:'20〜55万円/月',work:'デザイン会社・企業',study:['美術','情報'],path:'芸術系大学/専門 → デザイン職',appeal:82},
    {icon:'🎬',name:'映像クリエイター',en:'Video Creator',desc:'動画・映像の企画・撮影・編集を行う。YouTubeから映画まで活躍の場が広い。',salary:'18〜80万円/月',work:'放送局・個人',study:['美術','情報'],path:'芸術系大学/独学 → 映像制作',appeal:85},
    {icon:'🏗️',name:'建築家',en:'Architect',desc:'建物の設計・デザインをする。機能性と美しさを両立させた空間を創造する専門家。',salary:'25〜70万円/月',work:'設計事務所',study:['数学','美術','物理'],path:'建築系大学 → 一級建築士資格',appeal:86},
    {icon:'🎵',name:'音楽家',en:'Musician',desc:'音楽の演奏・作曲・歌唱で人を感動させる。クラシックからポップスまで多様な分野がある。',salary:'0〜∞',work:'コンサート・スタジオ',study:['音楽'],path:'音楽系大学/専門 → 演奏・レコーディング',appeal:80},
    {icon:'📸',name:'フォトグラファー',en:'Photographer',desc:'写真で世界を切り取る。ファッション・報道・自然・広告など多様なジャンルがある。',salary:'15〜60万円/月',work:'個人・スタジオ',study:['美術'],path:'芸術系大学/独学 → フリーランス・写真館',appeal:78},
    {icon:'✏️',name:'イラストレーター',en:'Illustrator',desc:'書籍・ゲーム・広告などのイラストを描く。デジタルツールの普及で活躍の場が拡大。',salary:'15〜60万円/月',work:'個人・出版社',study:['美術','情報'],path:'芸術系大学/独学 → フリーランス',appeal:80},
  ],
  science:[
    {icon:'🚀',name:'宇宙工学者',en:'Aerospace Engineer',desc:'ロケット・人工衛星・宇宙探査機を設計・開発する。夢のある最先端分野で日本でも成長中。',salary:'30〜80万円/月',work:'JAXA・民間',study:['数学','物理'],path:'理工系大学院 → JAXA・航空宇宙メーカー',appeal:95},
    {icon:'⚗️',name:'化学研究者',en:'Chemist',desc:'新素材・薬品・化学反応を研究する。製薬・素材・食品業界で活躍する基礎科学の担い手。',salary:'28〜70万円/月',work:'大学・企業研究所',study:['化学','数学'],path:'理学・工学系大学院 → 研究職',appeal:82},
    {icon:'🌍',name:'環境科学者',en:'Environmental Scientist',desc:'地球環境・気候変動・生態系を研究する。SDGsの時代に需要が高まる地球を守る科学者。',salary:'25〜60万円/月',work:'大学・研究所・環境省',study:['生物','地学','化学'],path:'理系大学院 → 環境研究職・行政',appeal:85},
    {icon:'🧬',name:'バイオテクノロジー研究者',en:'Biotechnologist',desc:'遺伝子・細胞・微生物を研究する。医療・農業・食品分野で革命的な発見を生む最先端職。',salary:'28〜75万円/月',work:'大学・製薬企業',study:['生物','化学'],path:'生命科学系大学院 → 研究職',appeal:88},
    {icon:'🔭',name:'天文学者',en:'Astronomer',desc:'宇宙の謎を解明する。星・銀河・ブラックホールなど宇宙の現象を観測・研究する。',salary:'25〜65万円/月',work:'大学・天文台',study:['数学','物理'],path:'理学部物理/天文 → 大学院 → 研究職',appeal:88},
    {icon:'🏗️',name:'機械エンジニア',en:'Mechanical Engineer',desc:'機械・ロボット・自動車などを設計・開発する。モノづくり日本の中核を担う職業。',salary:'25〜65万円/月',work:'メーカー',study:['数学','物理','技術'],path:'工学系大学 → 製造メーカー',appeal:82},
    {icon:'⚡',name:'電気・電子エンジニア',en:'Electrical Engineer',desc:'電気回路・半導体・電子機器を設計する。IoT・EV・5Gなど現代技術を支える専門家。',salary:'25〜70万円/月',work:'メーカー・研究所',study:['数学','物理','情報'],path:'工学系大学 → 電機メーカー',appeal:82},
    {icon:'🌾',name:'農業工学者',en:'Agricultural Engineer',desc:'農業の機械化・自動化・スマート農業を研究・開発する。食と農の未来を支えるエンジニア。',salary:'25〜55万円/月',work:'大学・農業機械メーカー',study:['生物','数学','技術'],path:'農工系大学 → 農業機械メーカー',appeal:78},
  ],
  agri:[
    {icon:'🌾',name:'農業従事者',en:'Farmer',desc:'食料を生産する社会の基盤を担う。有機農業・6次産業化など新しい農業の形も広がる。',salary:'自営業〜30万円/月',work:'農場・自営',study:['生物','化学'],path:'農業高校/大学 → 就農・農業法人',appeal:80},
    {icon:'🌊',name:'水産・漁業',en:'Fishery',desc:'海・川から食材を得る仕事。養殖技術や水産資源管理など、科学と融合する分野も。',salary:'自営業〜35万円/月',work:'漁船・養殖場',study:['生物','化学'],path:'水産高校/大学 → 漁業・養殖',appeal:74},
    {icon:'🌲',name:'林業・木材',en:'Forestry',desc:'森林の管理・育成・木材生産を行う。自然と向き合う仕事で、カーボンニュートラルにも貢献。',salary:'20〜35万円/月',work:'山林・製材所',study:['生物','地学'],path:'農林系大学/専門 → 林業',appeal:70},
    {icon:'♻️',name:'環境コンサルタント',en:'Environmental Consultant',desc:'企業や自治体の環境問題を解決する専門家。ESG投資の拡大で需要が急増中。',salary:'28〜65万円/月',work:'コンサル会社・行政',study:['化学','生物','社会'],path:'理系大学/環境系 → 環境コンサル',appeal:85},
    {icon:'🐄',name:'獣医師',en:'Veterinarian',desc:'動物の病気を診察・治療する。ペット・家畜・野生動物など多様な対象がある専門職。',salary:'28〜60万円/月',work:'動物病院・研究所',study:['生物','化学'],path:'獣医学部6年 → 獣医師免許',appeal:86},
  ],
  public:[
    {icon:'🏛️',name:'国家公務員',en:'National Civil Servant',desc:'国の政策・法律・行政を担う。教育・福祉・外交・防衛など多岐にわたる分野で活躍。',salary:'25〜60万円/月',work:'中央省庁',study:['社会','数学','英語'],path:'大学 → 国家公務員試験',appeal:82},
    {icon:'🏙️',name:'地方公務員',en:'Local Civil Servant',desc:'市町村・都道府県で地域住民のために働く。安定した職場で地域に貢献できる。',salary:'22〜50万円/月',work:'地方自治体',study:['社会','数学'],path:'大学/高校 → 地方公務員試験',appeal:80},
    {icon:'👮',name:'警察官',en:'Police Officer',desc:'治安維持・犯罪捜査・地域安全を守る。体力と責任感が求められる公安職。',salary:'22〜50万円/月',work:'警察署',study:['体育','社会'],path:'高校/大学 → 警察官採用試験',appeal:80},
    {icon:'🚒',name:'消防士',en:'Firefighter',desc:'火災・救助・救急活動で人の命を守る。体力と勇気が必要な、社会への直接貢献度が高い職業。',salary:'22〜48万円/月',work:'消防署',study:['体育','理科'],path:'高校/大学 → 消防士採用試験',appeal:82},
    {icon:'✈️',name:'外交官',en:'Diplomat',desc:'日本を代表して海外で国益を守る。国際交渉・文化交流・邦人保護などを担当する。',salary:'28〜70万円/月',work:'大使館・外務省',study:['英語','社会','国語'],path:'有名大学 → 外務省専門職/総合職試験',appeal:88},
    {icon:'⚖️',name:'裁判官・検察官',en:'Judge/Prosecutor',desc:'法律に基づいて正義を実現する司法職。高い倫理観と法的知識を持つ法曹三者の一つ。',salary:'35〜120万円/月',work:'裁判所・検察庁',study:['現代文','社会','数学'],path:'大学+法科大学院 → 司法試験',appeal:85},
  ],
};

// ── Study Subjects ────────────────────────────────────────────────
const SUBJECTS = [
  {icon:'➗',name:'数学',key:'math',careers:['プログラマー','AIエンジニア','データサイエンティスト','経営コンサルタント','研究者','会計士'],msg:'論理的思考・データ分析・設計の基礎。理工系から文系職まで幅広い場面で活かされる。'},
  {icon:'⚗️',name:'理科（化学・生物）',key:'science',careers:['医師','研究者','薬剤師','農業従事者','環境コンサルタント','獣医師'],msg:'自然の仕組みを理解する力。医療・農業・環境・製薬など生活に直結する分野の基礎。'},
  {icon:'📖',name:'国語',key:'japanese',careers:['ライター・編集者','教師（学校）','弁護士','心理士・カウンセラー','ジャーナリスト','マーケター'],msg:'伝える力・読み解く力はすべての仕事の土台。論文・プレゼン・交渉・文章表現に不可欠。'},
  {icon:'🌏',name:'英語',key:'english',careers:['貿易商社マン','外交官','日本語教師','研究者','ジャーナリスト','起業家'],msg:'グローバル社会で活躍するためのツール。海外進出・国際交渉・最新情報収集に必須。'},
  {icon:'🗾',name:'社会（地歴・公民）',key:'social',careers:['国家公務員','ジャーナリスト','弁護士','教師（学校）','外交官','裁判官・検察官'],msg:'社会の仕組みを知る力。法律・政治・経済・歴史への理解は、社会参加と職業選択の基盤。'},
  {icon:'💻',name:'情報',key:'ict',careers:['プログラマー','AIエンジニア','Webデザイナー','データサイエンティスト','起業家','ゲームプランナー'],msg:'デジタル時代のすべての仕事に関わる力。プログラミング・データ・ネットワークの基礎。'},
  {icon:'🎨',name:'芸術・美術',key:'art',careers:['グラフィックデザイナー','建築家','映像クリエイター','イラストレーター','音楽家','フォトグラファー'],msg:'美的センスと表現力は創造的な仕事の核心。デザイン・映像・建築・広告で直接発揮される。'},
  {icon:'🏃',name:'体育',key:'pe',careers:['スポーツ選手','理学療法士','保育士','消防士','警察官','スポーツ指導者'],msg:'身体能力・精神力・チームワーク力。スポーツ・医療・公安など体が武器になる職業の基礎。'},
];

// ── Advisor ───────────────────────────────────────────────────────
const ADVISOR_TOPICS = [
  {emoji:'🎯',label:'進路の選び方',key:'path'},
  {emoji:'📚',label:'受験と大学選び',key:'exam'},
  {emoji:'💰',label:'将来の給与・年収',key:'salary'},
  {emoji:'🌍',label:'海外・グローバルキャリア',key:'global'},
  {emoji:'🤔',label:'やりたいことが見つからない',key:'lost'},
  {emoji:'🚀',label:'起業・スタートアップ',key:'startup'},
];
const ADVISOR_MSG = {
  path:'進路を選ぶときは「好き」「得意」「社会に必要」の3つが重なる場所を探してみよう。\n\n今すべて揃っていなくても大丈夫。まずは「なんとなく気になる」という感覚を大切に。その感覚が将来の羅針盤になるよ。',
  exam:'大学選びは「偏差値だけ」で決めないで。学べる内容・立地・卒業後の進路・学費を総合的に見よう。\n\nオープンキャンパスで実際に行ってみると、自分に合う雰囲気がわかるよ。専門学校も資格直結で就職が強い分野がある。',
  salary:'最初の給料より「10年後・20年後」の伸びを考えよう。\n\nIT・医療・コンサルは伸びやすい職種。公務員は安定型。\n\n大事なのは「続けられるかどうか」。好きな仕事を続けた人が結果的に収入も上がることが多いよ。',
  global:'海外で働くには英語力＋専門スキルが必須。高校から英語を本気で練習しよう。\n\nTOEIC・TOEFLの資格、短期留学も武器になる。商社・外資系・NGO・JICAなど、世界を舞台にする職場はたくさんある。',
  lost:'「やりたいことがわからない」のは普通のこと。多くの人が同じ気持ちを経験している。\n\nまずはいろいろ体験してみよう。ボランティア・バイト・部活・イベント参加。行動の中から「なんか楽しい」という感覚が芽生えてくる。\n\n焦らなくて大丈夫。探し続けることが大事だよ。',
  startup:'起業に必要なのは「問題を見つける力」と「諦めない心」。アイデアより実行力が大事。\n\nまずは小さなことから始めよう。学校でのプロジェクト・SNS発信・フリーランス。\n\nビジネスコンテストへの参加もおすすめだよ。',
};

// ── Future Paths ──────────────────────────────────────────────────
const FUTURE_PATHS = [
  {icon:'💻',name:'エンジニア',now:'高校で情報・数学を学ぶ',y5:{title:'大学卒業・入社2年目',body:'情報系大学を卒業しIT企業に就職。プログラミングの基礎を磨く時期。'},y10:{title:'エンジニア5〜7年目',body:'チームリーダーになり大きなプロジェクトを担当。スキルに応じて年収が大きく伸びる。'},y20:{title:'シニアエンジニア・マネージャー',body:'技術専門家またはマネジメント職へ。フリーランスや起業という選択肢も。'}},
  {icon:'🏥',name:'医療職',now:'生物・化学を集中的に学ぶ',y5:{title:'医療系大学・研修中',body:'看護師・医師・薬剤師の資格取得に向けて学ぶ。実習で現場を体験。'},y10:{title:'専門職として独立',body:'資格を取得し病院や診療所で活躍中。専門性を磨き信頼を積み上げる時期。'},y20:{title:'医療の専門家・管理職',body:'長年の経験を活かしたリーダー職。開業医や医療法人の管理者という道も。'}},
  {icon:'📚',name:'教育職',now:'幅広い教養と教科の勉強',y5:{title:'教育大学・実習',body:'教員免許を取得するための学習。教育実習で初めて授業を担当。'},y10:{title:'現役教師5〜7年目',body:'自分のクラスを持ち、生徒一人ひとりの成長を見守る日々。部活動の顧問も。'},y20:{title:'中堅教師・主任・校長への道',body:'後輩を指導する立場に。学校運営や教育政策に関わる機会も増える。'}},
  {icon:'💼',name:'ビジネス',now:'経済・英語を学ぶ',y5:{title:'大学卒業・ビジネスパーソン',body:'企業の営業・マーケティング・経営企画などで社会人としてのスキルを磨く。'},y10:{title:'マネージャー・専門家',body:'チームを率いる立場に。転職・昇進・MBA取得など選択肢が広がる時期。'},y20:{title:'経営幹部・起業家',body:'これまでの経験を活かした独立・起業も視野に。社会に大きな影響を与える立場へ。'}},
  {icon:'🎨',name:'クリエイター',now:'美術・情報・言語を磨く',y5:{title:'芸術系大学・専門学校',body:'デザイン・映像・音楽などを本格的に学ぶ。ポートフォリオを積み上げる。'},y10:{title:'プロクリエイター',body:'フリーランスまたは企業のデザイナーとして活躍。代表作を持つ時期。'},y20:{title:'クリエイティブリーダー',body:'アートディレクターや独立したスタジオ運営。後進を育てる立場にも。'}},
  {icon:'🔬',name:'研究者',now:'理数科目を徹底的に学ぶ',y5:{title:'大学院博士課程',body:'専門分野の研究に没頭。学会発表や論文執筆で専門性を高める。'},y10:{title:'ポスドク・若手研究員',body:'大学・企業・研究機関で活躍。世界に通じる研究成果を出す時期。'},y20:{title:'独立した研究者',body:'自分の研究室を持ち次世代を育てる。社会を変える発見への挑戦が続く。'}},
];

// ── State ─────────────────────────────────────────────────────────
const State = {
  screen:'opening', history:[], activeTab:0,
  quiz:{ current:0, answers:{} },
  result:{ type:null, scores:{} },
  careerCategory:null, careerDetailIdx:0,
  advisorTopic:null, futurePath:0, studySubject:null,
  completed: new Set(JSON.parse(localStorage.getItem('mc_completed')||'[]')),
};

function saveCompleted(key) {
  State.completed.add(key);
  localStorage.setItem('mc_completed', JSON.stringify([...State.completed]));
}

// ── Navigation ────────────────────────────────────────────────────
function navigate(screen, push) {
  if (push !== false) State.history.push(State.screen);
  State.screen = screen;
  render();
  const m = document.getElementById('app-main');
  if (m) m.scrollTop = 0;
}
function goBack() {
  State.screen = State.history.length > 0 ? State.history.pop() : 'home';
  render();
  const m = document.getElementById('app-main');
  if (m) m.scrollTop = 0;
}
function selectCareer(catId, idx) {
  State.careerCategory = catId;
  State.careerDetailIdx = idx;
  navigate('career_detail');
}
function setTab(i) { State.activeTab = i; render(); }

// ── Render ────────────────────────────────────────────────────────
const S = {}; // screen function registry

function render() {
  const main    = document.getElementById('app-main');
  const header  = document.getElementById('app-header');
  const nav     = document.getElementById('bottom-nav');
  const hTitle  = document.getElementById('header-title');
  const btnBack = document.getElementById('btn-back');
  if (!main) return;

  const noHeader  = ['opening'];
  const navScreens= ['home','career_world','career_list','future_sim','advisor','results','skills'];
  header.classList.toggle('hidden', noHeader.includes(State.screen));
  nav.classList.toggle('hidden', !navScreens.includes(State.screen));
  if (btnBack) btnBack.classList.toggle('hidden', State.screen==='home');

  document.querySelectorAll('.nav-btn').forEach(b => {
    const match = b.dataset.screen === State.screen
      || (State.screen==='career_list' && b.dataset.screen==='career_world');
    b.classList.toggle('active', match);
  });

  const TITLES = {home:'未来コンパス',why_work:'なぜ働くのか',job_map:'日本の職業マップ',quiz:'性格タイプ診断',results:'診断結果',self_tree:'自己理解の木',skills:'スキルレベル',career_world:'職業ワールド',career_list:'職業リスト',career_detail:'職業詳細',advisor:'コンパス博士',future_sim:'未来シミュレーション',study_link:'学びと仕事のつながり',ending:'まとめ・振り返り'};
  if (TITLES[State.screen]) hTitle.textContent = TITLES[State.screen];

  const fn = S[State.screen];
  main.innerHTML = fn ? fn() : `<div class="section-pad"><p>画面「${State.screen}」が見つかりません。</p></div>`;
}

// ── Screens ───────────────────────────────────────────────────────

S.opening = () => {
  setTimeout(() => navigate('home', false), 2200);
  return `<div class="opening-screen">
    <div class="opening-logo">🧭</div>
    <div class="opening-title">未来コンパス</div>
    <div class="opening-sub">高校生のための進路探究アプリ</div>
    <div class="opening-loading"></div>
  </div>`;
};

S.home = () => {
  const savedType = JSON.parse(localStorage.getItem('mc_result')||'null');
  const type = State.result.type || savedType;
  const pct  = Math.min(100, Math.round((State.completed.size/6)*100));
  const items = [
    {i:'🤔',l:'なぜ働くのか',   d:'仕事の意味を知る',   s:'why_work', k:'why_work'},
    {i:'🗾',l:'職業マップ',     d:'日本の仕事を知る',   s:'job_map',  k:'job_map'},
    {i:'🧭',l:'性格タイプ診断', d:'自分を知る16タイプ', s:'quiz',     k:'quiz'},
    {i:'🌳',l:'自己理解の木',   d:'強みを視覚化',       s:type?'self_tree':'quiz', k:'self_tree'},
    {i:'⚔️',l:'スキルレベル',   d:'RPG風スキル確認',    s:type?'skills':'quiz',    k:'skills'},
    {i:'🌍',l:'職業ワールド',   d:'8分野の職業を探る',  s:'career_world', k:'career_world'},
    {i:'🦉',l:'コンパス博士',   d:'AI先生に質問',       s:'advisor',  k:'advisor'},
    {i:'🔮',l:'未来シミュレーション',d:'5年後・20年後を見る',s:'future_sim',k:'future_sim'},
    {i:'📘',l:'学びと仕事',     d:'教科と職業のつながり',s:'study_link',k:'study_link'},
    {i:'🏁',l:'まとめ・振り返り',d:'探究の記録を確認',  s:type?'ending':'quiz', k:'ending'},
  ];
  const grid = items.map(it => {
    const done = State.completed.has(it.k);
    return `<div class="menu-card${done?' done':''}" onclick="navigate('${it.s}')"><span class="icon">${it.i}</span><span class="label">${it.l}</span><span class="desc">${it.d}</span></div>`;
  }).join('');
  return `<div class="home-screen pb-80">
    <div class="home-hero">
      <span class="home-hero-emoji">🧭</span><h2>未来コンパス</h2>
      <p>自分を知り、働く意味を考え、未来を描こう</p>
      ${type?`<div style="margin-top:10px"><span class="badge" style="background:rgba(79,195,247,0.2);color:var(--primary);border:1px solid var(--primary)">あなたのタイプ: ${type}</span></div>`:''}
    </div>
    <div class="progress-section">
      <div class="progress-label"><span>🔥 探究の進捗</span><span>${pct}%</span></div>
      <div class="progress-bar-wrap"><div class="progress-bar" style="width:${pct}%"></div></div>
    </div>
    <div class="menu-grid">${grid}</div>
    <p style="text-align:center;font-size:12px;color:var(--muted);padding:0 8px 16px">📌 診断からスタートがおすすめ！</p>
  </div>`;
};

S.why_work = () => {
  saveCompleted('why_work');
  const tabs = [
    {label:'💴 経済的理由',body:`
      <h3 style="color:var(--white);margin-bottom:12px">お金を稼ぐということ</h3>
      <div class="reason-card"><div class="reason-num">1</div><div><b style="color:var(--white)">生活費を稼ぐ</b><p style="font-size:13px;color:var(--muted);margin-top:4px">食べる・住む・学ぶためにお金は必要。働くことで自分と家族の生活を支える。</p></div></div>
      <div class="reason-card"><div class="reason-num">2</div><div><b style="color:var(--white)">自立する</b><p style="font-size:13px;color:var(--muted);margin-top:4px">親に頼らず自分で決定できる自由を手に入れる。経済的自立が人生の選択肢を広げる。</p></div></div>
      <div class="reason-card"><div class="reason-num">3</div><div><b style="color:var(--white)">将来に備える</b><p style="font-size:13px;color:var(--muted);margin-top:4px">老後・病気・子育てなど将来のリスクに備えるため。貯蓄・投資・保険が重要になる。</p></div></div>
      <div class="info-block">💡 日本の平均生涯賃金は約2〜3億円。どんな仕事でもスキルと経験で年収は変わる。</div>`},
    {label:'💛 やりがい',body:`
      <h3 style="color:var(--white);margin-bottom:12px">働くことで得られる喜び</h3>
      <div class="stat-row"><div class="stat-icon">🌱</div><div class="stat-text"><h4>成長を実感できる</h4><p>新しいスキルを身につけ、できることが増えていく喜び。</p></div></div>
      <div class="stat-row"><div class="stat-icon">🤝</div><div class="stat-text"><h4>人とつながる</h4><p>職場・顧客・チームとの関係が人生を豊かにする。</p></div></div>
      <div class="stat-row"><div class="stat-icon">🏆</div><div class="stat-text"><h4>達成感・誇り</h4><p>目標を達成したとき、困難を乗り越えたときの充実感は何物にも代えられない。</p></div></div>
      <div class="warn-block">⚠️ 「給料だけ」の仕事を長く続けると燃え尽きやすい。やりがいと報酬のバランスが大切。</div>`},
    {label:'🌍 社会貢献',body:`
      <h3 style="color:var(--white);margin-bottom:12px">仕事が社会をつくる</h3>
      <div class="reason-card"><div class="reason-num">1</div><div><b style="color:var(--white)">社会インフラを支える</b><p style="font-size:13px;color:var(--muted);margin-top:4px">医師・教師・公務員・エンジニアが社会の基盤を維持している。</p></div></div>
      <div class="reason-card"><div class="reason-num">2</div><div><b style="color:var(--white)">問題を解決する</b><p style="font-size:13px;color:var(--muted);margin-top:4px">環境問題・貧困・病気など社会課題を解決するために働く人がいる。</p></div></div>
      <div class="reason-card"><div class="reason-num">3</div><div><b style="color:var(--white)">文化を作る</b><p style="font-size:13px;color:var(--muted);margin-top:4px">芸術・スポーツ・エンタメが人々の心を豊かにする社会を作る。</p></div></div>
      <div class="info-block">🌟 SDGs・社会起業家・NPOなど、社会課題解決を仕事にする人が世界中で増えている。</div>
      <div style="padding-top:8px"><button class="btn btn-primary btn-full" onclick="navigate('job_map')">職業マップを見る →</button></div>`},
  ];
  const btns  = tabs.map((t,i)=>`<button class="tab-btn${i===State.activeTab?' active':''}" onclick="setTab(${i})">${t.label}</button>`).join('');
  const bodies= tabs.map((t,i)=>`<div class="tab-content${i===State.activeTab?' active':''}">${t.body}</div>`).join('');
  return `<div class="screen-anim">
    <div class="section-header"><div class="sh-icon">🤔</div><div><h2>なぜ働くのか</h2><p>仕事の意味を3つの視点で考える</p></div></div>
    <div class="tabs">${btns}</div>${bodies}
  </div>`;
};

S.job_map = () => {
  saveCompleted('job_map');
  const grid = CAREER_CATEGORIES.map(c=>`
    <div class="jm-item" onclick="State.careerCategory='${c.id}';navigate('career_list')">
      <span class="jm-icon">${c.icon}</span><div class="jm-name">${c.name}</div>
    </div>`).join('');
  return `<div class="screen-anim">
    <div class="section-header"><div class="sh-icon">🗾</div><div><h2>日本の職業マップ</h2><p>8つの分野で職業を探る</p></div></div>
    <div class="section-pad"><div class="info-block">日本には約2万種類以上の職業があると言われている。まず大きな分野から探してみよう！</div></div>
    <div class="job-map-grid">${grid}</div>
    <div class="section-pad">
      <div class="warn-block">📌 AIの発展で職業が変わりつつある。「スキル」と「学び続ける力」が将来を守る武器になる。</div>
      <button class="btn btn-primary btn-full mt-12" onclick="navigate('career_world')">全職業を探索する →</button>
    </div>
  </div>`;
};

S.quiz = () => {
  const q   = QUIZ_QUESTIONS[State.quiz.current];
  const tot = QUIZ_QUESTIONS.length;
  const pct = Math.round((State.quiz.current/tot)*100);
  const ans = State.quiz.answers[State.quiz.current];
  return `<div class="screen-anim">
    <div class="quiz-header">
      <div class="quiz-q-num">質問 ${State.quiz.current+1} / ${tot}</div>
      <div class="quiz-progress"><div class="progress-bar-wrap"><div class="progress-bar" style="width:${pct}%"></div></div></div>
      <span class="quiz-category" style="background:${q.color}22;color:${q.color};border:1px solid ${q.color}44">${q.cat}</span>
    </div>
    <div class="quiz-question">${q.q}</div>
    <div class="quiz-choices">
      <button class="quiz-choice${ans==='A'?' selected':''}" onclick="answerQuiz('A')"><span class="choice-badge">A</span><span>${q.a}</span></button>
      <button class="quiz-choice${ans==='B'?' selected':''}" onclick="answerQuiz('B')"><span class="choice-badge">B</span><span>${q.b}</span></button>
    </div>
    ${State.quiz.current>0?`<div style="padding:20px 16px 0"><button class="btn btn-outline" onclick="quizBack()" style="font-size:13px;padding:8px 16px">← 前の質問</button></div>`:''}
    <p style="text-align:center;font-size:12px;color:var(--muted);padding:16px">正直に、直感で選ぼう。正解はない！</p>
  </div>`;
};

S.results = () => {
  const savedType = JSON.parse(localStorage.getItem('mc_result')||'null');
  const savedSc   = JSON.parse(localStorage.getItem('mc_scores')||'{}');
  const type = State.result.type || savedType;
  if (!type) return `<div class="section-pad"><p>先に診断を受けてください。</p><button class="btn btn-primary mt-16" onclick="navigate('quiz')">診断へ</button></div>`;
  const t  = TYPES[type] || TYPES.ENFP;
  const sc = Object.keys(State.result.scores||{}).length ? State.result.scores : savedSc;
  saveCompleted('results');
  const axes = [
    {label:'社交エネルギー',s1:sc.E||0,s2:sc.I||0,v1:'E',v2:'I'},
    {label:'情報スタイル',  s1:sc.S||0,s2:sc.N||0,v1:'S',v2:'N'},
    {label:'判断スタイル',  s1:sc.T||0,s2:sc.F||0,v1:'T',v2:'F'},
    {label:'生活スタイル',  s1:sc.J||0,s2:sc.P||0,v1:'J',v2:'P'},
  ].map(ax=>{
    const dom=ax.s1>=ax.s2?ax.v1:ax.v2;
    const pct=Math.round(Math.max(ax.s1,ax.s2)/(ax.s1+ax.s2||1)*100);
    return `<div class="axis-card"><div class="axis-label">${ax.label}</div><div class="axis-value">${dom}</div><div class="axis-name">${pct}%</div></div>`;
  }).join('');
  return `<div class="screen-anim">
    <div class="result-hero">
      <span class="result-type-badge">${t.emoji}</span>
      <div class="result-type-code">${type}</div>
      <div class="result-type-name">${t.name}</div>
      <div class="result-type-name-en">${t.en}</div>
      <div class="result-desc">${t.desc}</div>
    </div>
    <div class="axes-display">${axes}</div>
    <div class="section-pad">
      <div class="card"><div class="card-title">💪 あなたの強み</div>${t.strengths.map(s=>`<span class="strength-tag">${s}</span>`).join('')}</div>
      <div class="card"><div class="card-title">🌱 成長のポイント</div>${t.growth.map(g=>`<span class="growth-tag">${g}</span>`).join('')}</div>
      <div class="card"><div class="card-title">🎯 向いている職業</div>${t.careers.map(c=>`<div style="padding:6px 0;border-bottom:1px solid var(--border);font-size:14px">• ${c}</div>`).join('')}</div>
      <div class="card"><div class="card-title">📚 おすすめ科目</div>${t.study.map(s=>`<span class="subject-tag">${s}</span>`).join('')}</div>
      <div style="display:flex;gap:10px">
        <button class="btn btn-primary" style="flex:1" onclick="navigate('self_tree')">自己理解の木 →</button>
        <button class="btn btn-outline" style="flex:1" onclick="navigate('career_world')">職業を探す →</button>
      </div>
    </div>
  </div>`;
};

S.self_tree = () => {
  const type = State.result.type || JSON.parse(localStorage.getItem('mc_result')||'null');
  if (!type) return `<div class="section-pad"><p>先に診断を受けてください。</p><button class="btn btn-primary mt-16" onclick="navigate('quiz')">診断へ</button></div>`;
  const t = TYPES[type] || TYPES.ENFP;
  return `<div class="screen-anim">
    <div style="text-align:center;padding:24px 16px;background:linear-gradient(180deg,#0d2137,#0d1b2a);border-bottom:1px solid var(--border)">
      <svg width="200" height="220" viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto">
        <rect x="88" y="155" width="24" height="55" rx="4" fill="#5d4037"/>
        <path d="M88 200 Q60 215 45 210" stroke="#5d4037" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M112 200 Q140 215 155 210" stroke="#5d4037" stroke-width="4" fill="none" stroke-linecap="round"/>
        <ellipse cx="100" cy="130" rx="70" ry="45" fill="#2e7d32" opacity="0.9"/>
        <ellipse cx="100" cy="105" rx="55" ry="40" fill="#388e3c"/>
        <ellipse cx="100" cy="82"  rx="42" ry="32" fill="#43a047"/>
        <ellipse cx="100" cy="62"  rx="30" ry="24" fill="#4caf50"/>
        <ellipse cx="100" cy="46"  rx="20" ry="18" fill="#66bb6a"/>
        <circle cx="62"  cy="118" r="12" fill="#ef5350" opacity="0.9"/>
        <circle cx="138" cy="118" r="12" fill="#ef5350" opacity="0.9"/>
        <circle cx="72"  cy="90"  r="10" fill="#ff9800" opacity="0.9"/>
        <circle cx="128" cy="90"  r="10" fill="#ff9800" opacity="0.9"/>
        <circle cx="100" cy="75"  r="10" fill="#ffd700" opacity="0.9"/>
        <text x="100" y="96" text-anchor="middle" font-size="20">${t.emoji}</text>
      </svg>
      <div style="font-size:16px;font-weight:700;color:var(--white);margin-top:8px">${type} ${t.name}</div>
    </div>
    <div class="section-pad">
      <div class="card"><div class="card-title">🌳 木の見方</div>
        <div style="font-size:13px;color:var(--muted);line-height:1.8">🌱 <b style="color:var(--text)">根</b>：あなたの価値観・性格の土台<br>🪵 <b style="color:var(--text)">幹</b>：あなたの軸・ブレない部分<br>🍃 <b style="color:var(--text)">葉</b>：あなたの得意なこと・強み<br>🍎 <b style="color:var(--text)">実</b>：向いている職業・成果</div>
      </div>
      <div class="card"><div class="card-title">🌱 根（価値観）</div><p style="font-size:13px;color:var(--muted);line-height:1.7">${t.desc}</p></div>
      <div class="card"><div class="card-title">🍃 葉（強み）</div>${t.strengths.map(s=>`<span class="strength-tag">${s}</span>`).join('')}</div>
      <div class="card"><div class="card-title">🍎 実（向いている職業）</div>${t.careers.slice(0,4).map(c=>`<div style="padding:8px 0;border-bottom:1px solid var(--border);font-size:14px">• ${c}</div>`).join('')}</div>
      <div class="card"><div class="card-title">🌱 成長のポイント</div>${t.growth.map(g=>`<span class="growth-tag">${g}</span>`).join('')}</div>
      <button class="btn btn-primary btn-full mt-8" onclick="navigate('skills')">スキルレベルを見る →</button>
    </div>
  </div>`;
};

S.skills = () => {
  const type = State.result.type || JSON.parse(localStorage.getItem('mc_result')||'null');
  const sc   = Object.keys(State.result.scores||{}).length ? State.result.scores : JSON.parse(localStorage.getItem('mc_scores')||'{}');
  if (!type) return `<div class="section-pad"><p>先に診断を受けてください。</p><button class="btn btn-primary mt-16" onclick="navigate('quiz')">診断へ</button></div>`;
  const t = TYPES[type] || TYPES.ENFP;
  const defs=[
    {name:'社交・コミュ力',pct:Math.round((sc.E||0)/4*100),color:'#4fc3f7'},
    {name:'論理的思考力',  pct:Math.round((sc.T||0)/4*100),color:'#81c784'},
    {name:'創造・発想力',  pct:Math.round((sc.N||0)/4*100),color:'#ce93d8'},
    {name:'計画・実行力',  pct:Math.round((sc.J||0)/4*100),color:'#ffb74d'},
    {name:'共感・支援力',  pct:Math.round((sc.F||0)/4*100),color:'#ef9a9a'},
    {name:'観察・分析力',  pct:Math.round((sc.S||0)/4*100),color:'#80deea'},
  ];
  const lv   = Math.ceil(defs.reduce((s,d)=>s+d.pct,0)/100);
  const bars = defs.map(d=>`
    <div class="skill-bar-row">
      <div class="skill-bar-header"><span class="skill-bar-label">${d.name}</span><span class="skill-bar-val">Lv.${Math.max(1,Math.ceil(d.pct/25))}</span></div>
      <div class="skill-bar-wrap"><div class="skill-bar" style="width:${Math.max(8,d.pct)}%;background:${d.color}"></div></div>
    </div>`).join('');
  return `<div class="screen-anim">
    <div class="skill-hero"><div class="skill-char">${t.emoji}</div><div class="skill-char-name">${t.name}</div><div class="skill-char-level">パーティレベル ${lv}</div></div>
    <div class="section-pad">
      <div style="background:var(--card);border:1px solid var(--border);border-radius:var(--radius);padding:16px;margin-bottom:12px">
        <div style="font-size:13px;color:var(--muted);margin-bottom:12px">⚔️ スキルステータス</div>${bars}
      </div>
      <div class="card"><div class="card-title">🏆 特別スキル</div>
        ${t.strengths.map(s=>`<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)"><span style="font-size:18px">✨</span><span style="font-size:14px;color:var(--text)">${s}</span></div>`).join('')}
      </div>
      <button class="btn btn-accent btn-full mt-8" onclick="navigate('career_world')">職業を探しに行く →</button>
    </div>
  </div>`;
};

S.career_world = () => {
  saveCompleted('career_world');
  const grid = CAREER_CATEGORIES.map(c=>`
    <div class="category-card" onclick="State.careerCategory='${c.id}';navigate('career_list')">
      <span class="category-icon">${c.icon}</span>
      <div class="category-name">${c.name}</div>
      <div class="category-count">${(CAREERS_DATA[c.id]||[]).length}職種</div>
    </div>`).join('');
  return `<div class="screen-anim pb-80">
    <div class="section-header"><div class="sh-icon">🌍</div><div><h2>職業ワールド</h2><p>8つの分野から職業を探る</p></div></div>
    <div class="category-grid">${grid}</div>
  </div>`;
};

S.career_list = () => {
  const cat = State.careerCategory;
  const c   = CAREER_CATEGORIES.find(x=>x.id===cat);
  if (!c) { navigate('career_world',false); return ''; }
  const items = (CAREERS_DATA[cat]||[]).map((job,i)=>`
    <div class="career-item" onclick="selectCareer('${cat}',${i})">
      <span class="career-item-icon">${job.icon}</span>
      <div class="career-item-text"><h4>${job.name}</h4><p>${job.en}</p></div>
      <span class="career-arrow">›</span>
    </div>`).join('');
  return `<div class="screen-anim">
    <div class="section-header"><div class="sh-icon">${c.icon}</div><div><h2>${c.name}</h2><p>${(CAREERS_DATA[cat]||[]).length}職種を探る</p></div></div>
    <div class="career-list">${items}</div>
  </div>`;
};

S.career_detail = () => {
  const job = (CAREERS_DATA[State.careerCategory]||[])[State.careerDetailIdx];
  if (!job) { navigate('career_world',false); return ''; }
  const ap = job.appeal||75;
  return `<div class="screen-anim">
    <div class="career-hero">
      <div class="career-hero-icon">${job.icon}</div>
      <div class="career-hero-name">${job.name}</div>
      <div class="career-hero-en">${job.en}</div>
      <div class="career-salary-row">
        <div class="salary-item"><div class="salary-val">${job.salary}</div><div class="salary-label">給与目安</div></div>
        <div class="salary-item"><div class="salary-val">${job.work}</div><div class="salary-label">職場</div></div>
      </div>
    </div>
    <div class="section-pad">
      <div class="card"><div class="card-title">📋 仕事内容</div><p style="font-size:14px;color:var(--text);line-height:1.7">${job.desc}</p></div>
      <div class="card"><div class="card-title">🎓 進学・キャリアパス</div><p style="font-size:14px;color:var(--text);line-height:1.7">${job.path}</p></div>
      <div class="card"><div class="card-title">📚 関連する教科</div><div class="subject-tags">${(job.study||[]).map(s=>`<span class="subject-tag">${s}</span>`).join('')}</div></div>
      <div class="card"><div class="card-title">💫 やりがい指数</div>
        <div class="skill-bar-row">
          <div class="skill-bar-header"><span>適性スコア</span><span style="color:var(--gold)">${ap}%</span></div>
          <div class="skill-bar-wrap"><div class="skill-bar" style="width:${ap}%;background:linear-gradient(90deg,var(--primary),var(--accent))"></div></div>
        </div>
      </div>
      <button class="btn btn-primary btn-full mt-8" onclick="navigate('future_sim')">この職業で未来を見てみる →</button>
    </div>
  </div>`;
};

S.advisor = () => {
  saveCompleted('advisor');
  const type = State.result.type || JSON.parse(localStorage.getItem('mc_result')||'null');
  const ts   = type ? `あなたは「${TYPES[type]?.name||type}」タイプ！` : 'まずは診断を受けてみてね！';
  const msg  = State.advisorTopic ? ADVISOR_MSG[State.advisorTopic]
    : `ほっほっほ！わしはコンパス博士じゃ。\n\n${ts}\n\n何でも聞いておくれ。進路のこと、勉強のこと、将来のこと。\n下のボタンから話題を選ぶんじゃ！`;
  const topics = ADVISOR_TOPICS.map(t=>`
    <button class="topic-btn${State.advisorTopic===t.key?' active':''}" onclick="State.advisorTopic='${t.key}';render()">
      <span class="topic-emoji">${t.emoji}</span><span>${t.label}</span>
    </button>`).join('');
  return `<div class="screen-anim pb-80">
    <div class="advisor-hero"><div class="owl-wrap">🦉</div><div class="advisor-name">コンパス博士</div><div class="advisor-sub">進路探究のAI先生</div></div>
    <div class="speech-bubble">${msg.replace(/\n/g,'<br>')}</div>
    <p style="padding:0 16px 12px;font-size:13px;color:var(--muted)">📌 話題を選んでください</p>
    <div class="advisor-topics">${topics}</div>
  </div>`;
};

S.future_sim = () => {
  saveCompleted('future_sim');
  const p   = FUTURE_PATHS[State.futurePath];
  const age = 17;
  const sel = FUTURE_PATHS.map((fp,i)=>`
    <button class="career-sel-btn${i===State.futurePath?' selected':''}" onclick="State.futurePath=${i};render()">
      <span class="sel-icon">${fp.icon}</span><span class="sel-name">${fp.name}</span>
    </button>`).join('');
  const tl = [
    {cls:'now',icon:'📍',year:`今（${age}歳）`,        title:p.now,       body:'今まさに進路を考えている時期。選択が将来を形作る第一歩。'},
    {cls:'y5', icon:'🌱',year:`5年後（${age+5}歳）`,   title:p.y5.title,  body:p.y5.body},
    {cls:'y10',icon:'🌳',year:`10年後（${age+10}歳）`, title:p.y10.title, body:p.y10.body},
    {cls:'y20',icon:'🏆',year:`20年後（${age+20}歳）`, title:p.y20.title, body:p.y20.body},
  ].map(ti=>`
    <div class="timeline-item">
      <div class="timeline-dot ${ti.cls}">${ti.icon}</div>
      <div class="timeline-content">
        <div class="timeline-year">${ti.year}</div>
        <div class="timeline-card"><div class="timeline-title">${ti.title}</div><div class="timeline-body">${ti.body}</div></div>
      </div>
    </div>`).join('');
  return `<div class="screen-anim pb-80">
    <div class="future-hero"><h2>🔮 未来シミュレーション</h2><p>キャリアパスを選んで、5年後・20年後を見てみよう</p></div>
    <div class="career-selector">
      <p style="font-size:13px;color:var(--muted);margin-bottom:10px">キャリアパスを選ぶ：</p>
      <div class="career-select-grid">${sel}</div>
    </div>
    <div class="timeline">${tl}</div>
    <div class="section-pad">
      <div class="info-block">💡 この先の未来は選択次第で変わる。今の一歩が10年後の自分を作る。</div>
      <button class="btn btn-gold btn-full mt-8" onclick="navigate('ending')">まとめを見る →</button>
    </div>
  </div>`;
};

S.study_link = () => {
  saveCompleted('study_link');
  const sel  = State.studySubject;
  const subj = sel ? SUBJECTS.find(s=>s.key===sel) : null;
  const grid = SUBJECTS.map(s=>`
    <div class="subject-card${sel===s.key?' selected':''}" onclick="State.studySubject='${s.key}';render()">
      <div class="s-icon">${s.icon}</div><div class="s-name">${s.name}</div>
    </div>`).join('');
  const result = subj
    ? `<div class="link-arrows">⬇ この教科を学ぶと…</div>
       <div class="section-pad" style="padding-top:0"><div class="info-block">${subj.msg}</div></div>
       <div class="link-result-cards">${subj.careers.map(c=>`<div class="link-result-card"><span class="lr-icon">→</span><div class="lr-text"><h4>${c}</h4><p>に活かせる</p></div></div>`).join('')}</div>`
    : `<div style="padding:24px;text-align:center;color:var(--muted);font-size:14px">上から教科を選んでね 👆</div>`;
  return `<div class="screen-anim">
    <div class="section-header"><div class="sh-icon">📘</div><div><h2>学びと仕事のつながり</h2><p>教科と職業の関係を知ろう</p></div></div>
    <div class="subject-grid">${grid}</div>${result}
  </div>`;
};

S.ending = () => {
  saveCompleted('ending');
  const type = State.result.type || JSON.parse(localStorage.getItem('mc_result')||'null');
  const t    = type ? TYPES[type] : null;
  const rows = [
    ['探究セクション数', `${State.completed.size} / 6 完了`],
    ['あなたのタイプ',   type ? `${t?.emoji} ${type} ${t?.name}` : '未診断'],
    ['強み',             t ? t.strengths.slice(0,2).join('・') : '診断を受けよう'],
    ['向いている職業',   t ? t.careers.slice(0,2).join('・')   : '診断を受けよう'],
  ].map(([k,v])=>`<div class="summary-row"><span class="summary-key">${k}</span><span class="summary-val">${v}</span></div>`).join('');
  return `<div class="ending-screen screen-anim">
    <span class="ending-emoji">🎓</span>
    <div class="ending-title">探究お疲れさま！</div>
    <div class="ending-sub">自分を知ることが、未来を切り開く第一歩。<br>今日の気づきを大切にしよう。</div>
    <div class="summary-card"><div class="card-title" style="margin-bottom:12px">📋 あなたの探究まとめ</div>${rows}</div>
    ${t?`<div class="card" style="text-align:left;margin-bottom:16px"><div class="card-title">🌟 メッセージ</div><p style="font-size:14px;color:var(--text);line-height:1.8;margin-top:8px">「${t.name}」タイプのあなたへ。<br>${t.desc}<br><br>あなたの強みを活かした職業・進路で、自分らしい人生を歩もう。</p></div>`:''}
    <div style="display:flex;flex-direction:column;gap:10px;width:100%">
      <button class="btn btn-primary btn-full" onclick="resetQuiz();navigate('quiz',false)">もう一度診断する</button>
      <button class="btn btn-outline btn-full" onclick="navigate('home',false)">ホームに戻る</button>
    </div>
  </div>`;
};

// ── Quiz Logic ────────────────────────────────────────────────────
function answerQuiz(choice) {
  State.quiz.answers[State.quiz.current] = choice;
  if (State.quiz.current < QUIZ_QUESTIONS.length-1) { State.quiz.current++; render(); }
  else calcResult();
}
function quizBack() { if (State.quiz.current>0){ State.quiz.current--; render(); } }
function resetQuiz() { State.quiz={current:0,answers:{}}; State.result={type:null,scores:{}}; }
function calcResult() {
  const s={E:0,I:0,S:0,N:0,T:0,F:0,J:0,P:0};
  QUIZ_QUESTIONS.forEach((q,i)=>{
    const a=State.quiz.answers[i]||'A';
    if(q.dim==='EI') a==='A'?s.E++:s.I++;
    if(q.dim==='SN') a==='A'?s.S++:s.N++;
    if(q.dim==='TF') a==='A'?s.T++:s.F++;
    if(q.dim==='JP') a==='A'?s.J++:s.P++;
  });
  const type=(s.E>=s.I?'E':'I')+(s.S>=s.N?'S':'N')+(s.T>=s.F?'T':'F')+(s.J>=s.P?'J':'P');
  State.result={type,scores:s};
  localStorage.setItem('mc_result',JSON.stringify(type));
  localStorage.setItem('mc_scores',JSON.stringify(s));
  saveCompleted('quiz'); saveCompleted('self_tree'); saveCompleted('skills');
  navigate('results');
}

// ── PWA ───────────────────────────────────────────────────────────
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});

// ── Expose globals ────────────────────────────────────────────────
window.navigate     = navigate;
window.goBack       = goBack;
window.selectCareer = selectCareer;
window.answerQuiz   = answerQuiz;
window.quizBack     = quizBack;
window.resetQuiz    = resetQuiz;
window.setTab       = setTab;
window.render       = render;
window.State        = State;

document.addEventListener('DOMContentLoaded', render);

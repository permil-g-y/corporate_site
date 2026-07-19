/**
 * サイト全体の文言・数字・リンクを一元管理するファイル。
 * 文言や数値の変更は原則このファイルのみで完結する。
 *
 * 「TODO(要確認)」が付いている値は未確定情報の仮置き。
 * 確定後にここを書き換えるだけで全ページに反映される。
 */

export const company = {
  nameJa: '合同会社DACHO',
  nameEn: 'DACHO LLC',
  brand: 'DACHO',
  // TODO(要確認): 会社所在地(確定後に差し替え)
  address: '東京都（所在地は確定後に掲載します）',
  // TODO(要確認): 設立年月(確定後に差し替え)
  established: '設立年月は確定後に掲載します',
  // TODO(要確認): 問い合わせ用メールアドレス
  email: 'contact@example.com',
  // TODO(要確認): Instagramの正式URL
  instagram: 'https://www.instagram.com/',
  // TODO(要確認): BuzzScout運営会社の正式社名
  buzzScoutOperator: '関連会社',
} as const;

/**
 * お問い合わせフォームの送信先エンドポイント。
 * TODO(要確認): フォーム送信先(Formspree等)確定後にURLを設定する。
 * 空文字の間はフロントエンドのみの仮動作(送信シミュレーション)になる。
 */
export const CONTACT_FORM_ENDPOINT = '';

export const seo = {
  titleBase: '合同会社DACHO',
  titleTop: '合同会社DACHO | SNS教育・マーケティングで、人と事業の可能性を広げる',
  description:
    '合同会社DACHOは、特化型SNSスクールの運営、オンラインスクール事業の立ち上げ・成長支援、インフルエンサーマーケティングBPOを展開する会社です。企画から制作・運用・改善まで実行し、成果につながる仕組みを構築します。',
} as const;

export const hero = {
  eyebrow: 'SNS EDUCATION & MARKETING',
  copy: 'SNS教育・マーケティングで、\n人と事業の可能性を広げる。',
  sub: '教育事業の立ち上げ・成長支援から、インフルエンサーマーケティングの実行まで。DACHOは、SNSを起点に事業の可能性を形にします。',
  ctaPrimary: { label: '事業内容を見る', href: '#services' },
  ctaSecondary: { label: 'お問い合わせ', href: '#contact' },
} as const;

export const about = {
  label: 'About',
  no: '01',
  headline: 'SNSを起点に、\n事業の可能性を形にする。',
  body: '合同会社DACHOは、特化型SNSスクールの運営、オンラインスクール事業の立ち上げ・成長支援、インフルエンサーマーケティングBPOを展開する会社です。企画だけでなく、制作・運用・改善まで実行し、成果につながる仕組みを構築します。',
} as const;

export type Stat = {
  /** カウントアップ対象の数値 */
  value: number;
  /** 数値の前に付く文字(例: 「月間約」) */
  prefix?: string;
  /** 数値の後に付く単位(例: 「社以上」) */
  suffix: string;
  label: string;
  /** 注釈が必要な場合の記号 */
  noteMark?: string;
};

export const numbers = {
  label: 'Numbers',
  no: '02',
  headline: '数字で見るDACHO',
  stats: [
    { value: 15, suffix: '社以上', label: 'オンラインスクール立ち上げ支援' },
    { value: 4, suffix: '事業以上', label: '事業売却・株式譲渡実績' },
    { value: 30, prefix: '月間約', suffix: '件', label: 'インフルエンサーPR実施件数' },
    {
      value: 18,
      suffix: '万人以上',
      label: 'インフルエンサーデータ',
      noteMark: '※',
    },
  ] satisfies Stat[],
  note: '※ 関連会社が運営するインフルエンサーマッチングサービス「BuzzScout」の登録データです。',
} as const;

export type Service = {
  no: string;
  en: string;
  ja: string;
  description: string;
  scope: string[];
};

export const services = {
  label: 'Services',
  no: '03',
  headline: '3つの事業',
  lead: '教育とマーケティングの両輪で、SNSを事業の成長につなげます。',
  items: [
    {
      no: '01',
      en: 'Education',
      ja: '特化型SNSスクール事業',
      description:
        'グルメ・お出かけ・子育て・ライフスタイルなど、希望のカテゴリに特化したSNS講座を企画・運営。SNSの専門性と発信力を育て、仕事や事業につながる学習機会を提供します。',
      scope: ['講座企画', 'カリキュラム設計', '教材制作', 'コーチング設計', 'コミュニティ運営', '集客設計'],
    },
    {
      no: '02',
      en: 'Consulting',
      ja: 'オンラインスクールコンサルティング',
      description:
        'オンラインスクールの立ち上げから、商品設計、集客、営業、運営、スケール、事業売却まで伴走。Founder・経営者・コンサルタントとしての実務経験を活用します。',
      scope: ['事業設計', '商品設計', '集客導線', 'Web広告', '営業設計', 'CS設計', 'KPI管理', '組織構築', '売却支援'],
    },
    {
      no: '03',
      en: 'Marketing',
      ja: 'インフルエンサーマーケティングBPO',
      description:
        'キャスティングから企画、クリエイティブ制作、投稿ディレクション、CRM運用、レポーティングまでを一気通貫で代行。教育事業を中心に、売上につながるマーケティング体制を構築します。',
      scope: ['リサーチ', 'キャスティング', '条件交渉', '企画', '台本', 'クリエイティブ制作', '投稿管理', 'CRM運用', 'レポート', '改善'],
    },
  ] satisfies Service[],
  detailLink: { label: '事業内容をすべて見る', href: '/services' },
} as const;

export type Achievement = {
  category: string;
  support: string;
  result: string;
  /** 成果のうち強調表示する数値・語句(result内に含まれる文字列) */
  highlight: string;
};

/** TOPページ掲載分(代表4件)。実績ページでは全件から選定して掲載する。 */
export const featuredAchievements = {
  label: 'Achievements',
  no: '04',
  headline: '代表的な実績',
  lead: 'スクール名・企業名は非公開の方針のため、実績はすべて匿名で掲載しています。',
  items: [
    {
      category: '生成AIスクール',
      support: '立ち上げ・成長支援',
      result: 'リリース約1.5年で月商3,000万円規模へ成長後、株式譲渡。',
      highlight: '月商3,000万円',
    },
    {
      category: 'プログラミングスクール',
      support: '成長支援・売却支援',
      result: '年商2億円規模へ成長後、事業譲渡。',
      highlight: '年商2億円',
    },
    {
      category: 'SNSスクール',
      support: '立ち上げ支援',
      result: 'リリース初月に月商1,500万円を達成。',
      highlight: '月商1,500万円',
    },
    {
      category: 'インフルエンサーマーケティング',
      support: 'マーケティングBPO',
      result: 'SNSスクール・AIスクールを支援。提携から3か月で月商1,000万円を突破。',
      highlight: '月商1,000万円',
    },
  ] satisfies Achievement[],
  detailLink: { label: '実績をすべて見る', href: '/works' },
} as const;

/** 実績ページ用の全実績リスト(下層ページ制作時に使用) */
export const allAchievements: Achievement[] = [
  ...featuredAchievements.items,
  {
    category: 'SNSスクール',
    support: '立ち上げ支援',
    result: '立ち上げから4か月で月商1,000万円を突破。',
    highlight: '月商1,000万円',
  },
  {
    category: 'SaaS・ITセールススクール',
    support: '立ち上げ支援',
    result: '立ち上げから3か月で月商500万円を突破。',
    highlight: '月商500万円',
  },
  {
    category: '生成AIフリーランススクール',
    support: '立ち上げ支援',
    result: '立ち上げから2か月で月商1,000万円を突破。',
    highlight: '月商1,000万円',
  },
  {
    category: 'Webデザインスクール',
    support: '新規事業立ち上げ',
    result: '新規事業として立ち上げ、月商500万円規模へ成長。',
    highlight: '月商500万円',
  },
  {
    category: '動画編集スクール',
    support: 'コンサルティング',
    result: 'コンサルティング参画後、売上を約2倍に成長。',
    highlight: '約2倍',
  },
  {
    category: 'Web制作スクール',
    support: 'コンサルティング',
    result: 'コンサルティング参画後、単月黒字化を達成。',
    highlight: '単月黒字化',
  },
];

export const industries = {
  label: 'Industry Experience',
  no: '05',
  headline: '支援経験のある領域',
  lead: '教育事業を中心に、幅広い領域での立ち上げ・成長を支援してきました。',
  items: ['AI', 'SNS', '韓国語', '動画編集', 'Webデザイン', 'プログラミング', 'AWS', '英会話'],
} as const;

export const whyDacho = {
  label: 'Why DACHO',
  no: '06',
  headline: 'DACHOが選ばれる理由',
  items: [
    {
      title: '立ち上げから成長・売却までの経験',
      body: '事業をゼロから立ち上げ、成長させ、売却まで導いた経験をもとに、フェーズごとに最適な打ち手を提案します。',
    },
    {
      title: '戦略だけでなく制作・運用まで実行',
      body: '計画や助言にとどまらず、制作・運用・改善までを自ら実行。成果につながるまで伴走します。',
    },
    {
      title: '教育事業における豊富な支援経験',
      body: 'オンラインスクールを中心とした15社以上の支援経験から、教育事業特有の設計・運営ノウハウを蓄積しています。',
    },
    {
      title: 'データを活用したインフルエンサー選定と改善',
      body: '関連会社が運営するインフルエンサーデータを活用し、根拠のあるキャスティングと継続的な改善を行います。',
    },
  ],
} as const;

export const contact = {
  label: 'Contact',
  no: '07',
  headline: 'お問い合わせ',
  lead: '事業のご相談、キャスティングのご依頼、その他のお問い合わせはこちらからお気軽にご連絡ください。内容を確認のうえ、担当者よりご返信いたします。',
} as const;

/** ナビゲーション(TOP制作フェーズではページ内アンカー中心) */
export const nav = {
  header: [
    { label: 'About', labelJa: '会社概要', href: '/#about' },
    { label: 'Services', labelJa: '事業内容', href: '/#services' },
    { label: 'Achievements', labelJa: '実績', href: '/#achievements' },
    { label: 'Contact', labelJa: 'お問い合わせ', href: '/#contact' },
  ],
  footerPages: [
    { label: '会社概要', href: '/company' },
    { label: '事業内容', href: '/services' },
    { label: '実績', href: '/works' },
    { label: 'お問い合わせ', href: '/contact' },
  ],
  footerLegal: [
    { label: '特定商取引法に基づく表記', href: '/legal' },
    { label: 'プライバシーポリシー', href: '/privacy' },
  ],
} as const;

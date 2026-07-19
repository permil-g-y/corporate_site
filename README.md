# 合同会社DACHO コーポレートサイト

SNS教育・マーケティング事業を展開する合同会社DACHOのコーポレートサイト。

## 技術構成

- [Astro](https://astro.build/) — 静的サイトジェネレータ(ゼロJSデフォルト・高速)
- 素のCSS(デザイントークンをCSSカスタムプロパティで管理)
- TypeScript(コンテンツデータの型管理)

## 開発

```bash
npm install
npm run dev      # 開発サーバー (http://localhost:4321)
npm run build    # 本番ビルド (dist/)
npm run preview  # ビルド結果のプレビュー
npm run check    # 型チェック
```

## コンテンツの更新

文言・数字・実績・リンクは `src/data/site.ts` に集約しています。
原則としてこのファイルの編集のみでサイト全体に反映されます。

未確定情報(住所・設立年月・メールアドレス・Instagram URL・フォーム送信先など)は
`TODO(要確認)` コメント付きで仮置きしています。確定後に同ファイルを更新してください。

## ディレクトリ構成

```
src/
├── data/site.ts        # 全文言・数字・実績・ナビゲーション(一元管理)
├── styles/global.css   # デザイントークン・共通スタイル
├── layouts/            # ページレイアウト
├── components/         # セクションコンポーネント
└── pages/              # ルーティング(index = TOP)
```

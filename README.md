# Global Engineer Week 10 — “My Context” Includes You

## パーソナルAI・ウェアラブルと「同意していない他人」

麗澤大学工学部「Global Engineer」Week 10 中間担当授業（30分：導入10分［冒頭英語］・参加活動15分・振り返り5分）向けの 18フレーム構成インタラクティブ Web スライドおよび進行資料です。  
常駐型パーソナルAIエージェントと2026年のウェアラブル機器がもたらす恩恵と、「本人の Allow だけで巻き込まれる第三者」という構造的な見落としを、4段階ネットワークグラフ・日米欧3地域比較・ライブ投票／設計ボードを通して全員で議論します。

## 公開スライド（GitHub Pages 予定）

- 公開予定URL: `https://novelsavage.github.io/global-engineer-midterm/`

`main` ブランチ直下（`.nojekyll` 配置）からそのまま静的配信できます。ビルドツール・外部API・APIキーは一切不要です。

![4ページ目のネットワークグラフ](docs/slide-04.webp)

4ページ目では、中央の発表者と青いAIエージェントのカード、緑の連携サービスを線で結んでいます。

## 構成（全18フレーム・30分）

| フレーム | フェーズ | 言語 | 概要 | 時間目安 |
| --- | --- | --- | --- | --- |
| `01–02` | 導入（タイトル・告白） | **EN** | 問いの反転（“My Context” Includes You）とヘビーユーザー当事者としての告白 | 00:00–01:40 |
| `03` | ネットワーク Step 1 | **EN** | 常駐AIエージェント層（Muse / OpenAI Dots / Hermes / LLM-Wiki） | 01:40–02:30 |
| `04` | ネットワーク Step 2 | JA/EN | デジタル全連携（Slack / Gmail / Calendar / Drive / GitHub / Money Forward） | 02:30–03:30 |
| `05` | ネットワーク Step 3 | JA | 2026年物理ウェアラブル層（Plaud Note・NotePin / Ray-Ban Meta / Muse Charm） | 03:30–04:30 |
| `06` | ネットワーク Step 4 | JA | 赤い反転：本人のみ `✓ Allow`、外環8領域の無同意の第三者（`✕ NO CONSENT`） | 04:30–05:30 |
| `07–08` | 構造変化・転換点 | JA | 「1人の同意＝周囲全員のデータ」への変化とグローバル比較の問い | 05:30–06:35 |
| `09–12` | 3地域比較 | JA | US（州法ねじれ＋規約委譲）／EU（HmbBfDI 2026）／Japan（APPI空白＋「空気」の空振り）とマトリクス | 06:35–09:20 |
| `13` | 立場提示 | JA | 恩恵（認知負荷・障害支援）vs 見落とし（雑談・弱音の自由）と **Bystander-Centered Design** | 09:20–10:00 |
| `14–15` | 参加活動A（投票） | JA | 5つのリアル仮想場面（S1–S5）に対するライブ3択投票ボード（○ OK / △ 条件つき / × NG） | 10:00–18:00 |
| `16` | 参加活動B（設計） | JA | 4つの設計レバー（Notice / Local Filter / Appeal / Governance）投票＋ライブメモ欄 | 18:00–25:00 |
| `17–18` | 振り返り・結び | JA/EN | 2つの振り返り問い、期末展示（体験型インスタレーション）への接続、検証済み一次出典一覧 | 25:00–30:00 |

## 日本語 / English

画面右下の **JP / EN** で表示言語を切り替えられます。切り替え後もスライド番号と投票結果を引き継ぎます。[英語版を直接開く](https://novelsavage.github.io/global-engineer-midterm/?lang=en)

![英語表示の4ページ目](docs/slide-04-en.webp)

英語表示では、連携グラフのラベル、発表メモ、投票ボードも英語になります。

## ローカルで開く

```bash
python3 -m http.server 8890 --bind 127.0.0.1
```

ブラウザで `http://127.0.0.1:8890/` を開きます。`?clean` を付けると右下の操作バーを隠して純粋な投影画面にできます。

### 操作一覧

| 操作 | キー / ジェスチャ |
| --- | --- |
| 次のスライド | `→`、`Space`、`PageDown`、左スワイプ |
| 前のスライド | `←`、`PageUp`、`Backspace`、右スワイプ |
| 最初 / 最後へ移動 | `Home` / `End` |
| 発表メモ・冒頭英語・全出典ドロワー | `N`（ドロワー内タブで切替） |
| 全18フレーム一覧モーダル | `O` |
| 全画面表示の切替 | `F` |
| ドロワー・一覧を閉じる | `Esc` |
| 投票・設計ボード（Frames 15–16） | 各ボタンをクリックで集計・カード拡大・ライブメモ追記（ブラウザの `localStorage` に自動保存、入力欄フォーカス中はキーボードショートカットを自動無効化） |

## データ・事実・プライバシーの境界

### 検証済み一次資料（Verified · HTTP 200 確認済み：2026-12-01）
- **HmbBfDI（ドイツ・ハンブルク州データ保護監督官・2026年9月／11月）**: [Ray-Ban Meta AI Glasses 最終報告書（EN PDF）](https://datenschutz-hamburg.de/fileadmin/user_upload/HmbBfDI/Datenschutz/Informationen/260910_HmbBfDI_Abschlussbericht_Ray_Ban_Meta_AI_Glasses_EN.pdf)、[公式発表](https://datenschutz-hamburg.de/news/ray-ban-meta-ai-glasses-hmbbfdi-legt-technischen-und-datenschutzrechtlichen-pruefbericht-vor)、[Smart Glasses 利用チェックリスト（EN PDF）](https://datenschutz-hamburg.de/fileadmin/user_upload/HmbBfDI/Datenschutz/Informationen/261113_Information_Checkliste_EN.pdf)
- **OpenAI（2026年9月29日発表・11月3日更新）**: [Introducing dots](https://openai.com/index/introducing-dots/) / [DevDay 2026 Recap](https://openai.com/index/devday-2026-recap/)
- **Meta（2026年9月24日）**: [The Biggest News From Connect 2026（Muse & Muse Charm）](https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/) / [日本語版ニュース](https://about.fb.com/ja/news/2026/09/meta-connect-2026-everything-we-announced/)
- **Plaud（現行）**: [Privacy Policy](https://www.plaud.ai/policies/privacy-policy) / [Terms of Service](https://www.plaud.ai/policies/terms-of-service)
- **RCFP / Cornell LII（米国録音同意法）**: [Reporter's Recording Guide — California (Cal. Penal Code § 632)](https://www.rcfp.org/reporters-recording-guide/california/) / [State Overview](https://www.rcfp.org/reporters-recording-guide/) / [Illinois](https://www.rcfp.org/reporters-recording-guide/illinois/) / [18 U.S.C. § 2511](https://www.law.cornell.edu/uscode/text/18/2511)
- **個人情報保護委員会（PPC・現行）**: [ガイドライン（通則編）](https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/) / [個人情報保護法Q&A](https://www.ppc.go.jp/personalinfo/faq/APPI_QA/)

### 解釈・仮定・プライバシー境界
- 各国の制度比較は授業での構造整理を目的とした一般解説であり、**法的助言（Legal Advice）ではありません**。
- `Bystander-Centered Design` の提案は発表者の見解であり、Frames 15–16 の5シナリオ（S1–S5）および4設計レバー（L1–L4）は授業議論用の仮想設定です。
- 実際の Slack・メール本文、第三者の実名・連絡先・顔写真などの機微情報はリポジトリ内に一切含めていません。

## 画像・ロゴクレジット

- `assets/mori-icon.jpg`: 発表者本人アイコン（Moriumi Maeda / GitHub [`@novelsavage`](https://github.com/novelsavage)）
- `assets/muse-mu.mp4`, `assets/icons/muse.png`: 本人所有の Muse（μ）アバター素材
- `assets/icons/dots.png`: 本人画面収録の OpenAI Dots アバター素材
- `assets/icons/hermes.png`: NousResearch [`hermes-agent`](https://github.com/NousResearch/hermes-agent) 公式アイコン
- `assets/icons/wiki.png`: [Obsidian](https://obsidian.md/) 公式ロゴ
- `assets/icons/slack.png`, `gmail.png`, `calendar.png`, `drive.png`, `github.png`, `moneyforward.png`: 各サービスの公式ブランドロゴ（Wikimedia Commons / GitHub Primer Octicons / 公式アプリアイコンより教育発表での参照用途として引用）
- `assets/icons/chrome.png`, `spotify.png`, `instagram.png`, `tailscale.png`, `health.png`, `vercel.png`, `cloudflare.png`, `supabase.png`: 各サービスの公式ブランドロゴ（Google Chrome / Spotify / Instagram / Tailscale は Wikimedia Commons、Health Connect は [Android Developers 公式アセット](https://developer.android.com/health-and-fitness/guides/health-connect/design/ui-guidelines)、Vercel は Simple Icons、Cloudflare は [`cloudflare/cloudflare-docs`](https://github.com/cloudflare/cloudflare-docs)、Supabase は [`supabase/supabase`](https://github.com/supabase/supabase) 公式リポジトリより教育発表での参照用途として引用）
- `assets/icons/plaud.png`: [Plaud 公式ストア](https://jp.plaud.ai/) Plaud NotePin 製品画像
- `assets/icons/rayban.png`: [Meta Newsroom](https://about.fb.com/news/) Ray-Ban Meta 公式プレス画像
- `assets/icons/charm.png`: Meta Connect 2026 発表の Muse Charm 製品画像（[GIGAZINE 報道記事](https://gigazine.net/news/20260924-meta-muse-charm/)より参照）

## ファイル構成

- `index.html`, `deck.css`, `deck.js` — 18フレーム本体（`LINE Seed JP`・Material 3 トーナルスタイル）、FLIP遷移、ライブ投票・設計ボード、メモ/出典ドロワー
- `graph.js` — Frames 03–06 用の4段階パーソナルAIネットワークグラフ描画エンジン
- `data/sources-and-notes.js` — 検証済み一次出典一覧、冒頭英語スクリプト、全18フレーム発表・ファシリ台本
- `FACILITATION_PLAN.md` — 提出・印刷用の1ページ進行計画＋一次出典一覧
- `PLAN.md` — 18フレーム構成案・4段階グラフ演出・期末展示への接続メモ
- `assets/mori-icon.jpg`, `assets/muse-mu.mp4`, `assets/icons/*.png` — 本人アイコン、Muse動画、各種ロゴ・製品画像

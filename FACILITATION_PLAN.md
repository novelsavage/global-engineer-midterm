# Facilitation Plan — Global Engineer Week 10 Mid-term Session

> **One-Page Facilitation Plan & Verified Primary Sources**（提出・印刷用）

## 1. セッション概要

| 項目 | 内容 |
| --- | --- |
| **タイトル (EN)** | “My Context” Includes You — Personal AI Agents, Wearables, and Unconsented Others |
| **タイトル (JA)** | 「俺のコンテキスト」に、あなたは同意していない — パーソナルAI・ウェアラブルと無同意の第三者 |
| **発表者** | Moriumi Maeda（前田森海 / 麗澤大学工学部） |
| **実施日・時間枠** | 2026年12月1日（火） / 30分（導入 10分・参加活動 15分・振り返り 5分） |
| **公式テーマ枠** | Technology, Society & Global Engineering（最新AIの恩恵・見落とし・日米欧の制度差・エンジニアの設計責任） |
| **想定参加者** | クラスメイト4名（Renya / Kairu / Aoi / Shizuma）＋ Yoh 先生（少人数・全員参加対話型） |
| **スライド公開予定** | `https://novelsavage.github.io/global-engineer-midterm/`（静的HTML/CSS/JS・全18フレーム） |

---

## 2. 中心の問い・発表者の立場

- **中心の問い**: 自分の生活を助けるために導入したパーソナルAIやウェアラブルが、目の前の友人・クラスメイト・すれ違う第三者の声・顔・メッセージを「本人の同意なしに」取り込むとき、ルールは誰が決め、巻き込まれる側は誰がどう止められるのか？
- **恩恵（Benefits）**: 常駐AIエージェント（Muse / OpenAI Dots / Hermes / LLM-Wiki）＋デジタル連携（Slack / Gmail / Calendar / Drive / GitHub / Money Forward）＋物理ウェアラブル（Plaud / Ray-Ban Meta / Muse Charm）は、記憶・整理の認知負荷を大きく下げ、さらに視覚・聴覚・記憶の障害支援としても切実な価値を持つ。発表者自身がヘビーユーザー（当事者）であり、全面禁止論ではなく便利さを認めた上で議論する。
- **見落とし（Overlooked）**: 従来の「1人の同意＝1人のデータ」は崩れた。現行UIで「Allow」を押すのは**アカウント所有者本人だけ**だが、その先には一言も同意していない8領域の第三者（ゼミ仲間・教員、今日のクラス4人、就活先・取引先、友人・家族、対面会話相手、カフェの隣席、大学のすれ違う人、電車の乗客）が含まれる。記録されずに雑談・弱音・未完成の考えを言える自由が見落とされている。
- **トレードオフ**: 透明性・事前同意・ローカルフィルタ・第三者Opt-outを強めるほど、常時記録の摩擦ゼロな利便性やクラウド横断検索の精度は落ちる。
- **発表者の立場 — `User-Centered` → `Bystander-Centered Design`**: 「全面禁止」は非現実的で、「利用者のマナー任せ」も必ず破綻する。使う本人だけでなく「巻き込まれる隣人」を中心に置き、**Notice（見える合図）・Local Filter（ローカル最小化）・Appeal（第三者Opt-out）・Governance（法・組織ルール）**の設計レバーで歯止めを組み込むべきである。

---

## 3. 30分タイムテーブル

| 時間 | フェーズ | 言語 | 進行内容とねらい |
| --- | --- | --- | --- |
| **00:00–02:30** | **導入① 当事者の告白** | **EN** | 冒頭を平易な英語で開始。自分がヘビーユーザーであることを告白し、24時間常駐するAIエージェント層（Frames 01–03）を示す。 |
| **02:30–06:10** | **導入② 4段階ネットワーク展開と構造変化** | JA | デジタル全連携（6サービス）→ 2026年物理ウェアラブル3種 → 赤破線で無同意の第三者8領域が出現する構造を可視化し、「1人のAllow＝周囲全員のデータ」への変化を整理する（Frames 04–07）。 |
| **06:10–09:20** | **導入③ グローバル比較（US / EU / JP）** | JA | 優劣ではなく背景と構造の違いとして比較。US（州ごとのOne-party vs All-partyねじれ＋規約の利用者丸投げ）／EU（HmbBfDI 2026：個人にもGDPR・AI学習未解除で家庭内例外消滅・小LEDは不十分）／JP（APPIは事業者中心・強制シャッター音型の「空気」が見えない記録に空振り）。共通の穴（気づく手段とAppealの不在）を抽出（Frames 08–12）。 |
| **09:20–10:00** | **導入④ トレードオフと立場** | JA | Benefits vs Overlooked を示し、`Bystander-Centered Design` の立場を提示して後半ワークへ接続（Frame 13）。 |
| **10:00–18:00** | **参加活動A：5シナリオ投票ボード** | JA | 5つのリアルな仮想場面（**S1** Slack自動巡回 / **S2** メール・DM自動記憶 / **S3** カフェで録音ウェアラブル / **S4** 電車・キャンパスで眼鏡カメラ / **S5** 障害・生活支援の常時AI）について全員同時挙手（○ OK / △ 条件つき / × NG）→ 画面でライブ集計し、票が割れた2〜3問の理由を議論（Frames 14–15）。 |
| **18:00–25:00** | **参加活動B：4つの設計レバー選定** | JA | エンジニアとして足すべき1つの歯止め（**L1** 見える合図 / **L2** ローカル最小化 / **L3** 第三者Opt-out / **L4** 法・組織ルール）をトレードオフ込みで選び、出た案を画面のライブメモ欄にリアルタイム記録（Frame 16）。 |
| **25:00–28:30** | **振り返り① 全員の一言回収** | JA | 2つの問い（①30分前と比べて自分の境界線は動いたか？ ②使わない隣人を守る設計は何から始められるか？）から答えやすい1問を全員（4名＋先生）より一言ずつ回収（Frame 17）。 |
| **28:30–30:00** | **振り返り② 結び・期末接続** | JA/EN | 議論を1行に束ね、期末展示（この非対称な体験を触って体感できるインタラクティブ・インスタレーション）への展開と一次出典を提示して英語で締める（Frame 18）。 |

---

## 4. 全員参加の工夫と時間調整の安全策

- **全員参加の仕組み**:
  - Part A の5シナリオは全員同時挙手から始め、最初の発言ハードルを下げる。票が割れた問題で「少数派」や「△ 条件つき」から順番に指名し、Renya / Kairu / Aoi / Shizuma の4名全員へ最低1回は均等にパスを回す。最後に Yoh 先生へ国際比較・大学運用の観点からコメントを仰ぐ。
- **議論が伸びたときの安全策（タイムキーピング）**:
  - 5シナリオすべてを均等に掘らない。全員一致したシナリオは15秒で確認して次へ進み、**票が割れた2〜3問（特に S1 / S3 / S4→S5 の変化）だけ**深掘りする。
  - **18:00 をハードカット**として必ず Part B（設計レバー）へ進む。Part B が押した場合は「絶対に残すべき1レバー＋削る1レバー」に絞って **25:00 厳守で振り返りへ切り替える**。
- **場が静かなときの切り返し質問**:
  - 抽象論を避け、当事者化する問いへ切り替える：
    1. 「もし今この教室での雑談を、俺のノートPCと眼鏡が自動で要約してクラウドに入れてたら、一番イヤな瞬間はどこ？」
    2. 「『相手が友達ならOK／知らない人ならNG』と『テキストならOK／声や顔ならNG』、どっちの軸が大きい？」
    3. 「4つの設計レバーのうち、バッテリーや手間を考えて『最初に削る1つ』を選ぶならどれ？」

---

## 5. 検証済み一次出典一覧（HTTP 200 確認済み：2026-12-01）

1. **HmbBfDI (2026-09-10) [EU / Germany]** — *Final Report on the Technical and Data Protection Review of the Ray-Ban Meta AI Glasses*（英語版PDF）  
   URL: `https://datenschutz-hamburg.de/fileadmin/user_upload/HmbBfDI/Datenschutz/Informationen/260910_HmbBfDI_Abschlussbericht_Ray_Ban_Meta_AI_Glasses_EN.pdf`  
   公式ニュース: `https://datenschutz-hamburg.de/news/ray-ban-meta-ai-glasses-hmbbfdi-legt-technischen-und-datenschutzrechtlichen-pruefbericht-vor`  
   *要点*: 個人でも家族・親しい友人の範囲を超えればGDPR対象。AI学習未オプトアウト時は家庭内例外が適用不可で共同管理者になり得る点、外向きLEDだけでは透明性義務を満たさない点、視覚障害者の社会参加等の正当な利益の検討、アプリDB内の未稼働な顔認識関連テーブル構造を報告。
2. **HmbBfDI (2026-11-13) [EU / Germany]** — *Checklist for Influencers: Data Protection When Using Meta Ray-Ban AI Glasses*（英語版PDF）  
   URL: `https://datenschutz-hamburg.de/fileadmin/user_upload/HmbBfDI/Datenschutz/Informationen/261113_Information_Checkliste_EN.pdf`  
   *要点*: AI学習オプトアウト、目的具体化、事前同意と撤回連絡先、LED以外の明示通知（腕章・ベスト・表示板等）、トイレ・更衣室・病院・学校・介護施設・礼拝所での電源オフ、公開前ぼかし、定期削除、説明責任など10項目を明記。
3. **OpenAI (2026-09-29 / 更新 2026-11-03) [US / Global]** — *Introducing dots*（DevDay 2026 公式発表）  
   URL: `https://openai.com/index/introducing-dots/`（総括: `https://openai.com/index/devday-2026-recap/`）  
   *要点*: 専用クラウドPCで24/7稼働し4,000超のアプリに接続する常駐エージェント「dots」、接続済みアプリを非操作時に read-only で自動巡回する「proactive research」、アカウント所有者向けの権限・承認設計（Custom Rules / Activity View）。
4. **Meta (2026-09-24) [US / Global]** — *The Biggest News From Connect 2026*（公式ニュースルーム）  
   URL: `https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/`（日本語版: `https://about.fb.com/ja/news/2026/09/meta-connect-2026-everything-we-announced/`）  
   *要点*: パーソナルAI「Muse」への独自メールアドレス付与、WhatsApp・AIグラス統合、およびリアルタイム音声対話ポケットデバイス「Muse Charm」の発表。
5. **Plaud (2026 現行) [Global]** — *Privacy Policy* / *Terms of Service*  
   URL: `https://www.plaud.ai/policies/privacy-policy` / `https://www.plaud.ai/policies/terms-of-service`  
   *要点*: 事前の明示的同意なきAI学習禁止およびLLMプロバイダとの学習禁止・限定保持契約、話者識別のための声紋特徴量生成、APPI上の権利を明記。一方、録音時の相手への通知・同意取得と現地法遵守は利用者側の責任・配慮に委ねている。
6. **Reporters Committee for Freedom of the Press / Cornell LII (現行) [US]** — *Reporter's Recording Guide (California / Illinois / State Overview)* & *18 U.S.C. § 2511*  
   URL: `https://www.rcfp.org/reporters-recording-guide/california/`（全米: `https://www.rcfp.org/reporters-recording-guide/`、IL: `https://www.rcfp.org/reporters-recording-guide/illinois/`、連邦法条文: `https://www.law.cornell.edu/uscode/text/18/2511`）  
   *要点*: 米国連邦法および多数州の One-party consent と、カリフォルニア州刑法632条（公開の場等の除外を除き機密会話の全員同意を要求し刑事罰・民事賠償を規定）やイリノイ州等の All-party consent の分断構造。
7. **個人情報保護委員会（PPC）(現行) [Japan]** — *個人情報の保護に関する法律についてのガイドライン（通則編）* / *個人情報保護法Q&A*  
   URL: `https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/` / `https://www.ppc.go.jp/personalinfo/faq/APPI_QA/`  
   *要点*: APPIの主要義務対象である「個人情報取扱事業者」は個人情報データベース等を「事業の用に供している者」（Q1-51等）。純粋な私的利用は同法の直接規制外となりやすく、無断撮影・録音や公開は民法上の肖像権・プライバシー権侵害や場の規範で問題化しやすい。

### 根拠・見解・プライバシーの境界注記
- **事実と解釈・仮定の区別**: 上記1〜7は一次資料に基づく確定事実である。各地域の構造比較は本授業での整理を目的とした一般解説であり**法的助言（Legal Advice）ではない**。`Bystander-Centered Design` の提案は発表者の見解であり、後半ワークの5シナリオ（S1〜S5）は議論用の仮想設定である。
- **画像クレジットとプライバシー境界**: 本スライド内の本人アイコンは `assets/mori-icon.jpg`（発表者本人 / GitHub `@novelsavage`: `https://github.com/novelsavage`）のみを使用。実際のSlack/メール本文、第三者の実名・連絡先・顔写真などの機微情報は一切収録していない。

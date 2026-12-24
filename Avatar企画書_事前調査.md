# Avatar 企画書 — 代理体験システム

Dec 14, 2026 · @dgkim

## エグゼクティブサマリー

Avatarは、現地に行けない「操作者」が、現地にいる人間の「Avatar」を遠隔から指示して歩かせ、360°映像・音声・AI支援を通じて展示会などをリアルに代理体験するシステムである。

- **構成**：第1部「技術編」でリアル感と費用のトレードオフ（グレード S〜C）と装備の選択肢を、第2部「需要・事業編」で競合、ユースケース、YouTuber モデル、販売戦略を扱う。
- **競合**：現在も有償サービスを続ける直接の競合は Avatour（企業向けの 360° 現場確認、月額 149 ドルから）。他の事例は参考にとどめる。
- **技術の論点**：ベストリアリティ（立体 8K 撮影＋高精細 MR HMD、主要機材だけで約 9,400 ドル）からノーマル（スマホ＋ブラウザ）まで幅がある。どのグレードを標準にするかは、用途と価格帯で決める。
- **需要の論点**：B2B の展示会視察に加え、YouTuber が Avatar になり多数の視聴者が操作に参加するモデルを検討する。認知の拡大と Avatar 役の人材確保を同時に狙える。
- **始め方**：B2B 先行・YouTube 先行・両輪のどれで始めるかは未決。

## 背景と課題

展示会・店舗・観光地・工場は「その場にいる人」しか情報と体験を得られず、距離・時間・身体条件が参加の壁になっている。

既存の代替手段には次の限界がある。

| 手段 | 限界 |
| --- | --- |
| ビデオ通話で同行してもらう | 視点が同行者の頭の向きに縛られ、見たい所を見られない。揺れで酔いやすい |
| 録画・写真の共有 | リアルタイムで質問・寄り道ができない |
| オンライン展示会・バーチャルツアー | 事前に作られた範囲しか見られず、偶然の出会いがない |
| 遠隔操作ロボット | 階段・混雑・人の流れに弱く、パンフレット受け取りや名刺交換ができない。設置場所が限られる |

### 用語定義

| 用語 | 定義 |
| --- | --- |
| 操作者 | 現地に行けず、体験を依頼し遠隔から指示する人 |
| Avatar | 依頼を受けて現地に行き、撮影機材を身に着けて操作者の指示どおりに動く人 |
| セッション | 1 回の依頼に対応する、開始から終了までの代理体験 |
| 現地キット | Avatar が装着する 360°カメラ、通信機器、イヤホン、表示デバイス一式 |

研究分野では、同じ構図を Body（現地の人）と Ghost（遠隔の人）と呼ぶ枠組み「JackIn」が提唱されている（[論文](https://dx.doi.org/10.1145/2582051.2582097)）。

## コンセプトと提供価値

コンセプトは「あなたの代わりに歩き、あなたの目になる」。操作者が見る方向・行き先・話す相手を決め、Avatar はその身体を貸す。

設計の論点（仮説）：

1. **視点を誰が決めるか**：360° 映像を Avatar の頭の向きから切り離し、操作者が自由に見回す。JackIn Head が示した方式。一方、Avatar の視線をそのまま立体で共有する方式（メガネ型ステレオカメラなど）は「一緒に見ている」一体感が強い。どちらを軸にするかは「装備の選択肢」で比較する。
2. **指示は曖昧にしない**：音声に加え、映像上の指差し・定型コマンド・地図上の目的地で指示する。Avatar は「指示に従うこと」に集中できる。
3. **体験を資産にする**：セッション終了後に、録画・ブース別メモ・AI 要約・3D 再現を操作者に渡す。

| 関係者 | 提供価値 |
| --- | --- |
| 操作者 | 移動なしで現地を自分の意思で回れる。出張費と時間を削減。記録が残る |
| Avatar | 空き時間を使った収入機会。専門知識（業界知識・語学）を活かせる |
| 展示会主催者・出展者 | 来場できない層への到達。リモート来場者データの取得 |
| 店舗・観光地・工場 | 遠隔からの集客と、来訪前の検討材料の提供 |

# 第1部　技術編：リアル感と費用のトレードオフ

## リアル感グレード案

リアル感と費用の組み合わせを、最高級の「S：ベストリアリティ」から最も安い「C：ノーマル」までの 4 段階に整理した。どれか 1 つに決めるのではなく、用途や価格帯ごとに使い分ける前提である。

| グレード | 体験のイメージ | Avatar 側の主な機材 | 操作者側 | 主な機材の参考価格（米国定価） | 開発・運用の負担 | 向く用途 |
| --- | --- | --- | --- | --- | --- | --- |
| S：ベストリアリティ | 高精細な立体映像で、商品や機械の質感・奥行きまで分かる。終了後に 3D で見直せる | シネマカメラ＋二眼魚眼レンズ（立体 180°、最大 8K）、360° カメラ併用、立体音響マイク、複数回線の束ね | 高精細 MR HMD | [Canon EOS R5 C VR キット 約 5,699 ドル](https://hotrodcameras.com/collections/deals-savings/products/canon-eos-r5-c-vr-creator-kit-with-rf-5-2mm-f-2-8-dual-fisheye-lens)、[Vision Pro 3,700 ドルから](https://www.uploadvr.com/apple-raises-the-price-of-most-products-including-vision-pro/) | 大きい。立体映像のライブ配信処理を自社で作る必要がある。機材が重く Avatar の負担も大きい | 高額な工場視察、高級品の買い物、不動産の内見 |
| A：ハイ | 人の目の高さの立体映像と、360° の見回しを切り替えられる | メガネ型ステレオカメラ（試作）または小型ステレオカメラ、360° カメラ | VR HMD | [Acer SpatialLabs Eyes 549 ドル](https://itc.ua/en/news/acer-spatiallabs-eyes-stereo-camera-new-for-creating-3d-content-and-3d-video-calls)、[Insta360 X5 549.99 ドル](https://www.insta360.com/blog/news/insta360-launches-X5-360-action-cam.html)、[Meta Quest 3 599.99 ドル](https://www.meta.com/affiliates/EdabaNAs3) | 中〜大。左右 2 系統の同期と切り替え UI が必要 | B2B の展示会視察、観光 |
| B：スタンダード | 360° を自由に見回せる。立体感はない | 360° カメラ（頭部・肩）、スマホ、イヤホン | ブラウザ、スマホ、VR HMD（任意） | [Insta360 X5 549.99 ドル](https://www.insta360.com/blog/news/insta360-launches-X5-360-action-cam.html) | 中。市販品と既存の配信技術で作れる | 展示会視察、YouTube での配信 |
| C：ノーマル | ビデオ通話に近い。見る方向は Avatar 任せ | スマホ＋ジンバル、イヤホン | ブラウザ、スマホ | 既存のスマホ＋市販ジンバル | 小さい。すぐに始められる | 個人の買い物代行、お試し利用、通信が弱い場所の予備 |

グレードは Avatar 側と操作者側で別々に選べる。例えば Avatar が S の機材で撮り、操作者はブラウザで見てもよい。ただしその場合、立体感は操作者に届かない。

### グレードで差が出る点

- **立体感**：S と A だけが得られる。この 2 つは操作者側に立体表示できる機器（HMD や裸眼 3D ディスプレイ）が必要になる。
- **見回しの自由**：B 以上で得られる。C は Avatar が向いた方向しか見られない。
- **精細さ**：同じ画素数でも、360° は全周に画素を分けるため、見ている部分は粗くなる。文字や商品ラベルを読むには、高精細スナップ（主要機能を参照）で補う方法もある。
- **通信量**：立体や 360° は高い解像度が必要で、上り回線の負担が大きい。例えば YouTube は 4K/30fps の配信に 8〜35 Mbps の範囲を示している（[YouTube ヘルプ](https://support.google.com/youtube/answer/2853702?hl=en)）。展示会場の混雑した回線では S・A の安定配信が難しくなる。
- **Avatar の負担**：S は機材が重く、長時間の歩行に向かない。C は片手がふさがる。

価格はそれぞれリンク先の掲載値で、日本での価格や更新は要確認。なお、Meta Quest 3 と Vision Pro は 2026 年に値上げされた。メガネ型ステレオカメラの市販品は未確認で、試作費は未見積も。

## リアル感を高める技術方針

リアル感を左右する要素（見回せる自由、立体感、遅延と酔いの少なさ、精細さ）のどれを優先するかで方式が変わる。映像方式は次の 4 段階に整理できる。

| レベル | 映像方式 | 現地機材（例） | 操作者側 | 状態 |
| --- | --- | --- | --- | --- |
| L1 | 2D 映像 | スマホ＋ジンバル | ブラウザ | 既存技術。低帯域時の予備 |
| L2 | 360° 単眼 | 頭部または肩装着の 360° カメラ（Insta360 X5 級） | ブラウザ・スマホ・HMD | 市販品で実現可。MVP 候補の一つ |
| L3 | 立体 180°（奥行きあり） | 二眼カメラ（胸・頭部マウント、メガネ型など） | HMD | 録画用途は成熟。ライブ配信の処理系は要検証 |
| L4 | 3D 再構成（自由視点） | L2/L3 映像＋クラウド GPU | HMD・ブラウザ | まず事後リプレイで導入。ライブは研究動向を追う |

### 重点技術

- **視点の切り離しと手ブレ補正**：頭部カメラの一人称映像は視野が頭の向きに縛られ、揺れで酔いやすい。[JackIn Head](https://www.sonycsl.co.jp/?p=22779) は全天球映像を安定化してこの問題を解消した。実カメラを使った実験（n=36）でも、回転を切り離す手法で VR 酔いが減ると報告されている（[arXiv 2509.26439](https://arxiv.org/html/2509.26439v1)）。
- **低遅延配信**：WebRTC を基本とし、会場 Wi‑Fi の混雑に備えて 5G/LTE 複数回線の束ね運用を検討する。360° ライブ配信では、キーフレーム間隔の短縮や画質を下げることが遅延削減に効く（[IEEE TMM 2026](https://signalprocessingsociety.org/publications-resources/ieee-transactions-multimedia/2026/10/deep-dive-live-360-degree-video-latency)）。
- **視野連動配信**：操作者が見ている方向を高画質、周辺を低画質で送り、帯域を節約する。視線予測で遅延を補う研究もある（[HSMF‑Net](https://arxiv.org/pdf/2009.04015)）。
- **立体音響**：360° カメラ内蔵マイクまたはバイノーラルマイクで、音の方向を視点に合わせて再現する。
- **3D 再構成**：3D Gaussian Splatting のストリーミングはデータ量が大きく、圧縮と配信が課題とされている（[arXiv 2507.14432](https://arxiv.org/html/2507.14432v1)）。よってまず事後リプレイに使う。

## 装備の選択肢（Avatar 側・操作者側）

装備は「Avatar が何で撮るか」「Avatar がどう指示を受けるか」「操作者が何で見るか」「操作者がどう指示するか」の 4 軸で選べる。ブレスト段階のため絞り込まず、選択肢・組み合わせ案・評価軸を並べる。

### 中心の論点：視点を Avatar と一致させるか、切り離すか

- **一致させる**（メガネ型カメラ、Avatar が HMD を装着）：Avatar が見ているものをそのまま見る。「一緒にいる」感覚が強く、ステレオなら立体感と距離感も伝わる。ただし見る方向を操作者が決められず、Avatar の頭の動きと操作者の頭の動きがずれると酔いやすい。頭部カメラの一人称映像は頭の向きに縛られ、揺れで酔いやすいことが研究で指摘されている（[JackIn Head](https://www.sonycsl.co.jp/?p=25698)）。
- **切り離す**（360° カメラ）：操作者が自由に見回せ、酔いも抑えやすい。ただし単眼では立体感がなく、全周を送るため同じ帯域では見ている部分の解像度が下がる。
- **両方使う**：ステレオと 360° を併用し、場面で切り替える。装備と帯域は重くなる。

### Avatar 側：撮影装備

| 方式 | 代表例 | メリット | デメリット | 技術課題 |
| --- | --- | --- | --- | --- |
| スマホ手持ち（ジンバル） | 一般的なスマホ | 誰でも持っている。低コスト。画質が高い | 片手がふさがる。視点は Avatar 任せ | 手ブレ、長時間持つ腕の負担 |
| 360° カメラ（頭部・肩・自撮り棒） | [Insta360 X5](https://www.insta360.com/specs/x5)（8K/30fps で 360° 録画） | 操作者が自由に見回せる。市販品で始められる | 単眼で立体感がない。頭部に付けると目立つ | 合成（ステッチ）と手ブレ補正、8K 録画時の電池（[約 88 分](https://www.bhphotovideo.com/c/product/803199665-USE/insta360_cinsaaha_x501_x5_360_deg_8k_camera.html/specs)）、ライブ時の解像度 |
| メガネ型カメラ（単眼） | [Ray-Ban Meta](https://www.meta.com/tw/en/ai-glasses/camera-capture-photo-video/)（12MP 超広角）、[XREAL Eye](https://www.bestbuy.com/product/eye-detachable-camera-for-ar-glasses-12mp-1080p-60fps-video-6-dof-for-xreal-one-and-xreal-one-pro-black/CZTVG22G83)（1080p/60fps） | 両手が空き、自然な目線になる。威圧感が少ない | 視野が狭く、視点が Avatar の頭に固定。Ray-Ban Meta の新しいモデルはライブ配信に対応していない（[Meta](https://www.meta.com/jp/en/ai-glasses/camera-capture-photo-video/)） | 外部サービスへの配信経路、発熱・電池、画質 |
| メガネ型ステレオカメラ | 量産品は要調査。研究では[ステレオカメラ付きスマートグラスによる奥行き推定](https://arxiv.org/abs/2211.10551v2)がある。小型カメラ 2 台を眼鏡フレームに付けた試作も考えられる | 人の目に近い位置・間隔の立体映像で、距離感や質感が伝わる。両手が空く | 視点が Avatar の頭に固定され、操作者が HMD で見ると酔いやすいおそれ。製品の選択肢が少ない | 左右 2 系統の同期と低遅延配信、左右の較正、帯域が約 2 倍、頭の揺れの補正 |
| ステレオ 180° カメラ（胸・頭部マウント） | [Canon RF5.2mm DUAL FISHEYE](https://www.usa.canon.com/cameras/eos-vr-system)（最大 8K）、[Acer SpatialLabs Eyes](https://www.digitalcameraworld.com/news/acers-new-camera-can-livestream-3dand-its-designed-for-photographers)（片目 8MP、3D ライブ配信対応、約 220g） | 前方 180° を立体で見られ、ある程度見回せる | 重く大きい。Acer はバッテリーだけで約 37 分しか録画できない | ライブ配信の処理系、装着方法、電源 |
| パススルー型 HMD を Avatar が装着 | Apple Vision Pro、Meta Quest 3 | 操作者の指示を Avatar の視界に重ねられる。ステレオカメラを内蔵している | 足元や周囲が見えにくく、歩行の安全に懸念。周囲から異様に見える | HMD のカメラ映像を外部に配信できるか、パススルー遅延（[Quest 3 約 39ms、Vision Pro 約 11ms](https://www.roadtovr.com/?p=117090)）、重量・発熱 |
| 複合（例：メガネ型ステレオ＋360°） | — | 立体感と見回しを両立できる | 装備が増え、Avatar の負担と費用が増える | 2 系統の同期、切り替え UI |

HMD を着けて歩く運用は研究でも慎重に扱われている。Stanford の研究者が Quest 3 のパススルーで歩行などを試した際は、安全のために HMD を着けない付き添いを常に同行させた（[Stanford](https://news.stanford.edu/?p=49593)）。パススルーが歩行や体の協調に与える影響を調べた研究もある（[NTNU の研究](https://heise.de/-10624085)）。

### Avatar 側：指示の受け取り方

| 方式 | メリット | デメリット | 技術課題 |
| --- | --- | --- | --- |
| イヤホン（通常・オープンイヤー・骨伝導） | 自然で両手が空く | 会場の騒音で聞き取りにくい。現地の人との会話と混ざる | 雑音の抑制、操作者の声と指示音の区別 |
| スマホ画面（矢印・地図） | 情報量が多い | 歩きながら画面を見ることになる | 歩きスマホにならない表示設計 |
| AR メガネの表示（光学透過） | 前を見たまま矢印や指差し位置が見える | 機器が高価。明るい会場では見えにくいことがある | 指差し位置を Avatar の視界に正確に重ねる（自己位置推定） |
| HMD 内の表示 | 指示を視界に直接重ねられる | 前述の HMD の安全面の懸念 | 同上 |
| 振動デバイス（腕・ベルト） | 騒音の中でも伝わる。左右の方向指示が直感的 | 伝えられる情報が少ない | 振動パターンの設計 |
| スピーカー・小型ディスプレイで操作者を現地に出す | 操作者が出展者と直接話せる。顔が見える | 周囲への迷惑、プライバシー | エコー除去、機器の取り付け |

### 操作者側：視聴装置

| 方式 | 代表例 | メリット | デメリット | 技術課題 |
| --- | --- | --- | --- | --- |
| PC ブラウザ | Chrome など | 導入が最も簡単。業務 PC で使える | 没入感が低い。見回しはマウス | 360°・ステレオ映像の描画、低遅延再生 |
| スマホ・タブレット | — | 本体を動かして見回せる。手軽 | 画面が小さい | ジャイロ連動、通信量 |
| VR HMD | Meta Quest 3 など | 360°・ステレオを最も没入的に見られる。比較的安価 | 長時間だと疲れる・酔う。向き不向きがある | WebXR かネイティブアプリか、酔い対策 |
| 高精細 MR HMD | Apple Vision Pro など | 高精細で、文字や商品の細部まで見える | 高価で普及台数が少ない | プラットフォームごとの開発 |
| 裸眼 3D ディスプレイ | Acer SpatialLabs など（[同社のステレオカメラは裸眼 3D 機器と連携](https://www.videomaker.com/news/you-can-capture-and-share-life-in-3d-with-acers-spatiallabs-eyes-camera/)） | 頭に何も着けずに立体で見られる。会議室でも使える | 見回せない。視野が狭い。対応機器が限られる | ステレオ映像の形式変換 |
| 映像用メガネ（AR グラス） | XREAL One など | 軽く、手軽に大画面で見られる | 見回しや没入感は限られる | 頭の動きへの追従の扱い |
| 大画面・ドーム・プロジェクター | — | 複数人で同時に見られる（社内会議、介護施設など） | 設備が必要 | 全天球の投影、複数人の指示のとりまとめ |

### 操作者側：指示の出し方

| 方式 | メリット | デメリット | 技術課題 |
| --- | --- | --- | --- |
| 音声で話す | 最も自然。現地の人とも話せる | 指示が曖昧になりやすい | 遅延、聞き取り |
| 定型コマンド（ボタン） | 誤解がない。言語の壁を越えやすい | 表現できることが限られる | コマンドの設計と Avatar への伝え方 |
| 映像上の指差し | 「あれ」を正確に示せる | Avatar 側に表示手段が必要 | 指した方向を Avatar の視界に対応付ける |
| 地図上の目的地指定 | 移動の指示が明確 | 会場地図の入手が必要 | 屋内測位 |
| 頭の向き・視線の共有 | 操作者がどこを見ているかが Avatar に伝わる | 情報が多すぎると Avatar が混乱する | 視線データの見せ方 |
| コントローラー・ジョイスティック | ゲーム感覚で直感的 | 「操縦される」感覚が Avatar の負担になる | 操作量を言葉や振動に変換する |

### 組み合わせ案

| 案 | Avatar 側 | 操作者側 | 体験の特徴 | 主な懸念 |
| --- | --- | --- | --- | --- |
| 1 最小構成 | スマホ手持ち＋イヤホン | PC ブラウザ＋音声 | すぐ始められる。ビデオ通話の延長 | 差別化しにくい |
| 2 見回し重視 | 360° カメラ＋イヤホン＋振動 | ブラウザまたは VR HMD＋定型コマンド・指差し | 操作者が主導権を持って見回せる | 立体感がない |
| 3 一体感重視 | メガネ型ステレオカメラ＋オープンイヤー | VR・MR HMD または裸眼 3D＋音声 | Avatar の目そのものを通して立体で見る | 視点を選べず酔いやすいおそれ。製品が少ない |
| 4 ハイブリッド | メガネ型ステレオ＋360° カメラ | HMD で切り替え | 立体感と見回しを両立 | 装備と帯域が重い |
| 5 完全同期 | パススルー HMD（指示を視界に表示） | MR HMD＋指差し・視線共有 | 双方が同じ映像を見ながら指示を重ねる | Avatar の歩行の安全、周囲の受け入れ |

### 比較の評価軸（案）

- 臨場感（立体感・見回し・精細さ）
- 操作者の主導権
- 映像酔い（操作者）
- Avatar の安全と負担（視界、重量、発熱、両手が空くか）
- 周囲の受け入れやすさ（撮影中と分かるか、威圧感）
- 必要な通信帯域
- 機材コストと入手しやすさ
- 開発量

メガネ型は目立たない分、周りの人が撮影に気づきにくい。Ray-Ban Meta は撮影中に LED が点灯して周囲に知らせる仕組みを持つ（[Meta](https://www.meta.com/tw/en/ai-glasses/camera-capture-photo-video/)）。

## システム構成

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 320}}}%%
flowchart TB
    subgraph SITE["現地（Avatar）"]
        CAM["撮影装備<br/>360°・メガネ型など"]
        AUD["音声デバイス<br/>イヤホン・スピーカー"]
        DISP["指示の表示<br/>スマホ・AR・振動等"]
        ROUTER["モバイルルーター<br/>5G/LTE 回線を束ねる"]
    end
    subgraph CLOUD["Avatar クラウド"]
        MEDIA["メディア中継<br/>WebRTC・視野連動配信"]
        CMD["指示サービス<br/>コマンド・指差し・地図"]
        MATCH["マッチング・決済<br/>予約・評価・エスクロー"]
        REC["記録・AI 処理<br/>録画・要約・顔ぼかし"]
        RECON["3D 再構成<br/>Gaussian Splatting"]
    end
    subgraph OPS["操作者"]
        WEB["ブラウザ・スマホ<br/>手軽に視聴"]
        HMD["HMD・3D 表示<br/>VR/MR・裸眼 3D 等"]
    end
    CAM --> ROUTER
    AUD <--> ROUTER
    ROUTER --> DISP
    ROUTER -->|映像・音声| MEDIA
    CMD -->|指示・音声| ROUTER
    MEDIA -->|視野連動映像| OPS
    OPS -->|指示・音声| CMD
    MEDIA --> REC
    REC -.-> RECON
    classDef core fill:#2563eb,stroke:#1e40af,color:#ffffff
    classDef base fill:#f3f4f6,stroke:#6b7280,color:#111827
    classDef later fill:#ffffff,stroke:#6b7280,color:#111827,stroke-dasharray:5 5
    class CAM,AUD,DISP,ROUTER,MEDIA,MATCH,WEB,HMD base
    class CMD,REC core
    class RECON later
```

*図：映像は現地からクラウド経由で操作者へ、指示は逆向きに流れる（青＝差別化の中核、点線の枠と矢印＝後続フェーズ）*

現地キットは市販品で構成し、差別化はクラウド側の「指示サービス」と「記録・AI 処理」に集中させる。

- 操作者側を Web ブラウザから始めると導入の壁が低い（他の端末は「装備の選択肢」で比較）。HMD は WebXR で同じコードを流用する。
- 回線が細いときは 360° から 2D に自動で落とし、セッションを止めない。
- 現地でも高画質で録画し、終了後にアップロードして記録・3D 再構成に使う。

## 主要機能

MVP に入れるのは「マッチング」「ライブ 360°」「指示」「記録」「決済」の 5 領域で、AI・3D は後続フェーズで追加する。

| 領域 | 機能 | 内容 | フェーズ |
| --- | --- | --- | --- |
| マッチング | 依頼・予約 | 場所・日時・時間・要件（言語、業界知識）を登録し、Avatar を選ぶ | 1 |
| マッチング | Avatar プロフィール・評価 | 実績、対応言語、評価、所持キット | 1 |
| ライブ体験 | 360° ライブ映像 | 操作者がブラウザ・スマホ・HMD で自由に見回す。全天球の手ブレ補正 | 1 |
| ライブ体験 | 双方向音声 | 操作者↔Avatar、操作者↔現地の人（Avatar のスピーカー経由）を切替 | 1 |
| ライブ体験 | 高精細スナップ | 指定方向を高解像度静止画で撮影（パネル、商品ラベル用） | 2 |
| 指示 | 定型コマンド | 「止まって」「右へ」「このブースに入って」「資料をもらって」等をワンタップで送信。Avatar には音声合成と振動で届く | 1 |
| 指示 | 映像上の指差し | 操作者が 360° 映像上をタップすると、Avatar のスマホや AR グラスに方向矢印が出る | 2 |
| 指示 | 会場地図ナビ | ブース配置図上に現在地と目的地、回遊順を表示 | 2 |
| 記録 | セッション録画 | 360° 映像と音声を保存し、後から好きな方向で見直す | 1 |
| 記録 | AI 要約・翻訳 | 会話の文字起こし、リアルタイム字幕・翻訳、ブース別レポート自動生成 | 3 |
| 記録 | 3D リプレイ | 録画から Gaussian Splatting で会場を 3D 再構成し、自由視点で見直す | 4 |
| 決済・信頼 | 時間課金・エスクロー | 事前与信、終了後に確定。延長料金、キャンセルポリシー | 1 |
| 安全・プライバシー | 第三者の顔ぼかし | 配信・録画時に通行人の顔を自動でぼかす | 2 |
| 安全・プライバシー | 緊急停止・通報 | Avatar が即時に配信を止められるボタン、運営への通報 | 1 |

# 第2部　需要・事業編

## 競合：Avatour

調査した事例のうち、「現地の人が 360° カメラで配信し、遠隔の人が自由に見回す」形で今も有償サービスを続けているのは Avatour である。他の事例は参考として次節にまとめた。

Avatour は、360° 映像で現地に行かずに拠点を確認する共同作業の基盤で、ライブ 360° 会議、録画の共有、AI によるレポートを提供している。対象は建築・建設、製造、物流、住宅・家具小売、不動産である（[Avatour 公式](https://avatour.com/)）。

### Avatour の料金プラン（年額契約の月額換算）

| プラン | 月額 | 1 会議のゲスト数 | 1 会議の時間 | 主な追加機能 |
| --- | --- | --- | --- | --- |
| Personal | 149 ドル | 5 | 2 時間 | ライブ 360° 会議、オフライン録画、Meta・Pico の VR ヘッドセット対応、視点表示とポインター |
| Team | 289 ドル | 10 | 2 時間 | クラウド録画、Apple Vision Pro 対応、顔ぼかし（オプション）、最大 30 名のウェビナー（オプション） |
| Business | 474 ドル | 20 | 4 時間 | SSO 連携、サポート（オプション） |
| Enterprise | 要問い合わせ | 20 | 24 時間 | リアルタイム AI 処理、プライベートクラウド（オプション） |

年額プランには専用 360° カメラ（PanoX V2、単体定価 399 ドル）が付く（[Avatour 料金ページ](https://avatour.com/pricing)）。

### Avatour と Avatar の違い

| 項目 | Avatour | Avatar（構想） |
| --- | --- | --- |
| 現地で撮る人 | 自社や取引先の現場スタッフ | 依頼を受けた Avatar（手配までサービスに含む）。YouTuber なども |
| 主な場所 | 自社・取引先の工場、建設現場、物件 | 展示会、店舗、観光地など社外の場所 |
| 顧客 | 法人（月額制） | 法人＋個人＋ YouTube の視聴者 |
| 同時参加 | 1 会議最大 20 名（ウェビナーは 30 名） | 少数の操作者＋ YouTube の多数の視聴者も想定 |
| 指示の仕方 | 会話、視点表示、ポインター | 会話、定型コマンド、指差し、視聴者の投票など |
| 映像 | 360°（単眼）、VR ヘッドセット対応 | グレード C〜S（立体を含む） |
| 収益 | 月額サブスク | 時間課金、手数料、投げ銭や広告の分配など |

工場・現場視察では Avatour と正面から重なる。Avatar が差別化しやすいのは、「現地に人がいない場所に人を手配すること」と「多数の視聴者が参加する娯楽としての配信」である。Avatour が人の手配や消費者向けに広げる可能性は監視する。

## 参考事例（ベンチマーク）

調査した 10 事例は「誰が現地で動くか（人間／ロボット）」と「遠隔側がどこまで自由に見て操作できるか」で性格が分かれる。

| 名称 | 種別 | 現地で動く主体 | 映像方式 | 遠隔側の自由度 | 主な用途 | Avatar への示唆 |
| --- | --- | --- | --- | --- | --- | --- |
| [avatarin newme](https://about.avatarin.com/en/service/feature/) | 商用サービス（日本） | 遠隔操作ロボット | 10.1 型ディスプレイ付き 2D カメラ、Wi‑Fi / 4G 接続 | 走行・視線の上下を操作 | 水族館・博物館（2021 年〜）、[空港の遠隔案内](https://www.businesstraveller.com/news/ana-newme-robots-remote-airport-support/) | 予約制「チケット」モデルは参考になる。ただし設置場所と段差に縛られる |
| [ANA Avatar XPRIZE / NimbRo](https://arxiv.org/abs/2303.03297v3) | 研究競技（賞金総額 1,000 万ドル、2022 年決勝） | 全身ロボット | 立体 HMD 映像＋ハプティクス | 移動・把持・会話のすべて | 医療・災害・宇宙 | 「短時間の訓練で直感的に操作できる」ことが評価軸。没入感の到達点の参考 |
| [JackIn Head](https://www.sonycsl.co.jp/en/projects/jackin-head/)（Sony CSL・東大暦本研） | 研究 | 人間（Body） | 頭部 360° カメラ、全天球映像の手ブレ補正 | Body の頭の向きと無関係に見回せる | 遠隔観光、作業支援、[美術館の遠隔鑑賞実験](https://sonycsl.co.jp/?p=14546)（2022 年） | Avatar 構想に最も近い。視点の切り離しが中核技術 |
| [JackIn（体外離脱視点）](https://ipsj.ixsq.nii.ac.jp/records/141598) | 研究 | 人間 | 一人称映像から SLAM で空間を再構成 | Body の外側から俯瞰、遠隔ポインティング | 作業支援・誘導 | 3D 再構成と指差し指示の UI は Avatar の差別化要素になる |
| [TravelProxy](https://ipsj.ixsq.nii.ac.jp/record/111672/files/IPSJ-Z75-6X-6.pdf) | 研究 | 人間（Proxy） | Web カメラ | ボタンでカメラ向き・前進・旋回を指示 | 代理旅行 | 「ボタンで送られた命令だけ聞けばよい」というルールで見知らぬ人同士でも成立させた設計が参考になる |
| [Avatour](https://www.meta.com/en-us/experiences/4009028839118084/) | 商用 SaaS（米国） | 人間（ホスト） | 市販 360° カメラ＋スマホ | 最大 20 人が 360° を自由に見回す | 工場・建設現場の遠隔検査 | [月額 149 ドルから](https://www.sourceforge.net/software/product/Avatour)。B2B 視察の価格基準になる |
| [Huvr](https://apps.apple.com/au/app/huvr-app/id1536389358) | 商用アプリ（米国） | 人間（Huvr Walker） | スマホライブ配信 | 会話で依頼 | 仮想旅行 | 人間ウォーカーのマーケットプレイス型。体験の質は個人の力量に依存 |
| [Amazon Explore](https://techcrunch.com/?p=2053422)（2020 年開始） | 商用マーケットプレイス | 人間（現地ガイド・店主） | 一方向映像＋双方向音声 | 会話で依頼 | 観光・買い物・学習 | [ホストが価格を決め、10〜200 ドル、35 分〜1 時間](https://www.geekwire.com/2020/amazon-jumps-virtual-tourism-offering-live-one-one-experiences-around-world/)。C2C の価格基準になる |
| [分身ロボットカフェ（OriHime）](https://conference.vrsj.org/ac2022/program/doc/2C2-2.pdf) | 商用店舗 | ロボット（パイロットが遠隔操作） | 卓上ロボット | 接客・配膳 | 就労 | 「遠隔の人の存在感」を店側価値にした事例 |
| [大分県 × avatarin](https://www.chisou.go.jp/tiiki/kinmirai/pdf/1814_oitaken_torimatome.pdf) | 自治体実証 | ロボット | — | — | 遠隔釣りなど体験型観光、工場の人手不足対策 | 観光・工場視察は自治体予算の対象になりうる |

映像の要素技術として、市販 360° カメラは [Insta360 X5 で 8K/30fps の 360° 録画](https://www.insta360.com/specs/x5)に達し、立体 180° は [Canon RF5.2mm DUAL FISHEYE で最大 8K](https://www.usa.canon.com/cameras/eos-vr-system) が得られる。動的シーンを 3D で配信する [3D Gaussian Splatting のストリーミング](https://arxiv.org/abs/2603.09718)は 2026 年時点で研究段階にある。

## ポジショニングと示唆

```mermaid
quadrantChart
    x-axis "没入度 低" --> "没入度 高"
    y-axis "ロボット" --> "人間"
    quadrant-1 "人間媒介・没入型"
    quadrant-2 "人間ガイド配信型"
    quadrant-3 "ロボット接客型"
    quadrant-4 "高度ロボットアバター"
    "ビデオ通話で同行": [0.12, 0.86]
    "Amazon Explore": [0.20, 0.76]
    "Huvr": [0.30, 0.67]
    "TravelProxy（研究）": [0.38, 0.58]
    "Avatour（B2B 視察）": [0.65, 0.68]
    "JackIn Head（研究）": [0.78, 0.78]
    "Avatar（本企画の目標）": [0.86, 0.88] radius: 7, color: #2563eb
    "分身ロボットカフェ（OriHime）": [0.20, 0.30]
    "avatarin newme": [0.35, 0.18]
    "NimbRo（XPRIZE 優勝）": [0.82, 0.22]
```

*図：人間が動き、操作者が自由に見回せる領域は商用サービスが空白（縦軸＝現地で動く主体、横軸＝操作者の没入度・視点の自由。位置は定性的な目安）*

今回の調査範囲では、右上の「人間媒介・没入型」は研究（JackIn Head）と B2B 検査用途（Avatour）にとどまり、一般向けの代理体験サービスは見当たらない。Avatar はここを狙う。

- 人間型の既存サービスはガイドが主導し、視聴者は見るだけになりやすい。操作者が主導できる指示 UI が差別化になる。
- ロボット型は移動の主導権を操作者に渡せるが、設置場所と段差に縛られ、展示会の混雑には向かない。
- Avatour の「市販 360° カメラ＋スマホ」構成は、没入型を低コストで実現できることを示している。
- JackIn の研究が示した視点の切り離しと遠隔ポインティングは、まだ商用サービスに取り込まれていない。

## ユースケース

有力な候補は展示会視察（B2B）で、同じ基盤をショッピング・観光・工場視察や YouTube 配信へ広げられる。

| 優先度 | 用途 | 操作者の例 | 典型シナリオ | 特に必要な機能 | 主な難所 |
| --- | --- | --- | --- | --- | --- |
| 1 | 展示会視察 | 海外・地方の企業担当者、多忙な技術者 | 事前に回るブースを指定し、現地で質問・資料受け取り・名刺交換を代行 | ブース地図ナビ、出展者との会話中継、資料の OCR・要約 | 撮影ルール、会場の電波混雑 |
| 2 | 工場・現場視察 | 調達担当、投資家、監査人 | 生産ラインや設備を指定箇所で見て質疑 | 高解像度ズーム、録画の証跡化 | 機密エリア、安全規則 |
| 3 | ショッピング | 遠隔地の購入者、買い物が困難な人 | 店頭で商品を手に取って見せてもらい、購入を判断 | 手元の高精細映像、色の再現 | 店舗の撮影許可、決済の扱い |
| 4 | 観光 | 高齢者・障がいのある人、旅行前の下見 | 街歩き、祭り、景勝地をライブで巡る | 360° の没入感、ガイド的な会話 | 移動距離、屋外の通信 |
| 5 | 不動産内見・イベント参加 | 転居予定者、遠方の家族 | 物件の内見、冠婚葬祭・学校行事への代理参加 | 空間の寸法感、3D 再現 | 関係者の同意 |

## YouTuber が Avatar になるモデル

YouTuber が Avatar として現地を歩いて YouTube でライブ配信し、視聴者が操作者として行き先や見るものを決める。Avatar 1 人に多数の操作者がつく「1 対多」の形である。YouTuber は配信で稼ぎ、Avatar 側はこのモデルで大勢の人にサービスを知ってもらえる。

```mermaid
%%{init: {"flowchart": {"wrappingWidth": 320}}}%%
flowchart LR
    YTR["Avatar（YouTuber）<br/>360° カメラで配信<br/>実況しながら歩く"]
    subgraph PF["Avatar プラットフォーム"]
        RELAY["映像の中継<br/>操作者には低遅延で"]
        AGG["指示の集約<br/>投票・優先順・禁止語"]
        PAY["課金・分配<br/>操作権・依頼料"]
    end
    OP["操作者（少数）<br/>有料・当選・メンバー<br/>低遅延で見て指示"]
    VIEW["YouTube 視聴者（多数）<br/>チャット・Super Chat<br/>遅延は許容して観覧"]
    YTR -->|映像・音声| RELAY
    AGG -->|まとめた指示| YTR
    RELAY -->|低遅延映像| OP
    OP -->|指示| AGG
    RELAY -->|ライブ配信| VIEW
    VIEW -->|チャット| AGG
    classDef core fill:#2563eb,stroke:#1e40af,color:#ffffff
    classDef base fill:#f3f4f6,stroke:#6b7280,color:#111827
    class YTR,RELAY,PAY,OP,VIEW base
    class AGG core
```

*図：少数の操作者は低遅延経路で指示し、多数の視聴者は YouTube で参加する（青＝多数の指示を 1 本にまとめる部分）*

YouTube の配信は遅延が大きくなりやすいため、指示を出す少数の操作者には専用の低遅延経路を使い、多数の視聴者は YouTube で見ながらチャットや投票で参加する構成を想定している。

### 視聴者が操作に参加する方法（案）

多数の人が 1 つのキャラクターを操作する例として「Twitch Plays Pokémon」がある。配信のチャットに打ち込んだコマンドでゲームを動かす仕組みで、17 日間で 100 万人を超える人が参加した（[Aleta & Moreno](https://arxiv.org/pdf/1811.09730)）。この事例では、全コマンドをそのまま実行する方式と、5 秒ごとの投票で次のコマンドを決める方式が使われた（[BMC ブログ](https://blogs.biomedcentral.com/on-society/?p=179)）。人間の Avatar では全コマンドの実行は不可能なので、指示を 1 本に集約する仕組みが必要になる。

| 方式 | 仕組み | メリット | デメリット |
| --- | --- | --- | --- |
| 投票 | 数十秒ごとに選択肢を示し、多数決で決める | 大勢が参加でき、盛り上がる | 決まるまで時間がかかる。細かい指示はできない |
| 有料の操作権 | 投げ銭や購入した人が一定時間だけ操作する | 収益に直結する。指示がはっきりする | お金で内容が歪むと他の視聴者が離れる恐れ |
| 抽選・順番制 | 希望者から順に、または抽選で操作者を選ぶ | 公平感がある | 自分の番が来ない人が多い |
| メンバー限定 | 有料メンバーだけが指示できる | 継続収入になる。荒らしが減る | 新しい視聴者が参加しにくい |
| 指揮者 1 人＋観覧 | 依頼主 1 人が操作し、他は見るだけ | 従来の 1 対 1 と同じ品質を保てる | 視聴者の参加感が弱い |

### 収益の流れ（案）

- **YouTube 内の収益**：Super Chat（チャットでの投げ銭）やチャンネルメンバーシップは YouTuber の収入になる。利用には YouTube パートナープログラムへの参加が必要で、登録者 500 人、直近 90 日の公開動画 3 本、年間 3,000 時間の再生などの条件がある（[YouTube ヘルプ](https://support.google.com/youtube/answer/72857?hl=en)）。
- **Avatar での収益**：操作権の販売、企業・個人から YouTuber への依頼料、出展者・店舗・自治体からのスポンサー料。Avatar はそれぞれから手数料を受け取る。
- YouTube 内の投げ銭を操作権の支払いに使う場合、Avatar がそこから手数料を取る仕組みはないため、分配は YouTuber との契約で決める必要がある。YouTube の規約上問題がないかは要確認。

### 技術・運用上の課題

| 課題 | 内容 | 対策（案） |
| --- | --- | --- |
| 遅延 | YouTube は低遅延にすると再生が途切れやすくなり、4K（2160p）では低遅延設定を使えず通常の遅延になる（[遅延](https://support.google.com/youtube/answer/7444635?hl=en)、[エンコーダー設定](https://support.google.com/youtube/answer/2853702?hl=en)） | 操作者は低遅延の専用経路、一般視聴者は YouTube という二層構成 |
| 360° 配信 | YouTube は 360° ライブに対応し、2160p か 1440p を推奨している（[YouTube ヘルプ](https://support.google.com/youtube/answer/6396222?hl=en)）。一方、スマホのブラウザでは 360°・VR180 を再生できない（[YouTube ヘルプ](https://support.google.com/youtube/answer/6239930)） | スマホ視聴者には YouTube アプリを案内。立体（VR180）のライブ配信の可否は要検証 |
| チャットの読み取り | 視聴者のコマンドや投票を集める必要がある | YouTube Live Streaming API の liveChatMessages.streamList で、チャットを低遅延で受け取れる（[API リファレンス](https://developers.google.com/youtube/v3/live/docs/liveChatMessages)）。API の利用量上限に注意 |
| 配信の開始条件 | スマホからのライブは登録者 50 人以上が必要で、1,000 人未満では視聴者数が制限されることがある（[YouTube ヘルプ](https://support.google.com/youtube/answer/9228390?hl=en-GB&visit_id=638764856882732977-2792219824&rd=1)） | 配信実績のある YouTuber を優先して募集。エンコーダー経由の配信も用意 |
| 悪乗りの指示 | 危険・迷惑な行為を指示される | 禁止コマンド、モデレーター、Avatar の拒否権、禁止行為を規約で明示 |
| 撮影許可と肖像権 | 不特定多数に公開されるため、非公開の 1 対 1 より条件が厳しい | 公開配信を許す会場・店舗に限定、顔ぼかし |

## 販売戦略

顧客は「お金を払って体験する人」と「Avatar として稼ぐ人」の両側を集める必要がある。YouTube はその両方を加速できるチャネルとして位置付ける。

### 顧客セグメント別の獲得方法

| セグメント | 役割 | 獲得方法（案） | 課金の形 |
| --- | --- | --- | --- |
| 企業（展示会視察・工場視察） | 操作者 | 展示会主催者との提携、出展者向けオプション、業界団体への営業。Avatour にない「現地の人の手配込み」を強調 | セッション料、法人プラン |
| 個人（買い物・観光・代理参加） | 操作者 | YouTube 配信や切り抜き動画で体験を見せ、「自分専用の代理体験」を予約してもらう | 時間課金 |
| YouTuber・クリエイター | Avatar（供給側） | 旅行・街歩き・ガジェット・展示会系の配信者に、機材の貸与と収益分配で参加してもらう | Avatar は報酬を受け取る側。運営は手数料 |
| YouTube の視聴者 | 操作者（多数） | YouTuber の配信に参加する形で、無料の投票から有料の操作権へと促す | 操作権、投げ銭（YouTuber と分配） |
| スポンサー（出展者・店舗・自治体） | 費用負担 | 配信内での紹介や「公式リモート来場」の協賛。有料プロモーションの表示ルールは要確認 | 協賛料 |
| 介護施設・病院・学校 | 操作者（団体） | 大画面での団体視聴。自治体や福祉の予算を活用 | 団体プラン |

### YouTube を使った導線（案）

1. YouTuber が Avatar として展示会や街を配信し、「視聴者が指示できる配信」として話題になる
2. 視聴者が投票や操作権で代理体験を試す
3. 「自分の行きたい場所を自分だけで」という 1 対 1 の依頼につなげる
4. 企業の担当者が配信を見て、展示会視察や工場視察に使う

### どこから始めるか（選択肢）

| 案 | 内容 | メリット | デメリット |
| --- | --- | --- | --- |
| B2B 先行 | 展示会主催者と組んで法人向けから始める | 単価が高く収益が読みやすい。撮影許可を得やすい | 認知が広がりにくい。工場視察では Avatour と競合 |
| YouTube 先行 | 数名の YouTuber と組んで「視聴者が操作する配信」を作る | 認知と Avatar 役の人材を同時に集められる | 収益が不安定。公開配信のため撮影許可の条件が厳しい |
| 両輪 | 展示会を舞台に、法人向け視察と YouTuber 配信を同時に行う | 主催者にとっては集客と宣伝になり、提携を得やすい | 運営が複雑になる |

## ビジネスモデル

収益は「セッション手数料」を軸に、B2B 契約と主催者提携で安定させる。価格は仮説であり、PoC で検証する。

| 収益源 | 課金対象 | 仕組み | 参考となる市場価格 |
| --- | --- | --- | --- |
| マーケットプレイス手数料 | 操作者（個人・法人） | Avatar が時間単価を設定し、運営は成立額の一定率を受け取る | Amazon Explore：1 回 10〜200 ドル、35 分〜1 時間 |
| 法人プラン | 企業 | 月額制。自社社員を Avatar として使うプライベート利用、録画保管・レポート付き | Avatour：月額 149 ドルから |
| 主催者提携 | 展示会主催者・出展者 | 「公式リモート来場」枠の運営受託、出展者向けのリモート来場者リード提供 | 要調査 |
| 機材レンタル | Avatar | 現地キットの貸し出し。品質を揃えるために標準キット化 | 要調査 |
| YouTube 配信の操作権 | YouTube の視聴者 | YouTuber の配信で一定時間指示できる権利を Avatar 上で販売し、YouTuber と分配する | 要調査 |
| スポンサー | 出展者・店舗・自治体 | YouTuber 配信内での紹介や、公式リモート来場への協賛 | 要調査 |

参考価格：[Amazon Explore](https://www.geekwire.com/2020/amazon-jumps-virtual-tourism-offering-live-one-one-experiences-around-world/)、[Avatour](https://www.sourceforge.net/software/product/Avatour)。市販 360° カメラとスマホだけで始められるので、ロボット型より初期投資を大幅に抑えられる。

## 法務・倫理・運用リスク

最大のリスクは技術ではなく「現地で撮影・配信してよいか」であり、主催者との提携が有力な解決策になる。

| リスク | 内容 | 対策 |
| --- | --- | --- |
| 撮影・配信の禁止 | 展示施設では動画撮影や営利目的の撮影を禁じる例が多い（[例](https://www.city.ise.mie.jp/_res/projects/default_project/_page_/001/012/739/r06_shashin.pdf)）。展示会の来場者規約は主催者ごとに異なる | 主催者との提携で「公式リモート来場」として許可を得る。許可のない会場では配信しない。出展者ごとの撮影可否を地図に表示 |
| 入場権の譲渡 | 参加権の第三者譲渡を禁じる規約がある（[例](https://lawinsider.com/zh/contracts/jaHXEfgZFe)） | Avatar 自身の名義で正規に登録・入場する運用とし、代理来場であることを主催者に開示する |
| 肖像権・個人情報 | 360° 映像には他の来場者が必ず写り込む | 顔の自動ぼかし、録画の保存期間と閲覧範囲の制限、Avatar の「配信中」表示（ビブス等） |
| 営業秘密・機密 | 商談ブースや工場の機密エリア | カメラ停止エリアの設定、現地側の同意を得てから録画開始 |
| Avatar の安全 | 指示に気を取られての衝突・転倒 | 装備ごとに視界の妨げ・重量・発熱を評価し、必要なら同行者を付ける。危険な指示を拒否できる権利を規約に明記。傷害保険 |
| Avatar の労務 | 個人への業務委託はフリーランス関連の法令の対象になりうる | 取引条件の明示、支払期日の運用を法務と確認（要専門家レビュー） |
| 操作者の不適切な依頼 | 盗撮、尾行、迷惑行為の指示 | 利用規約で禁止、Avatar の即時終了権、通報とアカウント停止 |
| 通信品質 | 会場の電波混雑で配信が途切れる | 複数回線の束ね、L1（2D）への自動降格、切断時の後日録画提供 |
| 品質のばらつき | Avatar の力量で満足度が大きく変わる | 標準キット、研修と認定、双方向評価 |

### 肖像権・個人情報：日本と韓国の法律

両国とも顔が分かる映像は肖像権と個人情報保護法の両方の対象になる。身に着けるカメラを法律で明示的に規制しているのは韓国で、Avatar にとってはこちらの条件が厳しい。日本には身に着けるカメラに特化した条文はなく、判例による総合判断と一般的な規律で判断される。以下は調査結果であり、法的助言ではない。事業化の前に弁護士の確認が必要。

#### 日本

| 論点 | 内容 | 出典 |
| --- | --- | --- |
| 肖像権 | 条文はなく判例で認められた人格的利益。承諾のない撮影が違法かは、被撮影者の社会的地位、活動内容、撮影の場所・目的・態様・必要性を総合考慮し、受忍限度を超えるかで判断する。公共の場なら撮ってよいという一律の基準はない | [最判平成17年11月10日](https://www.courts.go.jp/app/files/hanrei_jp/388/052388_hanrei.pdf) |
| パブリシティ権 | 有名人の肖像の顧客吸引力を排他的に使う権利で、人格権に由来する | [ピンク・レディー事件（法務省資料）](https://www.moj.go.jp/content/001461364.pdf) |
| 顔画像は個人情報 | 特定の個人を識別できる画像を取得すると個人情報の取得になり、不正な手段での取得は禁止 | [個人情報保護委員会 Q&A](https://www.ppc.go.jp/personalinfo/faq/APPI_QA/) |
| 撮影中の表示 | カメラが作動中であることを掲示するなど、本人が容易に認識できる措置が必要 | [Q&A 1-13-3](https://www.ppc.go.jp/personalinfo/faq/2009_APPI_QA/) |
| 利用目的 | できる限り特定し、その範囲で利用。本人に通知するか公表する | [カメラ Q&A](https://www.ppc.go.jp/files/pdf/2305_APPI_QA_tsuikakoushin.pdf) |
| 録画の保存 | 検索できるよう体系的に構成しなければ「個人情報データベース等」に当たらない。顔で検索できる形で保存すると規律が重くなる | [カメラ Q&A](https://www.ppc.go.jp/files/pdf/camera_QA.pdf) |
| 顔認識 | 顔識別を使うことも明示して利用目的を特定する。当初と異なる商業目的に使うには事前の本人同意が必要 | [委員会資料](https://www.ppc.go.jp/files/pdf/240306_shiryou-1.pdf) |

#### 韓国

| 論点 | 内容 | 出典 |
| --- | --- | --- |
| 肖像権 | 顔などをみだりに撮影・公表・営利利用されない権利で、憲法10条で保障される。公開された場所での撮影という理由だけでは正当化されない | [大法院 2020다227455](https://scourt.go.kr/sjudge/1620265689791_104809.pdf) |
| 撮影の同意と公表の同意 | 撮影に同意していても、同意時に許した範囲を超えて公表するには別の同意が必要。同意の証明責任は撮影者・公表者にある | [大法院 2010다103185](https://www.law.go.kr/LSW//precInfoP.do?precSeq=167838) |
| パブリシティ権 | 国内で広く知られた人の氏名・肖像などの無断の営業利用は、不正競争防止法第2条第1号タ目で規律される | [korea.legal](https://korea.legal/wiki/%ec%b4%88%ec%83%81%ea%b6%8c%ea%b3%bc-%ed%8d%bc%eb%b8%94%eb%a6%ac%ec%8b%9c%ed%8b%b0%ea%b6%8c/) |
| 対象機器（第25条の2） | 身に着ける型・携帯型・取り付け型の移動型映像情報処理機器。スマートグラス、アクションカム、ウェアラブルカメラ、スマホ、デジタルカメラを含む | [個人情報ポータル](https://www.privacy.go.kr/front/contents/cntntsView.do?contsNo=286) |
| 業務での撮影 | 公開された場所での業務撮影は原則禁止。例外は、同意など15条の収集要件に当たる場合と、撮影を明確に表示したのに相手が拒否しなかった場合（権利を不当に侵害せず合理的な範囲に限る） | [法令の要旨](https://itwiki.kr/w/%EA%B0%9C%EC%9D%B8%EC%A0%95%EB%B3%B4_%EB%B3%B4%ED%98%B8%EB%B2%95_%EC%A0%9C25%EC%A1%B0%EC%9D%982) |
| 撮影中の表示 | 光、音、案内板、案内書面、案内放送などで、撮影されていると容易に分かるよう表示する義務 | [生活法令情報](https://easylaw.go.kr/CSP/CnpClsMainBtr.laf?popMenu=ov&csmSeq=1257&ccfNo=2&cciNo=3&cnpClsNo=3) |
| 撮影禁止の場所 | トイレ、更衣室など私生活を著しく侵害するおそれのある場所の内部が見える位置では撮影不可。違反は5千万ウォン以下の過料 | [生活法令情報](https://easylaw.go.kr/CSP/CnpClsMainBtr.laf?popMenu=ov&csmSeq=1257&ccfNo=2&cciNo=3&cnpClsNo=3) |
| 公式の安内書 | 撮影中の表示方法の標準と、撮影から破棄までの段階別の遵守事項をまとめている | [個人情報保護委員会](https://pipc.go.kr/np/cop/bbs/selectBoardArticle.do?bbsId=BS289&mCode=D040070020&nttId=10833) |

#### Avatar の設計への影響

- **撮影中の表示**：韓国では法的義務で、日本でも委員会が求める方向にある。機材に光・表示・ベストなどを付けることを標準仕様の候補とする。メガネ型カメラを採用する場合は特に必要。
- **断られたときの止め方**：韓国では相手の拒否の意思が基準の一つになる。拒否されたらすぐ撮影停止か顔ぼかしに切り替える機能と運用が要る。
- **YouTube での公開**：韓国では撮影と公表の同意が別で、証明責任は撮影者側にある。一般公開の配信では顔ぼかしを既定にし、出展者などからは公表の同意を取る運用が考えられる。
- **撮影禁止区域**：トイレ・更衣室の周辺で配信を止める仕組みが要る。
- **顔認識・顔検索**：AI 要約や録画検索に顔識別を入れると、日本でも義務が増える。
- **未確認の論点**：展示会場が韓国法の「公開された場所」に当たるか、国をまたぐ利用でどちらの法律がかかるか、個人の YouTuber が「業務目的」に当たるかは、専門家への確認が必要。

## KPI と PoC 検証計画

PoC では 1 つの展示会で、「2D ビデオ通話での同行」を対照に 360° 方式の優位を示す。目標値は仮説である。

| 評価軸 | 指標 | 測り方 | 目標（仮説） |
| --- | --- | --- | --- |
| 臨場感 | 存在感スコア | 既存の存在感質問紙（例：IPQ）を 2D 対照と比較 | 対照より有意に高い |
| 快適性 | 映像酔い | Simulator Sickness Questionnaire（SSQ） | 対照と同等以下 |
| 操作性 | 指示の到達遅延 | コマンド送信から Avatar の動作開始まで（ログ） | 中央値 2 秒以内 |
| 操作性 | 指示の成功率 | 意図どおりに実行された指示の割合（操作者の自己評価） | 90% 以上 |
| 信頼性 | セッション完遂率 | 切断や中断なく予定時間を終えた割合 | 95% 以上 |
| 満足度 | NPS | 操作者・Avatar それぞれに実施 | 操作者 +30 以上 |
| 事業性 | 支払意思額 | 1 時間あたりの支払意思額を聞き取り | 運営原価を上回る |

PoC の進め方：

1. 提携できる展示会を 1 つ選び、撮影・配信の許可を得る
2. 社内または協力者から Avatar 3〜5 名、操作者 10〜20 名を集める
3. 各操作者が 2D 方式と 360° 方式を一度ずつ体験する（順序は相殺）
4. ログと質問紙を集計し、Go/No‑Go を判断する

# 次のステップ

## 未決事項と次のアクション

未決事項：

- 最初の顧客は B2B（企業の展示会視察）か C2C（個人の観光・買い物）か
- Avatar は一般公募のギグワーカーか、研修済みの専属スタッフか
- PoC に協力してくれる展示会主催者はどこか
- 操作者側の標準 HMD（対応範囲を Web ブラウザ中心にするか、特定 HMD のネイティブアプリを作るか）
- PoC の予算と体制
- Avatar 側と操作者側の装備をどう組み合わせるか（組み合わせ案 1〜5、ほかの案）
- 標準にするリアル感グレード（S・A・B・C）と、用途ごとの使い分け
- B2B 先行・YouTube 先行・両輪のどれで始めるか

次のアクション：

- [ ] 上記の未決事項を決める
- [ ] 360° カメラ＋スマホ＋WebRTC で配信遅延と帯域を測る技術検証を行う
- [ ] 展示会主催者 2〜3 社へのヒアリング（リモート来場の需要と撮影ルール）
- [ ] 潜在操作者 10 名へのインタビュー（支払意思額と必須機能）
- [ ] 法務確認（利用規約、Avatar との契約形態、個人情報の扱い）
- [ ] 組み合わせ案から 2〜3 案を選び、実機で臨場感・酔い・Avatar の負担を比べる
- [ ] メガネ型ステレオカメラの市販品を調べ、なければ試作の可否を検討する
- [ ] 旅行・街歩き・展示会系の YouTuber 2〜3 名に、Avatar としての参加意向と収益条件を聞く
- [ ] YouTube の規約（操作権の販売、有料プロモーションの表示）を確認する
- [ ] グレード B の機材で YouTube 360° ライブを試し、遅延と画質を測る

## 参考資料

- [avatarin newme 製品仕様](https://about.avatarin.com/en/service/feature/)、[avatarin コンセプト](https://about.avatarin.com/en/concept)
- [ANA × avatarin 空港間遠隔案内（Business Traveller）](https://www.businesstraveller.com/news/ana-newme-robots-remote-airport-support/)
- [NimbRo wins ANA Avatar XPRIZE Finals（arXiv）](https://arxiv.org/abs/2303.03297v3)、[XPRIZE 公式](https://www.xprize.org/avatar)
- [JackIn Head（Sony CSL）](https://www.sonycsl.co.jp/en/projects/jackin-head/)、[JackIn Head 論文（IEEE TVCG 2017）](https://www.sonycsl.co.jp/?p=22779)、[三菱一号館美術館 遠隔鑑賞実験](https://sonycsl.co.jp/?p=14546)
- [JackIn：一人称視点と体外離脱視点（情報処理学会論文誌）](https://ipsj.ixsq.nii.ac.jp/records/141598)
- [TravelProxy（情報処理学会）](https://ipsj.ixsq.nii.ac.jp/record/111672/files/IPSJ-Z75-6X-6.pdf)
- [Avatour（Meta Quest）](https://www.meta.com/en-us/experiences/4009028839118084/)、[Avatour 価格（SourceForge）](https://www.sourceforge.net/software/product/Avatour)
- [Huvr App](https://apps.apple.com/au/app/huvr-app/id1536389358)
- [Amazon Explore（GeekWire）](https://www.geekwire.com/2020/amazon-jumps-virtual-tourism-offering-live-one-one-experiences-around-world/)、[Amazon Explore（TechCrunch）](https://techcrunch.com/?p=2053422)
- [分身ロボットカフェに関する論文（VRSJ 2022）](https://conference.vrsj.org/ac2022/program/doc/2C2-2.pdf)
- [大分県 遠隔操作ロボットアバター事業（内閣府）](https://www.chisou.go.jp/tiiki/kinmirai/pdf/1814_oitaken_torimatome.pdf)
- [Insta360 X5 仕様](https://www.insta360.com/specs/x5)、[Canon EOS VR System](https://www.usa.canon.com/cameras/eos-vr-system)
- [GSStream（arXiv 2603.09718）](https://arxiv.org/abs/2603.09718)、[Adaptive 3DGS Video Streaming（arXiv 2507.14432）](https://arxiv.org/html/2507.14432v1)
- [Unwinding Rotations Reduces VR Sickness（arXiv 2509.26439）](https://arxiv.org/html/2509.26439v1)、[HSMF‑Net（arXiv 2009.04015）](https://arxiv.org/pdf/2009.04015)、[A Deep Dive Into Live 360‑Degree Video Latency（IEEE TMM）](https://signalprocessingsociety.org/publications-resources/ieee-transactions-multimedia/2026/10/deep-dive-live-360-degree-video-latency)
- 撮影ルールの例：[伊勢市美術展覧会](https://www.city.ise.mie.jp/_res/projects/default_project/_page_/001/012/739/r06_shashin.pdf)、[展示会来場者規約の例](https://lawinsider.com/zh/contracts/jaHXEfgZFe)
- メガネ型カメラ：[Ray-Ban Meta カメラ機能](https://www.meta.com/tw/en/ai-glasses/camera-capture-photo-video/)、[Ray-Ban Meta ライブ配信の対応機種](https://www.meta.com/jp/en/ai-glasses/camera-capture-photo-video/)、[XREAL Eye](https://www.bestbuy.com/product/eye-detachable-camera-for-ar-glasses-12mp-1080p-60fps-video-6-dof-for-xreal-one-and-xreal-one-pro-black/CZTVG22G83)、[A Practical Stereo Depth System for Smart Glasses（CVPR 2023）](https://arxiv.org/abs/2211.10551v2)
- ステレオカメラ：[Acer SpatialLabs Eyes（Digital Camera World）](https://www.digitalcameraworld.com/news/acers-new-camera-can-livestream-3dand-its-designed-for-photographers)、[Acer SpatialLabs Eyes（Videomaker）](https://www.videomaker.com/news/you-can-capture-and-share-life-in-3d-with-acers-spatiallabs-eyes-camera/)
- HMD：[Vision Pro と Quest 3 の遅延比較（Road to VR）](https://www.roadtovr.com/?p=117090)、[Stanford のパススルー研究](https://news.stanford.edu/?p=49593)、[NTNU のパススルー研究（heise）](https://heise.de/-10624085)
- [Insta360 X5 の電池持ち（B&H）](https://www.bhphotovideo.com/c/product/803199665-USE/insta360_cinsaaha_x501_x5_360_deg_8k_camera.html/specs)、[JackIn Head（SIGGRAPH Asia 2015）](https://www.sonycsl.co.jp/?p=25698)
- Avatour：[公式サイト](https://avatour.com/)、[料金ページ](https://avatour.com/pricing)
- YouTube：[360° ライブのエンコーダー設定](https://support.google.com/youtube/answer/6396222?hl=en)、[VR180・360° の視聴](https://support.google.com/youtube/answer/6239930)、[配信の遅延](https://support.google.com/youtube/answer/7444635?hl=en)、[エンコーダー設定とビットレート](https://support.google.com/youtube/answer/2853702?hl=en)、[収益化の条件](https://support.google.com/youtube/answer/72857?hl=en)、[スマホからのライブ](https://support.google.com/youtube/answer/9228390?hl=en-GB&visit_id=638764856882732977-2792219824&rd=1)、[Live Streaming API：liveChatMessages](https://developers.google.com/youtube/v3/live/docs/liveChatMessages)
- 群衆操作：[Collective social behavior in a crowd controlled game（arXiv）](https://arxiv.org/pdf/1811.09730)、[What Twitch Plays Pokémon tells us about crowd behavior（BMC）](https://blogs.biomedcentral.com/on-society/?p=179)
- 機材価格：[Insta360 X5 発表](https://www.insta360.com/blog/news/insta360-launches-X5-360-action-cam.html)、[Meta Quest 3](https://www.meta.com/affiliates/EdabaNAs3)、[Vision Pro 値上げ（UploadVR）](https://www.uploadvr.com/apple-raises-the-price-of-most-products-including-vision-pro/)、[Canon EOS R5 C VR キット](https://hotrodcameras.com/collections/deals-savings/products/canon-eos-r5-c-vr-creator-kit-with-rf-5-2mm-f-2-8-dual-fisheye-lens)、[Acer SpatialLabs Eyes 価格](https://itc.ua/en/news/acer-spatiallabs-eyes-stereo-camera-new-for-creating-3d-content-and-3d-video-calls)

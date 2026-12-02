# 殴り王（BEATKING）｜LETHAL QUIZ

遊戯王の「このターンで相手のライフを0にせよ」パズル。流れてくる盤面を削り切って、連続クリア数を競います。姉妹作は MTG 版の[殴り算](https://beatmath-app.github.io/)。

公開先: https://beatking-app.github.io/

## ファイル

| ファイル | 内容 |
|---|---|
| `index.html` | アプリ本体（組み立て済み。ソースは別管理で、`build.py` が `hosted/index.html` を出力したものをここに置く） |
| `config.js` | Firebase の設定値（殴り算と同じ combat-drill を共用。公開して問題ない値） |
| `firestore.rules` | Firestore のルール全文（殴り算のルール＋末尾に殴り王の `naguri_ranking`）。Firebaseコンソールの「ルール」に貼る |
| `favicon.svg` | ファビコン |

## ランキング

- スコアは最高連続クリア数。一手戻す・最初から・答えを見る・行き詰まり・とばす で連続が途切れます。
- 閲覧はログイン不要、登録は Google ログイン。表示されるのはプレイヤー名だけです。
- 記録は Firestore の `naguri_ranking/<ユーザーID>`（`name`, `best`, `bestAt`, `ts`）。本人しか書けず、記録は下げられません。初回は30まで、以降は1回10まで・伸ばした1につき5秒あける必要があります。
- Firebase の読み込みは最小限：ページを開いただけでは読み込まず、ランキングを開いたときに上位20件を1回読むだけ（端末に10分保存）。
- 不適切な名前や記録は、Firebaseコンソール →「Firestore Database」→ `naguri_ranking` から削除してください。

## 殴り算との共用について

- 同じ Firebase プロジェクトですが、コレクションが別なので殴り算のデータには触れません。
- **ルールは1つしかないので、殴り算側でルールを貼り替えるときは、末尾の「殴り王」ブロックを必ず残してください**（このリポジトリの `firestore.rules` が両方入りの最新版）。
- Firebase の「Authentication → 設定 → 承認済みドメイン」に `beatking-app.github.io` が必要です。

---
殴り王は非公式のファン作品です。Konami とは関係ありません。カードの効果テキストは問題に関わる部分だけを要約しています。

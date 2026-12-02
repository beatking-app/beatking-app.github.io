// Firebase の設定値（殴り算と同じ Firebase プロジェクト combat-drill を共用）
// この値は公開して問題ありません。不正な書き込みは Firestore のルール（firestore.rules）で防いでいます。
// 殴り王のランキングは別コレクション naguri_ranking に保存するので、殴り算の記録とは混ざりません。
export default {
  apiKey: "AIzaSyCvgin99kQcANAkdzEYDvXTInNUvwtkuho",
  authDomain: "combat-drill.firebaseapp.com",
  projectId: "combat-drill",
  storageBucket: "combat-drill.firebasestorage.app",
  messagingSenderId: "862725392906",
  appId: "1:862725392906:web:6338d3ed88d9ba91ed2df3",
};

# 不動産投資ポートフォリオ

## ローカルで動かす

```bash
npm install
npm run dev
```

ブラウザで http://localhost:5173 を開く。

## Vercelで公開する手順

### 1. GitHubにアップロード

1. https://github.com/new でリポジトリを新規作成（名前は何でもOK）
2. 「uploading an existing file」をクリック
3. このフォルダの中身を**すべて**ドラッグ＆ドロップ
4. 「Commit changes」をクリック

### 2. Vercelでデプロイ

1. https://vercel.com にアクセス → GitHubでログイン
2. 「Add New Project」→ 先ほどのリポジトリを選択
3. 設定はデフォルトのまま「Deploy」をクリック
4. 1〜2分で `https://あなたのプロジェクト名.vercel.app` が発行される

以上です。以後 GitHub に push するたびに自動で再デプロイされます。

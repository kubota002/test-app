# Test App

## 概要

Next.js を使用したサンプルアプリケーションです。
Google アカウントによるログイン機能を実装しています。

---

## 使用技術

* Next.js: 16.2.3
* React: 19
* Auth.js (next-auth): v5 (beta)
* Tailwind CSS: v4

---

## 主な機能

### 1. Google 認証ログイン

Auth.js を利用して、Google アカウントによるログイン機能を実装しています。

---

## セットアップ

### 1. パッケージインストール

```bash
npm install
```

### 2. 環境変数の設定

プロジェクトのルート直下に `.env.local` を作成し、以下を設定してください。

```env
AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
```

#### 各環境変数の説明

* **AUTH_SECRET**
  セッション情報やCookieの暗号化に使用されるシークレットキーです。
  セキュリティのため、ランダムで十分に長い文字列を設定してください。
  以下のコマンドで生成できます。

  ```bash
  npm exec auth secret
  ```

* **AUTH_GOOGLE_ID**
  Google Cloud で作成した OAuth クライアントの「Client ID」です。
  Googleログイン時にアプリを識別するために使用されます。

* **AUTH_GOOGLE_SECRET**
  Google Cloud で発行される「Client Secret」です。
  認証時のセキュリティ確認に使用されるため、外部に漏れないよう注意してください。

#### 注意事項

* `.env.local` は機密情報を含むため、GitHubには含めないでください。
* `.gitignore` により自動的に除外されます。

```bash
npm run dev
```

### 3. 開発サーバー起動

```bash
npm run dev
```

ブラウザで以下にアクセスしてください。

```
http://localhost:3000
```

---

## 補足

* Google ログインを利用するには、Google Cloud で OAuth クライアントの設定が必要です。
* `.env.local` は Git 管理対象外にしてください。

---

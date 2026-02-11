# TODOアプリ

シンプルなTODOアプリケーションです。Flask版、GitHub Pages版、Next.js版の3つのバージョンがあります。

## バージョン

### Flask版（masterブランチ）
- **技術スタック**: Flask + SQLite
- **データ保存**: サーバーサイドのSQLiteデータベース
- **実行方法**:
  ```bash
  cd /path/to/todo
  pip3 install -r requirements.txt
  python3 app.py
  ```
- **アクセス**: http://localhost:5000

### GitHub Pages版（gh-pagesブランチ）
- **技術スタック**: HTML + CSS + JavaScript
- **データ保存**: ブラウザのlocalStorage
- **公開URL**: https://sasaKai1.github.io/todo-app/
- **特徴**: サーバー不要、静的ファイルのみで動作

### Next.js版（nextjsブランチ）⭐ NEW
- **技術スタック**: Next.js 14 + TypeScript + Tailwind CSS
- **データ保存**: ブラウザのlocalStorage
- **実行方法**:
  ```bash
  cd /path/to/todo
  npm install
  npm run dev
  ```
- **アクセス**: http://localhost:3000
- **特徴**:
  - App Routerを使用した最新のNext.js実装
  - TypeScriptによる型安全性
  - Tailwind CSSによるモダンなUI
  - 静的エクスポート対応（`npm run build`で静的ファイル生成）

## 機能

- ✅ タスクの追加
- ✅ タスクの表示
- ✅ タスクの完了マーク
- ✅ タスクの削除
- ✅ 日本語対応

## 技術比較

| 特徴 | Flask版 | GitHub Pages版 | Next.js版 |
|------|---------|----------------|-----------|
| 言語 | Python | JavaScript | TypeScript |
| フレームワーク | Flask | なし | Next.js 14 |
| データ保存 | SQLite | localStorage | localStorage |
| スタイル | CSS | CSS | Tailwind CSS |
| サーバー | 必要 | 不要 | 開発時のみ |
| 型安全性 | なし | なし | あり |
| ビルドプロセス | なし | なし | あり |

## ライセンス

MIT License

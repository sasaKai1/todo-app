# TODOアプリ

シンプルなTODOアプリケーションです。Flask版とGitHub Pages版の2つのバージョンがあります。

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

## 機能

- ✅ タスクの追加
- ✅ タスクの表示
- ✅ タスクの完了マーク
- ✅ タスクの削除
- ✅ 日本語対応

## ライセンス

MIT License

import sqlite3
import os
from datetime import datetime
from models.todo import Todo


class TodoDBManager:
    """TODOデータベースの管理クラス"""

    def __init__(self, db_path='data/todo.db'):
        """
        TodoDBManagerを初期化

        Args:
            db_path: データベースファイルのパス
        """
        self.db_path = db_path
        self._ensure_db_directory()
        self._init_db()

    def _ensure_db_directory(self):
        """データベースディレクトリが存在することを確認"""
        db_dir = os.path.dirname(self.db_path)
        if db_dir and not os.path.exists(db_dir):
            os.makedirs(db_dir)

    def _get_connection(self):
        """データベース接続を取得"""
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        return conn

    def _init_db(self):
        """データベースとテーブルを初期化"""
        conn = self._get_connection()
        cursor = conn.cursor()

        cursor.execute('''
            CREATE TABLE IF NOT EXISTS todos (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL,
                description TEXT,
                is_completed INTEGER DEFAULT 0,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        ''')

        conn.commit()
        conn.close()

    def add_todo(self, todo):
        """
        TODOを追加

        Args:
            todo: Todoオブジェクト

        Returns:
            int: 追加されたTODOのID
        """
        conn = self._get_connection()
        cursor = conn.cursor()

        cursor.execute('''
            INSERT INTO todos (title, description, is_completed, created_at)
            VALUES (?, ?, ?, ?)
        ''', (todo.title, todo.description, int(todo.is_completed), datetime.now()))

        todo_id = cursor.lastrowid
        conn.commit()
        conn.close()

        return todo_id

    def get_all_todos(self):
        """
        全てのTODOを取得

        Returns:
            list: Todoオブジェクトのリスト
        """
        conn = self._get_connection()
        cursor = conn.cursor()

        cursor.execute('SELECT * FROM todos ORDER BY created_at DESC')
        rows = cursor.fetchall()
        conn.close()

        todos = []
        for row in rows:
            todo = Todo(
                id=row['id'],
                title=row['title'],
                description=row['description'],
                is_completed=bool(row['is_completed']),
                created_at=row['created_at']
            )
            todos.append(todo)

        return todos

    def get_todo_by_id(self, todo_id):
        """
        IDでTODOを取得

        Args:
            todo_id: TODOID

        Returns:
            Todo: Todoオブジェクト、存在しない場合はNone
        """
        conn = self._get_connection()
        cursor = conn.cursor()

        cursor.execute('SELECT * FROM todos WHERE id = ?', (todo_id,))
        row = cursor.fetchone()
        conn.close()

        if row:
            return Todo(
                id=row['id'],
                title=row['title'],
                description=row['description'],
                is_completed=bool(row['is_completed']),
                created_at=row['created_at']
            )
        return None

    def update_todo(self, todo):
        """
        TODOを更新

        Args:
            todo: 更新するTodoオブジェクト

        Returns:
            bool: 更新成功時True
        """
        conn = self._get_connection()
        cursor = conn.cursor()

        cursor.execute('''
            UPDATE todos
            SET title = ?, description = ?, is_completed = ?
            WHERE id = ?
        ''', (todo.title, todo.description, int(todo.is_completed), todo.id))

        affected = cursor.rowcount
        conn.commit()
        conn.close()

        return affected > 0

    def delete_todo(self, todo_id):
        """
        TODOを削除

        Args:
            todo_id: 削除するTODOのID

        Returns:
            bool: 削除成功時True
        """
        conn = self._get_connection()
        cursor = conn.cursor()

        cursor.execute('DELETE FROM todos WHERE id = ?', (todo_id,))

        affected = cursor.rowcount
        conn.commit()
        conn.close()

        return affected > 0

    def toggle_complete(self, todo_id):
        """
        TODOの完了状態をトグル

        Args:
            todo_id: TODOID

        Returns:
            bool: 更新成功時True
        """
        todo = self.get_todo_by_id(todo_id)
        if todo:
            todo.toggle_complete()
            return self.update_todo(todo)
        return False

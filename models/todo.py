from datetime import datetime


class Todo:
    """TODOアイテムを表すクラス"""

    def __init__(self, title, description="", is_completed=False, id=None, created_at=None):
        """
        Todoインスタンスを初期化

        Args:
            title: タスクのタイトル（必須）
            description: タスクの詳細説明
            is_completed: 完了状態（デフォルト: False）
            id: データベースID
            created_at: 作成日時
        """
        self.id = id
        self.title = title
        self.description = description
        self.is_completed = is_completed
        self.created_at = created_at if created_at else datetime.now()

    def to_dict(self):
        """
        Todoオブジェクトを辞書形式に変換（JSON送信用）

        Returns:
            dict: Todoの全プロパティを含む辞書
        """
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'is_completed': self.is_completed,
            'created_at': self.created_at.isoformat() if isinstance(self.created_at, datetime) else self.created_at
        }

    @staticmethod
    def from_dict(data):
        """
        辞書からTodoオブジェクトを生成

        Args:
            data: Todoデータを含む辞書

        Returns:
            Todo: 生成されたTodoインスタンス
        """
        return Todo(
            title=data.get('title'),
            description=data.get('description', ''),
            is_completed=data.get('is_completed', False),
            id=data.get('id'),
            created_at=data.get('created_at')
        )

    def toggle_complete(self):
        """完了状態をトグル"""
        self.is_completed = not self.is_completed

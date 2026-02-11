from flask import Flask
from routes.todo_routes import todo_bp


def create_app():
    """Flaskアプリケーションを作成"""
    app = Flask(__name__)

    # Blueprintの登録
    app.register_blueprint(todo_bp)

    return app


if __name__ == '__main__':
    app = create_app()
    print("TODOアプリケーションを起動しています...")
    print("ブラウザで http://127.0.0.1:5000 にアクセスしてください")
    app.run(debug=True, host='0.0.0.0', port=5000)

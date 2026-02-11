from flask import Blueprint, jsonify, request, render_template
from database.db_manager import TodoDBManager
from models.todo import Todo

todo_bp = Blueprint('todo', __name__)
db_manager = TodoDBManager()


@todo_bp.route('/')
def index():
    """メインページを表示"""
    return render_template('index.html')


@todo_bp.route('/api/todos', methods=['GET'])
def get_todos():
    """全てのTODOを取得"""
    try:
        todos = db_manager.get_all_todos()
        return jsonify({
            'success': True,
            'todos': [todo.to_dict() for todo in todos]
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@todo_bp.route('/api/todos', methods=['POST'])
def add_todo():
    """新しいTODOを追加"""
    try:
        data = request.get_json()

        if not data or not data.get('title'):
            return jsonify({
                'success': False,
                'error': 'タイトルは必須です'
            }), 400

        todo = Todo(
            title=data['title'],
            description=data.get('description', '')
        )

        todo_id = db_manager.add_todo(todo)
        todo.id = todo_id

        return jsonify({
            'success': True,
            'todo': todo.to_dict()
        }), 201

    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@todo_bp.route('/api/todos/<int:todo_id>/toggle', methods=['PUT'])
def toggle_todo(todo_id):
    """TODOの完了状態をトグル"""
    try:
        success = db_manager.toggle_complete(todo_id)

        if success:
            todo = db_manager.get_todo_by_id(todo_id)
            return jsonify({
                'success': True,
                'todo': todo.to_dict()
            })
        else:
            return jsonify({
                'success': False,
                'error': 'TODOが見つかりません'
            }), 404

    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500


@todo_bp.route('/api/todos/<int:todo_id>', methods=['DELETE'])
def delete_todo(todo_id):
    """TODOを削除"""
    try:
        success = db_manager.delete_todo(todo_id)

        if success:
            return jsonify({
                'success': True,
                'message': 'TODOを削除しました'
            })
        else:
            return jsonify({
                'success': False,
                'error': 'TODOが見つかりません'
            }), 404

    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

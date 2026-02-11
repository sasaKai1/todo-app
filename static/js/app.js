// TODOアプリのクライアントサイドロジック

// ページ読み込み時に実行
document.addEventListener('DOMContentLoaded', function() {
    loadTodos();
    setupEventListeners();
});

// イベントリスナーの設定
function setupEventListeners() {
    const form = document.getElementById('addTodoForm');
    form.addEventListener('submit', handleAddTodo);
}

// 全てのTODOを読み込み
function loadTodos() {
    fetch('/api/todos')
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                displayTodos(data.todos);
            } else {
                showError('TODOの読み込みに失敗しました');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            showError('TODOの読み込み中にエラーが発生しました');
        });
}

// TODOを表示
function displayTodos(todos) {
    const todoList = document.getElementById('todoList');

    if (todos.length === 0) {
        todoList.innerHTML = '<p class="empty-message">まだタスクがありません。新しいタスクを追加してください。</p>';
        return;
    }

    todoList.innerHTML = '';

    todos.forEach(todo => {
        const todoItem = createTodoElement(todo);
        todoList.appendChild(todoItem);
    });
}

// TODOの要素を作成
function createTodoElement(todo) {
    const div = document.createElement('div');
    div.className = `todo-item ${todo.is_completed ? 'completed' : ''}`;
    div.dataset.id = todo.id;

    const statusBadge = todo.is_completed
        ? '<span class="status-badge completed">完了</span>'
        : '<span class="status-badge pending">未完了</span>';

    const createdAt = new Date(todo.created_at).toLocaleString('ja-JP');

    div.innerHTML = `
        <div class="todo-header">
            <div class="todo-title-group">
                <input type="checkbox" class="todo-checkbox" ${todo.is_completed ? 'checked' : ''}
                       onchange="toggleTodo(${todo.id})">
                <span class="todo-title">${escapeHtml(todo.title)}</span>
                ${statusBadge}
            </div>
            <div class="todo-actions">
                <button class="btn btn-danger" onclick="deleteTodo(${todo.id})">削除</button>
            </div>
        </div>
        ${todo.description ? `<div class="todo-description">${escapeHtml(todo.description)}</div>` : ''}
        <div class="todo-meta">作成日時: ${createdAt}</div>
    `;

    return div;
}

// TODOを追加
function handleAddTodo(event) {
    event.preventDefault();

    const title = document.getElementById('todoTitle').value.trim();
    const description = document.getElementById('todoDescription').value.trim();

    if (!title) {
        showError('タイトルを入力してください');
        return;
    }

    const todoData = {
        title: title,
        description: description
    };

    fetch('/api/todos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(todoData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // フォームをクリア
            document.getElementById('addTodoForm').reset();
            // TODOリストを再読み込み
            loadTodos();
            showSuccess('タスクを追加しました');
        } else {
            showError(data.error || 'タスクの追加に失敗しました');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showError('タスクの追加中にエラーが発生しました');
    });
}

// TODOの完了状態をトグル
function toggleTodo(todoId) {
    fetch(`/api/todos/${todoId}/toggle`, {
        method: 'PUT'
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            loadTodos();
            showSuccess('タスクの状態を更新しました');
        } else {
            showError(data.error || 'タスクの更新に失敗しました');
            loadTodos(); // チェックボックスの状態を元に戻すため再読み込み
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showError('タスクの更新中にエラーが発生しました');
        loadTodos();
    });
}

// TODOを削除
function deleteTodo(todoId) {
    if (!confirm('このタスクを削除してもよろしいですか？')) {
        return;
    }

    fetch(`/api/todos/${todoId}`, {
        method: 'DELETE'
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            loadTodos();
            showSuccess('タスクを削除しました');
        } else {
            showError(data.error || 'タスクの削除に失敗しました');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        showError('タスクの削除中にエラーが発生しました');
    });
}

// HTMLエスケープ（XSS対策）
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 成功メッセージを表示
function showSuccess(message) {
    // シンプルなアラート（将来的にトーストメッセージに変更可能）
    console.log('Success:', message);
}

// エラーメッセージを表示
function showError(message) {
    alert('エラー: ' + message);
}

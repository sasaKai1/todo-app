// TODOアプリのクライアントサイドロジック（GitHub Pages版 - localStorage使用）

// localStorageのキー
const STORAGE_KEY = 'todos';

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

// localStorageから全てのTODOを読み込み
function loadTodos() {
    const todos = getTodosFromStorage();
    displayTodos(todos);
}

// localStorageからTODOを取得
function getTodosFromStorage() {
    const todosJson = localStorage.getItem(STORAGE_KEY);
    return todosJson ? JSON.parse(todosJson) : [];
}

// localStorageにTODOを保存
function saveTodosToStorage(todos) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

// TODOを表示
function displayTodos(todos) {
    const todoList = document.getElementById('todoList');

    if (todos.length === 0) {
        todoList.innerHTML = '<p class="empty-message">まだタスクがありません。新しいタスクを追加してください。</p>';
        return;
    }

    todoList.innerHTML = '';

    // 作成日時の新しい順にソート
    const sortedTodos = todos.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    sortedTodos.forEach(todo => {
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
                       onchange="toggleTodo('${todo.id}')">
                <span class="todo-title">${escapeHtml(todo.title)}</span>
                ${statusBadge}
            </div>
            <div class="todo-actions">
                <button class="btn btn-danger" onclick="deleteTodo('${todo.id}')">削除</button>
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

    // 新しいTODOを作成
    const newTodo = {
        id: generateId(),
        title: title,
        description: description,
        is_completed: false,
        created_at: new Date().toISOString()
    };

    // localStorageに保存
    const todos = getTodosFromStorage();
    todos.push(newTodo);
    saveTodosToStorage(todos);

    // フォームをクリア
    document.getElementById('addTodoForm').reset();

    // TODOリストを再読み込み
    loadTodos();
    showSuccess('タスクを追加しました');
}

// TODOの完了状態をトグル
function toggleTodo(todoId) {
    const todos = getTodosFromStorage();
    const todo = todos.find(t => t.id === todoId);

    if (todo) {
        todo.is_completed = !todo.is_completed;
        saveTodosToStorage(todos);
        loadTodos();
        showSuccess('タスクの状態を更新しました');
    }
}

// TODOを削除
function deleteTodo(todoId) {
    if (!confirm('このタスクを削除してもよろしいですか？')) {
        return;
    }

    const todos = getTodosFromStorage();
    const filteredTodos = todos.filter(t => t.id !== todoId);
    saveTodosToStorage(filteredTodos);

    loadTodos();
    showSuccess('タスクを削除しました');
}

// ユニークIDを生成
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// HTMLエスケープ（XSS対策）
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 成功メッセージを表示
function showSuccess(message) {
    console.log('Success:', message);
}

// エラーメッセージを表示
function showError(message) {
    alert('エラー: ' + message);
}

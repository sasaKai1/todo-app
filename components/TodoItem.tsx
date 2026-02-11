'use client'

import { Todo } from '@/types/todo'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onDelete: (id: string) => void
}

export default function TodoItem({ todo, onToggle, onDelete }: TodoItemProps) {
  const handleDelete = () => {
    if (confirm('このタスクを削除してもよろしいですか？')) {
      onDelete(todo.id)
    }
  }

  const createdAt = new Date(todo.createdAt).toLocaleString('ja-JP', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div
      className={`border-2 rounded-lg p-4 transition transform hover:scale-[1.01] hover:shadow-lg ${
        todo.isCompleted
          ? 'bg-gray-50 border-green-500'
          : 'bg-white border-gray-200'
      }`}
    >
      <div className="flex items-start justify-between">
        {/* 左側：チェックボックスとタイトル */}
        <div className="flex items-start flex-1">
          <input
            type="checkbox"
            checked={todo.isCompleted}
            onChange={() => onToggle(todo.id)}
            className="w-5 h-5 mt-1 mr-3 cursor-pointer accent-purple-600"
          />
          <div className="flex-1">
            <h3
              className={`text-lg font-semibold ${
                todo.isCompleted
                  ? 'line-through text-gray-500'
                  : 'text-gray-800'
              }`}
            >
              {todo.title}
            </h3>
            {todo.description && (
              <p
                className={`mt-1 text-sm ${
                  todo.isCompleted ? 'text-gray-400' : 'text-gray-600'
                }`}
              >
                {todo.description}
              </p>
            )}
            <p className="mt-2 text-xs text-gray-400">
              作成日時: {createdAt}
            </p>
          </div>
        </div>

        {/* 右側：ステータスバッジと削除ボタン */}
        <div className="flex items-center gap-2 ml-4">
          <span
            className={`px-3 py-1 text-xs font-semibold rounded-full ${
              todo.isCompleted
                ? 'bg-green-100 text-green-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}
          >
            {todo.isCompleted ? '完了' : '未完了'}
          </span>
          <button
            onClick={handleDelete}
            className="px-3 py-1 bg-red-500 text-white text-sm font-semibold rounded-lg hover:bg-red-600 transition"
          >
            削除
          </button>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useState, useEffect } from 'react'
import TodoList from '@/components/TodoList'
import TodoForm from '@/components/TodoForm'
import { Todo } from '@/types/todo'

const STORAGE_KEY = 'nextjs-todos'

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  // localStorageからTODOを読み込み
  useEffect(() => {
    const storedTodos = localStorage.getItem(STORAGE_KEY)
    if (storedTodos) {
      setTodos(JSON.parse(storedTodos))
    }
    setIsLoaded(true)
  }, [])

  // TODOが変更されたらlocalStorageに保存
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    }
  }, [todos, isLoaded])

  const addTodo = (title: string, description: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      title,
      description,
      isCompleted: false,
      createdAt: new Date().toISOString(),
    }
    setTodos([newTodo, ...todos])
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
    ))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">読み込み中...</div>
      </div>
    )
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
        {/* ヘッダー */}
        <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-8 px-6">
          <h1 className="text-4xl font-bold text-center">📝 TODOアプリ</h1>
          <p className="text-center mt-2 text-purple-100">Next.js版（TypeScript + Tailwind CSS）</p>
        </header>

        {/* コンテンツ */}
        <div className="p-6">
          {/* タスク追加フォーム */}
          <TodoForm onAdd={addTodo} />

          {/* タスク一覧 */}
          <TodoList
            todos={todos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </div>

        {/* フッター */}
        <footer className="bg-gray-50 py-4 px-6 text-center text-gray-600">
          <p>&copy; 2026 TODOアプリ - Next.js版</p>
        </footer>
      </div>
    </main>
  )
}

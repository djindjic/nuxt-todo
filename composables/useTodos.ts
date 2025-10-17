import { computed, watch } from 'vue'

export interface TodoItem {
  id: number
  title: string
  done: boolean
  createdAt: string
}

const STORAGE_KEY = 'nuxt-todo-items'

export const useTodos = () => {
  const todos = useState<TodoItem[]>(
    'todos',
    () => []
  )

  if (process.client) {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && todos.value.length === 0) {
      try {
        const parsed: TodoItem[] = JSON.parse(saved)
        todos.value = parsed
      } catch (error) {
        console.warn('Unable to parse saved todos', error)
      }
    }

    watch(
      todos,
      (value) => {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
      },
      { deep: true }
    )
  }

  const addTodo = (title: string) => {
    const trimmed = title.trim()
    if (!trimmed) return

    const newTodo: TodoItem = {
      id: Date.now(),
      title: trimmed,
      done: false,
      createdAt: new Date().toISOString()
    }

    todos.value = [newTodo, ...todos.value]
  }

  const toggleTodo = (id: number) => {
    todos.value = todos.value.map((todo) =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    )
  }

  const removeTodo = (id: number) => {
    todos.value = todos.value.filter((todo) => todo.id !== id)
  }

  const clearCompleted = () => {
    todos.value = todos.value.filter((todo) => !todo.done)
  }

  const remainingCount = computed(() => todos.value.filter((todo) => !todo.done).length)
  const completedCount = computed(() => todos.value.filter((todo) => todo.done).length)

  return {
    todos,
    addTodo,
    toggleTodo,
    removeTodo,
    clearCompleted,
    remainingCount,
    completedCount
  }
}

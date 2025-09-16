import { useState, useEffect } from 'react'
import './App.css'
import { Check, Trash2, Plus, Edit2, X, Moon, Sun } from 'lucide-react'
import { cn } from './lib/utils'

// 定义待办事项类型
interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

// 定义过滤类型
type FilterType = 'all' | 'active' | 'completed'

function App() {
  // 待办事项列表状态
  const [todos, setTodos] = useState<Todo[]>(() => {
    // 尝试从localStorage加载数据
    const savedTodos = localStorage.getItem('lazy-todos')
    if (savedTodos) {
      return JSON.parse(savedTodos)
    }
    // 默认的示例任务
    return [
      { id: '1', text: '慵懒地躺一会儿', completed: false, createdAt: Date.now() - 86400000 },
      { id: '2', text: '喝杯咖啡放松一下', completed: true, createdAt: Date.now() - 172800000 },
      { id: '3', text: '完成这个todo应用', completed: false, createdAt: Date.now() }
    ]
  })
  
  // 新任务输入状态
  const [inputText, setInputText] = useState('')
  // 当前过滤类型状态
  const [filter, setFilter] = useState<FilterType>('all')
  // 编辑状态
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editingText, setEditingText] = useState('')
  // 暗黑模式状态
  const [isDarkMode, setIsDarkMode] = useState(false)

  // 初始化暗黑模式
  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    const savedDarkMode = localStorage.getItem('dark-mode')
    const darkMode = savedDarkMode !== null ? savedDarkMode === 'true' : prefersDark
    setIsDarkMode(darkMode)
    document.documentElement.classList.toggle('dark', darkMode)
  }, [])

  // 切换暗黑模式
  const toggleDarkMode = () => {
    const newMode = !isDarkMode
    setIsDarkMode(newMode)
    document.documentElement.classList.toggle('dark', newMode)
    localStorage.setItem('dark-mode', newMode.toString())
  }

  // 保存待办事项到localStorage
  useEffect(() => {
    localStorage.setItem('lazy-todos', JSON.stringify(todos))
  }, [todos])

  // 添加新任务
  const addTodo = (e: React.FormEvent) => {
    e.preventDefault()
    if (inputText.trim() === '') return

    const newTodo: Todo = {
      id: Date.now().toString(),
      text: inputText,
      completed: false,
      createdAt: Date.now()
    }

    setTodos([...todos, newTodo])
    setInputText('')
  }

  // 切换任务完成状态
  const toggleComplete = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  // 开始编辑任务
  const startEditing = (todo: Todo) => {
    setEditingId(todo.id)
    setEditingText(todo.text)
  }

  // 保存编辑后的任务
  const saveEdit = (id: string) => {
    if (editingText.trim() === '') return

    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, text: editingText } : todo
    ))

    setEditingId(null)
    setEditingText('')
  }

  // 取消编辑
  const cancelEdit = () => {
    setEditingId(null)
    setEditingText('')
  }

  // 删除任务
  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  // 清除所有已完成的任务
  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed))
  }

  // 根据当前过滤类型筛选任务
  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  // 排序任务：未完成的在前面，最近创建的在前面
  const sortedTodos = [...filteredTodos].sort((a, b) => {
    // 先按完成状态排序
    if (a.completed !== b.completed) {
      return a.completed ? 1 : -1
    }
    // 再按创建时间排序（最新的在前）
    return b.createdAt - a.createdAt
  })

  // 格式化日期显示
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffTime = Math.abs(now.getTime() - date.getTime())
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 0) return '今天'
    if (diffDays === 1) return '昨天'
    if (diffDays < 7) return `${diffDays}天前`
    
    return date.toLocaleDateString('zh-CN', { month: '2-digit', day: '2-digit' })
  }

  return (
    <div className="todo-container">
      <div className="todo-content">
        {/* 顶部控制栏 */}
        <div className="todo-header-controls">
          <button
            onClick={toggleDarkMode}
            className="dify-button"
            aria-label={isDarkMode ? "切换到亮色模式" : "切换到暗色模式"}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        {/* 页面标题 */}
        <div className="todo-title-section">
          <h1 className="todo-title">Todo List</h1>
          <p className="todo-subtitle">
            简洁、高效地管理您的任务，提升工作和生活效率
          </p>
        </div>

        {/* 添加任务表单 */}
        <div className="todo-card">
          <form onSubmit={addTodo} className="todo-form">
            <input
              type="text"
              placeholder="添加新的任务..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="dify-input"
            />
            <button
              type="submit"
              className="dify-button dify-button-primary"
              aria-label="添加任务"
            >
              <Plus size={18} />
              <span className="hidden sm:inline">添加</span>
            </button>
          </form>
        </div>

        {/* 过滤按钮 */}
        <div className="filter-buttons">
          <button
            onClick={() => setFilter('all')}
            className={cn(
              "dify-button",
              filter === 'all' ? 'dify-button-active' : ''
            )}
          >
            全部任务
          </button>
          <button
            onClick={() => setFilter('active')}
            className={cn(
              "dify-button",
              filter === 'active' ? 'dify-button-active' : ''
            )}
          >
            未完成
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={cn(
              "dify-button",
              filter === 'completed' ? 'dify-button-active' : ''
            )}
          >
            已完成
          </button>
          {todos.some(todo => todo.completed) && (
            <button
              onClick={clearCompleted}
              className="dify-button"
            >
              清除已完成
            </button>
          )}
        </div>

        {/* 任务列表 */}
        {sortedTodos.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              {filter === 'active' ? <Check size={48} /> : <Plus size={48} />}
            </div>
            <h3 className="empty-state-title">
              {filter === 'all' ? "暂无任务" : 
               filter === 'active' ? "没有未完成的任务" : "没有已完成的任务"}
            </h3>
            <p className="empty-state-description">
              {filter === 'all' ? "添加一个新任务开始吧" : 
               filter === 'active' ? "休息一下，享受完成任务的成就感" : "继续努力，完成更多任务"}
            </p>
          </div>
        ) : (
          <div className="todo-list">
            {sortedTodos.map((todo, index) => (
              <div 
                key={todo.id} 
                className={`task-item ${todo.completed ? 'task-item-completed' : ''} delay-${(index % 3) * 100}`}
              >
                <button
                  onClick={() => toggleComplete(todo.id)}
                  className={`custom-checkbox ${todo.completed ? 'checked' : ''}`}
                  aria-label={todo.completed ? "标记为未完成" : "标记为已完成"}
                >
                  {todo.completed && <Check size={16} />}
                </button>
                
                <div className="task-content">
                  {editingId === todo.id ? (
                    <div className="edit-mode">
                      <input
                        type="text"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        onBlur={cancelEdit}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') saveEdit(todo.id)
                          if (e.key === 'Escape') cancelEdit()
                        }}
                        className="edit-input"
                        autoFocus
                      />
                      <div className="flex gap-1">
                        <button 
                          onClick={() => saveEdit(todo.id)}
                          className="icon-button"
                          aria-label="保存编辑"
                        >
                          <Check size={16} className="text-blue-600" />
                        </button>
                        <button 
                          onClick={cancelEdit}
                          className="icon-button"
                          aria-label="取消编辑"
                        >
                          <X size={16} className="text-neutral-600" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <p className="task-text">{todo.text}</p>
                      <p className="task-meta">{formatDate(todo.createdAt)}</p>
                    </>
                  )}
                </div>
                
                {editingId !== todo.id && (
                  <div className="action-buttons">
                    <button 
                      onClick={() => startEditing(todo)}
                      className="icon-button"
                      aria-label="编辑任务"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button 
                      onClick={() => deleteTodo(todo.id)}
                      className="icon-button"
                      aria-label="删除任务"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* 底部统计信息 */}
        {todos.length > 0 && (
          <div className="stats-info">
            还有 {todos.filter(todo => !todo.completed).length} 项未完成任务
          </div>
        )}

        {/* 页脚 */}
        <footer className="todo-footer">
          © {new Date().getFullYear()} Dify Todo List | 简洁高效的任务管理工具
        </footer>
      </div>
    </div>
  )
}

export default App

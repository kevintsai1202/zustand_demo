import { useState } from 'react'
import useTodoStore from '../stores/todoStore'
import './TodoList.css'

/**
 * 待辦事項列表組件
 * 展示 Zustand 處理陣列狀態的用法
 * 
 * @returns {JSX.Element} 待辦事項 UI 組件
 */
function TodoList() {
    // 輸入框的本地狀態
    const [inputValue, setInputValue] = useState('')

    // 從 store 取得狀態和 actions
    const { todos, addTodo, toggleTodo, removeTodo } = useTodoStore()

    /**
     * 處理新增待辦事項
     * @param {Event} e - 表單提交事件
     */
    const handleSubmit = (e) => {
        e.preventDefault()

        // 檢查輸入是否為空
        if (inputValue.trim()) {
            addTodo(inputValue.trim())
            setInputValue('') // 清空輸入框
        }
    }

    // 計算完成與未完成數量
    const completedCount = todos.filter(todo => todo.completed).length
    const totalCount = todos.length

    return (
        <div className="todo-container">
            <h2 className="todo-title">📝 待辦事項清單</h2>

            {/* 新增待辦表單 */}
            <form className="todo-form" onSubmit={handleSubmit}>
                <input
                    type="text"
                    className="todo-input"
                    placeholder="輸入新的待辦事項..."
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    aria-label="待辦事項輸入"
                />
                <button type="submit" className="todo-add-btn">
                    新增
                </button>
            </form>

            {/* 統計資訊 */}
            {totalCount > 0 && (
                <div className="todo-stats">
                    <span className="todo-stat">
                        ✅ 已完成: {completedCount}
                    </span>
                    <span className="todo-stat">
                        📋 總計: {totalCount}
                    </span>
                </div>
            )}

            {/* 待辦事項列表 */}
            <ul className="todo-list">
                {todos.length === 0 ? (
                    <li className="todo-empty">
                        🎉 目前沒有待辦事項，新增一個吧！
                    </li>
                ) : (
                    todos.map((todo) => (
                        <li
                            key={todo.id}
                            className={`todo-item ${todo.completed ? 'completed' : ''}`}
                        >
                            {/* 完成狀態勾選框 */}
                            <input
                                type="checkbox"
                                className="todo-checkbox"
                                checked={todo.completed}
                                onChange={() => toggleTodo(todo.id)}
                                aria-label={`標記 ${todo.text} 為${todo.completed ? '未完成' : '已完成'}`}
                            />

                            {/* 待辦事項文字 */}
                            <span className="todo-text">{todo.text}</span>

                            {/* 刪除按鈕 */}
                            <button
                                className="todo-delete-btn"
                                onClick={() => removeTodo(todo.id)}
                                aria-label={`刪除 ${todo.text}`}
                            >
                                ✕
                            </button>
                        </li>
                    ))
                )}
            </ul>

            {/* 說明文字 */}
            <p className="todo-hint">
                使用 Zustand 管理陣列狀態，支援新增、切換、刪除操作
            </p>
        </div>
    )
}

export default TodoList

import { create } from 'zustand'

/**
 * 待辦事項 Store
 * 使用 Zustand 管理待辦事項列表狀態
 * 
 * @property {Array} todos - 待辦事項陣列
 * @property {function} addTodo - 新增待辦事項
 * @property {function} toggleTodo - 切換待辦事項完成狀態
 * @property {function} removeTodo - 刪除待辦事項
 */
const useTodoStore = create((set) => ({
    // 待辦事項列表初始值
    todos: [],

    /**
     * 新增待辦事項
     * @param {string} text - 待辦事項內容
     */
    addTodo: (text) => set((state) => ({
        todos: [
            ...state.todos,
            {
                id: Date.now(),      // 使用時間戳作為唯一 ID
                text: text,          // 待辦事項文字
                completed: false     // 預設未完成
            }
        ]
    })),

    /**
     * 切換待辦事項的完成狀態
     * @param {number} id - 待辦事項 ID
     */
    toggleTodo: (id) => set((state) => ({
        todos: state.todos.map((todo) =>
            todo.id === id
                ? { ...todo, completed: !todo.completed }
                : todo
        )
    })),

    /**
     * 刪除待辦事項
     * @param {number} id - 待辦事項 ID
     */
    removeTodo: (id) => set((state) => ({
        todos: state.todos.filter((todo) => todo.id !== id)
    })),
}))

export default useTodoStore

import { create } from 'zustand'

/**
 * 計數器 Store
 * 使用 Zustand 管理計數器狀態
 * 
 * @property {number} count - 目前的計數值
 * @property {function} increase - 將計數加 1
 * @property {function} decrease - 將計數減 1
 * @property {function} reset - 將計數重置為 0
 */
const useCounterStore = create((set) => ({
    // 計數器初始值
    count: 0,

    /**
     * 增加計數器值
     * 使用函數式更新確保基於最新狀態
     */
    increase: () => set((state) => ({ count: state.count + 1 })),

    /**
     * 減少計數器值
     * 使用函數式更新確保基於最新狀態
     */
    decrease: () => set((state) => ({ count: state.count - 1 })),

    /**
     * 重置計數器為初始值
     */
    reset: () => set({ count: 0 }),
}))

export default useCounterStore

import useCounterStore from '../stores/counterStore'
import './Counter.css'

/**
 * 計數器組件
 * 展示 Zustand 狀態管理的基本用法
 * 
 * @returns {JSX.Element} 計數器 UI 組件
 */
function Counter() {
    // 從 store 取得狀態和 actions
    const { count, increase, decrease, reset } = useCounterStore()

    return (
        <div className="counter-container">
            <h2 className="counter-title">⚡ Zustand 計數器</h2>

            {/* 計數顯示區 */}
            <div className="counter-display">
                <span className="counter-value">{count}</span>
            </div>

            {/* 控制按鈕區 */}
            <div className="counter-buttons">
                <button
                    className="counter-btn decrease"
                    onClick={decrease}
                    aria-label="減少"
                >
                    −
                </button>

                <button
                    className="counter-btn reset"
                    onClick={reset}
                    aria-label="重置"
                >
                    重置
                </button>

                <button
                    className="counter-btn increase"
                    onClick={increase}
                    aria-label="增加"
                >
                    +
                </button>
            </div>

            {/* 說明文字 */}
            <p className="counter-hint">
                使用 Zustand 的 <code>create</code> 建立 store，
                透過 hook 直接存取狀態
            </p>
        </div>
    )
}

export default Counter

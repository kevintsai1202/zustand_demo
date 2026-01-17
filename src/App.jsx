import Counter from './components/Counter'
import TodoList from './components/TodoList'
import './App.css'

/**
 * 主應用程式組件
 * 展示 Zustand 狀態管理的兩個範例：計數器和待辦事項
 * 
 * @returns {JSX.Element} 應用程式根組件
 */
function App() {
  return (
    <div className="app">
      {/* 頁面標題 */}
      <header className="app-header">
        <h1 className="app-title">
          🐻 Zustand Demo
        </h1>
        <p className="app-subtitle">
          輕量級 React 狀態管理庫示範
        </p>
      </header>

      {/* 主要內容區 */}
      <main className="app-main">
        {/* 計數器範例 */}
        <section className="demo-section">
          <Counter />
        </section>

        {/* 待辦事項範例 */}
        <section className="demo-section">
          <TodoList />
        </section>
      </main>

      {/* 頁尾 */}
      <footer className="app-footer">
        <p>
          使用 <a href="https://github.com/pmndrs/zustand" target="_blank" rel="noopener noreferrer">Zustand</a> +
          <a href="https://react.dev" target="_blank" rel="noopener noreferrer"> React</a> +
          <a href="https://vitejs.dev" target="_blank" rel="noopener noreferrer"> Vite</a> 建置
        </p>
      </footer>
    </div>
  )
}

export default App

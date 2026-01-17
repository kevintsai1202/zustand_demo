# Zustand Demo 規格文件

## 1. 架構與選型

### 技術選型
- **前端框架**: React 18+ (使用 JSX)
- **建置工具**: Vite
- **狀態管理**: Zustand

### 選擇 Zustand 的原因
- 輕量級，bundle size 小
- 簡單直覺的 API
- 不需要 Provider 包裹
- 支援 TypeScript
- 支援中介軟體 (middleware)

## 2. 資料模型

### Counter Store
```javascript
{
  count: number,        // 計數器數值
  increase: () => void, // 增加計數
  decrease: () => void, // 減少計數
  reset: () => void     // 重置計數
}
```

### Todo Store
```javascript
{
  todos: Array<{
    id: number,         // 唯一識別碼
    text: string,       // 待辦事項內容
    completed: boolean  // 是否完成
  }>,
  addTodo: (text: string) => void,      // 新增待辦
  toggleTodo: (id: number) => void,     // 切換完成狀態
  removeTodo: (id: number) => void      // 刪除待辦
}
```

## 3. 關鍵流程

### 計數器流程
1. 使用者點擊「+」按鈕
2. 觸發 `increase` action
3. Zustand store 更新 `count` 值
4. React 組件自動重新渲染

### 待辦事項流程
1. 使用者輸入文字並按下 Enter 或點擊新增按鈕
2. 觸發 `addTodo` action
3. 新的 todo 被加入 store
4. Todo 列表組件重新渲染顯示新項目

## 4. 虛擬碼

### Counter Store
```
創建 useCounterStore = create((set) => ({
  count: 0,
  增加: () => set((state) => ({ count: state.count + 1 })),
  減少: () => set((state) => ({ count: state.count - 1 })),
  重置: () => set({ count: 0 })
}))
```

### Todo Store
```
創建 useTodoStore = create((set) => ({
  todos: [],
  新增待辦: (文字) => set((state) => ({
    todos: [...state.todos, { id: Date.now(), text: 文字, completed: false }]
  })),
  切換狀態: (id) => set((state) => ({
    todos: state.todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    )
  })),
  刪除待辦: (id) => set((state) => ({
    todos: state.todos.filter(todo => todo.id !== id)
  }))
}))
```

## 5. 系統脈絡圖

```mermaid
graph TB
    subgraph "Zustand Demo 應用"
        UI[React UI 組件]
        CS[Counter Store]
        TS[Todo Store]
    end
    
    User[使用者] --> UI
    UI --> CS
    UI --> TS
    CS --> UI
    TS --> UI
```

## 6. 容器/部署概觀

```mermaid
graph LR
    subgraph "開發環境"
        Vite[Vite Dev Server]
        Browser[瀏覽器]
    end
    
    subgraph "生產環境"
        Static[靜態檔案伺服器]
        CDN[CDN]
    end
    
    Vite --> Browser
    Static --> CDN
```

## 7. 模組關係圖 (Frontend)

```mermaid
graph TD
    main[main.jsx] --> App[App.jsx]
    App --> Counter[Counter.jsx]
    App --> TodoList[TodoList.jsx]
    Counter --> CS[counterStore.js]
    TodoList --> TS[todoStore.js]
```

## 8. 序列圖

### 計數器增加序列
```mermaid
sequenceDiagram
    participant U as 使用者
    participant C as Counter 組件
    participant S as Counter Store
    
    U->>C: 點擊 + 按鈕
    C->>S: 呼叫 increase()
    S->>S: 更新 count 狀態
    S->>C: 通知狀態變更
    C->>U: 顯示更新後的數值
```

## 9. ER 圖

```mermaid
erDiagram
    TODO {
        number id PK
        string text
        boolean completed
    }
```

## 10. 類別圖

```mermaid
classDiagram
    class CounterStore {
        +number count
        +increase() void
        +decrease() void
        +reset() void
    }
    
    class TodoStore {
        +Array~Todo~ todos
        +addTodo(text) void
        +toggleTodo(id) void
        +removeTodo(id) void
    }
    
    class Todo {
        +number id
        +string text
        +boolean completed
    }
    
    TodoStore "1" --> "*" Todo
```

## 11. 流程圖

### 待辦事項新增流程
```mermaid
flowchart TD
    A[開始] --> B[使用者輸入文字]
    B --> C{文字是否為空?}
    C -->|是| D[不執行任何動作]
    C -->|否| E[呼叫 addTodo]
    E --> F[產生唯一 ID]
    F --> G[建立新的 todo 物件]
    G --> H[更新 store 狀態]
    H --> I[UI 重新渲染]
    I --> J[結束]
    D --> J
```

## 12. 狀態圖

### Todo 項目狀態
```mermaid
stateDiagram-v2
    [*] --> 未完成: 新增 Todo
    未完成 --> 已完成: toggleTodo
    已完成 --> 未完成: toggleTodo
    未完成 --> [*]: removeTodo
    已完成 --> [*]: removeTodo
```

## 專案結構

```
zustand_demo/
├── src/
│   ├── stores/
│   │   ├── counterStore.js   # 計數器 store
│   │   └── todoStore.js      # 待辦事項 store
│   ├── components/
│   │   ├── Counter.jsx       # 計數器組件
│   │   └── TodoList.jsx      # 待辦列表組件
│   ├── App.jsx               # 主應用組件
│   ├── App.css               # 應用樣式
│   ├── main.jsx              # 入口檔案
│   └── index.css             # 全域樣式
├── spec.md                   # 規格文件
└── package.json              # 專案設定
```

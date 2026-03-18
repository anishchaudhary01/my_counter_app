import react from 'react'

const App = () => {
  const [count, setCount] = react.useState(0)
  return (
    <div>
      <h1>counter app</h1>

      <button onClick={() => setCount(count + 1)}>increment</button>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count - 1)}>decrement</button>
    </div>
  )
}
export default App
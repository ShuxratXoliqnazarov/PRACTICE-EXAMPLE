import { useState } from 'react'

export default function App() {
  let [count, setCount] = useState(200)

  const increment = () => {
    setCount(count => count+=1)
  }
  

  return(
    <div>
      Count: {count}
      <button onClick={increment}>+</button>
    </div>
  )
}
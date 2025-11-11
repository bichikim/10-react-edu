import { useState } from 'react'
import { useOldValue } from './use-old-value'

// 3일 6번째 예제는 update-ref 는 ./updated-ref 에 있습니다

export default function OldValue() {
  const [count, setCount] = useState(0)

  const oldCount = useOldValue(count)

  const handleIncrement = () => {
    setCount(count + 1)
  }

  return (
    <div>
      <p>Count: {count}</p>
      <p>Old Count: {oldCount.current}</p>
      <button onClick={handleIncrement}>Increment</button>
    </div>
  )
}

import { useContext, type FC } from "react"
import { MyContext } from "./MyContext"


const Counter :FC = () => {
    const {count,increment,decrement}=useContext(MyContext)
  return (
    <div>
        <p>{count}</p>
        <button onClick={increment}>increment</button>
        <button onClick={decrement}>decrement</button>
    </div>
  )
}

export default Counter
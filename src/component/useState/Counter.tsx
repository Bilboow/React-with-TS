import { useState } from "react"


const Counter = () => {
    const [cout,setCout] = useState<number>(0)
  return (
    <div>
        <h1>Counter</h1>
        <h2>{cout} </h2>
        <button onClick={()=>setCout(cout+1)}>Inc</button>
        <button onClick={()=>setCout(cout-1)}>Dec</button>
        <button onClick={()=>setCout(0)}>Rest</button>

    </div>
  )
}

export default Counter
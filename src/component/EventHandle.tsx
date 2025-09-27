import type React from "react"


const EventHandle = () => {
    const handleMouse=(e:React.MouseEvent<HTMLDivElement>)=>{
        console.log("Mouse event",e.currentTarget)
    }
    const handleClick=(e:React.MouseEvent<HTMLButtonElement>)=>{
        console.log("Button event",e.currentTarget)
    }
  return (
    <div onMouseEnter={handleMouse}>
        <h1>EventHandle</h1>
        <button onClick={handleClick}>Click me</button>
    </div>
  )
}

export default EventHandle
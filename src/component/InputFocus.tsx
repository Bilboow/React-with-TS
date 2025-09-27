import { useRef } from "react"


const InputFocus = () => {
    const inputvalue = useRef<HTMLInputElement>(null);
    const handleClick=()=>{
        inputvalue.current?.focus()
    }
  return (
    <div>
        <h1>InputFocus</h1>
        <input type ="text" name="focus" ref={inputvalue}/>
        <button onClick={handleClick}>Click</button>
    </div>
  )
}

export default InputFocus
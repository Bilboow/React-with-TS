import { useState } from "react"

interface TODO{
    id:number,
    task :string,
    completed : boolean,
}

const Todos = () => {
    const [todos,setTodos] = useState<TODO[]>([]);

    const addTodos =(task:string)=>{
        const newTodos:TODO={
            id:todos.length+1,
            task,
            completed:false,
        }
        setTodos((prevTodos)=>[...prevTodos,newTodos]);

    }

  return (
    <div>
        <h1>Todos</h1>
        
        <button onClick={()=>addTodos("New todo")}>Add todo</button>

        {todos.map(todo=>(
            <li key={todo.id}>{todo.task} {todo.completed}</li>
        ))}
    </div>
  )
}

export default Todos
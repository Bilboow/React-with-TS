//import React from 'react'

import type { FC} from "react"

//const User = (props:{name:string , age:number, isStudent: boolean}) normal way of using props without distructuring

//distructuring way
//const User = ({name,age,isStudent}:{name:string , age:number, isStudent: boolean})

//using type
/*type UserShape ={
name:string ,
age:number, 
isStudent: boolean
};

const User = ({name,age,isStudent}:UserShape)*/

//using interface
/*interface UserShape{
    name:string ,
    age:number, 
    isStudent: boolean
}
const User = ({name,age,isStudent}:UserShape)*/

//using children to access props
/*interface UserShape{
    children:ReactNode
}
  const User = ({children}:UserShape)  */

type UserShape ={
name:string ,
age:number, 
isStudent: boolean
};  

const User: FC<UserShape> = ({name,age,isStudent}) => {
  return (
    <div>
        <h1>{name}</h1>
        <h1>{age}</h1>
        <h1>{isStudent}</h1>
    </div>
  )
}

export default User
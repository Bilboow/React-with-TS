import { useState } from "react"

interface Profile{
    id:number,
    name:string,
    email:string
}
const UserProfile = () => {
    const [user,setUser] = useState<Profile>({
        id:1,
        name:"abhishek",
        email:"abhi@gmail.com"
    });
  return (
    <div>
        <h1>UserProfile</h1>
        <p>{user.id}</p>
        <p>{user.name}</p>
        <p>{user.email}</p>

    </div>
  )
}

export default UserProfile
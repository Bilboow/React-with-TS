import type { Info } from "../Type"
import type React from "react"

type UserShape ={
    user:Info,
}

const UserInfo :React.FC<UserShape> = ({user}) => {
  return (
    <div>
        <h1>User infomation</h1>
        <p>{user.id.toLocaleString()}</p>
        <p>{user.name}</p>
        <p>{user.email}</p>
    </div>
  )
}

export default UserInfo
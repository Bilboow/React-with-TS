import { useEffect, useState } from "react"

type UserData ={
    id : number,
    name : string,
    username : string,
    email : string,
    phone : string,
    website: string,
};
const UserList = () => {
    const [userData,setUserData] = useState<UserData[]>([]);

    useEffect(()=>{
        const fetchData = async ()=>{
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users')
                const result = await response.json();

                setUserData(result)
            } catch (error) {
                console.log(error)
            }
        }
        fetchData();
    },[]);


  return (
    <div>
        <h1>UserList</h1>
        {userData.map((user)=>(
            <ul key={user.id}>
                <li>Id :{user.id}</li>
                <li>Name :{user.name}</li>
                <li>Username :{user.username}</li>
                <li>Email :{user.email}</li>
                <li>Phone :{user.phone}</li>
                <li>Website :{user.website}</li>
            </ul>
        ))}
    </div>
  )
}

export default UserList
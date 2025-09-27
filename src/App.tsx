//import React from 'react'

import MyComponent from "./component/useEffect/MyComponent"
import UserList from "./component/useEffect/UserList"

//import Counter from "./component/useReducer/Counter"
//import Counter from "./component/useContext/Counter"
//import MyContext from "./component/useContext/MyContext"

//import EventHandle from "./component/EventHandle"
//import InputFocus from "./component/InputFocus"
//import ContactForm from "./ContactForm"

//import Form from "./component/Form"
//import Todos from "./component/useState/Todos"

//import Counter from "./component/useState/Counter"
//import UserProfile from "./component/useState/UserProfile"

//import Button from "./component/Button"
//import User from "./component/User"
//import UserInfo from "./component/UserInfo";
//import AdminInfo from "./component/AdminInfo";
//import type { Info, AdminListInfo } from "./Type";

const App = () => {

/*  const handleClick =()=>{
    console.log("Button click");
  }

  const user : Info ={
    id:1,
    name:"Abhishek",
    email:"abhi@gmail.com",
  };

  const admin:AdminListInfo ={
    id:2,
    name:"fool",
    email:"Mr.fool@gmail.com",
    role:"admin",
    lastlogin: new Date(),
  };*/

  return (
    <div>App

      {/*<User>
        <p>Hello World</p>
      </User>
      <User name="Abhishek" age={24} isStudent={true}/>
      <Button lable="This is a button" disable = {false} handleClick = {handleClick} />
      <UserInfo user= {user}/>
      <AdminInfo admin={admin} />
      <Counter/>
      <UserProfile/>
      <Todos/>
      <Form/>
      <InputFocus/>
      <ContactForm/>
      <EventHandle/>
      <Counter/>*/}
      <MyComponent/>
      <UserList/>
    </div>
  )
}

export default App
import React from 'react'
import type { AdminListInfo } from '../Type';

type AdminShape ={
  admin:AdminListInfo;
};

const AdminInfo : React.FC<AdminShape>= ({admin}) => {
  return (
    <div> 
      <h1>AdminInfo</h1>
      <p>{admin.id.toLocaleString()} </p>
      <p>{admin.name} </p>
      <p>{admin.email} </p>
      <p>{admin.role} </p>
      <p>{admin.lastlogin.toLocaleString()} </p>
    </div>
  )
}

export default AdminInfo
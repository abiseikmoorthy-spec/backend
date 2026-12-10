import React from 'react'
 const App = () => {

 const [users,setUsers,]=useState ([]);

 useeffect(()=> {

  fetch












},[])
  return (

    <div>
      <h1>Users details</h1>
     {users.map((user)=> (
     <h3>{users.name}</h3>
     <p>{users.email}</p>
     <p>{users.id}</p>
    </div>
    ))}
    </div>
)}

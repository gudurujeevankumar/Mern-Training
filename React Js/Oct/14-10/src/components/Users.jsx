import React, { useState } from 'react'

function Users() {
  const[users,setUsers] = useState([])
  return (
    <>
      <table>
        <thead>
          <tr>
          <th>id</th>
          <th>username</th>
          <th>email</th>
          <th>password</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>
        </tbody>
      </table>
    </>
  )
}


export default Users

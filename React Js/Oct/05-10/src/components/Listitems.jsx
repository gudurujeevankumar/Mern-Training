import React from 'react'

function Listitems() {
  let arr = ['Ramu','Paamu','Somuu','Lamuu'];
  let arrObj = [
    {
      name : 'Jeevan',
      age : 23,
      city : 'Bangalore'
    }
  ]
  return (
    <>
      {
        arr.map((item) => {
          return <h1>{item}</h1>
        })

      }
      {
        arrObj.map((list) => {
          return <h1>{list.name} age {list.age} and belongs to {list.city}</h1>
        })
      }
    </>
  )
}

export default Listitems

import React from 'react'

function Stats({count}) {
  return (
    <>
      <div className="card col-4 m-auto mt-5 p-3 text-center">
        <p>Progess : {count}</p>
      </div>
    </>
  )
}

export default Stats

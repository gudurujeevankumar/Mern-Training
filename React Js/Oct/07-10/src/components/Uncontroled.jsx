import React, { useRef } from 'react'

function Uncontroled() {
  const inputRef = useRef('');


  function handleSubmit(e){
    e.preventDefault()

  }
  return (
    <div>
      <form action="" className='card col-3' onSubmit={handleSubmit}>
        <div className="card-body">
          <input type="text" name="" id="" className='card-control' ref={inputRef}/>
          {/* <input type="password" name="" id="" className='card-control' ref={inputRef} />
          <input type="email" name="" id="" className='card-control' ref={inputRef} /> */}
          <input type="submit" name="" id="" />
        </div>
      </form>
    </div>
  )
}

export default Uncontroled

import React from 'react'

function Greet() {
  function handleClicked(){
    console.log("I'm Clicked")
  }

  function parameteredFunc(name){
    console.log("Select button is clicked ");
    console.log(`Name is ${name}`);

  }
  return (
    <>
    <div className='m-2'>
        <h1>Greet Page</h1>
        <p>How to handle the events in react</p>
        <pre>we have to use onClick = within curly brases function name , Not function call </pre>
        <button className='btn btn-success' onClick={handleClicked}>Click</button>

        <br />
        <h1>Passing the parameters on events</h1>
        <button className="btn btn-dark" onClick={()=>{parameteredFunc('Jeevan')}}>
          Select
        </button>
    </div>

    </>
  )
}

export default Greet

import React, { useRef, useState } from 'react'

function Login() {
  const[input,setInput] = useState({usn:'',psw:'',email:''});
  const msgRef = useRef('')

  function handleInputs(e){

    let {name,value} = e.target;
    setInput({...input,
      [name]:value});

    if(name=="usn"){
      if((value).length < 7){
        msgRef.current.textContent = "*Minimum 6 Characters needed*"
      }
      else{
        msgRef.current.textContent = ""
      }
    }
  }

  return (
    <div>
      <form
        className="card col-3 m-auto mt-5 p-1 text-center"
      >
        <div className="card-body">
          <input
            type="text"
            placeholder="Enter the username"
            value={input.usn}
            name='usn'
            onChange={handleInputs}
            className="form-control mb-3"
          />

          <span className='text-danger mb-5' ref={msgRef}></span>

          <input
            type="password"
            placeholder="Enter the password"
            value={input.psw}
            name='psw'
            onChange={handleInputs}
            className="form-control mb-3"
          />

          <input
            type='email'
            placeholder='Enter the email'
            value={input.email}
            name='email'
            onChange={handleInputs}
            className="form-control mb-3"
          />


          <button type="submit" className="btn btn-outline-primary">
            Login
          </button>
        </div>
      </form>

      <h3 className="mt-['400px']">
        {JSON.stringify(input)}
      </h3>
    </div>
  )
}

export default Login

import React, { useRef, useState } from 'react'

function Registration() {
  const [input, setInput] = useState({
    name: '',
    usn: '',
    psw: '',
    cpsw: '',
    mobile: ''
  })

  const msgRef = useRef('')

  function handleInputs(e) {
    let { name, value } = e.target

    setInput({
      ...input,
      [name]: value
    })

    if (name == "usn") {
      if (value.length < 6) {
        msgRef.current.textContent = "*Minimum 6 Characters needed*"
      }
      else {
        msgRef.current.textContent = ""
      }
    }
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (input.psw != input.cpsw) {
      alert("Passwords do not match")
    }
    else {
      alert("Registration Successful")
      console.log(input)
    }
  }

  return (
    <div>
      <form
        className="card col-4 m-auto mt-5 p-1 text-center"
        onSubmit={handleSubmit}
      >
        <div className="card-body">

          <h3 className="mb-4">Registration</h3>

          <input
            type="text"
            placeholder="Enter your name"
            value={input.name}
            name="name"
            onChange={handleInputs}
            className="form-control mb-3"
          />

          <input
            type="text"
            placeholder="Enter the username"
            value={input.usn}
            name="usn"
            onChange={handleInputs}
            className="form-control mb-1"
          />

          <span className="text-danger" ref={msgRef}></span>

          <input
            type="password"
            placeholder="Enter the password"
            value={input.psw}
            name="psw"
            onChange={handleInputs}
            className="form-control mb-3 mt-2"
          />

          <input
            type="password"
            placeholder="Confirm the password"
            value={input.cpsw}
            name="cpsw"
            onChange={handleInputs}
            className="form-control mb-3"
          />

          <input
            type="text"
            placeholder="Enter mobile number"
            value={input.mobile}
            name="mobile"
            onChange={handleInputs}
            className="form-control mb-3"
          />

          <button
            type="submit"
            className="btn btn-outline-primary"
          >
            Register
          </button>

        </div>
      </form>

      <h3 className="mt-4 text-center">
        {JSON.stringify(input)}
      </h3>
    </div>
  )
}

export default Registration


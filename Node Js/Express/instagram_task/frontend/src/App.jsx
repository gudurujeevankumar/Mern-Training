import React, { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [data,setData] = useState([])
  const getData = async () =>{
    const res = await axios.get("http://localhost:8080/health");
    setData(res)
  }
  useEffect(()=>{
    getData()
  },[])
  console.log(data)
  return (
    <>
      <div className="h-screen w-screen text-md flex items-center justify-center">
        <form action="" className='h-68 w-78 p-3 rounded-xl shadow-[0px_0px_20px_0px]'>
          <h1 className='text-center p-2 border-b font-extrabold'>Registration Form</h1>

          <div className="flex flex-col p-2 justify-evenly h-[85%]">
            <div className="formgroup flex gap-6 ">
              <label htmlFor="">Username</label>
              <input type="text" className='border rounded-md'/>
            </div>

            <div className="formgroup flex gap-6">
              <label htmlFor="">Age</label>
              <input type="text" className='border rounded-md' />
            </div>

            <div className="formgroup flex gap-6">
              <label htmlFor="">Email</label>
              <input type="text" className='border rounded-md' />
            </div>

            <div className="formgroup flex gap-6">
              <label htmlFor="">Gender</label>
              <select type="" className='border rounded-md'>
                <option value="" selected disabled>Select the gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="others">Others</option>
              </select>
            </div>
        <input type="submit" value="Register" className='bg-blue-600 w-60 p-1 text-white rounded-md cursor-pointer self-center hover:bg-blue-400 hover:text-black '/>
          </div>
        </form>
      </div>
    </>
  )
}

export default App

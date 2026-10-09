import React, { useState } from 'react'
function Form() {
  const[gender,setGender] = useState('');
  const[toggle,setToggle] = useState(false);

  function handleSubmit(e){

  }
  function handleChecked(e){
    console.log(toggle)
    setToggle(e.target.checked);
  }
  return (
    <>
    <div className="card col-4 p-2">
        <form action="">

          <label htmlFor="" className='ms-2'>Gender</label>


          <input className='ms-2' type="radio" name="" id="male" checked={gender === 'male'} value='male' onChange={e => setGender(e.target.value)} />
          <label className='ms-2' htmlFor="male">Male</label>

          <input className='ms-2' type="radio" name="" id="female" checked={gender === 'female'} value='female' onChange={e => setGender(e.target.value)} />
          <label className='ms-2' htmlFor="female">Female</label>
          <br />
          <input className='ms-2'  type="checkbox" name="" id="tc" checked = {toggle} onChange={handleChecked}/>
          <label className='ms-2' htmlFor="tc">Terms and condition</label>
        </form>
          <span className='ms-2'>Gender : {gender} </span>
          <span className='ms-2'>T and C : {toggle}</span>



    </div>

    </>
  )
}

export default Form

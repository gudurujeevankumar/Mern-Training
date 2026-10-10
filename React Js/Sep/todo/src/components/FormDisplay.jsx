import React from 'react'

function FormDisplay() {
  return (
    <>
      <div className="row">
        <div className="col-6">
          <form action="" className='p-2'>
            <input type="text" className='form-control' placeholder='Enter the title'/>
            <input type="text" className='form-control' placeholder='Enter the Description' />
          </form>
        </div>
      </div>
    </>
  )
}

export default FormDisplay

import React from 'react'

export default function Contact() {
  return (
    <>
<div className="on">
<div className="in pt-5 mt-4 pb-3">
      <div className="title pt-5  text-center fw-bold">
        CONTACT SECTION
      </div>
      <div className="af d-flex justify-content-center p-1 text-center mx-auto ">
             <div className="fato mt-3 me-4 mt-1">

             </div>
             <div className='fa-solid mt-2 fa-star'>

            </div>
               <div className="fato mt-3 ms-4 mt-1">

               </div>
             </div>
     </div>
     <div className="text-center pt-5 mt-2 ">
      <form action="" className='col-md-6 mx-auto pb-3'>
        <div className="user col-md-12 text-center mx-auto py-3">
          <input type="text  " className='col-md-12 pb-3' placeholder='userName' />
        </div>
        <div className="age col-md-12 text-center mx-auto py-4">
          <input type="number" className='col-md-12 pb-3' placeholder='userAge' />
        </div>
        <div className="email col-md-12 text-center mx-auto py-4">
          <input type="email" className='col-md-12 pb-3' placeholder='userEmail' name="" id="" />
        </div>
        <div className="pass col-md-12 text-center mx-auto py-4">
          <input type="password" className='col-md-12 pb-3' placeholder='userPassword' />
        </div>
        <button className='btn text-white d-flex mb-5'>send Message</button>
      </form>
     </div>
</div>
    
    
    </>
  )
}

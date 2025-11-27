import React from 'react'
import prodImage from '../src/assets/avataaars.svg'

export default function Home() {





  return (
    <div className='homee text-center text-white position-relative'>
        <div className="photo w-50  mx-auto ">
        <img className=' mt-5' width="37%" src={prodImage} alt="" />
        <div className="text">
          <h1 className=' pt-4 title  fw-bolder'>START FREAMEWORK</h1>
        </div>
        <div className="af d-flex text-center justify-content-center p-1 ">
          <div className='fat me-4 mt-1' >
            
          </div>
          <div className='fa-solid fa-star'>

          </div>
          <div className='fat ms-4 mt-1' >
            
          </div>
        </div>
        <p className='pt-2'>Graphic Artist - Web Designer - Illustrator</p>

        </div>

    </div>
  )
}

import React, { useState } from 'react'
import imi from './assets/image2.png'
import imo from "./assets/image3.png"
import imn from "./assets/image4.png"

export default function Portfolio() {

  const [selectedImg, setSelectedImg] = useState(null);

  const openModal = (img) => {
    setSelectedImg(img);
  };

  const closeModal = () => {
    setSelectedImg(null);
  };

  return (
    <>
      <div className="port mt-5 pt-5">
        <div className="ti">
          <div className="title pt-4 fw-bolder text-center">
            PORTFOLIO COMPONENT
          </div>

          <div className="af d-flex justify-content-center p-1 text-center mx-auto ">
            <div className="fato mt-3 me-4 mt-1"></div>
            <div className='fa-solid mt-2 fa-star'></div>
            <div className="fato mt-3 ms-4 mt-1"></div>
          </div>
        </div>

        <div className="mt-3 mb-4">
          <div className="container">
            <div className="row g-5 mx-auto text-center">

              {[imi, imo, imn, imi, imo, imn].map((img, index) => (
                <div className="col-md-4" style={{ width: '27rem' }} key={index}>
                  <div
                    className="card text-center mx-auto"
                    onClick={() => openModal(img)}
                    style={{ cursor: "pointer" }}
                  >
                    <div className="card bod rounded-4" style={{ width: '25rem', position: "relative" }}>

                      <img src={img} className="card-img-top w-100 rounded-3" alt="..." />

                      <div className="pho rounded-3 text-center d-flex justify-content-center align-items-center">
                        <i className="fa-solid fa-plus text-white"></i>
                      </div>

                    </div>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </div>
      </div>

      {selectedImg && (
        <div className="modal-overlay" onClick={closeModal}>
          <img src={selectedImg} className="modal-img" alt="Enlarged" />
        </div>
      )}
    </>
  )
}

import React from 'react'
import Image from '../assets/contact.jpg'
const Cont=()=>{
          return(
<>
<div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-semibold text-secondary">
           <span className="text-dark">CONTACT US</span>
        </h2>
      </div>
      <div className="row align-items-center">
        <div className="col-md-4 text-center mb-4 mb-md-0">
          <img
            src={Image}
            alt="about_img"
            style={{ width: "350px", height: "500px", objectFit: "cover" }}
            className="rounded shadow"
          />
        </div>
        <div className="col-md-8">
          <h5 className="fw-bold text-dark">Our Office</h5>
          <p className="text-muted">
           54709 Willms Station <br/>
                    Suite 350, Washington, USA <br/>

                    Tel: (415) 555-0132 <br/>
                    Email: Techbook123@gmail.com
          </p>
          
        </div>
      </div>
    </div>

</>

          )
}
export default Cont
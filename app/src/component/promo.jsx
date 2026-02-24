import React from 'react'
import image from '../assets/587.jpg'
import { NavLink } from 'react-router-dom'
const Promo = () =>{
return (
<>
 <section className="promo-section  text-white py-5" style={{ backgroundColor: "#003366" }}>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 promo-text">
            <h1 className="fw-bold mb-3">
              Book Appointment With 50+ Trusted Tecnician
            </h1>
            <NavLink to="/login">
            <button className="btn btn-light promo-btn">Create account</button>
            </NavLink>
          </div>


          <div className="col-md-6 text-center">
          <img
  src={image}
  alt="Doctor Promo"
  className="doctor-img img-fluid"
  style={{ height: "300px", width: "250px" }}
/>
          </div>
        </div>
      </div>
    </section>

</>

)
}
export default Promo
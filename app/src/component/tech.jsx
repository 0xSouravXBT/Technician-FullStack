import React from  'react'
import { NavLink } from 'react-router-dom';
const specialties = [
   "Electrician",
    "Plumber",
    "Carpenter",
    "Mechanic",
    "IT Support",
    "AC Technician",
  ];

const Tech =()=>{
          return(
<>
 <div className="container text-center my-5">
      <h2 className="mb-3">Find by Speciality</h2>
      <p className="text-muted">
        Simply browse through our extensive list of trusted Technician, schedule
        your appointment hassle-free.
      </p>
      <div className="row justify-content-center mt-4">
        {specialties.map((specialty, index) => (
          <div key={index} className="col-6 col-md-4 mb-3">
            <NavLink to ="/technician">
            <button className="btn btn-primary w-100">{specialty}</button>
            </NavLink>
          </div>
        ))}
      </div>
    </div>



</>


          )
}
export default Tech
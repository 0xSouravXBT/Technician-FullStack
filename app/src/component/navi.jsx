import React from 'react'
import { NavLink } from 'react-router-dom'
const Navigation = () =>{
return (

          <>
          <div className="container-fluid bg-light py-2">
      <div className="row align-items-center"> 
        <div className="col-10 text-center">
          <ul className="list-inline mb-0">
  <li className="list-inline-item mx-3">
    <NavLink to="/" className="navlink">
      HOME
    </NavLink>
  </li>
  <li className="list-inline-item mx-3">
    <NavLink to="/technician" className="navlink">
      All TECHNICIAN
    </NavLink>
  </li>
  <li className="list-inline-item mx-3">
    <NavLink to="/about" className="navlink">
      ABOUT
    </NavLink>
  </li>
  <li className="list-inline-item mx-3">
    <NavLink to="/contact" className="navlink">
      CONTACT
    </NavLink>
  </li>
</ul>
        </div>
        <div className="col text-end">
          <NavLink to="/login">
  <button className="btn btn-primary me-5">
    Create account
  </button>
</NavLink>
        </div>
      </div>
    </div>
          </>
)
}
export default Navigation
import React from 'react';
import { NavLink } from 'react-router-dom'
const Footer = () => {
  return (
    <footer className="bg-light text-dark pt-4">
      <div className="container">
        <div className="row">
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">TechBook</h5>
            <p>
              TechBook is a web based technical appointment booking system that helps clients find experts by specialty and book sessions easily. It provides secure login, expert profiles, and appointment management.
            </p>
          </div>
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">COMPANY</h5>
            <ul className="list-unstyled">
  <li>
    <NavLink to="/" className="navlink">
      Home
    </NavLink>
  </li>
  <li>
    <NavLink to="/about" className="navlink">
      About us
    </NavLink>
  </li>
  <li>
    <NavLink to="/contact" className="navlink">
      Contact us
    </NavLink>
  </li>
  <li>
    <NavLink to="/privacy" className="navlink">
      Privacy policy
    </NavLink>
  </li>
</ul>
          </div>
          <div className="col-md-4 mb-3">
            <h5 className="fw-bold">GET IN TOUCH</h5>
            <p>Phone: +1-212-456-7890</p>
            <p>Email: Techbook@gmail.com</p>
          </div>
        </div>
        <div className="row">
          <div className="col text-center py-3 border-top">
            <small>Copyright © 2026 Techbook - All Right Reserved.</small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
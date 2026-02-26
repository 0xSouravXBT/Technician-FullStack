import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import profile from '../assets/group_profiles.png'
import Tech from '../assets/images2.jpeg'

const Header = () => {
  const navigate = useNavigate();
  const user = React.useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <>
      <div className="container-fluid text-white py-5" style={{ backgroundColor: "#003366" }}>
        <div className="row align-items-center">
          <div className="col-md-6 ps-md-5">
            {user && (
              <div className="mb-3 text-end">
                Welcome, <strong>{user.name || user.email}</strong>!{' '}
                <button className="btn btn-sm btn-outline-light" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            )}

            <h1 className="fw-bold mb-4">
              Book Appointment With Trusted Technician
            </h1>
            <p className="mb-4">
              Simply browse through our extensive list of trusted Technician,
              schedule your appointment hassle-free.
            </p>

            
            <img
              src={profile}
              alt="Profiles"
              className="mb-4"
              style={{ width: "80", height: "80px", objectFit: "contain" }}
            />
            <NavLink to ="/technician">
            <button className="btn btn-light text-primary fw-bold">
              Book appointment →
            </button>
            </NavLink>
          </div>


          <div className="col-md-6 text-center mt-4 mt-md-0 pe-md-5">
            <img
  src={Tech}
  alt="Technician"
  className="img-fluid rounded"
  style={{ width: "600px", height: "600" }}
/>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
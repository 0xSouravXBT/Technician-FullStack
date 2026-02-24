import React from 'react'
import Image from '../assets/imageabout.jpg'

const About = () => {
  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h2 className="fw-semibold text-secondary">
          <span className="text-dark"> ABOUT US</span>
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
          <p className="text-muted">
            Welcome to TechBook, your trusted partner in managing technician
            services conveniently and efficiently. At TechBook, we understand
            the challenges individuals and businesses face when it comes to
            scheduling reliable technicians and managing service appointments.
          </p>
          <p className="text-muted">
            TechBook is committed to excellence in service technology. We
            continuously strive to enhance our platform, integrating the latest
            advancements to improve user experience and deliver superior
            support. Whether you're booking your first technician or managing
            ongoing maintenance, TechBook is here to assist you every step of
            the way.
          </p>
          <h5 className="fw-bold text-dark">Our Vision</h5>
          <p className="text-muted">
            Our vision at TechBook is to create a seamless service experience
            for every user. We aim to bridge the gap between customers and
            skilled technicians, making it easier for you to access the
            expertise you need, when you need it.
          </p>
        </div>
      </div>
    </div>
  )
}

export default About
import React from "react";
import Layout from "../Layout";
import profile from "../images/profile.jpeg";


function About() {
  return (
    <>
    <Layout/>
    <section
      id="about"
      className="min-h-screen bg-base-100 py-20 px-6 flex items-center"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side - Image */}
        <div className="flex justify-center">
          <div className="avatar">
            <div className="w-72 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">
              <img
                src={profile}
                alt="Profile"
              />
            </div>
          </div>
        </div>

        {/* Right Side - Content */}
        <div>
          <h1 className="text-5xl font-bold mb-6">
            About Me
          </h1>

          <p className="text-lg leading-8 text-gray-500 mb-6">
            Hi, I'm <span className="font-bold text-primary">Humera Firdose</span>,
            a passionate Mern Stack Developer who enjoys building modern,
            responsive, and user-friendly web applications.
          </p>

          <p className="text-lg leading-8 text-gray-500 mb-8">
            I work with technologies like React, JavaScript, Tailwind CSS,
            DaisyUI, and Python. I enjoy learning new technologies and
            transforming ideas into beautiful digital experiences.
          </p>

          {/* Stats */}
          <div className="stats shadow w-full">

            <div className="stat">
              <div className="stat-title">Projects</div>
              <div className="stat-value text-primary">1</div>
            </div>

            <div className="stat">
              <div className="stat-title">Skills</div>
              <div className="stat-value text-primary">8+</div>
            </div>

            <div className="stat">
              <div className="stat-title">Experience</div>
              <div className="stat-value text-primary">Fresher</div>
            </div>

          </div>

          {/* Button */}
          <div className="mt-8">
            <button className="btn btn-primary">
              Download Resume
            </button>
          </div>
        </div>

      </div>
    </section>
    
    </>
  );
}

export default About
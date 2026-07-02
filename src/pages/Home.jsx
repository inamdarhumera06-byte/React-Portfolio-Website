import React from "react";
import Layout from "../Layout";
import profile from "../images/profile.jpeg"

function Home() {
  return (
    <>
    <Layout/>
    <section
      id="home"
      className="min-h-screen bg-base-100 flex items-center px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Side */}
        <div>

          <p className="text-lg text-primary font-semibold">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold mt-2">
            Humera Firdose
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold mt-4">
            Mern Stack Developer
          </h2>

          <p className="py-6 text-gray-500 text-lg">
            I build modern, responsive and user-friendly websites
            using React, Tailwind CSS, DaisyUI and JavaScript.
          </p>

          {/* Buttons */}
          <div className="flex gap-4">

            <a
              href="#contact"
              className="btn btn-primary"
            >
              Hire Me
            </a>

            <a
              href="#projects"
              className="btn btn-outline"
            >
              View Projects
            </a>

          </div>

          {/* Social Icons */}
          <div className="flex gap-4 mt-8">

            <button className="btn btn-circle btn-outline">
              G
            </button>

            <button className="btn btn-circle btn-outline">
              L
            </button>

            <button className="btn btn-circle btn-outline">
              I
            </button>

          </div>

        </div>

        {/* Right Side - Profile Image */}
        <div className="flex justify-center">

          <div className="avatar">

            <div className="w-80 rounded-full ring ring-primary ring-offset-base-100 ring-offset-4">

              <img
                src={profile}
                alt="Profile"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
    </>
  );
}

export default Home;
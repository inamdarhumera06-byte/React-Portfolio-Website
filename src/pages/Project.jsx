import React from "react";
import Layout from "../Layout";

function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      image:
        "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800",
      description:
        "A modern personal portfolio website built with React, Tailwind CSS, and DaisyUI.",
      tech: ["React", "Tailwind CSS", "DaisyUI"],
      github: "#",
      demo: "#",
    },

    {
      title: "Car & Bike Rental System",
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
      description:
        "A vehicle rental management system with booking, authentication, and admin features.",
      tech: ["Python", "Django", "MySQL"],
      github: "#",
      demo: "#",
    },

    {
      title: "ATM Simulation",
      image:
        "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=800",
      description:
        "A JavaScript ATM simulator supporting balance enquiry, deposit, withdrawal, and PIN authentication.",
      tech: ["JavaScript", "HTML", "CSS"],
      github: "#",
      demo: "#",
    },
  ];

  return (
    <>
      <Layout />

      <section
        id="projects"
        className="min-h-screen bg-base-200 py-20 px-6"
      >
        <div className="max-w-7xl mx-auto">

          {/* Heading */}

          <div className="text-center mb-16">

            <h1 className="text-5xl md:text-6xl font-extrabold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Featured Projects
            </h1>

            <p className="mt-5 text-lg text-base-content/70 max-w-2xl mx-auto">
              A collection of projects I've built while learning modern web
              development.
            </p>

          </div>

          {/* Cards */}

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {projects.map((project, index) => (

              <div
                key={index}
                className="group rounded-3xl overflow-hidden bg-base-100 border border-base-300 shadow-xl hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
              >

                {/* Image */}

                <div className="overflow-hidden">

                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />

                </div>

                {/* Body */}

                <div className="p-6">

                  <h2 className="text-2xl font-bold group-hover:text-primary transition-colors">
                    {project.title}
                  </h2>

                  <p className="mt-3 text-base-content/70 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Tech */}

                  <div className="flex flex-wrap gap-2 mt-5">

                    {project.tech.map((item, i) => (

                      <span
                        key={i}
                        className="badge badge-outline badge-primary hover:badge-primary transition-all duration-300 cursor-default"
                      >
                        {item}
                      </span>

                    ))}

                  </div>

                  {/* Buttons */}

                  <div className="flex gap-3 mt-8">

                    <a
                      href={project.github}
                      className="btn btn-outline btn-primary flex-1 hover:scale-105 transition-transform"
                    >
                      GitHub
                    </a>

                    <a
                      href={project.demo}
                      className="btn btn-primary flex-1 hover:scale-105 transition-transform"
                    >
                      Live Demo
                    </a>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>
      </section>
    </>
  );
}

export default Projects;
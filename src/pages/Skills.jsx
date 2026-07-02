import React from "react";
import Layout from "../Layout";
import Footer from "../components/Footer";


const skills = [
  { name: "HTML", percent: "90%" },
  { name: "CSS", percent: "85%" },
  { name: "JavaScript", percent: "80%" },
  { name: "Tailwind CSS", percent: "85%" },
  { name: "Python", percent: "70%" },
  { name: "Django", percent: "40%" },
  { name: "React", percent: "75%" },
  { name: "Node.js", percent: "60%" },
  { name: "Express.js", percent: "60%" },
  { name: "MongoDB", percent: "55%" },
];

function Skills() {
  return (
  <>
  <Layout />
    <section
      id="skills"
      className="min-h-screen bg-base-200 py-20 px-6"
    >
      <div className="max-w-5xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold">My Skills</h1>
          <p className="mt-4 text-gray-500">
            Technologies and tools I use to build modern web applications.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="card bg-base-100 shadow-xl p-6 hover:scale-105 duration-300"
            >
              <div className="flex justify-between mb-2">
                <h2 className="font-semibold text-lg">{skill.name}</h2>
                <span>{skill.percent}</span>
              </div>

              <progress
                className="progress progress-primary w-full"
                value={parseInt(skill.percent)}
                max="100"
              ></progress>
            </div>
          ))}
        </div>
      </div>
    </section>
    <Footer/>
    </>
  );
}

export default Skills;
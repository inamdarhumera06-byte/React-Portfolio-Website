import React from "react";
import Layout from "../Layout";



function Contact() {
  return (
    <>
    <Layout/>
    <section
      id="contact"
      className="min-h-screen bg-base-100 flex items-center justify-center px-6"
    >
      <div className="text-center max-w-2xl">

        <h1 className="text-5xl font-bold mb-4">
          Contact Me
        </h1>

        <p className="text-gray-500 mb-10">
          Feel free to connect with me through these platforms.
        </p>

        <div className="flex flex-wrap justify-center gap-4">

          {/* GitHub */}
          <a
            href="https://github.com/inamdarhumera06-byte"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            GitHub
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/humera-firdose-071874376"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            LinkedIn
          </a>

          {/* Email */}
          <a
            href="mailto:inamdarhumera06@gmail.com"
            className="btn btn-secondary"
          >
            inamdarhumera06@gmail.com
          </a>

        </div>

        {/* Phone Number */}
        <div className="mt-8">
          <p className="text-lg font-semibold">
            📞 +91 9356346528
          </p>
        </div>

      </div>
    </section>
    </>
  );
}

export default Contact;
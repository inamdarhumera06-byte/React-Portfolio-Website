import React from "react";

function Footer() {
  return (
    <footer className="footer footer-center bg-base-200 text-base-content rounded p-10">

      {/* Name */}
      <div>
        <h2 className="text-3xl font-bold">
          Humera Firdose
        </h2>

        <p className="text-gray-500">
          Mern stack Developer 
        </p>
      </div>

      {/* Social Links */}
      <div className="grid grid-flow-col gap-6">

        <a
          href="https://github.com/yourusername"
          target="_blank"
          rel="noreferrer"
          className="hover:text-primary font-semibold"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/in/yourusername"
          target="_blank"
          rel="noreferrer"
          className="hover:text-primary font-semibold"
        >
          LinkedIn
        </a>

        <a
          href="mailto:yourmail@gmail.com"
          className="hover:text-primary font-semibold"
        >
          Email
        </a>

      </div>

      {/* Copyright */}
      <div>
        <p>
          © {new Date().getFullYear()} Humera Firdose. All rights reserved.
        </p>
      </div>

    </footer>
  );
}

export default Footer;
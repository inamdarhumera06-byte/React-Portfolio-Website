import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import Footer from "./Footer";
function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/skills", label: "Skills" },
    { path: "/project", label: "Projects" },
    { path: "/contact", label: "Contact" },
  ];

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Close menu when screen becomes desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    
    <header className="sticky top-0 z-50 backdrop-blur-md bg-base-100/80 border-b border-base-300 shadow-sm">
      <div className="navbar max-w-7xl mx-auto px-5">

        {/* Logo */}
        <div className="flex-1">
          <Link
            to="/"
            className="text-3xl font-extrabold tracking-wide text-primary hover:scale-105 transition-transform duration-300"
          >
            Portfolio
          </Link>
        </div>

        {/* Desktop Menu */}

        <nav className="hidden md:flex">
          <ul className="flex items-center gap-2">

            {navLinks.map((link) => {
              const active = location.pathname === link.path;

              return (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className={`relative px-4 py-2 rounded-xl font-medium transition-all duration-300
                    ${
                      active
                        ? "bg-primary text-primary-content shadow-md"
                        : "hover:bg-primary hover:text-primary-content"
                    }`}
                  >
                    {link.label}

                    {!active && (
                      <span
                        className="absolute left-1/2 bottom-1 h-[2px] w-0 bg-primary rounded-full transition-all duration-300 group-hover:w-3/4"
                      ></span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile Button */}

        <div className="md:hidden">

          <button
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="btn btn-ghost btn-circle"
          >
            <div className="space-y-1">

              <span
                className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                  isOpen ? "rotate-45 translate-y-2" : ""
                }`}
              ></span>

              <span
                className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                  isOpen ? "opacity-0" : ""
                }`}
              ></span>

              <span
                className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
                  isOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              ></span>

            </div>
          </button>

        </div>
      </div>

      {/* Mobile Menu */}

      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="bg-base-100 border-t border-base-300 px-5 py-4 space-y-2">

          {navLinks.map((link) => {

            const active = location.pathname === link.path;

            return (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className={`block rounded-xl px-4 py-3 font-medium transition-all duration-300
                  ${
                    active
                      ? "bg-primary text-primary-content"
                      : "hover:bg-primary hover:text-primary-content"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );

          })}

        </ul>
      </div>
    </header>
    
    
  );
}

export default Navbar;
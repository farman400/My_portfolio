import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
  const handleScroll = () => {
    const sections = ["home", "about", "projects", "contact"];
    const scrollY = window.scrollY + 150;

    let current = "home"; // default to home

    for (let id of sections) {
      const section = document.getElementById(id);
      if (section && scrollY >= section.offsetTop) {
        current = id;
      }
    }

    setActiveSection(current);
  };

  window.addEventListener("scroll", handleScroll);
  handleScroll(); // Run once on mount

  return () => window.removeEventListener("scroll", handleScroll);
}, []);


  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary shadow sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#">
          Portfolio
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {[
              { label: "Home", href: "#", id: "home" },
              { label: "About", href: "#about", id: "about" },
              { label: "Projects", href: "#projects", id: "projects" },
              { label: "Contact", href: "#contact", id: "contact" },
            ].map((item) => (
              <li className="nav-item" key={item.id}>
                <a
                  className={`nav-link ${
                    activeSection === item.id ? "active fw-semibold text-primary" : ""
                  }`}
                  href={item.href}
                >
                  {item.label}
                </a>
              </li>
            ))}

            {user?.email && (
              <li className="nav-item">
                <Link className="nav-link" to="/admin/dashboard">
                  Dashboard
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

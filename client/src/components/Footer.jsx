import {
  Instagram,
  Github,
  Linkedin
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="d-flex flex-wrap justify-content-center justify-content-lg-between align-items-center py-4 gap-2 px-3 border-top bg-light">
      <div className="col-md-4 d-flex align-items-center">
        <span className="text-muted">
          © {new Date().getFullYear()} MyPortfolio, Inc.
        </span>
      </div>

      <ul className="nav col-md-4 justify-content-end list-unstyled d-flex">
        <li className="ms-3">
          <a
            className="text-muted footer-icon-link"
            href="https://www.instagram.com/farman400_s"
            target="_blank"
            rel="noreferrer"
          >
            <Instagram size={24} className="footer-icon" />
          </a>
        </li>
        <li className="ms-3">
          <a
            className="text-muted footer-icon-link"
            href="https://github.com/farman400?tab=overview&from=2025-07-01&to=2025-07-31"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={24} className="footer-icon" />
          </a>
        </li>
        <li className="ms-3">
          <a
            className="text-muted footer-icon-link"
            href="https://linkedin.com/in/mohammedfarman05"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={24} className="footer-icon" />
          </a>
        </li>
      </ul>

      {/* Add custom hover styles */}
      <style jsx>{`
        .footer-icon-link {
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .footer-icon-link:hover {
          color: #0d6efd;
          transform: scale(1.15);
        }
      `}</style>
    </footer>
  );
};

export default Footer;

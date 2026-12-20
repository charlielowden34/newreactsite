import { Link, useLocation } from "react-router-dom";
import { Form } from "./Forms";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faXTwitter,
  faInstagram,
} from "@fortawesome/free-brands-svg-icons";
import { useAuth } from "./user/auth/auth";

const FOOTER_LINKS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/gallery", label: "Gallery" },
  { to: "/testimonials", label: "Testimonials" },
];

const MORE_LINKS = [
  { to: "/my-account", label: "My Account" },
  { to: "/contact-us", label: "Contact Us" },
];

function Footer() {
  const auth = useAuth();
  const location = useLocation();
  const pathname = location.pathname;
  const showContactForm = pathname !== "/contact-us";

  if (!auth.user) return null;

  return (
    <>
      {showContactForm && (
        <section className="contact-section">
          <div className="container">
            <div className="section-heading center">
              <span className="section-kicker">Get in touch</span>
              <h2>Have a project in mind? Let&apos;s talk.</h2>
              <p>
                Share a few details and we&apos;ll get back to you with a clear
                next step.
              </p>
            </div>
            <div className="contact-card">
              <Form />
            </div>
          </div>
        </section>
      )}

      <section className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <Link to="/" className="brand" title="Home">
                <span className="brand-mark" aria-hidden="true">
                  N
                </span>
                <span className="brand-name">New React Site</span>
              </Link>
              <p className="footer-brand-copy">
                A modern React experience built around clarity, speed, and
                thoughtful details.
              </p>
              <div className="social-row">
                <Link
                  to="/"
                  className="social-link"
                  aria-label="Facebook page"
                  rel="nofollow noopener noreferrer"
                >
                  <FontAwesomeIcon icon={faFacebook} />
                </Link>
                <Link
                  to="/"
                  className="social-link"
                  aria-label="Twitter page"
                  rel="nofollow noopener noreferrer"
                >
                  <FontAwesomeIcon icon={faXTwitter} />
                </Link>
                <Link
                  to="/"
                  className="social-link"
                  aria-label="Instagram page"
                  rel="nofollow noopener noreferrer"
                >
                  <FontAwesomeIcon icon={faInstagram} />
                </Link>
              </div>
            </div>

            <div className="footer-column">
              <h3 className="footer-column-title">Explore</h3>
              <ul className="footer-links">
                {FOOTER_LINKS.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className={pathname === to ? "active" : undefined}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="footer-column-title">More</h3>
              <ul className="footer-links">
                {MORE_LINKS.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className={pathname === to ? "active" : undefined}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-column">
              <h3 className="footer-column-title">Contact</h3>
              <Link to="mailto:test@test.com" className="footer-contact-item">
                test@test.com
              </Link>
              <Link to="tel:0123456789" className="footer-contact-item">
                012 345 6789
              </Link>
              <span className="footer-contact-item">
                0123 Test Building, Test Area
                <br />
                Test City, Test State 012345
              </span>
            </div>
          </div>

          <div className="footer-bottom">
            <span>New React Site © 2026</span>
            <span className="footer-legal">
              <span>Privacy</span>
              <span>Terms</span>
              <span>Accessibility</span>
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

export default Footer;

import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBolt,
  faLayerGroup,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import Reveal from "../../motion/Reveal";

const points = [
  { icon: faLayerGroup, label: "A clear, focused interface" },
  { icon: faBolt, label: "Fast, responsive on every screen" },
  { icon: faShieldHalved, label: "Secure account access" },
];

const AuthShell = ({ kicker, title, subtitle, children }) => {
  return (
    <main id="main" className="auth-page">
      <div className="auth-shell">
        <aside className="auth-visual">
          <Link to="/" className="brand" title="Home">
            <span className="brand-mark" aria-hidden="true">
              N
            </span>
            <span className="brand-name">New React Site</span>
          </Link>

          <div>
            <h2>A faster, clearer web presence starts here.</h2>
            <p>
              Sign in to explore the refreshed experience — thoughtful
              structure, confident typography, and room to grow.
            </p>
            <ul className="auth-points">
              {points.map(({ icon, label }) => (
                <li className="auth-point" key={label}>
                  <FontAwesomeIcon icon={icon} />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <span className="auth-visual-note">
            Built with React · Responsive by default
          </span>
        </aside>

        <section className="auth-panel">
          <Reveal className="auth-card" y={12}>
            <div className="auth-mobile-brand">
              <Link to="/" className="brand" title="Home">
                <span className="brand-mark" aria-hidden="true">
                  N
                </span>
                <span className="brand-name">New React Site</span>
              </Link>
            </div>

            <div className="auth-card-head">
              <span className="section-kicker">{kicker}</span>
              <h1>{title}</h1>
              {subtitle && <p>{subtitle}</p>}
            </div>

            {children}
          </Reveal>
        </section>
      </div>
    </main>
  );
};

export default AuthShell;

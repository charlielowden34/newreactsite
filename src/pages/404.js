import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faHouse } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import logo from "../logo.webp";
import { useEffect } from "react";
import Reveal from "../motion/Reveal";

function PageNotFound() {
  useEffect(() => {
    document.documentElement.setAttribute("error", "404");

    return () => {
      document.documentElement.removeAttribute("error");
    };
  }, []);

  return (
    <>
      <title>404 - Page Not Found</title>
      <meta name="description" content="404 - Page Not Found" />
      <meta property="og:title" content="404 | Page Not Found" />
      <meta property="og:image" content={logo} />
      <main id="main" className="not-found-page">
        <div className="container">
          <Reveal className="not-found-inner" y={14} scale={0.98}>
            <Link
              to="/"
              className="brand brand-center"
              title="Home"
              style={{ justifyContent: "center", marginBottom: "28px" }}
            >
              <span className="brand-mark" aria-hidden="true">
                N
              </span>
              <span className="brand-name">New React Site</span>
            </Link>

            <span className="not-found-code" aria-hidden="true">
              404
            </span>
            <h1>404 Page Not Found</h1>
            <p>
              The page you are trying to browse doesn&apos;t exist or may have
              moved. Let&apos;s get you back to somewhere useful.
            </p>

            <div className="not-found-actions">
              <Link to="/" className="btn btn-primary">
                <FontAwesomeIcon icon={faHouse} />
                Home
              </Link>
              <Link to="/user/login" className="btn btn-secondary">
                Log in
                <FontAwesomeIcon icon={faArrowRight} className="btn-arrow" />
              </Link>
              <Link to="/user/signup" className="btn btn-secondary">
                Sign up
              </Link>
            </div>
          </Reveal>
        </div>
      </main>
    </>
  );
}

export default PageNotFound;

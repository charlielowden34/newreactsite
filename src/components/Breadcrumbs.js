import { useLocation, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronRight } from "@fortawesome/free-solid-svg-icons";

const breadcrumbNameMap = {
  "/about": "About",
  "/gallery": "Gallery",
  "/testimonials": "Testimonials",
  "/contact-us": "Contact Us",
  "/my-account": "My Account",
};

const Breadcrumbs = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  if (pathnames.length === 0) return null;

  return (
    <nav className="breadcrumbs-nav" aria-label="Breadcrumb">
      <Link to="/">Home</Link>
      {pathnames.map((value, index) => {
        const to = "/" + pathnames.slice(0, index + 1).join("/");
        const isLast = index === pathnames.length - 1;
        const name =
          breadcrumbNameMap[`/${value}`] || decodeURIComponent(value);

        return (
          <span key={to} className="crumb-item">
            <FontAwesomeIcon icon={faChevronRight} className="crumb-sep" />
            {isLast ? (
              <span className="crumb-current" aria-current="page">
                {name}
              </span>
            ) : (
              <Link to={to}>{name}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
};

export default Breadcrumbs;

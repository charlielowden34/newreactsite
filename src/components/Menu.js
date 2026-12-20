import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAddressCard,
  faBars,
  faHome,
  faImage,
  faMoon,
  faPhone,
  faSignOutAlt,
  faStar,
  faSun,
  faUserCircle,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { useAuth } from "./user/auth/auth";
import { useTheme } from "./DarkMode";
import { useIsMobile } from "../hooks/useIsMobile";
import { getDisplayName, getInitials } from "./user/userDisplay";

const API_BASE_URL = "http://localhost:4000";

const NAV_LINKS = [
  { to: "/", label: "Home", icon: faHome },
  { to: "/about", label: "About", icon: faAddressCard },
  { to: "/gallery", label: "Gallery", icon: faImage },
  { to: "/testimonials", label: "Testimonials", icon: faStar },
  { to: "/contact-us", label: "Contact Us", icon: faPhone },
];

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  const isMobile = useIsMobile();
  const { user } = useAuth();
  const auth = useAuth();
  const { dark, enable, setTheme } = useTheme();
  const location = useLocation();
  const pathname = location.pathname;

  const closeAll = useCallback(() => {
    setIsOpen(false);
  }, []);

  const onLogout = async () => {
    try {
      await fetch(`${API_BASE_URL}/user/logout`, {
        method: "POST",
        credentials: "include",
      });
    } finally {
      closeAll();
      auth.logout();
    }
  };

  const handleTheme = async () => {
    const nextDark = !dark;
    enable();

    try {
      const res = await fetch(`${API_BASE_URL}/user/theme`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          userId: user?._id,
          updates: { darkMode: nextDark },
        }),
      });
      const result = await res.json();

      if (result.status !== "Success") {
        setTheme(dark);
      }

      return result;
    } catch (err) {
      setTheme(dark);
      console.error(err);
      return null;
    }
  };

  // Close the mobile panel whenever the route changes.
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Ensure the panel cannot get stuck open when resizing up to desktop.
  useEffect(() => {
    if (!isMobile) setIsOpen(false);
  }, [isMobile]);

  // Prevent background scrolling while the mobile menu is open.
  useEffect(() => {
    if (!isMobile || !isOpen) return undefined;
    document.body.classList.add("menu-active");
    return () => document.body.classList.remove("menu-active");
  }, [isMobile, isOpen]);

  // Close on outside click / Escape.
  useEffect(() => {
    if (!isMobile || !isOpen) return undefined;

    const handlePointerDown = (event) => {
      const clickedInsideMenu =
        menuRef.current && menuRef.current.contains(event.target);
      const clickedToggle =
        toggleRef.current && toggleRef.current.contains(event.target);

      if (!clickedInsideMenu && !clickedToggle) {
        closeAll();
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeAll();
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobile, isOpen, closeAll]);

  return (
    <nav className="site-nav" aria-label="Main navigation">
      {isMobile && (
        <button
          type="button"
          ref={toggleRef}
          className="menu-toggle"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="site-nav-panel"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <FontAwesomeIcon icon={isOpen ? faXmark : faBars} />
        </button>
      )}

      <div
        id="site-nav-panel"
        ref={menuRef}
        className={cx("nav-panel", isOpen && "is-open")}
      >
        <ul className="nav-list">
          {NAV_LINKS.map(({ to, label, icon }) => {
            const isActive =
              to === "/" ? pathname === "/" : pathname === to;

            return (
              <li key={to}>
                <Link
                  to={to}
                  onClick={closeAll}
                  className={cx("nav-link", isActive && "active")}
                  aria-current={isActive ? "page" : undefined}
                >
                  {isMobile && <FontAwesomeIcon icon={icon} />}
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>

        {isMobile && user && (
          <div className="mobile-account">
            <div className="mobile-account-head">
              <span className="avatar" aria-hidden="true">
                {getInitials(user)}
              </span>
              <div>
                <div className="mobile-account-name">
                  {getDisplayName(user)}
                </div>
                <div className="mobile-account-email">{user.email}</div>
              </div>
            </div>

            <div className="mobile-account-actions">
              <Link
                to="/my-account"
                onClick={closeAll}
                className="mobile-account-link"
              >
                <FontAwesomeIcon icon={faUserCircle} />
                My Account
              </Link>
              <button
                type="button"
                className="mobile-account-link"
                role="switch"
                aria-checked={dark}
                onClick={handleTheme}
              >
                <FontAwesomeIcon icon={dark ? faMoon : faSun} />
                Dark mode
                <span
                  className={cx("theme-switch", dark && "is-on")}
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                className="mobile-account-link danger"
                onClick={onLogout}
              >
                <FontAwesomeIcon icon={faSignOutAlt} />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Menu;

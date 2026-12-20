import Menu from "./Menu";
import Breadcrumbs from "./Breadcrumbs";
import { useAuth } from "./user/auth/auth";
import { useTheme } from "./DarkMode";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronDown,
  faMoon,
  faSignOutAlt,
  faSun,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { useIsMobile } from "../hooks/useIsMobile";
import { getDisplayName, getInitials } from "./user/userDisplay";
import { API_BASE_URL } from "../config/api";

const BREADCRUMB_ROUTES = [
  "/about",
  "/gallery",
  "/testimonials",
  "/contact-us",
  "/my-account",
];

const Header = () => {
  const isMobile = useIsMobile();
  const auth = useAuth();
  const { user } = auth;
  const { dark, enable, setTheme } = useTheme();
  const location = useLocation();
  const [accountOpen, setAccountOpen] = useState(false);
  const accountRef = useRef(null);

  useEffect(() => {
    setAccountOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!accountOpen) return undefined;

    const handlePointerDown = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setAccountOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [accountOpen]);

  const onLogout = async () => {
    try {
      await fetch(`${API_BASE_URL}/user/logout`, {
        method: "POST",
        credentials: "include",
      });
    } finally {
      setAccountOpen(false);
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

  if (!user) return null;

  return (
    <>
      <header className="site-header">
        <div className="container site-header-inner">
          <Link to="/" className="brand" title="Home">
            <span className="brand-mark" aria-hidden="true">
              N
            </span>
            <span className="brand-name">New React Site</span>
          </Link>

          <Menu />

          {!isMobile && (
            <div className="account-menu" ref={accountRef}>
              <button
                type="button"
                className="theme-quick-toggle"
                onClick={handleTheme}
                aria-label={
                  dark ? "Switch to light mode" : "Switch to dark mode"
                }
                title={dark ? "Switch to light mode" : "Switch to dark mode"}
              >
                <FontAwesomeIcon icon={dark ? faMoon : faSun} />
              </button>
              <button
                type="button"
                className="account-trigger"
                onClick={() => setAccountOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={accountOpen}
              >
                <span className="avatar" aria-hidden="true">
                  {getInitials(user)}
                </span>
                <span className="account-trigger-name">
                  {user.firstname || "Account"}
                </span>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className="account-trigger-chevron"
                />
              </button>

              {accountOpen && (
                <div className="account-dropdown" role="menu">
                  <div className="account-dropdown-head">
                    <strong>{getDisplayName(user)}</strong>
                    <span>{user.email}</span>
                  </div>
                  <Link
                    to="/my-account"
                    className="account-dropdown-link"
                    role="menuitem"
                    onClick={() => setAccountOpen(false)}
                  >
                    <span>Dashboard</span>
                    <FontAwesomeIcon icon={faUser} />
                  </Link>
                  <button
                    type="button"
                    className="theme-row"
                    role="switch"
                    aria-checked={dark}
                    onClick={handleTheme}
                  >
                    <span className="theme-row-label">
                      <FontAwesomeIcon icon={dark ? faMoon : faSun} />
                      Dark mode
                    </span>
                    <span
                      className={`theme-switch${dark ? " is-on" : ""}`}
                      aria-hidden="true"
                    />
                  </button>
                  <button
                    type="button"
                    className="account-dropdown-link danger"
                    role="menuitem"
                    onClick={onLogout}
                  >
                    <span>Log out</span>
                    <FontAwesomeIcon icon={faSignOutAlt} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      {BREADCRUMB_ROUTES.includes(location.pathname) && (
        <div className="site-breadcrumbs">
          <div className="container">
            <Breadcrumbs />
          </div>
        </div>
      )}
    </>
  );
};

export default Header;

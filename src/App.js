import { Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useState, useEffect } from "react";
import { useSpring, animated, useReducedMotion } from "@react-spring/web";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { UAParser } from "ua-parser-js";
import "../src/style.css";
import "../src/responsive.css";
import { snappy, elastic } from "./motion/presets";
import Home from "./pages/Home";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageNotFound from "./pages/404";
import { AuthProvider } from "./components/user/auth/auth";
import { AuthRoute } from "./components/AuthRoute";
import { BasicRoute } from "./components/BasicRoute";
import { ThemeProvider } from "./components/DarkMode";
import BodyParallax from "./components/BodyParallax";
import {
  Modal,
  WELCOME_MODAL_STORAGE_KEY,
} from "./components/popups/Modalpop";

// Non-home routes are split into their own chunks so the homepage entry
// bundle does not ship auth, datepicker, slick carousel or masonry code.
const Login = lazy(() => import("./components/user/Login"));
const Signup = lazy(() => import("./components/user/Signup"));
const VerifyOtp = lazy(() => import("./components/user/VerifyOtp"));
const MyAccount = lazy(() => import("./components/user/MyAccount"));
const About = lazy(() => import("./pages/About"));
const Gallery = lazy(() => import("./pages/Gallery"));
const Testimonials = lazy(() => import("./pages/Testimonials"));
const ContactForm = lazy(() => import("./components/Forms"));

// Add page class to Body
const usePageClass = () => {
  const location = useLocation();

  // Browser/device classes are stable for the session; add them once instead
  // of rewriting documentElement classes (and forcing a reflow) per route.
  useEffect(() => {
    const parser = new UAParser();
    const browser = parser.getBrowser();
    const device = parser.getDevice();
    const os = parser.getOS();

    const classes = [];

    if (browser.name)
      classes.push(
        browser.name
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, ""),
      );
    if (browser.version) classes.push(browser.version.split(".")[0]);
    if (os.name) classes.push(os.name.toLowerCase().replace(/\s/g, "-"));
    if (os.version) classes.push(os.version.replace(/\s/g, "-"));
    if (device.model)
      classes.push(device.model.toLowerCase().replace(/\s/g, "-"));
    if (device.vendor)
      classes.push(device.vendor.toLowerCase().replace(/\s/g, "-"));
    if (device.type) classes.push(device.type.toLowerCase());
    else classes.push("desktop");
    document.documentElement.classList.add(...classes);

    return () => {
      document.documentElement.classList.remove(...classes);
    };
  }, []);

  useEffect(() => {
    // Extract page name from the current path, normalized into a valid class-name slug
    const pageName =
      location.pathname.replace(/^\/+|\/+$/g, "").replace(/\//g, "-") ||
      "home";
    const theme = localStorage.getItem("darkMode");

    document.body.className = `relative page-${pageName} ${theme ? "dark-mode" : ""}`;

    return () => {
      document.body.className = "";
    };
  }, [location.pathname]); // Only re-run when the page changes
};

// Scroll to top on page change
const ScrollToTop = (props) => {
  const location = useLocation();
  useEffect(() => {
    if (!location.hash) {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return <>{props.children}</>;
};

// Skeleton Loading...
export const SkeletonLoading = () => {
  return (
    <div className="skeleton-loading flex flex-wrap">
      <div className="skeleton-row p-2">
        <div className="skeleton-circle mt-2"></div>
        <div className="skeleton-text mt-2"></div>
      </div>
      <div className="skeleton-row p-2">
        <div className="skeleton-circle mt-2"></div>
        <div className="skeleton-text mt-2"></div>
      </div>
      <div className="skeleton-row p-2">
        <div className="skeleton-circle mt-2"></div>
        <div className="skeleton-text mt-2"></div>
      </div>
      <div className="skeleton-row p-2">
        <div className="skeleton-circle mt-2"></div>
        <div className="skeleton-text mt-2"></div>
      </div>
      <div className="skeleton-row p-2">
        <div className="skeleton-circle mt-2"></div>
        <div className="skeleton-text mt-2"></div>
      </div>
      <div className="skeleton-row p-2">
        <div className="skeleton-circle mt-2"></div>
        <div className="skeleton-text mt-2"></div>
      </div>
    </div>
  );
};

// Scroll To Top button
const ScrollToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  // Show or hide the button based on scroll position
  const toggleVisibility = () => {
    if (window.scrollY > window.innerHeight / 1.99) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Scroll to the top of the page
  const scrollToTop = (event) => {
    event.currentTarget.blur();
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  // Event listener for scroll
  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);

    // Cleanup event listener on unmount
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  // React-Spring animation for sliding the button into view
  const buttonAnimation = useSpring({
    transform: isVisible ? "translateX(0%)" : "translateX(220%)",
    config: snappy,
    immediate: reducedMotion,
  });

  return (
    <animated.button
      className="scrollToTop"
      aria-label={"Scroll to top button"}
      onClick={scrollToTop}
      style={{ ...buttonAnimation, transition: elastic }}
    >
      <FontAwesomeIcon icon={faArrowUp}></FontAwesomeIcon>
    </animated.button>
  );
};

// APP //
function App() {
  const [isModalOpen, setModalOpen] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        // Add class if scrolled past 100px
        document.body.classList.add("scrolled");
      } else {
        // Remove class if less than 100px
        document.body.classList.remove("scrolled");
      }
    };

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll);

    // Cleanup the event listener on unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closemodal = () => {
    localStorage.setItem(WELCOME_MODAL_STORAGE_KEY, "true");
    setModalOpen(false);
    document.documentElement.removeAttribute("modal");
  };

  return (
    <AuthProvider>
      <ThemeProvider>
        <BodyParallax />
        <ScrollToTop />
        <Header />
        <PageWrapper />
        <ScrollToTopButton />
        <Suspense fallback={<SkeletonLoading />}>
          <Routes>
          <Route
            path="/user/login"
            element={
              <BasicRoute>
                <Login />
              </BasicRoute>
            }
          />
          <Route
            path="/user/signup"
            element={
              <BasicRoute>
                <Signup />
              </BasicRoute>
            }
          />
          <Route
            path="/user/verify"
            element={
              <BasicRoute>
                {" "}
                <VerifyOtp />
              </BasicRoute>
            }
          />
          <Route path="/contact-us" element={<ContactForm />} />
          {/* Menu Route */}
          <Route
            exact
            path="/"
            element={
              <AuthRoute>
                <Home />
              </AuthRoute>
            }
          />
          <Route
            path="/about"
            element={
              <AuthRoute>
                <About />
              </AuthRoute>
            }
          />
          <Route
            path="/gallery"
            element={
              <AuthRoute>
                <Gallery />
              </AuthRoute>
            }
          />
          <Route
            path="/testimonials"
            element={
              <AuthRoute>
                <Testimonials />
              </AuthRoute>
            }
          />
          <Route
            path="/my-account"
            element={
              <AuthRoute>
                <MyAccount />
              </AuthRoute>
            }
          />
          <Route path="*" element={<PageNotFound />} />
          </Routes>
        </Suspense>
        <footer id="footer">
          <Footer />
        </footer>
        <Modal show={isModalOpen} onClose={closemodal} />
      </ThemeProvider>
    </AuthProvider>
  );
}

const PageWrapper = () => {
  usePageClass();
  return null;
};

export default App;
// END APP //

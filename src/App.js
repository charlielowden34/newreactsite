import { Routes, Route, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { useSpring, animated } from "@react-spring/web";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { UAParser } from "ua-parser-js";
import "../src/style.css";
import "../src/responsive.css";
import Login from "./components/user/Login";
import Signup from "./components/user/Signup";
import Home from "./pages/Home";
import About, { elastic } from "./pages/About";
import Gallery from "./pages/Gallery";
import Testimonials from "./pages/Testimonials";
import ContactForm from "./components/Forms";
import Header from "./components/Header";
import Footer from "./components/Footer";
import PageNotFound from "./pages/404";
import { AuthProvider } from "./components/user/auth/auth";
import { AuthRoute } from "./components/AuthRoute";
import MyAccount from "./components/user/MyAccount";
import { BasicRoute } from "./components/BasicRoute";
import { ThemeProvider } from "./components/DarkMode";
import BodyParallax from "./components/BodyParallax";
import { Modal } from "./components/popups/Modalpop";

// Add page class to Body
const usePageClass = () => {
  const location = useLocation();

  useEffect(() => {
    // Extract page name from the current path
    const pageName = location.pathname.replace("/", "") || "home";
    const theme = localStorage.getItem("darkMode");
    const parser = new UAParser();
    const browser = parser.getBrowser();
    const device = parser.getDevice();
    const os = parser.getOS();

    const classes = [];

    // Set body class
    document.body.className = `relative page-${pageName} ${theme ? "dark-mode" : ""}`;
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

    // Cleanup on unmount
    return () => {
      document.body.className = "";
      document.documentElement.classList.remove(...classes);
    };
  }, [location]); // Run when location changes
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
  const [isHover, setHover] = useState(false);

  // Show or hide the button based on scroll position
  const toggleVisibility = () => {
    if (window.scrollY > window.innerHeight / 1.99) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  // Scroll to the top of the page
  const scrollToTop = (e) => {
    e.target.blur();
    window.scrollTo({
      top: 0,
      behavior: "smooth", // Smooth scroll behavior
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

  // React-Spring animation for fading the button
  const buttonAnimation = useSpring({
    //display: isVisible ? 'block' : 'none',
    transform: isVisible ? "translateX(0%)" : "translateX(120%)", // Add slight slide effect
    backgroundImage: isHover
      ? "linear-gradient(-90deg, rgb(2, 132, 199), rgb(14, 165, 233))"
      : "linear-gradient(90deg, rgb(37, 99, 235), rgb(59, 130, 246))",
    config: { tension: 300, friction: 30 },
  });

  return (
    <animated.button
      className={
        "scrollToTop fixed bottom-20 right-0 w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-500 text-[#e0eefe] uppercase font-bold border-0 shadow-lg pointer rounded-l-full text-sm z-20"
      }
      aria-label={"Scroll to top button"}
      onClick={scrollToTop}
      style={{
        ...buttonAnimation,
        transition: elastic,
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <FontAwesomeIcon icon={faArrowUp}></FontAwesomeIcon>
    </animated.button>
  );
};

const SESSION_KEY = "welcomeModalClosed";
const EXCLUDED_ROUTES = ["/user/login", "/user/signup"];

// APP //
function App() {
  const location = useLocation();
  const [isModalOpen, setModalOpen] = useState(false);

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

  useEffect(() => {
    if (
      !sessionStorage.getItem(SESSION_KEY) &&
      !EXCLUDED_ROUTES.includes(location.pathname)
    ) {
      setModalOpen(true);
      document.documentElement.setAttribute("modal", "open");
    }
  }, [location.pathname]);
  const closemodal = () => {
    sessionStorage.setItem(SESSION_KEY, "true");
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

import { createPortal } from "react-dom";
import { useSpring, animated, useReducedMotion } from "@react-spring/web";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { useAuth } from "../user/auth/auth";
import { useEffect, useState } from "react";
import { modal as modalConfig } from "../../motion/presets";

export const Modal = ({ show, onClose }) => {
  const auth = useAuth();
  const [isModalOpen, setModalOpen] = useState(false);
  const SESSION_KEY = "welcomeModalClosed";

  useEffect(() => {
    if (!sessionStorage.getItem(SESSION_KEY) && auth.user) {
      setModalOpen(true);
      document.documentElement.setAttribute("modal", "open");
    }
  }, [auth.user]);

  const reducedMotion = useReducedMotion();
  const springProps = useSpring({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(-24px)",
    config: modalConfig,
    immediate: reducedMotion,
  });

  if (!show) return null;

  return createPortal(
    <>
      {isModalOpen ? (
        <div
          id="welcomeModal"
          className="modal-overlay"
          role="presentation"
          onClick={onClose}
        >
          <animated.div
            className="modal"
            style={springProps}
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              onClick={onClose}
              aria-label="Close welcome message"
            >
              <FontAwesomeIcon icon={faTimes} />
            </button>

            <div className="modal-header">
              <span className="section-kicker">Welcome</span>
              <h2 id="welcome-modal-title">
                A fresh look, built to keep things simple.
              </h2>
            </div>

            <div className="modal-content">
              <p>
                Welcome to the refreshed New React Site. The experience has been
                rebuilt around clarity, speed, and thoughtful details — from the
                first screen to every page beyond it. Take a look around and let
                us know what you think.
              </p>
            </div>

            <div className="modal-footer">
              <div className="modal-actions">
                <Link to="/about" className="btn btn-primary" onClick={onClose}>
                  Explore the site
                </Link>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={onClose}
                >
                  Maybe later
                </button>
              </div>
            </div>
          </animated.div>
        </div>
      ) : null}
    </>,
    document.body
  );
};

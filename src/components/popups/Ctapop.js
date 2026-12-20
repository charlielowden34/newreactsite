import { useSpring, animated, useReducedMotion } from "@react-spring/web";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTimes } from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";
import { modal as modalConfig } from "../../motion/presets";
import { useModalA11y } from "../../hooks/useModalA11y";

export const Modal = ({ show, onClose }) => {
  const reducedMotion = useReducedMotion();
  const springProps = useSpring({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(-24px)",
    config: modalConfig,
    immediate: reducedMotion,
  });
  const dialogRef = useModalA11y(show, onClose);

  if (!show) return null;

  return (
    <div className="modal-overlay" role="presentation" onClick={onClose}>
      <animated.div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-content modal"
        style={springProps}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quick-note-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close note"
        >
          <FontAwesomeIcon icon={faTimes} />
        </button>
        <div className="modal-header">
          <h2 id="quick-note-title">A quick note on the foundation</h2>
        </div>
        <div className="modal-content">
          <p>
            This refresh is built around a simple idea: fewer distractions,
            clearer hierarchy, and consistent details. The result is an
            experience that feels calm on the surface and stays flexible
            underneath.
          </p>
        </div>
        <div className="modal-footer">
          <Link to="/contact-us" className="btn btn-primary" onClick={onClose}>
            Talk to us
          </Link>
        </div>
      </animated.div>
    </div>
  );
};

export const ModalCta = ({ show, onClose }) => {
  const reducedMotion = useReducedMotion();
  const springProps = useSpring({
    opacity: show ? 1 : 0,
    transform: show ? "translateY(0)" : "translateY(-24px)",
    config: modalConfig,
    immediate: reducedMotion,
  });
  const dialogRef = useModalA11y(show, onClose);

  if (!show) return null;

  return (
    <div className="modal-overlay" role="presentation" onClick={onClose}>
      <animated.div
        ref={dialogRef}
        tabIndex={-1}
        className="modal-content modal"
        style={springProps}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-options-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close contact options"
        >
          <FontAwesomeIcon icon={faTimes} />
        </button>
        <div className="modal-header">
          <h2 id="contact-options-title">Contact options</h2>
        </div>
        <p>
          Prefer to talk it through? Call us during business hours and we&apos;ll
          help you find the right next step.
        </p>
        <div className="modal-footer">
          <a
            href="tel:012-345-6789"
            className="btn btn-primary"
            onClick={onClose}
          >
            012-345-6789
          </a>
        </div>
      </animated.div>
    </div>
  );
};

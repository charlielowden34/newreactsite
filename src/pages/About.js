import aboutimg from "../components/images/pexels-thisisengineering-3861951.webp";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faBolt,
  faCheck,
  faLayerGroup,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import { useState, useEffect } from "react";
import { Modal, ModalCta } from "../components/popups/Ctapop";
import { Link } from "react-router-dom";
import Reveal from "../motion/Reveal";
import { elastic } from "../motion/presets";

// Elastic animation (kept for backwards compatibility with any consumer)
export { elastic };

const values = [
  {
    title: "Clarity first",
    icon: faLayerGroup,
    content:
      "Every section has a job to do. Clear hierarchy and generous spacing help visitors find what matters without second-guessing.",
  },
  {
    title: "Crafted details",
    icon: faBolt,
    content:
      "Type, color, and motion work together in small, consistent decisions that make the whole experience feel considered.",
  },
  {
    title: "Built to last",
    icon: faShieldHalved,
    content:
      "Reusable components and a calm visual system keep the site easy to maintain as new pages and ideas are added.",
  },
];

// About content
export const AboutContent = () => {
  const [isModalOpen, setModalOpen] = useState(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  useEffect(() => {
    if (isModalOpen) {
      document.documentElement.classList.add("modal-open");
    } else {
      document.documentElement.classList.remove("modal-open");
    }

    return () => document.documentElement.classList.remove("modal-open");
  }, [isModalOpen]);

  const [isModalCtaOpen, setModalCtaOpen] = useState(false);

  const openModalCta = () => setModalCtaOpen(true);
  const closeModalCta = () => setModalCtaOpen(false);

  useEffect(() => {
    if (isModalCtaOpen) {
      document.documentElement.classList.add("modal-open");
    } else {
      document.documentElement.classList.remove("modal-open");
    }

    return () => document.documentElement.classList.remove("modal-open");
  }, [isModalCtaOpen]);

  return (
    <div className="container">
      <div className="about-intro-grid">
        <Reveal className="about-media" y={14}>
          <img
            src={aboutimg}
            alt="Engineer reviewing a design on a laptop"
          />
        </Reveal>

        <Reveal className="about-copy" delay={80} y={14}>
          <span className="section-kicker">Our approach</span>
          <h2>Built around clarity and care.</h2>
          <p>
            This site is designed as a calm, dependable home for your story. The
            goal is simple: make it easy for visitors to understand what you do,
            why it matters, and where to go next.
          </p>
          <p>
            Instead of adding noise, every section earns its place. Strong
            typography, a restrained teal palette, and consistent spacing create
            a foundation that feels modern today and stays flexible tomorrow.
          </p>
          <div className="about-actions">
            <Link to="/contact-us" className="btn btn-primary">
              Start a conversation
              <FontAwesomeIcon icon={faArrowRight} className="btn-arrow" />
            </Link>
            <Link to="/gallery" className="btn btn-secondary">
              View the gallery
            </Link>
          </div>
        </Reveal>
      </div>

      <div className="values-grid">
        {values.map(({ title, icon, content }, index) => (
          <Reveal
            as="article"
            className="value-card"
            key={title}
            delay={index * 60}
            y={14}
          >
            <div className="value-icon" aria-hidden="true">
              <FontAwesomeIcon icon={icon} />
            </div>
            <h3>{title}</h3>
            <p>{content}</p>
          </Reveal>
        ))}
      </div>

      <div className="about-detail-grid">
        <Reveal className="about-detail" y={14}>
          <span className="section-kicker">The details</span>
          <h2>Thoughtful foundations, from first screen to final step.</h2>
          <p>
            A good foundation does more than look polished. It sets expectations
            for how the rest of the experience will feel — predictable,
            responsive, and respectful of your visitors&apos; time.
          </p>
          <p>
            The layout system is intentionally flexible. New pages can reuse the
            same rhythm and components without starting over, while small
            details like focus states and clear labels keep the site welcoming
            to everyone.
          </p>
        </Reveal>

        <Reveal className="about-note-card" delay={80} y={14}>
          <h3>What that looks like</h3>
          <ul className="check-list">
            <li>
              <span className="check" aria-hidden="true">
                <FontAwesomeIcon icon={faCheck} />
              </span>
              A clear visual hierarchy from the first screen onward
            </li>
            <li>
              <span className="check" aria-hidden="true">
                <FontAwesomeIcon icon={faCheck} />
              </span>
              Consistent spacing, type, and color across every page
            </li>
            <li>
              <span className="check" aria-hidden="true">
                <FontAwesomeIcon icon={faCheck} />
              </span>
              Fast, accessible interactions that feel considered
            </li>
          </ul>

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={openModal}
            >
              Open quick note
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={openModalCta}
            >
              Contact options
            </button>
          </div>

          <Modal show={isModalOpen} onClose={closeModal} />
          <ModalCta show={isModalCtaOpen} onClose={closeModalCta} />
        </Reveal>
      </div>
    </div>
  );
};

const About = () => {
  return (
    <>
      <title>About Us</title>
      <meta name="description" content="About Us" />
      <meta property="og:title" content="About Us | New React Site" />
      <meta property="og:image" content={aboutimg} />
      <main id="main">
        <div className="about-page-section">
          <section className="page-hero">
            <div className="container">
              <Reveal className="page-hero-inner center" y={14}>
                <span className="section-kicker">About us</span>
                <h1>
                  A thoughtful foundation for the{" "}
                  <span className="accent">next version</span> of your site.
                </h1>
                <p>
                  Learn how a focus on clarity, consistency, and thoughtful
                  details shapes every part of the experience.
                </p>
              </Reveal>
            </div>
          </section>

          <div className="page-section">
            <AboutContent />
          </div>
        </div>
      </main>
    </>
  );
};

export default About;

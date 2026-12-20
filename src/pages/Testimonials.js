import logo from "../logo.webp";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../Carousel.css";
import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import Masonry from "react-masonry-css";
import { useReducedMotion } from "@react-spring/web";
import Reveal from "../motion/Reveal";

const revcontent = [
  {
    id: 1,
    revname: "Alex Morgan",
    role: "Product Lead",
    initials: "AM",
    rating: 5,
    text: "The new direction feels calm and confident. It finally gives our content room to breathe, and visitors can understand the story from the very first screen. Every section has a clear purpose without feeling crowded or noisy.",
  },
  {
    id: 2,
    revname: "Jamie Rivera",
    role: "Creative Director",
    initials: "JR",
    rating: 5,
    text: "A much clearer story from the first screen. The structure makes every next step obvious, and the visual rhythm carries through beautifully from page to page. It has made our team's reviews faster and far more focused.",
  },
  {
    id: 3,
    revname: "Priya Shah",
    role: "Founder, Studio North",
    initials: "PS",
    rating: 5,
    text: "Everything feels intentional. The site is fast to scan, easy to navigate, and genuinely pleasant to use on both desktop and mobile. We have had consistent positive feedback from clients since launching the refresh.",
  },
  {
    id: 4,
    revname: "Daniel Kim",
    role: "Operations Manager",
    initials: "DK",
    rating: 4,
    text: "The handoff was straightforward and the layout system is easy to extend. Small details like spacing, labels, and focus states make the day-to-day experience feel polished for both our team and our customers.",
  },
  {
    id: 5,
    revname: "Sofia Bennett",
    role: "Marketing Lead",
    initials: "SB",
    rating: 5,
    text: "Our message is finally front and center. The page loads quickly, the calls to action feel natural, and the overall experience gives people confidence to keep exploring. It is a strong foundation for everything we plan to add next.",
  },
  {
    id: 6,
    revname: "Marcus Lee",
    role: "Independent Consultant",
    initials: "ML",
    rating: 5,
    text: "Clean, modern, and thoughtfully put together. I appreciate how the layout stays out of the way and lets the content lead. The responsive behaviour is reliable, and the whole experience feels considered from start to finish.",
  },
];

const OptionalSlider = ({ children, className = "", sliderSettings }) => {
  const location = useLocation();
  const isPage = location.pathname === "/testimonials";
  const breakpointColumnsObj = {
    default: 3,
    1024: 2,
    768: 1,
  };

  if (isPage) {
    return (
      <>
        <title>Testimonials</title>
        <meta name="description" content="Testimonials" />
        <meta property="og:title" content="Testimonials | New React Site" />
        <meta property="og:image" content={logo} />
        <Masonry
          className="testimonials-grid"
          breakpointCols={breakpointColumnsObj}
          columnClassName="testimonials-masonry-grid_column"
        >
          {children}
        </Masonry>
      </>
    );
  }

  return (
    <Slider className={className || "testimonials-slider"} {...sliderSettings}>
      {children}
    </Slider>
  );
};

export const RevText = ({ text, maxChars = 350, isExpanded, readMore }) => {
  const isLong = text.length > maxChars;
  const visibleText = isLong && !isExpanded ? text.slice(0, maxChars) : text;

  return (
    <p className="review-text">
      {visibleText}
      {isLong && !isExpanded && "..."}
      {isLong && (
        <button type="button" onClick={readMore} className="read-more-btn">
          {isExpanded ? " Read less" : " Read more"}
        </button>
      )}
    </p>
  );
};

const RevSection = () => {
  const location = useLocation();
  const isPage = location.pathname === "/testimonials";
  const [expandedId, setExpandedId] = useState(null);
  const reducedMotion = useReducedMotion();

  const settings = {
    centerMode: !isPage,
    className: "testimonials-slider",
    centerPadding: "40px",
    touchThreshold: 8,
    dots: true,
    infinite: true,
    speed: 350,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: !isPage,
    autoplay: !isPage && !reducedMotion,
    pauseOnHover: true,
    focusOnSelect: !isPage,
    pauseOnFocus: true,
    autoplaySpeed: 6000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          arrows: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          arrows: false,
          centerMode: false,
        },
      },
    ],
  };

  return (
    <div className="container">
      <OptionalSlider
        className="testimonials-slider"
        sliderSettings={isPage ? undefined : settings}
      >
        {revcontent.map(({ id, revname, role, initials, rating, text }, index) => {
          const card = (
            <article className="review-card">
              <div className="review-head">
                <h2 className="review-name">{revname}</h2>
                <div
                  className="review-stars"
                  aria-label={`${rating} out of 5 stars`}
                >
                  {[...Array(rating)].map((_, i) => (
                    <FontAwesomeIcon icon={faStar} key={i} />
                  ))}
                </div>
              </div>

              <RevText
                text={text}
                maxChars={230}
                isExpanded={expandedId === id}
                readMore={() =>
                  setExpandedId((prev) => (prev === id ? null : id))
                }
              />

              <div className="review-person">
                <span className="person-avatar" aria-hidden="true">
                  {initials}
                </span>
                <div>
                  <div className="person-name">{revname}</div>
                  <div className="person-role">{role}</div>
                </div>
              </div>
            </article>
          );

          return isPage ? (
            <Reveal
              as="div"
              key={id}
              className="review-item"
              delay={index * 60}
              y={14}
            >
              {card}
            </Reveal>
          ) : (
            <div key={id} className="review-item">
              {card}
            </div>
          );
        })}
      </OptionalSlider>
    </div>
  );
};

export const TestimonialsSlider = () => {
  const location = useLocation();
  const isPage = location.pathname === "/testimonials";

  return (
    <>
      <RevSection />
      {!isPage && (
        <div className="container">
          <div className="testimonials-more">
            <Link to="/testimonials" className="btn btn-primary">
              Read More Reviews
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

const Testimonials = () => {
  return (
    <main id="main">
      <div className="testimonials-page-section">
        <section className="page-hero">
          <div className="container">
            <Reveal className="page-hero-inner center" y={14}>
              <span className="section-kicker">Testimonials</span>
              <h1>
                Loved by teams who care about the{" "}
                <span className="accent">details.</span>
              </h1>
              <p>
                A few kind words from people who have worked with the new
                direction. These placeholder stories can be swapped for real
                client quotes later.
              </p>
            </Reveal>
          </div>
        </section>

        <div className="page-section">
          <TestimonialsSlider />
        </div>
      </div>
    </main>
  );
};

export default Testimonials;

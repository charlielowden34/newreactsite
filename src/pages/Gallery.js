import { useEffect } from "react";
import LightGallery from "lightgallery/react";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";
import gallery1 from "../components/images/pexels-godiatima-4955393.webp";
import gallery2 from "../components/images/pexels-ron-lach-10638069.webp";
import gallery3 from "../components/images/pexels-sejio402-6477212.webp";
import { Link, useLocation } from "react-router-dom";
import logo from "../logo.webp";
import Reveal from "../motion/Reveal";

const galleryItems = [
  { image: gallery1, label: "Collaboration" },
  { image: gallery2, label: "Studio" },
  { image: gallery3, label: "Workspace" },
];

export const GalleryContent = () => {
  const isGalleryPage = useLocation().pathname === "/gallery";
  useEffect(() => {
    document.documentElement.classList.add("lg-init");

    return () => {
      document.documentElement.classList.remove("lg-init");
    };
  }, []);

  return (
    <div className="container">
      <LightGallery
        mode="lg-fade"
        speed={500}
        plugins={[lgThumbnail, lgZoom]}
        elementClassNames="gallery-grid"
      >
        {galleryItems.map(({ image, label }, index) => (
          <Reveal
            as="a"
            href={image}
            key={label}
            data-src={image}
            target="_blank"
            rel="noreferrer"
            className="gallery-card"
            delay={index * 60}
            y={14}
            scale={0.98}
          >
            <img
              loading="lazy"
              src={image}
              alt={`${label} — view ${index + 1}`}
            />
            <span className="gallery-card-label">{label}</span>
          </Reveal>
        ))}
      </LightGallery>

      {!isGalleryPage && (
        <div className="gallery-more">
          <Link to="/gallery" className="btn btn-primary">
            View More
          </Link>
        </div>
      )}
    </div>
  );
};

const Gallery = () => {
  return (
    <>
      <title>Gallery</title>
      <meta name="description" content="Gallery" />
      <meta property="og:title" content="Gallery | New React Site" />
      <meta property="og:image" content={logo} />
      <main id="main">
        <div className="gallery-page-section">
          <section className="page-hero">
            <div className="container">
              <Reveal className="page-hero-inner center" y={14}>
                <span className="section-kicker">Gallery</span>
                <h1>
                  A look at the <span className="accent">work.</span>
                </h1>
                <p>
                  A small selection of moments and details that shape the
                  experience. Tap any image to view it up close.
                </p>
              </Reveal>
            </div>
          </section>

          <div className="page-section">
            <GalleryContent />
          </div>
        </div>
      </main>
    </>
  );
};

export default Gallery;

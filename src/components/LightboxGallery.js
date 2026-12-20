import LightGallery from "lightgallery/react";
import "lightgallery/css/lightgallery.css";
import "lightgallery/css/lg-zoom.css";
import "lightgallery/css/lg-thumbnail.css";
import lgThumbnail from "lightgallery/plugins/thumbnail";
import lgZoom from "lightgallery/plugins/zoom";

const galleryPlugins = [lgThumbnail, lgZoom];

/**
 * Shared LightGallery wrapper. Kept in its own module so routes/homepage
 * previews can load lightgallery (JS + CSS) as a separate chunk.
 */
const LightboxGallery = ({ children, ...props }) => (
  <LightGallery mode="lg-fade" speed={500} plugins={galleryPlugins} {...props}>
    {children}
  </LightGallery>
);

export default LightboxGallery;

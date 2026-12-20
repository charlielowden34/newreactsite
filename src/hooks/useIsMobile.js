import { useEffect, useState } from "react";

// Matches Tailwind's default `lg` breakpoint used throughout the menu/header classes.
export const DESKTOP_BREAKPOINT = 1024;

/** Tracks whether the viewport is at or below the desktop breakpoint. */
export function useIsMobile(breakpoint = DESKTOP_BREAKPOINT) {
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== "undefined" && window.innerWidth < breakpoint,
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < breakpoint);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [breakpoint]);

  return isMobile;
}

export default useIsMobile;

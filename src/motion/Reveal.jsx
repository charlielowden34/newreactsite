import { useMemo, useRef, useState } from "react";
import {
  animated,
  useInView,
  useReducedMotion,
  useSpring,
} from "@react-spring/web";
import { reveal as revealConfig } from "./presets";

const hasIntersectionObserver =
  typeof window !== "undefined" && "IntersectionObserver" in window;

const inViewOptions = {
  once: true,
  rootMargin: "0px 0px -10% 0px",
};

const clampDelay = (delay) => Math.max(0, Math.min(delay, 300));

/**
 * Fades and lifts its child into place the first time it scrolls into view.
 *
 * - `as` can be a tag name or any forwardRef component (e.g. react-router Link).
 * - Once the spring rests, its inline style is removed so CSS hover transforms
 *   on the element keep working.
 * - Skipped entirely for `prefers-reduced-motion` and when
 *   IntersectionObserver is unavailable (content is shown immediately).
 */
const Reveal = ({
  as = "div",
  children,
  delay = 0,
  y = 14,
  scale,
  style,
  ...rest
}) => {
  const reduced = useReducedMotion() === true;
  const [ref, inView] = useInView(inViewOptions);
  const active = reduced || inView || !hasIntersectionObserver;
  const [settled, setSettled] = useState(!hasIntersectionObserver);
  const activeRef = useRef(active);
  activeRef.current = active;

  const AnimatedTag = useMemo(() => {
    if (typeof as === "string") {
      return animated[as] || animated.div;
    }
    return animated(as);
  }, [as]);

  const springStyle = useSpring({
    opacity: active ? 1 : 0,
    transform: active
      ? `translate3d(0, 0px, 0)${scale != null ? " scale(1)" : ""}`
      : `translate3d(0, ${y}px, 0)${
          scale != null ? ` scale(${scale})` : ""
        }`,
    delay: active ? clampDelay(delay) : 0,
    immediate: reduced,
    config: revealConfig,
    onRest: () => {
      if (activeRef.current) setSettled(true);
    },
  });

  const releaseStyle = reduced || settled;

  return (
    <AnimatedTag
      ref={ref}
      {...rest}
      style={releaseStyle ? style : springStyle}
    >
      {children}
    </AnimatedTag>
  );
};

export default Reveal;

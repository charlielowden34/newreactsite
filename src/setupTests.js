// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import "@testing-library/jest-dom";

// Jest 27's jsdom environment doesn't expose TextEncoder/TextDecoder,
// which react-router v7 needs at module load time.
import { TextDecoder, TextEncoder } from "util";

if (typeof global.TextEncoder === "undefined") {
  global.TextEncoder = TextEncoder;
  global.TextDecoder = TextDecoder;
}

// jsdom has no matchMedia, which react-slick/enquire.js touch at import time.
if (typeof window.matchMedia === "undefined") {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

// Observer APIs used by simple-parallax-js (rendered on every page) are absent in jsdom.
class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

// Reveals wait for an intersecting entry; fire it on observe so content
// settles in tests instead of staying at its initial opacity.
class IntersectionObserverStub extends ObserverStub {
  constructor(callback) {
    super();
    this.callback = callback;
  }

  observe(target) {
    const rect = target.getBoundingClientRect
      ? target.getBoundingClientRect()
      : {};
    this.callback(
      [
        {
          target,
          isIntersecting: true,
          intersectionRatio: 1,
          boundingClientRect: rect,
          intersectionRect: rect,
          rootBounds: null,
          time: Date.now(),
        },
      ],
      this
    );
  }
}

if (typeof global.IntersectionObserver === "undefined") {
  global.IntersectionObserver = IntersectionObserverStub;
  window.IntersectionObserver = IntersectionObserverStub;
}

if (typeof global.ResizeObserver === "undefined") {
  global.ResizeObserver = ObserverStub;
  window.ResizeObserver = ObserverStub;
}

// jsdom defines scrollTo but logs "Not implemented" when called (ScrollToTop uses it).
window.scrollTo = () => {};

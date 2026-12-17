import { useEffect, useRef, useState } from "react";

export function useStickyNav() {
  const navRef = useRef<HTMLDivElement>(null);
  const [navSticky, setNavSticky] = useState(false);

  useEffect(() => {
    let frame = 0;
    const updateNav = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const nav = navRef.current;
        if (!nav) return;
        const threshold = nav.getBoundingClientRect().top + window.scrollY - 16;
        setNavSticky(window.scrollY >= threshold);
      });
    };

    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    window.addEventListener("resize", updateNav);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateNav);
      window.removeEventListener("resize", updateNav);
    };
  }, []);

  return { navRef, navSticky };
}

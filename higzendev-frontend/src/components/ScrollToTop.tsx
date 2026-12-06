import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace("#", "");
      let attempts = 0;
      let timerId: number | undefined;

      const scrollToTarget = () => {
        const element = document.getElementById(targetId);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        if (attempts < 20) {
          attempts += 1;
          timerId = window.setTimeout(scrollToTarget, 75);
        }
      };

      timerId = window.setTimeout(scrollToTarget, 50);
      return () => {
        if (timerId !== undefined) {
          window.clearTimeout(timerId);
        }
      };
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;

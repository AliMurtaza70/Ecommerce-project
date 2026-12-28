import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Opens each new page at the top, or at the section named after # in the link
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const section = hash && document.getElementById(hash.slice(1));
    if (section) section.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}

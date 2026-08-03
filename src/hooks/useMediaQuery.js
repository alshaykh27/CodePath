import { useEffect, useState } from "react";

/**
 * متابعة استعلام إعلامي (Media Query) والاستجابة لتغيّره عند تغيير حجم النافذة.
 * @param {string} query مثل "(max-width: 640px)"
 */
export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (typeof window === "undefined") return undefined;
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

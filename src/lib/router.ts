import { useEffect, useState } from "react";

export interface Route {
  path: string;
  anchor: string | null;
}

/** Parse a hash-router location such as `#/packages/japan-explorer#overview`. */
export function parseHash(hash: string): Route {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const idx = raw.indexOf("#");
  if (idx === -1) return { path: raw || "/", anchor: null };
  return { path: raw.slice(0, idx) || "/", anchor: raw.slice(idx + 1) || null };
}

export function getCurrentRoute(): Route {
  if (typeof window === "undefined") return { path: "/", anchor: null };
  if (window.location.hash) {
    return parseHash(window.location.hash);
  }
  if (window.location.pathname && window.location.pathname !== "/") {
    return { path: window.location.pathname, anchor: null };
  }
  return { path: "/", anchor: null };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => getCurrentRoute());

  useEffect(() => {
    const onChange = () => setRoute(getCurrentRoute());
    window.addEventListener("hashchange", onChange);
    window.addEventListener("popstate", onChange);
    return () => {
      window.removeEventListener("hashchange", onChange);
      window.removeEventListener("popstate", onChange);
    };
  }, []);

  return route;
}

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const offset = 84; // sticky navbar height
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

export function navigate(to: string) {
  const target = parseHash(to.startsWith("#") ? to : `#${to}`);

  const next = `#${target.path}${target.anchor ? `#${target.anchor}` : ""}`;

  if (window.location.hash === next) {
    const rawId = target.anchor || (target.path === "/inspiration" ? "inspiration" : target.path.replace(/^\//, ""));
    const scrollTarget =
      rawId === "International" ||
      rawId === "Domestic" ||
      rawId === "international" ||
      rawId === "domestic"
        ? "inspiration"
        : rawId;
    if (scrollTarget) {
      scrollToId(scrollTarget);
    }
    return;
  }

  window.location.hash = next;
}


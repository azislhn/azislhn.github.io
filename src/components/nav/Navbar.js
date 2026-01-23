// src/components/nav/Navbar.js
const React = window.React;
const { useEffect, useMemo, useState } = React;

import Container from "../layout/Container.js";
import NavItem from "./NavItem.js";
import navLinks from "../../data/navLinks.js";
import { scrollToSection } from "../../app/routes.js";

function useActiveSection(sectionIds) {
  const [active, setActive] = useState(sectionIds[0] || "hero");

  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        root: null,
        // hanya aktif saat section melewati garis tengah viewport
        rootMargin: "-50% 0px -50% 0px",
        threshold: 0,
      }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sectionIds.join("|")]);

  return active;
}


export default function Navbar({ onThemeChange }) {
  const ids = useMemo(() => navLinks.map((n) => n.id), []);
  const active = useActiveSection(ids);

  return React.createElement(
    "div",
    {
      className:
        "fixed bottom-4 left-1/2 z-50 -translate-x-1/2 " +
        "w-[calc(100%-2rem)] max-w-[480px]",
    },
    React.createElement(
        "div",
        {
            className:
            "flex items-center justify-center gap-1 px-3 py-2 rounded-2xl " +
            "bg-[color:var(--card)] border border-[color:var(--border)] " +
            "shadow-lg backdrop-blur",
        },
        navLinks.map((n) =>
            React.createElement(NavItem, {
            key: n.id,
            label: n.label,
            icon: n.icon,
            active: active === n.id,
            onClick: () => scrollToSection(n.id),
            })
        )
    )

  );
}

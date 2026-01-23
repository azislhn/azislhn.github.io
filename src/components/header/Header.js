// src/components/header/Header.js
const React = window.React;

import Container from "../layout/Container.js";
import ThemeToggle from "../nav/ThemeToggle.js";

export default function Header({ onThemeChange }) {
  return React.createElement(
    "header",
    {
      className:
        "sticky top-0 z-40 bg-[color:var(--bg)]/80 backdrop-blur " +
        "border-b border-[color:var(--border)]",
    },
    React.createElement(
      Container,
      { className: "py-3 flex items-center justify-between gap-3" },
      React.createElement(
        "div",
        { className: "font-semibold tracking-tight" },
        "azislhn"
      ),
      React.createElement(ThemeToggle, { onThemeChange })
    )
  );
}

// src/components/nav/ThemeToggle.js
const React = window.React;

import Button from "../ui/Button.js";
import { getTheme, toggleTheme } from "../../app/theme.js";

export default function ThemeToggle({ onThemeChange }) {
  const [theme, setTheme] = React.useState(getTheme());

  function onToggle() {
    const next = toggleTheme();
    setTheme(next);
    onThemeChange?.(next);
  }

  const icon =
    theme === "dark"
      ? "mdi:weather-night"
      : "mdi:weather-sunny";

  const label =
    theme === "dark" ? "Dark" : "Light";

  return React.createElement(
    Button,
    {
      variant: "ghost",
      onClick: onToggle,
      title: `Theme: ${label}`,
      "aria-label": `Toggle theme (${label})`,
      className: "gap-1",
    },

    // ICON (CDN available)
    React.createElement("span", {
      "data-icon": icon,
      className: "iconify text-base",
      "aria-hidden": "true",
    }),

    // FALLBACK LABEL (CDN fail)
    React.createElement(
      "span",
      { className: "text-xs iconify:hidden" },
      label
    )
  );
}

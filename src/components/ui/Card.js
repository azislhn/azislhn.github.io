// src/components/ui/Card.js
const React = window.React;

export default function Card({ children, className = "" }) {
  return React.createElement(
    "div",
    {
      className:
        "rounded-2xl border bg-[color:var(--card)] shadow-sm " +
        "border-[color:var(--border)] " +
        (className.includes("p-") ? "" : "p-5 ") +
        className,
    },
    children
  );
}

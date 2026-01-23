// src/components/ui/Button.js
const React = window.React;

export default function Button({
  as = "button",
  href,
  onClick,
  children,
  variant = "solid", // "solid" | "ghost"
  className = "",
  target,
  rel,
  type = "button",
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-4 py-2 text-sm font-medium transition " +
    "focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] focus:ring-offset-2 focus:ring-offset-[color:var(--bg)]";

  const styles =
    variant === "ghost"
      ? "bg-transparent hover:bg-black/5 dark:hover:bg-white/10"
      : "bg-[color:var(--accent)] text-white hover:opacity-90";

  const cls = `${base} ${styles} ${className}`;

  if (as === "a") {
    return React.createElement(
      "a",
      { href, onClick, className: cls, target, rel: rel || (target === "_blank" ? "noreferrer" : undefined) },
      children
    );
  }

  return React.createElement("button", { type, onClick, className: cls }, children);
}

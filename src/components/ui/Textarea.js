// src/components/ui/Textarea.js
const React = window.React;

export default function Textarea({ className = "", ...props }) {
  return React.createElement("textarea", {
    ...props,
    className:
      "w-full rounded-xl border border-black/10 dark:border-white/10 " +
      "bg-[color:var(--card)] px-3 py-2 text-sm " +
      "focus:outline-none focus:ring-2 focus:ring-[color:var(--accent)] " +
      className,
  });
}

// src/components/nav/NavItem.js
const React = window.React;

export default function NavItem({ active, label, icon, onClick }) {
  const base =
    "flex flex-col items-center justify-center " +
    "w-14 h-11 rounded-xl transition select-none " +
    "hover:bg-black/5 dark:hover:bg-white/10";

  const on =
    "bg-[color:var(--accent)]/15 text-[color:var(--accent)] font-semibold";

  return React.createElement(
    "button",
    {
      type: "button",
      onClick,
      title: label,
      "aria-label": label,
      className: base + (active ? " " + on : ""),
    },

    // ICON (jika CDN berhasil)
    React.createElement("span", {
      "data-icon": icon,
      className:
        "iconify text-lg leading-none " +
        "supports-[not(display:grid)]:hidden",
      "aria-hidden": "true",
    }),

    // FALLBACK LABEL (jika icon tidak muncul)
    React.createElement(
      "span",
      {
        className:
          "text-[11px] leading-none " +
          "iconify:hidden",
      },
      label
    )
  );
}

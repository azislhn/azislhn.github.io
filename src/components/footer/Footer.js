// src/components/footer/Footer.js
const React = window.React;
import Container from "../layout/Container.js";

export default function Footer() {
  const year = new Date().getFullYear();
  return React.createElement(
    "footer",
    { className: "pt-10 pb-24 border-t border-black/10 dark:border-white/10" },
    React.createElement(
      Container,
      null,
      React.createElement(
        "div",
        { className: "text-sm opacity-70 flex flex-wrap items-center justify-between gap-2" },
        React.createElement("span", null, "© ", year, " Aziz Solihin"),
        React.createElement(
          "span",
          null,
          "Built with React CDN + Tailwind CDN"
        )
      )
    )
  );
}

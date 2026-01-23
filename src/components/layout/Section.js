// src/components/layout/Section.js
const React = window.React;
import Container from "./Container.js";

export default function Section({ id, title, subtitle, children }) {
  return React.createElement(
    "section",
    { id, className: "scroll-mt-24 py-16 sm:py-20" },
    React.createElement(
      Container,
      null,
      React.createElement(
        "div",
        { className: "mb-8" },
        title &&
          React.createElement("h2", { className: "text-2xl sm:text-3xl font-semibold" }, title),
        subtitle &&
          React.createElement(
            "p",
            { className: "mt-2 text-sm sm:text-base opacity-80 max-w-2xl" },
            subtitle
          )
      ),
      children
    )
  );
}

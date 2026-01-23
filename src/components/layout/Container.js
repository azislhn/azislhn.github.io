// src/components/layout/Container.js
const React = window.React;

export default function Container({ children, className = "" }) {
  return React.createElement(
    "div",
    { className: "mx-auto w-full max-w-2xl px-4 sm:px-6 " + className },
    children
  );
}

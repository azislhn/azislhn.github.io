// src/components/sections/Skills.js
const React = window.React;
import Section from "../layout/Section.js";
import Card from "../ui/Card.js";
import skills from "../../data/skills.js";

function SkillList({ items }) {
  const React = window.React;
  return React.createElement(
    "ul",
    { className: "space-y-1 text-sm opacity-90" },
    items.map((it) => React.createElement("li", { key: it }, "• " + it))
  );
}

export default function Skills() {
  return React.createElement(
    Section,
    { id: "skills", title: "My Abilities", subtitle: "Tools I rely on to turn ideas into practical solutions." },
    React.createElement(
      "div",
      { className: "grid gap-4 sm:grid-cols-2" },
      skills.map((s) =>
        React.createElement(
          Card,
          { key: s.title },
          React.createElement("h3", { className: "font-semibold" }, s.title),
          React.createElement(
            "div",
            {
              className:
                "mt-3 grid gap-4 " +
                (s.itemsRight && s.itemsRight.length > 0
                  ? "grid-cols-2"
                  : "grid-cols-1"),
            },

            // LEFT / MAIN LIST
            React.createElement(SkillList, { items: s.itemsLeft }),

            // RIGHT LIST (OPTIONAL)
            s.itemsRight && s.itemsRight.length > 0
              ? React.createElement(SkillList, { items: s.itemsRight })
              : null
          )
        )
      )
    )
  );
}

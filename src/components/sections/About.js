// src/components/sections/About.js
const React = window.React;
import Section from "../layout/Section.js";
import Card from "../ui/Card.js";

export default function About() {
  return React.createElement(
    Section,
    {
      id: "about",
      title: "About Me",
      subtitle:
        "Concise, clear, and human (because life is already complicated enough).",
    },
    React.createElement(
      Card,
      null,
      React.createElement(
        "p",
        { className: "leading-relaxed opacity-90" },
        "I am a Computer Science student. I don't have much experience of jobs, but I could be a hardworker with my personal projects or other researches."
      )
    )
  );
}

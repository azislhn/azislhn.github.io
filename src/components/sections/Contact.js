// src/components/sections/Contact.js
const React = window.React;

import Section from "../layout/Section.js";
import Card from "../ui/Card.js";
import Button from "../ui/Button.js";

function SocialItem({ icon, label, username, href, note, isButtonOnly }) {
  return React.createElement(
    Card,
    null,
    React.createElement(
      "div",
      { className: "flex items-center gap-3" },

      // ICON
      React.createElement("span", {
        "data-icon": icon,
        className: "iconify text-xl shrink-0",
        "aria-hidden": "true",
      }),

      // TEXT
      React.createElement(
        "div",
        { className: "flex-1" },
        React.createElement("h3", { className: "font-semibold" }, label),
        React.createElement(
          "p",
          { className: "text-sm opacity-80" },
          note
        )
      )
    ),

    React.createElement(
      "div",
      { className: "mt-4" },

      // BUTTON / LINK LOGIC
      isButtonOnly
        ? React.createElement(
            Button,
            { type: "button" },
            username
          )
        : React.createElement(
            Button,
            {
              as: "a",
              href,
              target: "_blank",
              rel: "noreferrer",
            },
            username
          )
    )
  );
}

export default function Contact() {
  return React.createElement(
    Section,
    {
      id: "contact",
      title: "Social Media",
      subtitle:
        "Simple ways to connect, share, and collaborate.",
    },
    React.createElement(
      "div",
      { className: "grid gap-4 sm:grid-cols-2" },

    React.createElement(SocialItem, {
    icon: "mdi:email-outline",
    label: "Email",
    username: "azizslhn1105@gmail.com",
    note: "For conversations that deserve a bit more context.",
    isButtonOnly: true, // TANPA href
    }),

    React.createElement(SocialItem, {
    icon: "mdi:instagram",
    label: "Instagram",
    username: "instagram.com/azisllhn_",
    href: "https://www.instagram.com/azisllhn_/",
    note: "Casual moments, visuals, and things that catch my attention.",
    }),

    React.createElement(SocialItem, {
    icon: "mdi:github",
    label: "Github",
    username: "github.com/azislhn",
    href: "https://github.com/azislhn",
    note: "Where ideas turn into code and experiments live.",
    }),

    React.createElement(SocialItem, {
    icon: "mdi:linkedin",
    label: "Linkedin",
    username: "linkedin.com/in/azizsolihin",
    href: "https://www.linkedin.com/in/azizsolihin/",
    note: "Professional background, experience, and ongoing growth.",
    })
    )
  );
}

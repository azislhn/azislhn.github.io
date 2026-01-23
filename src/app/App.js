// src/app/App.js
const React = window.React;
const { useEffect, useState } = React;

import Header from "../components/header/Header.js";
import Page from "../components/layout/Page.js";
import Navbar from "../components/nav/Navbar.js";
import Hero from "../components/sections/Hero.js";
import About from "../components/sections/About.js";
import Skills from "../components/sections/Skills.js";
import Works from "../components/sections/Works.js";
import Contact from "../components/sections/Contact.js";
import Footer from "../components/footer/Footer.js";
import { getTheme, applyTheme } from "./theme.js";

export default function App() {
  const [theme, setTheme] = useState(getTheme());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return React.createElement(
    Page,
    null,
    React.createElement(Header, { onThemeChange: setTheme }),
    React.createElement("main", { className: "pb-28" },
      React.createElement(Hero),
      React.createElement(About),
      React.createElement(Skills),
      React.createElement(Works),
      React.createElement(Contact)
    ),
    React.createElement(Footer),
    React.createElement(Navbar)
  );
}

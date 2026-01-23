// src/components/sections/Hero.js
const React = window.React;
import Container from "../layout/Container.js";
import Button from "../ui/Button.js";
import { scrollToSection } from "../../app/routes.js";

export default function Hero() {
  return React.createElement(
    "section",
    { id: "hero", className: "scroll-mt-24 min-h-[calc(100vh-8rem)] flex items-center pt-16 pb-16" },
    React.createElement(
      Container,
      null,
        React.createElement(
        "div",
        { className: "flex flex-col sm:flex-row sm:items-center gap-6" },

        // LOGO (atas di mobile, kiri di desktop)
        React.createElement(
        "div",
        {
            className:
            "shrink-0 flex justify-center sm:justify-start",
        },
        React.createElement(
            "div",
            {
            className:
                "relative flex items-center justify-center " +
                "w-32 h-32 " +
                "rounded-full overflow-hidden " +
                "border border-[color:var(--border)] " +
                "shadow-md",
            },

            // BACKGROUND IMAGE
            React.createElement("img", {
            src: "/public/assets/bg.jpg",
            alt: "",
            className:
                "absolute inset-0 w-full h-full object-cover",
            "aria-hidden": "true",
            loading: "eager",
            decoding: "async",
            }),

            // OVERLAY (biar kontras konsisten)
            // React.createElement("div", {
            // className:
            //     "absolute inset-0 bg-black/30 dark:bg-black/40",
            // }),

            // LOGO FOREGROUND
            React.createElement("img", {
            src: "/public/assets/logo.png",
            alt: "azislhn logo",
            className:
                "relative z-10 w-20 h-20 object-contain",
            loading: "eager",
            decoding: "async",
            })
        )
        ),


        // TEXT
        React.createElement(
            "div",
            { className: "flex-1" },
            React.createElement("p", { className: "text-sm opacity-80" }, "Greetings, I am"),
            React.createElement(
            "h1",
            { className: "mt-2 text-4xl sm:text-5xl font-bold tracking-tight leading-tight" },
            "Aziz Solihin"
            ),
            React.createElement(
            "p",
            { className: "mt-3 text-base sm:text-lg opacity-90" },
            "UI/UX Designer | Front-end Web Developer"
            ),
            React.createElement(
            "div",
            { className: "mt-6 flex flex-wrap gap-3" },
            React.createElement(Button, { onClick: () => scrollToSection("contact") }, "Social"),
            React.createElement(Button, { variant: "ghost", onClick: () => scrollToSection("works") }, "See Works")
            ),
        )
        )

    )
  );
}

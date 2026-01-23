// src/components/sections/Works.js
const React = window.React;
const { useState } = React;

import Section from "../layout/Section.js";
import Card from "../ui/Card.js";
import Button from "../ui/Button.js";
import Modal from "../ui/Modal.js";
import works from "../../data/works.js";

export default function Works() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(null);

  function openPreview(work) {
    setActive(work);
    setIsOpen(true);
  }

  function closePreview() {
    setIsOpen(false);
    // optional: reset setelah animasi (kita ga pakai animasi, jadi langsung aja)
    setActive(null);
  }

  return React.createElement(
    React.Fragment,
    null,
    React.createElement(
      Section,
      {
        id: "works",
        title: "Portfolios",
        subtitle:
          "Projects that show how ideas become usable results.",
      },
      React.createElement(
        "div",
        { className: "grid gap-4 sm:grid-cols-2" },
        works.map((w) =>
          React.createElement(
            Card,
            { key: w.title, className: "overflow-hidden p-0" },

            // THUMBNAIL
            React.createElement(
              "div",
              { className: "w-full aspect-[16/9] bg-black/5 dark:bg-white/10" },
              w.thumb
                ? React.createElement("img", {
                    src: w.thumb,
                    alt: `${w.title} thumbnail`,
                    className: "w-full h-full object-cover",
                    loading: "lazy",
                    decoding: "async",
                  })
                : null
            ),

            // CONTENT
            React.createElement(
              "div",
              { className: "p-5" },
              React.createElement(
                "div",
                { className: "flex items-start justify-between gap-3" },
                React.createElement(
                  "div",
                  null,
                  React.createElement("h3", { className: "font-semibold" }, w.title),
                  React.createElement("p", { className: "mt-1 text-xs opacity-70" }, w.kind)
                ),
                w.thumb
                ? React.createElement(
                    Button,
                    {
                        onClick: () => openPreview(w),
                        className: "shrink-0", // CSS SAMA seperti Demo sebelumnya
                    },
                    "Preview"
                    )
                : React.createElement(
                    "span",
                    { className: "text-xs opacity-60 shrink-0" },
                    "No preview"
                    )

              ),
            )
          )
        )
      )
    ),

    // MODAL PREVIEW
    React.createElement(
      Modal,
      {
        open: isOpen,
        title: active ? active.title : "Preview",
        onClose: closePreview,
      },
      active?.thumb
        ? React.createElement(
            "div",
            { className: "w-full space-y-4" },

            // IMAGE
            React.createElement("img", {
                src: active.thumb,
                alt: `${active.title} preview`,
                className:
                "w-full h-auto rounded-xl border border-[color:var(--border)] bg-black/5 dark:bg-white/10",
                loading: "eager",
                decoding: "async",
            }),

            // META
            React.createElement(
                "div",
                { className: "flex items-center justify-between gap-3" },
                React.createElement(
                "p",
                { className: "text-sm opacity-80" },
                active.kind
                ),

                // DEMO BUTTON (ASLI)
                active.href
                ? React.createElement(
                    Button,
                    {
                        as: "a",
                        href: active.href,
                        target: "_blank",
                        rel: "noreferrer",
                    },
                    active.cta || "Demo"
                    )
                : null
            )
            )
        : React.createElement(
            "p",
            { className: "text-sm opacity-80" },
            "No preview available."
          )
    )
  );
}

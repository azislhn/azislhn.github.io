// src/components/ui/Modal.js
const React = window.React;
const { useEffect } = React;

export default function Modal({ open, title, children, onClose }) {
  useEffect(() => {
    if (!open) return;

    function onKeyDown(e) {
      if (e.key === "Escape") onClose?.();
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return React.createElement(
    "div",
    {
      className:
        "fixed inset-0 z-[60] flex items-center justify-center p-4",
      role: "dialog",
      "aria-modal": "true",
      "aria-label": title || "Preview",
      onMouseDown: (e) => {
        // klik backdrop untuk close (klik di dalam panel tidak menutup)
        if (e.target === e.currentTarget) onClose?.();
      },
    },

    // Backdrop
    React.createElement("div", {
      className: "absolute inset-0 bg-black/55",
    }),

    // Panel
    React.createElement(
      "div",
      {
        className:
        "relative w-full max-w-2xl max-h-[85vh] rounded-2xl overflow-hidden " +
        "bg-[color:var(--card)] border border-[color:var(--border)] shadow-xl",
      },
      // Header
      React.createElement(
        "div",
        {
          className:
            "flex items-center justify-between gap-3 px-4 py-3 border-b border-[color:var(--border)]",
        },
        React.createElement(
          "div",
          { className: "text-sm font-semibold truncate" },
          title || "Preview"
        ),
        React.createElement(
          "button",
          {
            type: "button",
            className:
              "rounded-xl px-3 py-2 text-sm hover:bg-black/5 dark:hover:bg-white/10",
            onClick: onClose,
            "aria-label": "Close",
            title: "Close",
          },
          "Close"
        )
      ),

      // Body
      React.createElement(
        "div",
        { className: "p-4 overflow-auto" },
        children
        )
    )
  );
}

import { useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const modalStack = [];
const previousInertState = new Map();
const TOAST_ANNOUNCEMENT_EVENT = "sman:toast-announcement";

function syncModalLayers() {
  const top = modalStack[modalStack.length - 1];
  if (!top) {
    for (const [element, inert] of previousInertState) {
      element.inert = inert;
    }
    previousInertState.clear();
    return;
  }

  for (const element of document.body.children) {
    if (!previousInertState.has(element)) {
      previousInertState.set(element, element.inert);
    }
    element.inert = element !== top.container;
  }
}

function getFocusable(dialog) {
  return Array.from(
    dialog.querySelectorAll(
      'a[href], area[href], button:not(:disabled), input:not(:disabled):not([type="hidden"]), select:not(:disabled), textarea:not(:disabled), iframe, object, embed, audio[controls], video[controls], summary, [contenteditable="true"], [tabindex]:not([tabindex^="-"])'
    )
  ).filter((element) => {
    return (
      element.tabIndex >= 0 &&
      !element.matches(":disabled, [aria-disabled='true']") &&
      isVisible(element)
    );
  });
}

function isVisible(element) {
  if (
    !element?.isConnected ||
    element.closest("[inert], [hidden], [aria-hidden='true'], [aria-disabled='true']") ||
    element.getClientRects().length === 0
  ) {
    return false;
  }

  for (let ancestor = element; ancestor; ancestor = ancestor.parentElement) {
    const style = window.getComputedStyle(ancestor);
    if (
      style.display === "none" ||
      style.visibility === "hidden" ||
      style.visibility === "collapse" ||
      style.contentVisibility === "hidden" ||
      Number(style.opacity) === 0
    ) {
      return false;
    }
  }
  return true;
}

function isValidAutofocus(element, dialog) {
  return (
    dialog.contains(element) &&
    isVisible(element) &&
    !element.matches(":disabled, [aria-disabled='true']")
  );
}

function focusElement(element) {
  if (!element?.isConnected || element.closest("[inert]") || element.disabled) {
    return false;
  }
  element.focus({ preventScroll: true });
  return document.activeElement === element;
}

function focusFallback(fallbackFocus) {
  const explicit =
    typeof fallbackFocus === "function"
      ? fallbackFocus()
      : fallbackFocus?.current || fallbackFocus;
  const candidates = explicit
    ? [explicit]
    : [
        ...document.querySelectorAll("[data-modal-focus-fallback]"),
        ...document.querySelectorAll("main h1"),
        ...document.querySelectorAll("h1"),
        document.getElementById("root"),
      ];
  const target = candidates.find(
    (element) =>
      element?.isConnected &&
      !element.closest("[inert]") &&
      window.getComputedStyle(element).visibility !== "hidden" &&
      element.getClientRects().length > 0
  );
  if (!target) return;

  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  focusElement(target);
}

export default function Modal({
  title,
  onClose,
  children,
  footer,
  role = "dialog",
  describedBy,
  size = "max-w-lg",
  locked = false,
  closeOnEscape = true,
  closeOnBackdrop = true,
  fallbackFocus,
}) {
  const titleId = useId();
  const [announcement, setAnnouncement] = useState(null);
  const containerRef = useRef(null);
  const dialogRef = useRef(null);
  const announcementSequence = useRef(0);
  const settingsRef = useRef({ onClose, locked, closeOnEscape, closeOnBackdrop, fallbackFocus });

  useLayoutEffect(() => {
    settingsRef.current = { onClose, locked, closeOnEscape, closeOnBackdrop, fallbackFocus };
  });

  useLayoutEffect(() => {
    const container = containerRef.current;
    const dialog = dialogRef.current;
    const opener = document.activeElement;
    modalStack[modalStack.length - 1]?.clearAnnouncement();
    const entry = { container, clearAnnouncement: () => setAnnouncement(null) };
    modalStack.push(entry);
    syncModalLayers();

    const autofocus = Array.from(dialog.querySelectorAll("[data-autofocus]")).find(
      (element) => isValidAutofocus(element, dialog)
    );
    const focusedAutofocus = autofocus && focusElement(autofocus);
    if (!focusedAutofocus) {
      const focusable = getFocusable(dialog);
      const focusedNormally = focusable.some((element) => focusElement(element));
      if (!focusedNormally) focusElement(dialog);
    }

    const handleToastAnnouncement = (event) => {
      if (modalStack[modalStack.length - 1] !== entry) return;
      const { message, type } = event.detail || {};
      if (typeof message !== "string" || !message.trim()) return;
      setAnnouncement({
        id: ++announcementSequence.current,
        message,
        type,
      });
    };

    const handleKeyDown = (event) => {
      if (modalStack[modalStack.length - 1] !== entry) return;

      const settings = settingsRef.current;
      if (event.key === "Escape" && settings.closeOnEscape && !settings.locked) {
        event.preventDefault();
        settings.onClose?.();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = getFocusable(dialog);
      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeIndex = focusable.indexOf(document.activeElement);
      if (activeIndex === -1) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && activeIndex === 0) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && activeIndex === focusable.length - 1) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener(TOAST_ANNOUNCEMENT_EVENT, handleToastAnnouncement);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener(TOAST_ANNOUNCEMENT_EVENT, handleToastAnnouncement);
      const index = modalStack.indexOf(entry);
      if (index !== -1) modalStack.splice(index, 1);
      syncModalLayers();

      if (!focusElement(opener)) focusFallback(settingsRef.current.fallbackFocus);
    };
  }, []);

  return createPortal(
    <div
      ref={containerRef}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        const settings = settingsRef.current;
        if (
          event.target === event.currentTarget &&
          modalStack[modalStack.length - 1]?.container === containerRef.current &&
          settings.closeOnBackdrop &&
          !settings.locked
        ) {
          settings.onClose?.();
        }
      }}
    >
      <div
        ref={dialogRef}
        role={role}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={describedBy || undefined}
        aria-busy={locked || undefined}
        tabIndex={-1}
        className={`max-h-[90vh] w-full ${size} overflow-y-auto rounded-xl bg-white p-6 shadow-xl`}
      >
        <h2 id={titleId} className="text-lg font-bold text-navy">{title}</h2>
        <div className="mt-4">{children}</div>
        {footer && <div className="mt-6 flex justify-end gap-3">{footer}</div>}
        {announcement && (
          <div
            key={announcement.id}
            className="sr-only"
            role={announcement.type === "error" || announcement.type === "warning" ? "alert" : "status"}
            aria-atomic="true"
          >
            {announcement.message}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

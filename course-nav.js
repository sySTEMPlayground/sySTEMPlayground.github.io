document.querySelectorAll(".course-nav").forEach((nav) => {
  const toggle = nav.querySelector(".course-nav-toggle");
  const menu = nav.querySelector(".course-nav-menu");
  let pinned = false;

  function setOpen(open) {
    menu.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
  }

  nav.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") setOpen(true);
  });
  nav.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse" && !pinned && !menu.contains(document.activeElement)) {
      setOpen(false);
    }
  });
  toggle.addEventListener("click", () => {
    pinned = !pinned;
    setOpen(pinned);
  });
  nav.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      pinned = false;
      setOpen(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target)) {
      pinned = false;
      setOpen(false);
    }
  });
  nav.addEventListener("focusout", (event) => {
    if (!nav.contains(event.relatedTarget)) {
      pinned = false;
      setOpen(false);
    }
  });
});

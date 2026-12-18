document.addEventListener("DOMContentLoaded", () => {
  const drawer = document.querySelector(".toc-drawer");
  if (!drawer) return;

  const desktopQuery = window.matchMedia("(hover: hover) and (min-width: 769px)");

  const syncDrawerState = () => {
    drawer.open = desktopQuery.matches;
  };

  syncDrawerState();
  desktopQuery.addEventListener("change", syncDrawerState);

  // Auto-collapse on mobile after jumping to a section
  drawer.querySelectorAll("a.fragment").forEach((link) => {
    link.addEventListener("click", () => {
      if (!desktopQuery.matches) {
        drawer.open = false;
      }
    });
  });
});
const menuToggle = document.querySelector(".cohere-nav-toggle");
const portfolioNav = document.querySelector("#cohere-side-nav");

if (menuToggle && portfolioNav) {
  const compact = window.matchMedia("(max-width: 720px)");
  const sidebar = menuToggle.closest(".cohere-sidebar");
  let isOpen = false;

  function renderMenu() {
    menuToggle.hidden = !compact.matches;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    portfolioNav.hidden = compact.matches && !isOpen;
  }

  function setMenu(open) {
    isOpen = open;
    renderMenu();
  }

  menuToggle.addEventListener("click", () => setMenu(!isOpen));

  portfolioNav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (compact.matches && link) {
      setMenu(false);
      menuToggle.focus({ preventScroll: true });
    }
  });

  sidebar.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && compact.matches && isOpen) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  compact.addEventListener("change", renderMenu);
  renderMenu();
}

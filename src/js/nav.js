/**
 * Mobile navigation toggle
 *
 * On small screens, folds the main menu behind a Menu button.
 * The menu is only hidden once this script runs, so visitors
 * without JavaScript always see the full menu.
 */

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.getElementById("primary-nav");

if (navToggle && navMenu) {
  // Tell the CSS that the toggle is working. CSS hides the menu
  // on small screens only when this class is present.
  document.documentElement.classList.add("has-nav-toggle");

  /**
   * Open or close the menu.
   * aria-expanded is the single source of truth: screen readers
   * announce it, and the CSS uses it to show or hide the list.
   */
  function setMenuOpen(isOpen) {
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  function isMenuOpen() {
    return navToggle.getAttribute("aria-expanded") === "true";
  }

  // Button click (or Enter/Space, which buttons handle automatically)
  navToggle.addEventListener("click", () => {
    setMenuOpen(!isMenuOpen());
  });

  // Escape closes the menu and returns focus to the button,
  // so keyboard users don't lose their place
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isMenuOpen()) {
      setMenuOpen(false);
      navToggle.focus();
    }
  });
}
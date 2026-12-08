
// ===================================
// THERANEX TASK 2 - JAVASCRIPT
// ===================================


// 1. ACCESSIBLE MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-navigation");

if (menuButton && navigation) {

  menuButton.addEventListener("click", () => {

    const isExpanded =
      menuButton.getAttribute("aria-expanded") === "true";

    menuButton.setAttribute(
      "aria-expanded",
      String(!isExpanded)
    );

    navigation.classList.toggle("is-open", !isExpanded);

  });

  navigation.addEventListener("click", (event) => {

    if (event.target.closest("a")) {

      menuButton.setAttribute("aria-expanded", "false");

      navigation.classList.remove("is-open");

    }

  });

}


// 2. AUTOMATIC COPYRIGHT YEAR

document.querySelectorAll("[data-year]").forEach((element) => {

  element.textContent = new Date().getFullYear();

});


// 3. DARK / LIGHT MODE

const themeButton = document.querySelector("#theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
}

function updateThemeButton() {

  if (!themeButton) return;

  const isDark =
    document.documentElement.getAttribute("data-theme") === "dark";

  themeButton.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";

  themeButton.setAttribute("aria-pressed", String(isDark));

}

updateThemeButton();

if (themeButton) {

  themeButton.addEventListener("click", () => {

    const isDark =
      document.documentElement.getAttribute("data-theme") === "dark";

    if (isDark) {

      document.documentElement.removeAttribute("data-theme");

      localStorage.setItem("portfolio-theme", "light");

    } else {

      document.documentElement.setAttribute("data-theme", "dark");

      localStorage.setItem("portfolio-theme", "dark");

    }

    updateThemeButton();

  });

}


// 4. CONTACT FORM VALIDATION

const contactForm = document.querySelector("#contact-form");

const formStatus = document.querySelector("#form-status");

if (contactForm && formStatus) {

  contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!contactForm.checkValidity()) {

      contactForm.reportValidity();

      return;

    }

    formStatus.textContent =
      "Thank you! The form is working in demo mode. Connect a backend to receive messages.";

    contactForm.reset();

  });

}

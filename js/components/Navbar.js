import { getUser, logout } from "../fn/auth.js";
import { escapeHtml } from "../fn/format.js";
import { t, toggleLanguage } from "../i18n/i18n.js";
import { toggleTheme } from "../fn/theme.js";

export function renderNavbar() {
  return `
    <header class="app-sticky app-shadow">
      <nav class="navbar" role="navigation" aria-label="main navigation">
        <div class="container">
          <div class="navbar-brand">
            <a class="navbar-item has-text-weight-bold is-uppercase app-logo" href="#/overview">
              <figure class="image"><img src="./img/icon.png" alt="logo" /></figure>
              <p><span class="is-hidden-mobile">${t("nav.brandSpan")}</span> ${t("nav.brand")}</p>
            </a>
            <a class="navbar-burger" role="button" aria-expanded="false" data-target="topNavbar">
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
              <span aria-hidden="true"></span>
            </a>
          </div>

          <div class="navbar-menu has-text-weight-semibold has-text-centered" id="topNavbar">
            <div class="navbar-start app-top-navbar-right">
              <a class="navbar-item" href="#/overview">
                <span class="icon has-text-warning"><i class="fas fa-map-location-dot"></i></span>
                <span>${t("nav.overview")}</span>
              </a>
              <a class="navbar-item" href="#/search">
                <span class="icon has-text-primary"><i class="fas fa-search"></i></span>
                <span>${t("nav.search")}</span>
              </a>
              <a class="navbar-item" href="#/compare">
                <span class="icon has-text-link"><i class="fas fa-scale-balanced"></i></span>
                <span>${t("nav.compare")}</span>
              </a>
              <a class="navbar-item" href="#/gallery">
                <span class="icon has-text-info"><i class="fas fa-images"></i></span>
                <span>${t("nav.gallery")}</span>
              </a>
              <a class="navbar-item" href="#/contact">
                <span class="icon has-text-danger"><i class="fas fa-address-card"></i></span>
                <span>${t("nav.contact")}</span>
              </a>
            </div>

            <div class="navbar-end">
              ${
                getUser()
                  ? `<span class="navbar-item app-user">
                      <i class="fas fa-user-circle"></i>
                      <span>${escapeHtml(getUser())}</span>
                    </span>
                    <a class="navbar-item" href="#" id="logoutBtn" aria-label="Logout">
                      <i class="fas fa-right-from-bracket"></i>
                    </a>`
                  : ""
              }
              <a class="navbar-item" href="#" id="themeToggle" aria-label="Toggle theme">
                <i class="fas fa-moon"></i>
              </a>
              <a class="navbar-item" href="#" id="langToggle">${t("nav.language")}</a>
            </div>
          </div>
        </div>
      </nav>
    </header>
  `;
}

export function initNavbar() {
  const burger = document.querySelector(".navbar-burger");
  const languageToggle = document.getElementById("langToggle");
  const themeToggle = document.getElementById("themeToggle");

  if (!burger) return;

  const menu = document.getElementById(burger.dataset.target);
  const navLinks = menu?.querySelectorAll(".navbar-item[href^='#/']");

  function openMenu() {
    burger.classList.add("is-active");
    menu?.classList.add("is-active");
    burger.setAttribute("aria-expanded", "true");
  }

  function closeMenu() {
    burger.classList.remove("is-active");
    menu?.classList.remove("is-active");
    burger.setAttribute("aria-expanded", "false");
  }

  burger.addEventListener("click", () => {
    burger.classList.contains("is-active") ? closeMenu() : openMenu();
  });

  navLinks?.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 1023) closeMenu();
    });
  });

  languageToggle?.addEventListener("click", (event) => {
    event.preventDefault();
    closeMenu();
    toggleLanguage();
    window.location.reload();
  });

  themeToggle?.addEventListener("click", (event) => {
    event.preventDefault();
    toggleTheme();
  });

  document.getElementById("logoutBtn")?.addEventListener("click", (event) => {
    event.preventDefault();
    logout();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1023) closeMenu();
  });
}

export function mountNavbar(root) {
  if (!root) return;
  root.innerHTML = renderNavbar();
  initNavbar();
}
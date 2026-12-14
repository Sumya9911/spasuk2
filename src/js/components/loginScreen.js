import { setUser } from "../fn/auth.js";
import { escapeHtml, floatLabel } from "../fn/format.js";
import { t } from "../i18n/i18n.js";

// Санамсаргүй одны box-shadow жагсаалт
function makeStars(count, spread = 2000) {
  const list = [];
  for (let i = 0; i < count; i++) {
    list.push(`${Math.floor(Math.random() * spread)}px ${Math.floor(Math.random() * spread)}px #fff`);
  }
  return list.join(",");
}

export function renderLogin(onDone) {
  const root = document.createElement("div");
  root.id = "login";
  root.className = "login-screen";
  root.innerHTML = `
    <div class="stars stars-s"></div>
    <div class="stars stars-m"></div>
    <div class="stars stars-l"></div>

    <form class="login-card" id="loginForm" autocomplete="off">
      <h1 class="login-title">${escapeHtml(t("login.title"))}</h1>
      <p class="login-sub">${escapeHtml(t("login.subtitle"))}</p>

      <div class="form-control">
        <input type="text" id="loginName" required maxlength="30" />
        <label>${floatLabel(t("login.name"))}</label>
      </div>

      <button class="button is-primary is-fullwidth" type="submit">${escapeHtml(t("login.enter"))}</button>
    </form>
  `;

  document.body.appendChild(root);
  document.body.classList.add("is-login");

  root.querySelector(".stars-s").style.boxShadow = makeStars(500);
  root.querySelector(".stars-m").style.boxShadow = makeStars(200);
  root.querySelector(".stars-l").style.boxShadow = makeStars(80);

  const input = root.querySelector("#loginName");
  input.focus();

  root.querySelector("#loginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = input.value.trim();
    if (!name) return;

    setUser(name);
    root.classList.add("is-leaving");
    setTimeout(() => {
      root.remove();
      document.body.classList.remove("is-login");
      onDone();
    }, 400);
  });
}
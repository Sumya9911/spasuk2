import { t, getCurrentLanguage } from "../i18n/i18n.js";

export function renderFooter() {
  const lang = getCurrentLanguage();

  const partnersTitle = lang === "mn" ? "Холбоо барих" : "Contact us";
  const projectTitle = lang === "mn" ? "Төслийн тухай" : "About the project";
  const projectText =
    lang === "mn"
      ? "Монгол Улсын түүх, соёл, байгалийн дурсгалт газрын мэдээллийн сан (SPA төсөл)."
      : "Mongolian heritage sites database (SPA project).";

  const developerLabel = lang === "mn" ? "Хөгжүүлэгч" : "Developer";
  const emailLabel = lang === "mn" ? "И-мэйл" : "Email";
  const phoneLabel = lang === "mn" ? "Утас" : "Phone";

  return `
    <footer class="app-footer">
      <div class="container">
        <div class="columns">
          <div class="column is-half">
            <h3 class="app-footer-title">${projectTitle}</h3>
            <p>${projectText}</p>
          </div>

          <div class="column is-half">
            <h3 class="app-footer-title">${partnersTitle}</h3>
            <ul class="app-footer-list">
              <li>
                <span class="icon"><i class="fas fa-user"></i></span>
                ${developerLabel}: Sumyabazar
              </li>
              <li>
                <span class="icon"><i class="fas fa-envelope"></i></span>
                ${emailLabel}:
                <a href="mailto:swe2461064@muls.edu.mn">swe2461064@muls.edu.mn</a>
              </li>
              <li>
                <span class="icon"><i class="fas fa-phone"></i></span>
                ${phoneLabel}:
                <a href="tel:+97655129266">55129266</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  `;
}

export function mountFooter(root) {
  if (!root) return;
  root.innerHTML = renderFooter();
}
import { renderPageLayout } from "../layouts/pageLayout.js";
import { t } from "../i18n/i18n.js";

export function renderContactPage() {
  document.getElementById("app").innerHTML = renderPageLayout({
    id: "contact",
    title: t("contact.title"),
    content: `
      <p>${t("contact.text")}</p>
      <ul>
        <li>${t("contact.email")}: example@mail.com</li>
        <li>${t("contact.address")}: Ulaanbaatar, Mongolia</li>
      </ul>`,
  });
}
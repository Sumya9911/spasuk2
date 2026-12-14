
import { renderSidebarPageLayout } from "../layouts/sidebarPageLayout.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { renderMap, bindMapEvents } from "../components/map.js";
import { renderOverviewText } from "../components/overviewText.js";
import { renderInfoModal, bindModalEvents } from "../components/infoModal.js";
import { renderWeatherCard, bindWeatherCard } from "../components/weatherCard.js";
import { bindSidebar } from "../fn/sidebarEvents.js";
import { getSites } from "../services/siteService.js";
import { loadTxt } from "../services/txtService.js";
import { escapeHtml } from "../fn/format.js";
import { getCurrentLanguage, getLocalizedValue, t } from "../i18n/i18n.js";

function renderOverviewSidebar(sites) {
  const categories = [...new Map(
    sites.map((s) => [
      s.category.en,
      getLocalizedValue(s.category),
    ])
  )];

  return `
    <p class="menu-label app-menu-label">
      ${t("sidebar.category")}:
    </p>

    <div class="field">
      <div class="select is-fullwidth">
        <select id="ovCat">
          <option value="">${t("sidebar.all")}</option>
          ${categories.map(([v, l]) =>
            `<option value="${escapeHtml(v)}">${escapeHtml(l)}</option>`
          ).join("")}
        </select>
      </div>
    </div>

    <label class="checkbox mb-4">
      <input type="checkbox" id="ovUnesco" />
      ${t("sidebar.unescoOnly")}
    </label>

    <p class="menu-label app-menu-label">
      ${t("sidebar.all")}:
    </p>

    <p class="tag is-light is-medium" id="ovCount">
      ${sites.length}
    </p>
  `;
}

export async function renderOverviewPage() {
  const app = document.getElementById("app");

  app.innerHTML = renderPageLayout({
    content: renderNotification(t("notification.loadingData")),
  });

  try {
    const allSites = await getSites();
    await loadTxt();

    const lang = getCurrentLanguage() || "en";

    app.innerHTML =
      renderSidebarPageLayout({
        sidebarContent: renderOverviewSidebar(allSites),
        pageId: "overview",
        pageTitle: t("overview.title"),
        mainContent: `
          <div class="columns">
            <div class="column is-8">
              ${renderMap()}
            </div>

            <div class="column is-4 content">
              ${renderOverviewText(lang)}

              ${renderWeatherCard()}
            </div>
          </div>
        `,
      }) + renderInfoModal();

    bindSidebar();
    bindModalEvents();
    bindWeatherCard();

    // Шүүлтүүрээр шүүгдсэн газруудыг газрын зурагт дамжуулна.
    let currentSites = allSites;

    const applyFilter = () => {
      const cat = document.getElementById("ovCat").value;
      const unesco = document.getElementById("ovUnesco").checked;

      currentSites = allSites.filter(
        (s) =>
          (!cat || s.category.en === cat) &&
          (!unesco || s.unesco)
      );

      document.getElementById("ovCount").textContent =
        currentSites.length;
    };

    // map.js-д дамжуулах массивын лавлагааг хадгална.
    const liveSites = [...allSites];

    const syncLive = () => {
      liveSites.length = 0;
      liveSites.push(...currentSites);
    };

    ["ovCat", "ovUnesco"].forEach((id) =>
      document.getElementById(id).addEventListener("change", () => {
        applyFilter();
        syncLive();
      })
    );

    await bindMapEvents(liveSites, lang);

  } catch (error) {
    app.innerHTML = renderPageLayout({
      content: renderNotification(
        t("notification.failedToLoadData"),
        "danger"
      ),
    });

    console.error(error);
  }
}

function animateCount(el, to) {
  const from = Number(el.textContent) || 0;
  const start = performance.now();

  const step = (now) => {
    const p = Math.min((now - start) / 400, 1);

    el.textContent = Math.round(
      from + (to - from) * p
    );

    if (p < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

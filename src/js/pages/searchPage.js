import { getSites } from "../services/siteService.js";
import { renderSidebarPageLayout } from "../layouts/sidebarPageLayout.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { bindSidebar } from "../fn/sidebarEvents.js";
import { renderSiteFilters } from "../components/siteFilters.js";
import { initSites, bindSiteEvents, renderAll, applyPendingFromOverview } from "../fn/siteSearchEvents.js";
import { t } from "../i18n/i18n.js";

export async function renderSearchPage() {
  const app = document.getElementById("app");
  app.innerHTML = renderPageLayout({ content: renderNotification(t("notification.loadingData")) });

  try {
    const sites = await getSites();
    initSites(sites);

    app.innerHTML = renderSidebarPageLayout({
      sidebarContent: renderSiteFilters(sites),
      pageId: "search",
      pageTitle: t("search.title"),
      mainContent: `<div id="resultTbl">${renderAll(sites)}</div>`,
    });

    bindSidebar();
    bindSiteEvents();
    applyPendingFromOverview();
  } catch (error) {
    app.innerHTML = renderPageLayout({ content: renderNotification(t("notification.failedToLoadData"), "danger") });
    console.error(error);
  }
}
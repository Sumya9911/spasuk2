import { getSites } from "../services/siteService.js";
import { renderGridPageLayout } from "../layouts/gridPageLayout.js";
import { renderPageLayout } from "../layouts/pageLayout.js";
import { renderNotification } from "../layouts/notificationLayout.js";
import { renderSiteCard } from "../components/siteCard.js";
import { renderSiteDetailModal, bindSiteDetailEvents } from "../components/siteDetailModal.js";
import { t } from "../i18n/i18n.js";

export async function renderGalleryPage() {
  const app = document.getElementById("app");
  app.innerHTML = renderPageLayout({ content: renderNotification(t("notification.loadingData")) });

  try {
    const sites = await getSites();

    app.innerHTML =
      renderGridPageLayout({
        pageId: "gallery",
        pageTitle: t("gallery.title"),
        items: sites,
        renderItem: renderSiteCard,
        emptyContent: renderNotification(t("notification.noMatchFound"), "warning"),
      }) + renderSiteDetailModal();

    bindSiteDetailEvents(sites);
  } catch (error) {
    app.innerHTML = renderPageLayout({ content: renderNotification(t("notification.failedToLoadData"), "danger") });
    console.error(error);
  }
}
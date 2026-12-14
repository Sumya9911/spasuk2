import { renderOverviewPage } from "./pages/overviewPage.js";
import { renderSearchPage } from "./pages/searchPage.js";
import { renderComparePage } from "./pages/comparePage.js";
import { renderGalleryPage } from "./pages/galleryPage.js";
import { renderContactPage } from "./pages/contactPage.js";
import { renderNotFoundPage } from "./pages/notFoundPage.js";

export const routes = {
  "#/overview": renderOverviewPage,
  "#/search": renderSearchPage,
  "#/compare": renderComparePage,
  "#/gallery": renderGalleryPage,
  "#/contact": renderContactPage,
  "#/404": renderNotFoundPage,
};
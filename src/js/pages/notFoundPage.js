import { renderPageLayout } from "../layouts/pageLayout.js";

export function renderNotFoundPage() {
  document.getElementById("app").innerHTML = renderPageLayout({
    id: "notFound",
    title: "404",
    content: `<p>Page not found.</p>`,
  });
}
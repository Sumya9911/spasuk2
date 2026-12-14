import { applyTheme } from "./fn/theme.js";
import { getUser } from "./fn/auth.js";
import { bindTitleEffect } from "./fn/titleEffect.js";
import { mountNavbar } from "./components/Navbar.js";
import { mountFooter } from "./components/footer.js";
import { renderLogin } from "./components/loginScreen.js";
import { initRouter } from "./router.js";
import { routes } from "./routes.js";

function startApp() {
  mountNavbar(document.getElementById("navbar"));
  mountFooter(document.getElementById("footer"));
  initRouter(routes);
  bindTitleEffect();
}

applyTheme();

if (getUser()) {
  startApp();
} else {
  renderLogin(startApp);
}
import { getLocalizedValue } from "../i18n/i18n.js";
import { renderSiteTable } from "../components/siteTable.js";

let allSites = [];
let codeFilter = [];

export function initSites(data) {
  allSites = data;
}

const val = (id) => document.getElementById(id)?.value || "";

function filtered() {
  const keyword = val("searchTxt").trim().toLowerCase();
  const category = val("catSel");
  const province = val("provSel");
  const unescoOnly = document.getElementById("unescoChk")?.checked;

  return allSites.filter((s) => {
    if (codeFilter.length && !codeFilter.includes(s.site_code)) return false;
    if (keyword && !getLocalizedValue(s.site_name).toLowerCase().includes(keyword)) return false;
    if (category && s.category.en !== category) return false;
    if (province && s.province.en !== province) return false;
    if (unescoOnly && !s.unesco) return false;
    return true;
  });
}

export function renderResults() {
  const box = document.getElementById("resultTbl");
  if (box) box.innerHTML = renderSiteTable(filtered());
}

export function renderAll(data) {
  return renderSiteTable(data);
}

export function bindSiteEvents() {
  document.getElementById("searchBtn")?.addEventListener("click", () => {
    codeFilter = [];
    renderResults();
  });

  document.getElementById("searchTxt")?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      codeFilter = [];
      renderResults();
    }
  });

  ["catSel", "provSel", "unescoChk"].forEach((id) =>
    document.getElementById(id)?.addEventListener("change", () => {
      codeFilter = [];
      renderResults();
    }),
  );

  document.getElementById("resetBtn")?.addEventListener("click", () => {
    codeFilter = [];
    document.getElementById("searchTxt").value = "";
    document.getElementById("catSel").value = "";
    document.getElementById("provSel").value = "";
    document.getElementById("unescoChk").checked = false;
    renderResults();
  });
}

// Overview-ийн modal-оос сонгосон газруудыг шүүнэ.
export function applyPendingFromOverview() {
  const raw = sessionStorage.getItem("pendingSelectedFoods");
  if (!raw) return;
  sessionStorage.removeItem("pendingSelectedFoods");

  try {
    codeFilter = JSON.parse(raw).map((x) => x.food_code);
    renderResults();
  } catch (error) {
    console.error(error);
  }
}
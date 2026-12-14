import { getUbWeather, weatherIcon } from "../services/weatherService.js";
import { t } from "../i18n/i18n.js";

const formatNum = (val, suffix = "") =>
  Number.isFinite(val) ? `${Math.round(val)}${suffix}` : "N/A";

export function renderWeatherCard() {
  return `
    <div class="wx">
      <div class="wx-main">
        <span id="wxIconWrap"><i class="fas fa-cloud-sun wx-icon"></i></span>
        <div>
          <div class="wx-temp" id="wxTemp">...</div>
          <div class="wx-city">${t("weather.city")}</div>
        </div>
      </div>

      <div class="wx-drop">
        <div class="wx-grid">
          <div>
            <i class="fas fa-droplet"></i>
            <span>
              ${t("weather.humidity")}<br>
              <b id="wxHum">-</b>
            </span>
          </div>

          <div>
            <i class="fas fa-wind"></i>
            <span>
              ${t("weather.wind")}<br>
              <b id="wxWind">-</b>
            </span>
          </div>

          <div>
            <i class="fas fa-temperature-half"></i>
            <span>
              ${t("weather.feels")}<br>
              <b id="wxFeel">-</b>
            </span>
          </div>

          <div>
            <i class="fas fa-gauge"></i>
            <span>
              ${t("weather.pressure")}<br>
              <b id="wxPres">-</b>
            </span>
          </div>
        </div>

        <div class="wx-badge">
          ${t("weather.live")}
        </div>
      </div>
    </div>
  `;
}

export async function bindWeatherCard() {
  const set = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  const resetUnavailable = () => {
    ["wxTemp", "wxHum", "wxWind", "wxFeel", "wxPres"].forEach((id) => {
      set(id, "N/A");
    });
  };

  try {
    const w = await getUbWeather();

    set("wxTemp", formatNum(w?.temperature_2m, " °C"));
    set("wxHum", formatNum(w?.relative_humidity_2m, "%"));
    set("wxWind", formatNum(w?.wind_speed_10m, " km/h"));
    set("wxFeel", formatNum(w?.apparent_temperature, " °C"));
    set("wxPres", formatNum(w?.surface_pressure, " hPa"));

    const holder = document.getElementById("wxIconWrap");
    if (holder) {
      holder.innerHTML = `<i class="fas ${weatherIcon(w.weather_code)} wx-icon"></i>`;
    }
  } catch (error) {
    resetUnavailable();
    console.error("Weather loading error:", error);
  }
}
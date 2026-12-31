import getUTMParams from "./utmTracking";

export const visitId = crypto.randomUUID();

let visitStarted = false;

export function logVisit() {
  if (visitStarted) return;

  const scriptURL = import.meta.env.VITE_VISIT_LOGGER_URL;

  if (!scriptURL) {
    console.warn("Visit Logger URL is missing");
    return;
  }

  visitStarted = true;

  const utmData = getUTMParams();

  const visitData = {
    visit_id: visitId,
    event_type: "visit",
    page: window.location.origin + window.location.pathname,
    referrer: document.referrer.split("?")[0].split("#")[0],
    user_agent: navigator.userAgent,
    screen_size: `${window.screen.width}x${window.screen.height}`,
    ...utmData
  };

  fetch(scriptURL, {
    method: "POST",
    mode: "no-cors",
    body: new URLSearchParams(visitData)
  }).catch(() => {
    visitStarted = false;
    console.warn("Visit logging request failed");
  });
}
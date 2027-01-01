import getUTMParams from "./utmTracking";

export const visitId = crypto.randomUUID();

let visitStarted = false;

const visitData = {
  visit_id: visitId,
  page: window.location.origin + window.location.pathname,
  referrer: document.referrer.split("?")[0].split("#")[0],
  user_agent: navigator.userAgent,
  screen_size: `${window.screen.width}x${window.screen.height}`,
  ...getUTMParams()
};

function sendEvent(eventType) {
  const scriptURL = import.meta.env.VITE_VISIT_LOGGER_URL;

  if (!scriptURL) {
    console.warn("Visit Logger URL is missing");
    return;
  }

  const eventData = {
    ...visitData,
    event_type: eventType
  };

  fetch(scriptURL, {
    method: "POST",
    mode: "no-cors",
    body: new URLSearchParams(eventData)
  }).catch(() => {
    console.warn("Event logging request failed");
  });
}

// Log Website Visit
export function logVisit() {
  if (visitStarted) return;

  visitStarted = true;
  sendEvent("visit");
}

// Log Form Submission
export function logFormSubmission() {
  sendEvent("form_submission");
}
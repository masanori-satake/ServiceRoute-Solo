/**
 * ServiceRoute-Solo: popup.js
 * Visualizes service status and handles manual re-check.
 */

document.addEventListener("DOMContentLoaded", async () => {
  await renderServices();

  document.getElementById("open-settings").addEventListener("click", () => {
    chrome.runtime.openOptionsPage();
  });

  const recheckBtn = document.getElementById("recheck-btn");
  const recheckIcon = document.getElementById("recheck-icon");

  recheckBtn.addEventListener("click", async () => {
    if (recheckBtn.disabled) return;

    recheckBtn.disabled = true;
    recheckIcon.classList.add("spinning");

    chrome.runtime.sendMessage({ type: "RECHECK_NOW" }, async (response) => {
      await renderServices();
      recheckBtn.disabled = false;
      recheckIcon.classList.remove("spinning");
    });
  });

  // Listen for storage changes to update UI automatically
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area === "local" && changes.services) {
      renderServices();
    }
  });
});

async function renderServices() {
  const { services = [] } = await chrome.storage.local.get("services");
  const container = document.getElementById("service-container");

  if (services.length === 0) {
    container.innerHTML = `<div class="empty-state">${escapeHtml(
      chrome.i18n.getMessage("emptyServicesLine1"),
    )}<br>${escapeHtml(chrome.i18n.getMessage("emptyServicesLine2"))}<br><button id="empty-open-settings" class="empty-settings-btn">${escapeHtml(
      chrome.i18n.getMessage("openSettings"),
    )}</button></div>`;
    document
      .getElementById("empty-open-settings")
      .addEventListener("click", () => {
        chrome.runtime.openOptionsPage();
      });
    return;
  }

  container.innerHTML = "";
  const list = document.createElement("ul");
  list.className = "service-list";

  services.forEach((service) => {
    const li = document.createElement("li");
    li.className = "service-item";
    li.title = chrome.i18n.getMessage("openServiceTitle", [
      service.name,
      service.url,
    ]);
    li.tabIndex = 0;
    li.setAttribute("role", "button");

    const duration = service.failureSince
      ? calculateDuration(service.failureSince)
      : "";
    const lastCheckTime = service.lastCheck
      ? new Date(service.lastCheck).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      : "--:--:--";

    const statusInfo = getStatusSymbol(service.status);

    li.innerHTML = `
      <div class="status-icon-container">
        <span class="material-symbols-outlined ${statusInfo.className}" style="font-size: 20px;">${statusInfo.symbol}</span>
      </div>
      <div class="service-info">
        <span class="service-name">${escapeHtml(service.name)}</span>
        <span class="service-status-msg">
          ${escapeHtml(getServiceMessage(service))}
          ${duration ? `<span class="failure-duration">${escapeHtml(chrome.i18n.getMessage("failureSince", [duration]))}</span>` : ""}
        </span>
      </div>
      <div class="last-check-container">
        <span class="last-check-time">${lastCheckTime}</span>
      </div>
    `;

    const openService = () => {
      chrome.tabs.create({ url: service.url });
    };

    li.addEventListener("click", openService);
    li.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openService();
      }
    });

    list.appendChild(li);
  });
  container.appendChild(list);
}

/**
 * Maps emoji status to M3 Symbol and color class
 */
function getStatusSymbol(statusEmoji) {
  switch (statusEmoji) {
    case "🟢":
      return { symbol: "check_circle", className: "status-ok" };
    case "🟡":
      return { symbol: "login", className: "status-warning" };
    case "⚠️":
      return { symbol: "warning", className: "status-warning" };
    case "❌":
      return { symbol: "error", className: "status-error" };
    case "🚫":
      return { symbol: "no_accounts", className: "status-auth" };
    case "🐢":
      return { symbol: "speed", className: "status-slow" };
    case "🔄":
      return { symbol: "sync_alt", className: "status-redirect" };
    case "💤":
      return { symbol: "bedtime", className: "status-sleep" };
    default:
      return { symbol: "help", className: "" };
  }
}

function calculateDuration(timestamp) {
  const diffMs = Date.now() - timestamp;
  const diffMins = Math.floor(diffMs / (1000 * 60));

  if (diffMins < 1) return chrome.i18n.getMessage("durationSeconds");
  if (diffMins < 60)
    return chrome.i18n.getMessage("durationMinutes", [String(diffMins)]);

  const diffHours = Math.floor(diffMins / 60);
  return chrome.i18n.getMessage("durationHours", [String(diffHours)]);
}

/**
 * Resolves the localized status message. Services stored by older
 * versions only have a Japanese `message`; it is shown as-is until the
 * next check rewrites it with a messageKey.
 */
function getServiceMessage(service) {
  if (service.messageKey) {
    const localized = chrome.i18n.getMessage(
      service.messageKey,
      service.messageParams || [],
    );
    if (localized) return localized;
  }
  return service.message || "";
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str || "";
  return div.innerHTML;
}

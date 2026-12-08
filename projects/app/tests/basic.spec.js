const { test, expect } = require("@playwright/test");
const path = require("path");
const fs = require("fs");

test.describe("Background Script Initialization", () => {
  test("should verify extension files", async () => {
    const manifestPath = path.join(__dirname, "../manifest.json");
    const backgroundPath = path.join(__dirname, "../background.js");

    expect(fs.existsSync(manifestPath)).toBe(true);
    expect(fs.existsSync(backgroundPath)).toBe(true);

    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    expect(manifest.name).toBe("__MSG_appName__");
    expect(manifest.short_name).toBe("__MSG_short_name__");
    expect(manifest.default_locale).toBe("en");
  });

  test("should verify locale message files", async () => {
    const enLocalePath = path.join(__dirname, "../_locales/en/messages.json");
    const jaLocalePath = path.join(__dirname, "../_locales/ja/messages.json");

    expect(fs.existsSync(enLocalePath)).toBe(true);
    expect(fs.existsSync(jaLocalePath)).toBe(true);

    const enMessages = JSON.parse(fs.readFileSync(enLocalePath, "utf8"));
    const jaMessages = JSON.parse(fs.readFileSync(jaLocalePath, "utf8"));

    expect(enMessages.short_name.message).toBe("ServiceRoute");
    expect(jaMessages.short_name.message).toBe("ServiceRoute");
    expect(enMessages.appName.message).toContain("ServiceRoute-Solo");
    expect(jaMessages.appName.message).toContain("ServiceRoute-Solo");
  });

  test("en/ja locale keys and placeholders should match", async () => {
    const enMessages = JSON.parse(
      fs.readFileSync(
        path.join(__dirname, "../_locales/en/messages.json"),
        "utf8",
      ),
    );
    const jaMessages = JSON.parse(
      fs.readFileSync(
        path.join(__dirname, "../_locales/ja/messages.json"),
        "utf8",
      ),
    );

    expect(Object.keys(enMessages).sort()).toEqual(
      Object.keys(jaMessages).sort(),
    );
    for (const key of Object.keys(enMessages)) {
      expect(enMessages[key].message, key).toBeTruthy();
      expect(jaMessages[key].message, key).toBeTruthy();
      expect(
        Object.keys(enMessages[key].placeholders || {}).sort(),
        key,
      ).toEqual(Object.keys(jaMessages[key].placeholders || {}).sort());
    }
  });

  test("every i18n key used in UI code should exist in both locales", async () => {
    const enMessages = JSON.parse(
      fs.readFileSync(
        path.join(__dirname, "../_locales/en/messages.json"),
        "utf8",
      ),
    );
    const jaMessages = JSON.parse(
      fs.readFileSync(
        path.join(__dirname, "../_locales/ja/messages.json"),
        "utf8",
      ),
    );

    const uiFiles = [
      "../background.js",
      "../i18n.js",
      "../popup/popup.html",
      "../popup/popup.js",
      "../options/options.html",
      "../options/options.js",
    ];
    const usedKeys = new Set();
    for (const file of uiFiles) {
      const content = fs.readFileSync(path.join(__dirname, file), "utf8");
      for (const match of content.matchAll(
        /data-i18n(?:-title|-placeholder|-aria-label|-alt)?="([A-Za-z0-9_]+)"/g,
      )) {
        usedKeys.add(match[1]);
      }
      for (const match of content.matchAll(
        /getMessage\(\s*"([A-Za-z0-9_]+)"/g,
      )) {
        usedKeys.add(match[1]);
      }
      // Status messages are stored as keys via setStatusMessage().
      for (const match of content.matchAll(
        /setStatusMessage\(newState, "([A-Za-z0-9_]+)"/g,
      )) {
        usedKeys.add(match[1]);
      }
      // Ternary key selection in the import confirmation message.
      for (const match of content.matchAll(
        /"(importOverwriteMessage|importAppendMessage|statusWaiting)"/g,
      )) {
        usedKeys.add(match[1]);
      }
    }

    expect(usedKeys.size).toBeGreaterThan(50);
    for (const key of usedKeys) {
      expect(enMessages[key], `en:${key}`).toBeTruthy();
      expect(jaMessages[key], `ja:${key}`).toBeTruthy();
    }
  });

  test("Japanese UI text should stay identical to the pre-i18n wording", async () => {
    const jaMessages = JSON.parse(
      fs.readFileSync(
        path.join(__dirname, "../_locales/ja/messages.json"),
        "utf8",
      ),
    );
    // Spot-check representative strings against the former hard-coded UI.
    expect(jaMessages.popupTitle.message).toBe("サービス状況");
    expect(jaMessages.monitoringHoursTitle.message).toBe("監視時間設定");
    expect(jaMessages.statusOperational.message).toBe("正常稼働中");
    expect(jaMessages.addAndApproveButton.message).toBe("追加して権限を承認");
    expect(jaMessages.deleteConfirmPrefix.message).toBe("このサービス「");
    expect(jaMessages.deleteConfirmSuffix.message).toBe(
      "」の監視設定を削除します。この操作は取り消せません。",
    );
  });

  test("versions should match between manifest and package.json", async () => {
    const manifestPath = path.join(__dirname, "../manifest.json");
    const packagePath = path.join(__dirname, "../../../package.json");

    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
    const pkg = JSON.parse(fs.readFileSync(packagePath, "utf8"));

    expect(manifest.version).toBe(pkg.version);
  });

  test("background script should contain fixed listeners", async () => {
    const backgroundPath = path.join(__dirname, "../background.js");
    const content = fs.readFileSync(backgroundPath, "utf8");

    expect(content).toContain("chrome.idle.setDetectionInterval(300)");
    expect(content).toContain(
      "chrome.runtime.onInstalled.addListener(async ()",
    );
    expect(content).toContain("chrome.runtime.onStartup.addListener(async ()");
    expect(content).toContain(
      "chrome.idle.onStateChanged.addListener(async (newState)",
    );
    expect(content).toContain("await dispatchChecks()");
  });
});

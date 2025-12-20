// 正規表現の定義
const BSR_KEY_REGEX = /^[a-zA-Z0-9]{1,10}$/;

// 対象とするURLパターン
const TARGET_URL_PATTERNS = [
  "*://*.twitch.tv/*",
  "*://twitter.com/*",
  "*://x.com/*"
];

// browser.runtime -> chrome.runtime に変更
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "open-beatsaver",
    title: "BeatSaverで開く: \"%s\"",
    contexts: ["selection"],
    documentUrlPatterns: TARGET_URL_PATTERNS
  });
});

// browser.contextMenus -> chrome.contextMenus に変更
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "open-beatsaver") {
    const selection = info.selectionText.trim();

    if (BSR_KEY_REGEX.test(selection)) {
      const url = `https://beatsaver.com/maps/${selection}`;
      // browser.tabs -> chrome.tabs に変更
      chrome.tabs.create({
        url: url,
        active: true
      });
    } else {
      console.log(`無効なキーです: ${selection}`);
    }
  }
});
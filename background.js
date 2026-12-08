chrome.action.onClicked.addListener((tab) => {
  chrome.windows.create({
    tabId: tab.id,
    type: "popup",
    width: 1000,
    height: 800
  });
});
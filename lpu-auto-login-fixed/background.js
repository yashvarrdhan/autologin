let opened = false;

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (opened) return;

    if (tab.url && tab.url.includes("internet.lpu.in")) {
        opened = true;
        chrome.tabs.update(tabId, { active: true });
    }
});

// reset when browser restarts
chrome.runtime.onStartup.addListener(() => {
    opened = false;
});

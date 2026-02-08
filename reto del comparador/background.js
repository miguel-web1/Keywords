chrome.runtime.onConnect.addListener((port) => {

  port.onMessage.addListener((msg) => {
    if (msg.type === "start") {
      openTabForScraping(msg.keyword, msg.site, port);
    }
  });

});

function openTabForScraping(keyword, site, port) {
  const url =
    site === "mercadolibre"
      ? `https://listado.mercadolibre.com.pe/${encodeURIComponent(keyword)}`
      : `https://www.falabella.com.pe/falabella-pe/search?Ntt=${encodeURIComponent(keyword)}`;

  chrome.tabs.create({ url, active: false }, (tab) => {

    chrome.tabs.onUpdated.addListener(function listener(tabId, info) {
      if (tabId === tab.id && info.status === "complete") {
        chrome.tabs.onUpdated.removeListener(listener);

        chrome.scripting.executeScript({
          target: { tabId },
          files: ["content.js"]
        });

        port.postMessage({ status: "Running" });
      }
    });

  });
}

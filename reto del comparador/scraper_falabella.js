let cancelled = false;

chrome.runtime.onMessage.addListener(async msg => {
  if (msg.type === "cancel") cancelled = true;

  if (msg.type === "start" && msg.site === "falabella") {
    cancelled = false;

    const products = [];

    const items = document.querySelectorAll("[data-pod]");

    for (let i = 0; i < items.length; i++) {
      if (cancelled) break;

      const el = items[i];

      products.push({
        site: "falabella",
        keyword: msg.keyword,
        timestamp: Date.now(),
        position: i + 1,
        title: el.querySelector("b")?.innerText || null,
        priceVisible: el.querySelector(".copy10")?.innerText || null,
        priceNumeric: parsePrice(el),
        url: el.querySelector("a")?.href || null,
        brand: null,
        seller: null
      });
    }

    chrome.runtime.sendMessage({
      type: "result",
      products
    });
  }
});

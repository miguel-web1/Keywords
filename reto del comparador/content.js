const port = chrome.runtime.connect();

function scrapeProducts() {
  const items = document.querySelectorAll(
    "li, div[data-testid='product-card']"
  );

  const products = [];

  items.forEach((el, i) => {
    products.push({
      title: el.querySelector("h2, .product-title")?.innerText || null,
      priceText: el.querySelector(".price-tag-fraction, .price")?.innerText || null,
      url: el.querySelector("a")?.href || null,
      position: i + 1,
      timestamp: Date.now()
    });
  });

  port.postMessage({
    status: "Done",
    count: products.length,
    data: products
  });
}

scrapeProducts();

const input = document.getElementById("keywordInput");
const addBtn = document.getElementById("addKeyword");
const list = document.getElementById("keywordList");

/* ===== STORAGE ===== */

function loadKeywords() {
  chrome.storage.local.get({ keywords: [] }, (res) => {
    render(res.keywords);
  });
}

function saveKeywords(keywords) {
  chrome.storage.local.set({ keywords }, loadKeywords);
}

/* ===== UI ===== */

function render(keywords) {
  list.innerHTML = "";

  keywords.forEach((kw) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = kw;

    const ml = document.createElement("button");
    ml.textContent = "ML";
    ml.onclick = () => startScraping(kw, "mercadolibre");

    const fal = document.createElement("button");
    fal.textContent = "FAL";
    fal.onclick = () => startScraping(kw, "falabella");

    const del = document.createElement("button");
    del.textContent = "X";
    del.onclick = () => removeKeyword(kw);

    li.append(span, ml, fal, del);
    list.appendChild(li);
  });
}

function removeKeyword(keyword) {
  chrome.storage.local.get({ keywords: [] }, (res) => {
    saveKeywords(res.keywords.filter(k => k !== keyword));
  });
}

/* ===== SCRAPING START ===== */

function startScraping(keyword, site) {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const port = chrome.tabs.connect(tabs[0].id);

    port.onMessage.addListener((msg) => {
      console.log("MENSAJE:", msg);
    });

    port.postMessage({
      type: "start",
      keyword,
      site
    });
  });
}

/* ===== EVENTS ===== */

addBtn.onclick = () => {
  const value = input.value.trim();
  if (!value) return;

  chrome.storage.local.get({ keywords: [] }, (res) => {
    saveKeywords([...res.keywords, value]);
    input.value = "";
  });
};

loadKeywords();

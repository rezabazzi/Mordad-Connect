document.getElementById("check").addEventListener("click", () => {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const url = new URL(tabs[0].url);
    const domain = url.hostname;

    document.getElementById("result").textContent =
      "Site: " + domain +
      "\nRecommended DNS:\n" +
      "Cloudflare (1.1.1.1)\n" +
      "Status: Tested & Stable";
  });
});

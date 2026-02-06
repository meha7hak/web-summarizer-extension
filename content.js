chrome.runtime.onMessage.addListener((req, sender, sendResponse) => {
    if (req.type === "GET_TEXT") {
      const main =
        document.querySelector("article") ||
        document.querySelector("main") ||
        document.body;
  
      const text = Array.from(main.querySelectorAll("p"))
        .map(p => p.innerText)
        .join(" ");
  
      sendResponse({ text });
    }
  });
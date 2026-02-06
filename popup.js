document.getElementById("summarize").addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
      chrome.tabs.sendMessage(tabs[0].id, { type: "GET_TEXT" }, response => {
        if (!response) {
          document.getElementById("output").innerText = "No response from page.";
          return;
        }
  
        const sentences = response.text.split(".");
        document.getElementById("output").innerText =
          sentences.slice(0, 5).join(".") + ".";
      });
    });
  });
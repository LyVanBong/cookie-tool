const box = document.getElementById("box");
const exportBtn = document.getElementById("exportBtn");
const importBtn = document.getElementById("importBtn");

function getCurrentURL(callback) {
  chrome.tabs.query({ active: true, lastFocusedWindow: true }, tabs => {
    callback(tabs[0].url);
  });
}

// EXPORT
exportBtn.onclick = () => {
  getCurrentURL(url => {
    chrome.runtime.sendMessage({ action: "exportCookies", url }, res => {
      const text = JSON.stringify(res.cookies, null, 2);
      box.value = text;

      navigator.clipboard.writeText(text);
      alert("Đã copy cookie vào clipboard!");
    });
  });
};

// IMPORT
importBtn.onclick = () => {
  getCurrentURL(url => {
    let json;
    try {
      json = JSON.parse(box.value);
    } catch (e) {
      alert("JSON không hợp lệ!");
      return;
    }

    chrome.runtime.sendMessage(
      { action: "importCookies", cookies: json, url },
      res => {
        if (res.ok) alert("Import cookie thành công!");
      }
    );
  });
};

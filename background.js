chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.action === "exportCookies") {
    chrome.cookies.getAll({ url: msg.url }, (cookies) => {
      sendResponse({ cookies });
    });
    return true; // IMPORTANT: allow async response
  }

  if (msg.action === "importCookies") {
    const list = msg.cookies;
    let done = 0;

    list.forEach(c => {
      chrome.cookies.set(
        {
          url: msg.url,
          name: c.name,
          value: c.value,
          path: c.path,
          domain: c.domain,
          secure: c.secure,
          httpOnly: c.httpOnly,
          sameSite: c.sameSite,
          expirationDate: c.expirationDate
        },
        () => {
          done++;
          if (done === list.length) sendResponse({ ok: true });
        }
      );
    });

    return true;
  }
});

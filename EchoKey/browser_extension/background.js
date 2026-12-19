function fetchWithTimeout(url, ms = 4000) {
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), ms);
  return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(t));
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

  if (request.type === 'CHECK_SPELLING') {
    fetchWithTimeout('https://api.dictionaryapi.dev/api/v2/entries/en/' +
      encodeURIComponent(request.word))
      .then(res => sendResponse({ ok: true, status: res.status }))
      .catch(() => sendResponse({ ok: false }));
    return true;
  }

  if (request.type === 'GET_SUGGESTION') {
    fetchWithTimeout('https://api.datamuse.com/words?sp=' +
      encodeURIComponent(request.word) + '&max=1')
      .then(res => res.json())
      .then(data => sendResponse({ ok: true, suggestion: (data && data[0]) ? data[0].word : null }))
      .catch(() => sendResponse({ ok: false }));
    return true;
  }

  if (request.type === 'CHECK_PROPER_NOUN') {
    fetchWithTimeout('https://api.datamuse.com/words?sp=' +
      encodeURIComponent(request.word) + '&md=p&max=1')
      .then(res => res.json())
      .then(data => {
        const entry = data && data[0];
        const is_proper = entry && entry.word === request.word &&
          Array.isArray(entry.tags) && entry.tags.includes('prop');
        sendResponse({ ok: true, is_proper: !!is_proper });
      })
      .catch(() => sendResponse({ ok: false, is_proper: false }));
    return true;
  }
});

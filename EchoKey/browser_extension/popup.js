const speedEl = document.getElementById('speed');
const volEl = document.getElementById('volume');
const speedVal = document.getElementById('speedVal');
const volVal = document.getElementById('volVal');
const statusEl = document.getElementById('status');

chrome.storage.sync.get(['echokey_speed', 'echokey_volume'], (res) => {
  speedEl.value = res.echokey_speed || 1;
  volEl.value = res.echokey_volume !== undefined ? res.echokey_volume : 1;
  speedVal.textContent = speedEl.value;
  volVal.textContent = Math.round(volEl.value * 100) + "%";
});

speedEl.addEventListener('input', () => { speedVal.textContent = speedEl.value; });
volEl.addEventListener('input', () => { volVal.textContent = Math.round(volEl.value * 100) + "%"; });

document.getElementById('save').addEventListener('click', () => {
  chrome.storage.sync.set({
    echokey_speed: parseFloat(speedEl.value),
    echokey_volume: parseFloat(volEl.value)
  }, () => {
    statusEl.textContent = "Saved!";
    setTimeout(() => { statusEl.textContent = ""; }, 1500);
  });
});
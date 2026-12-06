const API_BASE = 'http://localhost:3456';

const dot = document.getElementById('dot');
const statusEl = document.getElementById('serverStatus');
const logEl = document.getElementById('log');
const btnVisible = document.getElementById('btnVisible');
const btnScroll = document.getElementById('btnScroll');
const btnOpen = document.getElementById('btnOpen');
const autoExtractEl = document.getElementById('autoExtract');

function log(msg) {
  logEl.textContent = msg;
}

async function checkServer() {
  try {
    const res = await fetch(`${API_BASE}/api/health`);
    if (res.ok) {
      const data = await res.json();
      dot.className = 'dot ok';
      statusEl.textContent = `Connected (${data.raw_count} raw · ${data.processed_count} parsed)`;
      return true;
    }
  } catch {}
  dot.className = 'dot err';
  statusEl.textContent = 'Local server offline (run npm start)';
  return false;
}

async function runCapture(scrollSteps) {
  btnVisible.disabled = true;
  btnScroll.disabled = true;
  log('Capturing posts & visible photos from active tab...');

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.url?.includes('facebook.com')) {
      log('Please open a Facebook Group tab first.');
      return;
    }

    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['content.js'] });
    const [{ result }] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (opts) => window.__RENT_FINDER_SCRAPE(opts),
      args: [{ scrollSteps, maxPosts: scrollSteps > 0 ? 15 : 8, maxPhotos: 4 }]
    });

    if (result?.error) {
      log(result.error);
      return;
    }

    log(`Captured ${result.count} posts. Uploading to local Rent Finder...`);

    const resp = await fetch(`${API_BASE}/api/ingest`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        posts: result.posts,
        auto_extract: autoExtractEl.checked
      })
    });

    if (!resp.ok) throw new Error(`Server returned ${resp.status}`);
    const saved = await resp.json();
    log(`Done! Added ${saved.added} new (${saved.updated} updated, ${saved.photos_saved} photos cached).\n${saved.extracting ? 'Background Gemini extraction started.' : ''}`);
    await checkServer();
  } catch (err) {
    log(`Error: ${err.message}`);
  } finally {
    btnVisible.disabled = false;
    btnScroll.disabled = false;
  }
}

btnVisible.addEventListener('click', () => runCapture(0));
btnScroll.addEventListener('click', () => runCapture(4));
btnOpen.addEventListener('click', () => chrome.tabs.create({ url: API_BASE }));

checkServer();

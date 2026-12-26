/**
 * Automated visual & functional browser QA over Chrome DevTools Protocol (Node 22+).
 * Serves the IITK export (out/) locally at http://127.0.0.1:4190/~chaitanyav23/
 * and verifies:
 *   - Desktop (1440x900), Tablet (768x1024), Mobile (390x844) layouts
 *   - Zero console errors, page exceptions, or failed HTTP >= 400 requests
 *   - Zero horizontal overflow
 *   - All <img> elements loaded (complete && naturalWidth > 0)
 *   - Interactive keyboard click updates hero terminal readout
 *   - Project filter click updates displayed project cards
 *   - prefers-reduced-motion: reduce renders all sections cleanly without stuck opacity:0
 *   - Captures screenshots into qa-screenshots/ for visual inspection
 */
import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.env.CHROME || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const shotDir = join(root, 'qa-screenshots');
const serverPort = 4190;
const baseUrl = `http://127.0.0.1:${serverPort}/~chaitanyav23`;

await mkdir(shotDir, { recursive: true });

// 1. Start local static server mounted at /~chaitanyav23/
const server = spawn(process.execPath, [join(root, 'scripts', 'serve-static.mjs'), 'iitk'], {
  cwd: root,
  env: { ...process.env, PORT: String(serverPort) },
  stdio: ['ignore', 'pipe', 'pipe'],
});
await new Promise((resolve) => {
  server.stdout.once('data', resolve);
  setTimeout(resolve, 1200);
});

// 2. Start headless Chrome
const cdpPort = 9444 + Math.floor(Math.random() * 400);
const profileDir = await mkdtemp(join(tmpdir(), 'portfolio-qa-'));
const browser = spawn(chrome, [
  '--headless=new',
  `--remote-debugging-port=${cdpPort}`,
  `--user-data-dir=${profileDir}`,
  '--no-first-run',
  '--no-default-browser-check',
  '--disable-gpu',
  '--hide-scrollbars',
]);

async function waitForBrowser() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${cdpPort}/json/version`);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Chrome CDP did not start');
}

const failures = [];
const noteFail = (msg) => {
  console.error(`QA FAIL: ${msg}`);
  failures.push(msg);
};

try {
  await waitForBrowser();
  const target = await (await fetch(`http://127.0.0.1:${cdpPort}/json/new?about:blank`, { method: 'PUT' })).json();
  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener('open', r, { once: true }));

  let id = 0;
  const pending = new Map();
  const consoleErrors = [];
  const exceptions = [];
  const badResponses = [];
  let loadResolve = null;

  ws.addEventListener('message', ({ data }) => {
    const msg = JSON.parse(data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    } else if (msg.method === 'Page.loadEventFired' && loadResolve) {
      loadResolve();
      loadResolve = null;
    } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
      consoleErrors.push(msg.params.args.map((a) => a.value ?? a.description ?? '').join(' '));
    } else if (msg.method === 'Runtime.exceptionThrown') {
      exceptions.push(msg.params.exceptionDetails?.text || 'Runtime exception');
    } else if (msg.method === 'Network.responseReceived') {
      const st = msg.params.response.status;
      if (st >= 400 && msg.params.response.url.startsWith('http://127.0.0.1')) {
        badResponses.push(`${st} ${msg.params.response.url}`);
      }
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      pending.set(++id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });

  const evalJs = async (expression) => {
    const res = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (res.exceptionDetails) throw new Error(res.exceptionDetails.text);
    return res.result?.value;
  };

  const navigate = async (url, waitMs = 1100) => {
    const loaded = new Promise((r) => { loadResolve = r; });
    await send('Page.navigate', { url });
    await Promise.race([loaded, new Promise((r) => setTimeout(r, 8000))]);
    await evalJs('document.fonts.ready.then(() => true)');
    await new Promise((r) => setTimeout(r, waitMs));
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Network.enable');

  const tests = [
    { path: '/', width: 1440, height: 900, mobile: false, shot: 'home-desktop.png', checkInteractions: true },
    { path: '/', width: 768, height: 1024, mobile: false, shot: 'home-tablet.png' },
    { path: '/', width: 390, height: 844, mobile: true, shot: 'home-mobile.png' },
    { path: '/projects/bazaarlens/', width: 1440, height: 900, mobile: false, shot: 'bazaarlens-desktop.png' },
    { path: '/projects/finn/', width: 1440, height: 900, mobile: false, shot: 'finn-desktop.png' },
    { path: '/projects/exl-speech-intelligence/', width: 1440, height: 900, mobile: false, shot: 'exl-speech-desktop.png' },
    { path: '/research/', width: 1440, height: 900, mobile: false, shot: 'research-desktop.png' },
  ];

  for (const t of tests) {
    consoleErrors.length = 0;
    exceptions.length = 0;
    badResponses.length = 0;

    await send('Emulation.setDeviceMetricsOverride', {
      width: t.width,
      height: t.height,
      deviceScaleFactor: 1,
      mobile: t.mobile,
    });
    await navigate(`${baseUrl}${t.path}`, 900);

    const report = await evalJs(`(() => {
      const overflow = document.documentElement.scrollWidth - window.innerWidth;
      const imgs = [...document.querySelectorAll('img')];
      const brokenImgs = imgs.filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src);
      return {
        title: document.title,
        h1: document.querySelector('h1')?.innerText?.replace(/\\s+/g, ' ').trim() || '',
        overflow,
        imgCount: imgs.length,
        brokenImgs,
      };
    })()`);

    console.log(`[${t.width}x${t.height}] ${t.path} -> h1="${report.h1}" overflow=${report.overflow}px imgs=${report.imgCount} broken=${report.brokenImgs.length}`);

    if (report.overflow > 2) noteFail(`${t.path} (${t.width}px): horizontal overflow ${report.overflow}px`);
    if (report.brokenImgs.length > 0) noteFail(`${t.path}: broken images: ${report.brokenImgs.join(', ')}`);
    if (consoleErrors.length > 0) noteFail(`${t.path}: console errors: ${consoleErrors.join(' | ')}`);
    if (exceptions.length > 0) noteFail(`${t.path}: runtime exceptions: ${exceptions.join(' | ')}`);
    if (badResponses.length > 0) noteFail(`${t.path}: HTTP >=400: ${badResponses.join(' | ')}`);

    if (t.checkInteractions) {
      // Test interactive keyboard deck key press (press 'b' without navigating)
      const kbResult = await evalJs(`(() => {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'b', bubbles: true }));
        return new Promise(res => setTimeout(() => {
          const text = document.body.innerText;
          res(text.includes('BazaarLens: 26/26') || text.includes('inspect --bazaarlens'));
        }, 1200));
      })()`);
      console.log(`  Interaction check (keyboard -> terminal): ${kbResult ? 'PASS' : 'FAIL'}`);
      if (!kbResult) noteFail('Keyboard event did not update HeroTerminal readout');

      // Test project filter click
      const filterResult = await evalJs(`(() => {
        const tabs = [...document.querySelectorAll('[role="tab"]')];
        const sciTab = tabs.find(t => t.textContent.trim() === 'Scientific Computing');
        if (!sciTab) return 'missing-tab';
        sciTab.click();
        return new Promise(res => setTimeout(() => {
          const titles = [...document.querySelectorAll('#projects h3')].map(h => h.textContent.trim());
          res(titles.join(','));
        }, 600));
      })()`);
      console.log(`  Interaction check (filter -> Scientific Computing): ${filterResult}`);
      if (!filterResult.includes('TBL_JHTDB')) noteFail(`Filter check failed: ${filterResult}`);

      // Reset to All before screenshot
      await evalJs(`(() => {
        const allTab = [...document.querySelectorAll('[role="tab"]')].find(t => t.textContent.trim() === 'All');
        if (allTab) allTab.click();
      })()`);
      await new Promise((r) => setTimeout(r, 400));
    }

    const shot = await send('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(shotDir, t.shot), Buffer.from(shot.data, 'base64'));
  }

  // Test prefers-reduced-motion: reduce
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'reduce' }],
  });
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });
  await navigate(`${baseUrl}/`, 600);
  const reducedOk = await evalJs(`(() => {
    const h1 = document.querySelector('h1');
    const style = h1 ? getComputedStyle(h1) : null;
    const term = document.body.innerText.includes('arXiv:2607.24958');
    return { h1Opacity: style ? style.opacity : 'none', term };
  })()`);
  console.log(`Reduced-motion check: h1Opacity=${reducedOk.h1Opacity} terminalVisible=${reducedOk.term}`);
  if (reducedOk.h1Opacity === '0' || !reducedOk.term) noteFail('Reduced-motion render issue');

  // Verify interactive pipeline node click on EXL page
  await navigate(`${baseUrl}/projects/exl-speech-intelligence/`, 600);
  const pipeClick = await evalJs(`(() => {
    const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('DeepFilterNet'));
    if (!btn) return false;
    btn.click();
    return new Promise(res => setTimeout(() => {
      res(document.body.innerText.includes('Suppresses heavy background noise'));
    }, 250));
  })()`);
  console.log(`Interactive pipeline check (EXL DeepFilterNet node): ${pipeClick ? 'PASS' : 'FAIL'}`);
  if (!pipeClick) noteFail('Interactive pipeline click did not update inspector');

  ws.close();
} finally {
  browser.kill();
  server.kill();
  await new Promise((r) => setTimeout(r, 300));
  await rm(profileDir, { recursive: true, force: true }).catch(() => {});
}

if (failures.length > 0) {
  console.error(`\nQA FAILED (${failures.length}):\n- ${failures.join('\n- ')}`);
  process.exit(1);
}
console.log('\nBrowser QA PASSED — 0 errors, 0 overflow, all images & interactions verified.');

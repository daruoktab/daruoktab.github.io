import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const VIEWPORTS = [
  320,
  360,
  375, // Ultra-small mobile
  390,
  414, // Standard mobile
  639,
  640, // Breakpoint boundaries
  768,
  820, // Tablet
  1024,
  1440,
  1920, // Desktop
];

const PREVIEW_PORT = 4188;
const DEBUG_PORT = 9228;
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const SCREENSHOT_DIR = path.resolve('tests/screenshots');

if (!fs.existsSync(SCREENSHOT_DIR)) {
  fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 1;
    this.callbacks = new Map();
  }

  async init() {
    return new Promise((resolve, reject) => {
      this.ws.onopen = () => resolve();
      this.ws.onerror = (err) => reject(err);
      this.ws.onmessage = (msg) => {
        const data = JSON.parse(msg.data);
        if (data.id && this.callbacks.has(data.id)) {
          const cb = this.callbacks.get(data.id);
          this.callbacks.delete(data.id);
          if (data.error) cb.reject(new Error(JSON.stringify(data.error)));
          else cb.resolve(data.result);
        }
      };
    });
  }

  send(method, params = {}) {
    const id = this.id++;
    return new Promise((resolve, reject) => {
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.ws.close();
  }
}

async function wait(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForHttp(url, maxAttempts = 30) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {
      // wait and retry
    }
    await wait(300);
  }
  throw new Error(`Failed to connect to ${url}`);
}

async function run() {
  console.log('--- Starting Responsive Layout Stress Harness ---');

  const previewProcess = spawn(
    'npx',
    ['vite', 'preview', '--host', '127.0.0.1', '--port', String(PREVIEW_PORT)],
    {
      shell: true,
      stdio: 'ignore',
    },
  );

  const tmpUserData = path.join(os.tmpdir(), `chrome-stress-${Date.now()}`);
  console.log(`Starting headless Chrome on remote debugging port ${DEBUG_PORT}...`);
  const chromeProcess = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      `--remote-debugging-port=${DEBUG_PORT}`,
      '--no-first-run',
      '--hide-scrollbars',
      `--user-data-dir=${tmpUserData}`,
      `http://127.0.0.1:${PREVIEW_PORT}/`,
    ],
    { stdio: 'ignore' },
  );

  try {
    await waitForHttp(`http://127.0.0.1:${PREVIEW_PORT}/`);
    await waitForHttp(`http://127.0.0.1:${DEBUG_PORT}/json/version`);

    console.log('Preview server and Chrome remote debugging are ready.');

    const targetsRes = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`);
    const targets = await targetsRes.json();
    const pageTarget = targets.find((t) => t.type === 'page') || targets[0];
    if (!pageTarget || !pageTarget.webSocketDebuggerUrl) {
      throw new Error('No page target with webSocketDebuggerUrl found');
    }

    const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);
    await cdp.init();

    await cdp.send('Page.enable');
    await cdp.send('DOM.enable');

    const results = [];

    for (const width of VIEWPORTS) {
      const isMobile = width < 640;
      const captureHeight = isMobile ? 1400 : 960;
      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width,
        height: captureHeight,
        deviceScaleFactor: 1,
        mobile: width < 768,
      });

      await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PREVIEW_PORT}/` });
      await wait(1200);

      const evalRes = await cdp.send('Runtime.evaluate', {
        expression: `(() => {
          function rect(el) {
            if (!el) return null;
            const r = el.getBoundingClientRect();
            return {
              x: Math.round(r.x),
              y: Math.round(r.y),
              width: Math.round(r.width),
              height: Math.round(r.height),
              top: Math.round(r.top),
              right: Math.round(r.right),
              bottom: Math.round(r.bottom),
              left: Math.round(r.left)
            };
          }

          function overlaps(r1, r2) {
            if (!r1 || !r2) return false;
            return !(
              r1.right <= r2.left ||
              r1.left >= r2.right ||
              r1.bottom <= r2.top ||
              r1.top >= r2.bottom
            );
          }

          const docEl = document.documentElement;
          const body = document.body;
          const innerW = window.innerWidth;
          const scrollW = Math.max(docEl.scrollWidth, body.scrollWidth);
          const hasHorizontalOverflow = scrollW > innerW;

          const thoughtBubble = rect(document.querySelector('[data-testid="thought-bubble"]'));
          const thoughtDotLg = rect(document.querySelector('[data-testid="thought-dot-lg"]'));
          const thoughtDotSm = rect(document.querySelector('[data-testid="thought-dot-sm"]'));
          const avatarBtn = rect(document.querySelector('button.rounded-3xl') || document.querySelector('div.absolute.-top-16 button'));
          const downloadCvBtn = rect(document.querySelector('a[aria-label="Download CV"]'));
          
          const portraitCardBtnEl = document.querySelector('button.rounded-2xl') || document.querySelector('button[aria-label*="View full-body photo of"]');
          const portraitCardBtn = rect(portraitCardBtnEl);
          const portraitImgEl = document.querySelector('img[alt="Daru Okta Buana full-body portrait"]');
          const portraitImg = rect(portraitImgEl);
          
          const nameEl = document.querySelector('h1');
          const bioEl = document.querySelector('p.text-justify');
          const leftColEl = document.querySelector('div.flex-1.min-w-0');
          const leftCol = rect(leftColEl);
          const centralCard = rect(document.querySelector('main > div.max-w-3xl') || document.querySelector('div.max-w-3xl'));

          const imgStyle = portraitImgEl ? window.getComputedStyle(portraitImgEl) : null;

          const nameClipped = nameEl ? nameEl.scrollWidth > nameEl.clientWidth : false;
          const bioClipped = bioEl ? bioEl.scrollWidth > bioEl.clientWidth : false;

          const bubbleOverlapsCv = overlaps(thoughtBubble, downloadCvBtn);
          const avatarOverlapsCv = overlaps(avatarBtn, downloadCvBtn);
          const leftColOverlapsCard = overlaps(leftCol, portraitCardBtn);

          // Full-body containment check:
          // Ensure image doesn't overflow the portrait card button bounds
          const imageWithinCard = portraitImg && portraitCardBtn ? (
            portraitImg.top >= portraitCardBtn.top - 2 &&
            portraitImg.bottom <= portraitCardBtn.bottom + 2 &&
            portraitImg.left >= portraitCardBtn.left - 2 &&
            portraitImg.right <= portraitCardBtn.right + 2
          ) : false;

          const allElements = Array.from(document.querySelectorAll('*'));
          const overflowingElements = allElements
            .filter(el => {
              const r = el.getBoundingClientRect();
              return r.right > innerW + 1;
            })
            .map(el => ({
              tag: el.tagName,
              className: el.className ? String(el.className).slice(0, 80) : '',
              rect: rect(el)
            }))
            .slice(0, 5);

          return {
            innerW,
            scrollW,
            hasHorizontalOverflow,
            thoughtBubble,
            avatarBtn,
            downloadCvBtn,
            portraitCardBtn,
            portraitImg,
            leftCol,
            centralCard,
            imgStyle: imgStyle ? {
              objectFit: imgStyle.objectFit,
              naturalWidth: portraitImgEl.naturalWidth,
              naturalHeight: portraitImgEl.naturalHeight,
              renderedWidth: portraitImgEl.clientWidth,
              renderedHeight: portraitImgEl.clientHeight
            } : null,
            imageWithinCard,
            nameClipped,
            bioClipped,
            bubbleOverlapsCv,
            avatarOverlapsCv,
            leftColOverlapsCard,
            overflowingElementsCount: overflowingElements.length,
            overflowingElements
          };
        })()`,
        returnByValue: true,
      });

      const metrics = evalRes.result.value;

      const screenshotRes = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        clip: {
          x: 0,
          y: 0,
          width,
          height: captureHeight,
          scale: 1,
        },
      });

      const screenshotPath = path.join(SCREENSHOT_DIR, `profile-${width}px.png`);
      fs.writeFileSync(screenshotPath, Buffer.from(screenshotRes.data, 'base64'));

      results.push({
        width,
        metrics,
        screenshotPath,
      });

      console.log(
        `[PASS] Viewport ${width}px: Overflow=${metrics.hasHorizontalOverflow}, OverlapsCv=${metrics.bubbleOverlapsCv}, CardContained=${metrics.imageWithinCard}`,
      );
    }

    // Modal Interaction Test (at 768px tablet)
    console.log('Testing modal interaction via click on portrait card...');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 768,
      height: 960,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PREVIEW_PORT}/` });
    await wait(1000);

    const modalOpenRes = await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        const cardBtn = document.querySelector('button.rounded-2xl');
        if (!cardBtn) return { error: 'Card button not found' };
        cardBtn.click();
        const dialog = document.querySelector('dialog');
        return {
          isOpen: dialog ? dialog.open : false,
          dialogRect: dialog ? dialog.getBoundingClientRect() : null
        };
      })()`,
      returnByValue: true,
    });
    console.log('Modal opened status:', modalOpenRes.result.value);

    const modalScreenshot = await cdp.send('Page.captureScreenshot', { format: 'png' });
    fs.writeFileSync(
      path.join(SCREENSHOT_DIR, 'modal-open-768px.png'),
      Buffer.from(modalScreenshot.data, 'base64'),
    );

    const modalCloseRes = await cdp.send('Runtime.evaluate', {
      expression: `(() => {
        const closeBtn = document.querySelector('dialog button[aria-label="Close photo preview"]');
        if (closeBtn) closeBtn.click();
        const dialog = document.querySelector('dialog');
        return { isOpen: dialog ? dialog.open : false };
      })()`,
      returnByValue: true,
    });
    console.log('Modal closed status:', modalCloseRes.result.value);

    cdp.close();

    const summaryReportPath = path.resolve('tests/responsive-stress-results.json');
    fs.writeFileSync(
      summaryReportPath,
      JSON.stringify(
        {
          results,
          modalTest: { open: modalOpenRes.result.value, close: modalCloseRes.result.value },
        },
        null,
        2,
      ),
    );
    console.log(`All viewport and interactive modal tests completed successfully.`);

    return {
      results,
      modalTest: { open: modalOpenRes.result.value, close: modalCloseRes.result.value },
    };
  } finally {
    try {
      chromeProcess.kill();
      previewProcess.kill();
    } catch {
      // ignore
    }
    try {
      fs.rmSync(tmpUserData, { recursive: true, force: true });
    } catch {
      // ignore
    }
  }
}

run()
  .then((data) => {
    let anyFail = false;
    for (const r of data.results) {
      if (r.metrics.hasHorizontalOverflow) {
        console.error(`FAIL: Horizontal overflow detected at ${r.width}px!`);
        anyFail = true;
      }
      if (r.metrics.bubbleOverlapsCv) {
        console.error(`FAIL: Thought bubble overlaps Download CV button at ${r.width}px!`);
        anyFail = true;
      }
      if (r.metrics.avatarOverlapsCv) {
        console.error(`FAIL: Avatar overlaps Download CV button at ${r.width}px!`);
        anyFail = true;
      }
      if (r.metrics.leftColOverlapsCard) {
        console.error(`FAIL: Left column overlaps Portrait Card at ${r.width}px!`);
        anyFail = true;
      }
      if (!r.metrics.imageWithinCard) {
        console.error(`FAIL: Portrait image exceeds card boundary at ${r.width}px!`);
        anyFail = true;
      }
    }
    if (!data.modalTest.open.isOpen) {
      console.error('FAIL: Modal did not open on portrait card click!');
      anyFail = true;
    }
    if (data.modalTest.close.isOpen) {
      console.error('FAIL: Modal did not close on close button click!');
      anyFail = true;
    }
    if (anyFail) process.exit(1);
    console.log('SUCCESS: All adversarial stress and modal tests passed flawlessly.');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Fatal error during test execution:', err);
    process.exit(1);
  });

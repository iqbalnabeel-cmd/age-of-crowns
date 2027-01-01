// Installs the test build on a running Android emulator and drives it against the live game.
// Needs Node 22+ and adb. Reads the page through the WebView debugging port, which only the test
// build opens. Screenshots go to android/out/shots.
import {execFileSync} from 'node:child_process';
import {mkdirSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

const HOME = join(dirname(fileURLToPath(import.meta.url)), '..');
const SHOTS = join(HOME, 'out', 'shots'), PKG = 'com.nabeel.ageofcrowns';
mkdirSync(SHOTS, {recursive: true});
const adbRaw = (...a) => execFileSync('adb', a, {timeout: 60000, maxBuffer: 1 << 28});
const sh = c => adbRaw('shell', c).toString().trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));
let failed = 0, shotNo = 0;
const say = (ok, name, extra = '') => { console.log(`${ok ? 'PASS' : 'FAIL'} ${name} ${extra}`); if (!ok) failed++; };
const shot = n => writeFileSync(join(SHOTS, `${++shotNo}-${n}.png`), adbRaw('exec-out', 'screencap', '-p'));
const inFront = () => sh('dumpsys activity activities | grep ResumedActivity').includes(PKG);

// The waits are long because the emulator can freeze for many seconds after drawing the map.
async function js(expression) {
  const pid = sh(`pidof ${PKG} || true`);
  if (!pid) throw Error('app is not running');
  adbRaw('forward', 'tcp:9222', `localabstract:webview_devtools_remote_${pid}`);
  const page = (await (await fetch('http://127.0.0.1:9222/json', {signal: AbortSignal.timeout(25000)})).json()).find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  try {
    return await new Promise((res, rej) => {
      setTimeout(() => rej(Error('page did not answer')), 25000);
      ws.onerror = () => rej(Error('socket error'));
      ws.onopen = () => ws.send(JSON.stringify({id: 1, method: 'Runtime.evaluate',
        params: {expression, returnByValue: true, awaitPromise: true, userGesture: true}}));
      ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id === 1)
        d.result.exceptionDetails ? rej(Error(JSON.stringify(d.result.exceptionDetails).slice(0, 300))) : res(d.result.result.value); };
    });
  } finally { ws.close(); }
}
async function until(expression, seconds = 40) {
  let last;
  for (const end = Date.now() + seconds * 1000; Date.now() < end; await sleep(700))
    try { last = await js(expression); if (last) return last; } catch (e) { last = e.message; }
  console.log('  last answer:', last);
  return false;
}
const launch = () => sh(`am start -W -n ${PKG}/.MainActivity`);
const stop = () => sh(`am force-stop ${PKG}`);
const back = async () => { sh('input keyevent KEYCODE_BACK'); await sleep(1500); };
// a real finger tap, so the touch path is tested too
async function tap(selector) {
  const p = await js(`(()=>{const e=document.querySelector(${JSON.stringify(selector)});e.scrollIntoView({block:'center'});
    const r=e.getBoundingClientRect();return {x:(r.x+r.width/2)*devicePixelRatio,y:(r.y+r.height/2)*devicePixelRatio}})()`);
  const [, l, t] = webBounds();
  sh(`input tap ${Math.round(p.x + l)} ${Math.round(p.y + t)}`);
  await sleep(1200);
}
// left, top, right, bottom of the game on the glass, from the padding the app gave itself
let bounds = null;
function webBounds() {
  const dump = sh(`dumpsys activity ${PKG}/.MainActivity`);
  const v = /android\.webkit\.WebView\{\S+ \S+ \S+ (-?\d+),(-?\d+)-(-?\d+),(-?\d+)/.exec(dump);
  if (!v) throw Error('no WebView in the view tree');
  return bounds = v.map(Number);
}
const START = `!!document.querySelector('.empcard') && document.getElementById('start').offsetHeight>0`;
const LOBBY = `document.getElementById('lobby').classList.contains('show')`;

async function main() {
  adbRaw('install', '-r', join(HOME, 'out', 'age-of-crowns.apk'));
  launch();
  say(await until(START), 'live game loads', await js('location.href + " | " + document.getElementById("verStamp").textContent + " | " + navigator.userAgent').catch(e => e.message));
  await sleep(1500); shot('start');
  console.log('  screen', sh('wm size'), '| game area', webBounds().slice(1).join(','), '| page', await js('innerWidth+"x"+innerHeight+" @"+devicePixelRatio'));

  await tap('#onlineBtn');
  say(await until(LOBBY, 8), 'a tap opens the online screen'); shot('online');
  await back();
  say(inFront() && !(await js(LOBBY)), 'back closes the online screen and stays in the app');

  await tap('.empcard'); await tap('#startBtn');
  say(await until(`!!(G&&G.player)`, 20), 'a world starts'); await sleep(3000); shot('in-game');
  await js('exportSave()'); await sleep(1500);
  await js(`[...document.querySelectorAll('#modal .btns button')].find(b=>/Copy/.test(b.textContent)).id='copyBtn'`);
  await tap('#copyBtn');
  say(await until(`/copied/i.test(document.body.innerText)`, 5), 'Copy save code works'); shot('save-code');
  await back();
  say(inFront() && await js(`document.getElementById('modal').style.display==='none'`), 'back closes the save code box');

  // v13.5: signing in leaves for the real browser, because Google refuses to run inside an app. The
  // link is put in by hand here, so this also holds while the live game is an older version.
  await js(`document.body.insertAdjacentHTML('beforeend','<a id="outLink" style="position:fixed;left:20px;top:40%;z-index:99999;padding:30px;background:#fff" href="https://nabeel-personal-project.iqbalnabeel-bca.workers.dev/api/auth/back">out</a>')`);
  await tap('#outLink'); await sleep(4000);
  say(!inFront(), 'a sign-in link opens outside the app', sh('dumpsys activity activities | grep ResumedActivity').slice(0, 120)); shot('browser');
  launch();                    // Chrome's first start keeps the emulator busy, so give the page time to answer
  say(await until(`(()=>{const l=document.getElementById('outLink');if(l)l.remove();return !!G&&!!l;})()`) && inFront(), 'and the same game is still there on the way back');

  sh('settings put system accelerometer_rotation 0'); sh('settings put system user_rotation 1'); await sleep(3000);
  say(await until(`innerWidth>innerHeight && !!G`, 8), 'turning the phone keeps the game running', await js('innerWidth+"x"+innerHeight')); shot('sideways');
  sh('settings put system user_rotation 0'); await sleep(2500);

  await js('saveGame&&saveGame()').catch(() => {});
  await back();
  say(!inFront(), 'back with nothing open goes to the home screen');
  launch(); await sleep(1000);
  say(await js('!!G'), 'coming back finds the same game still running');
  await sleep(6000);           // give the phone time to write the save down
  stop(); launch();
  const SAVED = `/Continue saved game/.test(document.getElementById('contBtn').textContent)`;
  say(await until(SAVED), 'the saved game is there after closing the app'); shot('saved');

  sh('cmd connectivity airplane-mode enable'); await sleep(3000);
  stop(); launch();
  say(await until(SAVED), 'opens with no internet from the kept copy'); shot('no-internet');
  sh(`pm clear ${PKG}`); launch(); await sleep(6000);
  sh('uiautomator dump /sdcard/u.xml');
  const ui = sh('cat /sdcard/u.xml');
  say(/Try again/i.test(ui) && /could not load/.test(ui), 'clear message with no internet and no kept copy'); shot('offline');
  sh('cmd connectivity airplane-mode disable'); await sleep(8000);
  const b = /text="Try again"[^>]*bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"/i.exec(ui);
  if (b) sh(`input tap ${(+b[1] + +b[3]) / 2 | 0} ${(+b[2] + +b[4]) / 2 | 0}`);
  say(await until(START), 'Try again loads the game'); shot('back-online');
  const crash = sh(`logcat -d | grep -A8 'FATAL EXCEPTION' || true`);
  say(!crash.includes(PKG), 'no crashes', crash);
}
try { await main(); } catch (e) { say(false, 'the check itself stopped', e.stack); try { shot('stopped'); } catch {} }
process.exit(failed ? 1 : 0);

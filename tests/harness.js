const {JSDOM, VirtualConsole} = require('jsdom');
const fs = require('fs');
const HTML = process.env.KNURL_HTML || require('path').join(__dirname, '..', 'app/src/main/assets/gym_tracker_app.html');

// opts: {now:'2026-12-07T12:00:00', storage:{key:value}, bridge:true}
async function boot(opts = {}){
  const store = new Map(Object.entries(opts.storage || {}));
  const saved = [];
  const vc = new VirtualConsole();
  const errors = [];
  vc.on('jsdomError', e => errors.push(String(e.message || e)));
  const html = fs.readFileSync(HTML, 'utf8');
  const dom = new JSDOM(html, {
    runScripts: 'dangerously', pretendToBeVisual: true, url: 'https://knurl.test/', virtualConsole: vc,
    beforeParse(win){
      const RealDate = win.Date;
      const fixed = opts.now ? new RealDate(opts.now).getTime() : null;
      if(fixed){
        class FakeDate extends RealDate {
          constructor(...a){ if(a.length === 0) super(fixed); else super(...a); }
          static now(){ return fixed; }
        }
        win.Date = FakeDate;
      }
      win.AndroidStorage = {
        get: k => store.has(k) ? store.get(k) : null,
        set: (k, v) => { store.set(k, v); },
        dumpAll: () => JSON.stringify(Object.fromEntries(store))
      };
      if(opts.bridge !== false){
        win.AndroidBridge = {
          saveAutoBackup: (name, text, keep) => { saved.push({name, text, keep}); return 'ok:' + name; },
          saveTextFile: (name, text) => { saved.push({name, text, manual:true}); },
          getAppVersion: () => JSON.stringify({versionName:'test', versionCode:1})
        };
      }
      win.confirm = () => true;
      win.matchMedia = win.matchMedia || (() => ({matches:false, addListener(){}, removeListener(){}, addEventListener(){}, removeEventListener(){}}));
    }
  });
  const w = dom.window;
  await new Promise(r => setTimeout(r, 700));
  return {dom, w, store, saved, errors};
}
module.exports = {boot};

// Run: cd tests && npm i jsdom && node repeat-and-backup.test.js
// Synthetic data only. Covers Repeat (adds from today, removes nothing), the Today button,
// and the automatic backup schedule / opt-out.
const {boot} = require('./harness');
let fails = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if(!c) fails++; };

function plan(){
  const sessions = {};
  const start = new Date(2026, 10, 2); // Mon 2026-11-02
  for(let i = 0; i < 30; i++){
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    if(d.getDay() === 0) continue;
    const iso = `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
    sessions[iso] = {day:['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][d.getDay()], label:'Day ' + i, exercises:[{n:'Squat', sets:3, reps:'5'}]};
  }
  return JSON.stringify({source:'t', clients:['Tester'], days:[], hasStretchTab:false, dateMin:'2026-11-02', dateMax:'2026-12-01', sessions, stretches:[]});
}

(async () => {
  let h = await boot({now:'2026-12-07T12:00:00', storage:{'plan-main': plan()}});
  const ev = c => h.w.eval(c);
  ev('showConfirmDialog = async () => true;');
  const before = JSON.parse(ev('JSON.stringify(CUSTOM_PLAN.main)'));
  await ev('repeatPlanNextMonth()');
  const after = JSON.parse(ev('JSON.stringify(CUSTOM_PLAN.main)'));
  ok(Object.keys(before.sessions).every(d => JSON.stringify(before.sessions[d]) === JSON.stringify(after.sessions[d])), 'Repeat removes and changes no existing session');
  const added = Object.keys(after.sessions).filter(d => !before.sessions[d]).sort();
  ok(added[0] >= '2026-12-07' && added.length > 10, 'Repeat adds workouts starting today: ' + added[0]);
  ok(added[added.length-1] <= '2027-01-06', 'Repeat ends one month after today');
  ok(ev('state.date') === '2026-12-07', 'Repeat does not jump the view');
  ok(after.dateMin === before.dateMin, 'Plan start is kept');
  ok(h.saved.some(s => s.name === 'Knurl_AutoBackup_2026-12-07.json'), 'Repeat takes a backup first');
  ev('PROFILES.main.dateMin="2027-01-01"; PROFILES.main.dateMax="2027-01-31"; state.date="2027-01-01"');
  ev('handleClick({target:{closest:()=>({dataset:{action:"today"}})}})');
  ok(ev('state.date') === '2026-12-07', 'Today button always reaches today');
  h.w.close();

  h = await boot({now:'2026-12-07T12:00:00'});
  const due = (f, last) => h.w.eval(`APP_PREFS.autoBackup={enabled:true,frequency:"${f}",lastAt:"${last}"}; autoBackupDue()`);
  ok(due('daily','2026-12-06T09:00:00') && !due('daily','2026-12-07T01:00:00'), 'daily schedule');
  ok(!due('weekly','2026-12-01T09:00:00') && due('weekly','2026-11-30T09:00:00'), 'weekly schedule');
  ok(!due('monthly','2026-11-08T09:00:00') && due('monthly','2026-11-07T09:00:00'), 'monthly schedule');
  ok(!due('never','') && due('weekly',''), 'never off, first run due');
  h.w.eval('APP_PREFS.autoBackup={enabled:false,frequency:"daily",lastAt:""}');
  ok(await h.w.eval('runAutoBackupIfDue(false,"schedule")') === false && h.saved.length === 0, 'opt-out writes nothing');
  ok(await h.w.eval('runAutoBackupIfDue(true,"manual")') === true && JSON.parse(h.saved[0].text).format === 'GymTrackerRecoveryV1', 'Back up now writes a valid snapshot');
  h.w.close();
  console.log(fails ? fails + ' FAILED' : 'ALL PASSED');
  process.exit(fails ? 1 : 0);
})();

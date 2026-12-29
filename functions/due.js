// Which reminders are due right now for one tester. Kept separate so it can be tested.
// A reminder is due once its local time has passed today, for up to 30 minutes after
// (so a late or skipped run still sends it), and only once per day.
const WINDOW_MIN = 30;

function localParts(now, tz) {
  const f = new Intl.DateTimeFormat("en-US", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const p = Object.fromEntries(f.formatToParts(now).map(x => [x.type, x.value]));
  return { day: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}

function parse12(t) {
  const m = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i.exec(String(t).trim());
  if (!m) return null;
  let h = Number(m[1]) % 12;
  if (m[3].toUpperCase() === "PM") h += 12;
  return h * 60 + Number(m[2]);
}

function dueReminders(data, tz, sent, now) {
  let local;
  try { local = localParts(now, tz || "America/Chicago"); } catch (e) { local = localParts(now, "America/Chicago"); }
  const out = [];
  for (const h of (data && data.habits) || []) {
    if (h.paused || !h.trigger || !h.action) continue;
    for (const r of h.reminders || []) {
      if (r.type !== "time") continue;
      const at = parse12(r.time);
      if (at === null) continue;
      const late = local.minutes - at;
      if (late < 0 || late >= WINDOW_MIN) continue;
      const key = `${h.id}_${at}`.replace(/[^A-Za-z0-9_]/g, "");
      if (sent[key] === local.day) continue;
      out.push({ key, day: local.day, body: `When I ${h.trigger}, I will ${h.action}` });
    }
  }
  return out;
}

module.exports = { dueReminders, parse12, localParts };

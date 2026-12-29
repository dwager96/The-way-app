// The Way: reminder sender. Runs every 5 minutes, finds reminders that are due in each
// tester's own time zone, and sends them through Firebase Cloud Messaging.
// Only "at set times" reminders are sent; "moments in your day" need the mobile app.
const { onSchedule } = require("firebase-functions/v2/scheduler");
const { logger } = require("firebase-functions");
const { initializeApp } = require("firebase-admin/app");
const { getFirestore, FieldValue, FieldPath } = require("firebase-admin/firestore");
const { getMessaging } = require("firebase-admin/messaging");
const { dueReminders } = require("./due");

initializeApp();

exports.sendReminders = onSchedule({ schedule: "every 5 minutes", timeoutSeconds: 120, memory: "256MiB", retryCount: 0 }, async () => {
  const db = getFirestore();
  const now = new Date();
  const pushDocs = await db.collection("push").get();
  let sent = 0;
  for (const p of pushDocs.docs) {
    const push = p.data();
    const tokens = Object.keys(push.tokens || {});
    if (!tokens.length) continue;
    const user = await db.collection("users").doc(p.id).get();
    if (!user.exists) continue;
    let data;
    try { data = JSON.parse(user.get("data")); } catch (e) { continue; }
    const due = dueReminders(data, push.tz, push.sent || {}, now);
    if (!due.length) continue;
    const marks = {};
    const dead = [];
    for (const r of due) {
      for (const token of tokens) {
        try {
          await getMessaging().send({
            token,
            data: { title: "Your practice", body: r.body, url: "./", tag: r.key },
            webpush: { headers: { TTL: "1800", Urgency: "high" } }
          });
          sent++;
        } catch (e) {
          const code = e && e.errorInfo && e.errorInfo.code;
          if (code === "messaging/registration-token-not-registered") dead.push(token);
          else logger.warn("send failed", { code });
        }
      }
      marks[`sent.${r.key}`] = r.day;
    }
    await p.ref.update(marks);
    if (dead.length) {
      const args = [];
      [...new Set(dead)].forEach(t => args.push(new FieldPath("tokens", t), FieldValue.delete()));
      await p.ref.update(...args);
    }
  }
  logger.info("reminders sent", { sent, users: pushDocs.size });
});

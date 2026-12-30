/* The Way: beta shell. Sign-in, cloud save, feedback, legal pages, and admin-only Edit mode.
   Compiled by tools/build.js (JSX → JS, with on-screen text made editable). Components whose
   names start with Admin are never editable themselves. */

const APP_VERSION = "beta-1";
const PII_HINT = "Keep it general. No names or personal details.";
const OWNER_KEY = "the-way-owner";
const FEEDBACK_MAX = 500;

/* The newer copy wins. Each change stamps data.updated, so a phone and a laptop stay in step. */
const newer = (local, remote) => (!remote || (local.updated || "") >= (remote.updated || "") ? local : remote);
const clearLocal = () => { try { localStorage.removeItem(STORE_KEY); localStorage.removeItem(OWNER_KEY); localStorage.removeItem("the-way-push-token"); } catch (e) {} };
const errText = e => (window.UserCloud ? window.UserCloud.friendlyError(e) : (e && e.message) || "Something went wrong.");

/* ─────────── LEGAL PAGES ─────────── */

function Legal({ which, onClose }) {
  const L = LEGAL[which];
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet stack legal" style={{ gap: 10 }} onClick={e => e.stopPropagation()} role="dialog" aria-label={L.title}>
        <div className="grabber" />
        <span className="h2">{L.title}</span>
        <span className="small">{L.version}</span>
        {L.items.map((it, k) => {
          const [kind, a, b, c] = it;
          if (kind === "h") return <span key={k} className="h3" style={{ marginTop: 8 }}>{a}</span>;
          if (kind === "b") return <p key={k} className="legal-p"><b>{a}</b></p>;
          if (kind === "li") return <p key={k} className="legal-p legal-li">{a}</p>;
          if (kind === "row") return (
            <div key={k} className="card-tint stack" style={{ gap: 4, padding: 12 }}>
              <b style={{ fontSize: 14 }}>{a}</b>
              <span className="small">{b}</span>
              <span className="small"><i>{c}</i></span>
            </div>
          );
          return <p key={k} className="legal-p">{a}</p>;
        })}
        <button className="btn btn-primary" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

/* ─────────── SIGN IN / CREATE ACCOUNT ─────────── */

function Auth({ params, back, cloud, openLegal }) {
  const [mode, setMode] = useState(params.mode || "signup");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);
  const signup = mode === "signup", reset = mode === "reset";
  const ready = email.trim() && (reset || pw) && (!signup || agree) && !busy;
  const submit = async e => {
    e.preventDefault();
    if (!ready) return;
    setBusy(true);
    setMsg("");
    try {
      if (reset) { await cloud.resetPassword(email); setSent(true); }
      else if (signup) await cloud.signUp(email, pw);
      else await cloud.signIn(email, pw);
    } catch (err) {
      setMsg(errText(err));
    }
    setBusy(false);
  };
  const swap = m => { setMode(m); setMsg(""); setSent(false); };
  return (
    <div className="screen stack" style={{ gap: 18 }}>
      <TopBar onBack={back} />
      <div className="stack" style={{ gap: 8 }}>
        <span className="eyebrow">{signup ? "Before you start" : reset ? "Reset your password" : "Welcome back"}</span>
        <h2 className="h2">{signup ? "Create an account to save your progress" : reset ? "We'll email you a reset link" : "Sign in"}</h2>
        {signup && <p className="lede">Your answers and habits are saved to your account, so you can pick up on any device.</p>}
      </div>
      <form className="stack" style={{ gap: 14 }} onSubmit={submit}>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" className="input" type="email" autoComplete="email" inputMode="email" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        {!reset && (
          <div className="field">
            <label htmlFor="pw">Password</label>
            <input id="pw" className="input" type="password" autoComplete={signup ? "new-password" : "current-password"} value={pw} onChange={e => setPw(e.target.value)} />
            {signup && <span className="small">At least 6 characters.</span>}
          </div>
        )}
        {signup && (
          <div className="stack" style={{ gap: 8 }}>
            <label className="agree">
              <input type="checkbox" checked={agree} onChange={e => setAgree(e.target.checked)} />
              <span>I’m 18 or older, and I agree to the <button type="button" className="inline-link" onClick={() => openLegal("terms")}>Terms of Use</button> and <button type="button" className="inline-link" onClick={() => openLegal("privacy")}>Privacy Policy</button>.</span>
            </label>
            <p className="small" style={{ margin: 0 }}>This is a test version. Please don’t type names, contact details or other personal information anywhere in the app.</p>
          </div>
        )}
        {msg && <p className="small form-error" role="alert">{msg}</p>}
        {sent && <p className="small" role="status">If there’s an account for that email, a reset link is on its way. Check your inbox, then come back and sign in.</p>}
        <button className="btn btn-primary" type="submit" disabled={!ready}>
          {busy ? "One moment…" : signup ? "Create account" : reset ? "Send reset link" : "Sign in"}
        </button>
      </form>
      <div className="stack" style={{ gap: 4 }}>
        {signup && <button className="btn btn-text" onClick={() => swap("signin")}>I already have an account. Sign in</button>}
        {mode === "signin" && <button className="btn btn-text" onClick={() => swap("signup")}>I'm new. Create an account</button>}
        {mode === "signin" && <button className="btn btn-text" onClick={() => swap("reset")}>Reset my password</button>}
        {reset && <button className="btn btn-text" onClick={() => swap("signin")}>Back to sign in</button>}
      </div>
      {!signup && (
        <p className="small" style={{ textAlign: "center" }}>
          <button type="button" className="inline-link" onClick={() => openLegal("terms")}>Terms of Use</button> · <button type="button" className="inline-link" onClick={() => openLegal("privacy")}>Privacy Policy</button>
        </p>
      )}
    </div>
  );
}

/* ─────────── ABOUT (with account) ─────────── */

function About({ go, user, openLegal, onSignOut, onDelete }) {
  return (
    <div className="screen stack" style={{ gap: 18 }}>
      <div className="stack" style={{ gap: 4 }}>
        <span className="eyebrow">About</span>
        <h2 className="h2">What this is, and isn't</h2>
      </div>
      <p className="lede">The Way helps you try what Jesus taught as small daily practices and judge the results yourself. It isn't a church, therapy, or financial advice, and it never asks for money.</p>
      <button className="link-row" onClick={() => go("letter")}>
        <span className="stack" style={{ gap: 2 }}>
          <span className="t">A founder's letter to the curious</span>
          <span className="small">Who's behind this, and why Jesus</span>
        </span>
        <Icon.next />
      </button>
      <div className="card stack" style={{ gap: 8 }}>
        <span className="h3">If you're struggling</span>
        <p className="lede" style={{ fontSize: 15 }}>Some things need more than an app can give. If you're in crisis or thinking about harming yourself, please reach out now.</p>
        <p style={{ margin: 0, fontSize: 15 }}>
          <b>988 Suicide & Crisis Lifeline (US):</b>{" call or text 988"}<br />
          <b>Crisis Text Line:</b>{" text HOME to 741741"}<br />
          <b>Emergency:</b>{" 911, or your local number"}
        </p>
      </div>
      <div className="card-tint stack" style={{ gap: 6 }}>
        <span className="h3">Where the words come from</span>
        <p className="lede" style={{ fontSize: 15 }}>All Scripture is quoted from the Berean Standard Bible, which is in the public domain.</p>
      </div>
      <div className="stack" style={{ gap: 8 }}>
        <span className="h3">Your account</span>
        {user && <span className="small">Signed in as {user.email}</span>}
        <button className="link-row" onClick={() => openLegal("terms")}><span className="t">Terms of Use</span><Icon.next /></button>
        <button className="link-row" onClick={() => openLegal("privacy")}><span className="t">Privacy Policy</span><Icon.next /></button>
        <PushPanel where="about" />
        <button className="btn btn-quiet" onClick={onSignOut}>Sign out</button>
        <button className="btn btn-text danger" onClick={onDelete}>Delete my account and data</button>
      </div>
    </div>
  );
}

function DeleteAccount({ cloud, onDone, onClose }) {
  const [pw, setPw] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const go = async () => {
    setBusy(true);
    setMsg("");
    try { await cloud.deleteAccount(pw); onDone(); }
    catch (e) { setMsg(errText(e)); setBusy(false); }
  };
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet stack" style={{ gap: 12 }} onClick={e => e.stopPropagation()} role="dialog" aria-label="Delete my account and data">
        <div className="grabber" />
        <span className="h3">Delete your account and data?</span>
        <p className="lede" style={{ fontSize: 15 }}>This permanently erases your account, habits, check-ins and reflections. It can't be undone. Feedback you sent isn't linked to your account, so it isn't affected.</p>
        <div className="field">
          <label htmlFor="delpw">Enter your password to confirm</label>
          <input id="delpw" className="input" type="password" autoComplete="current-password" value={pw} onChange={e => setPw(e.target.value)} />
        </div>
        {msg && <p className="small form-error" role="alert">{msg}</p>}
        <button className="btn btn-primary danger-fill" disabled={!pw || busy} onClick={go}>{busy ? "Deleting…" : "Delete my account and data"}</button>
        <button className="btn btn-text" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

/* ─────────── FEEDBACK ─────────── */

function Feedback({ data, cloud, onClose, onSent }) {
  const [a, setA] = useState({ q1: "", q2: "", q3: "" });
  const [state, setState] = useState("idle");
  const [msg, setMsg] = useState("");
  const qs = [["q1", "Where did you hesitate, or feel put off?"], ["q2", "What, if anything, would bring you back tomorrow?"], ["q3", "Anything that felt preachy, confusing, or missing?"]];
  const any = Object.values(a).some(v => v.trim());
  const send = async () => {
    setState("sending");
    setMsg("");
    try {
      await cloud.sendFeedback({
        q1: a.q1.trim(), q2: a.q2.trim(), q3: a.q3.trim(),
        journey: data.journey || "", path: data.path || "",
        day: data.onboarded ? dayNumber(data) : 0,
        at: new Date().toISOString(), v: APP_VERSION
      });
      onSent();
    } catch (e) {
      setState("idle");
      setMsg(errText(e));
    }
  };
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet stack" style={{ gap: 14 }} onClick={e => e.stopPropagation()} role="dialog" aria-label="Give feedback">
        <div className="grabber" />
        <span className="h3">Three quick questions</span>
        <p className="lede" style={{ fontSize: 15 }}>Blunt is best. Answer any or all. Your feedback is sent without your name or email.</p>
        {qs.map(([k, q]) => (
          <div key={k} className="stack" style={{ gap: 6 }}>
            <label htmlFor={k} style={{ fontWeight: 700, fontSize: 15 }}>{q}</label>
            <textarea id={k} className="textarea" style={{ fontFamily: "var(--sans)" }} rows={2} maxLength={FEEDBACK_MAX} value={a[k]} onChange={e => setA(s => ({ ...s, [k]: e.target.value }))} />
            <span className="small">{PII_HINT}{a[k].length > FEEDBACK_MAX - 100 ? ` ${FEEDBACK_MAX - a[k].length} characters left.` : ""}</span>
          </div>
        ))}
        {msg && <p className="small form-error" role="alert">{msg}</p>}
        <button className="btn btn-primary" disabled={!any || state === "sending"} onClick={send}>{state === "sending" ? "Sending…" : "Send feedback"}</button>
        <button className="btn btn-text" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}

/* ─────────── NOTIFICATIONS (push reminders) ─────────── */

const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalone = () => (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true;
const deviceName = () => isIOS() ? "iPhone or iPad" : /android/i.test(navigator.userAgent) ? "Android" : "Computer";

/* Where this device stands: on, off, install (iPhone outside the Home Screen app),
   blocked, unsupported, or unavailable (no key configured). */
async function pushState(cloud) {
  if (!cloud || !window.FIREBASE_VAPID_KEY) return "unavailable";
  if (!(await cloud.pushSupported())) return isIOS() && !isStandalone() ? "install" : "unsupported";
  if (Notification.permission === "denied") return "blocked";
  return cloud.pushOnHere() ? "on" : "off";
}

/* Asked right after someone saves a reminder time while this device can't show it yet. */
function PushAsk({ cloud, initial, onDone }) {
  const [state, setState] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const turnOn = async () => {
    setBusy(true);
    setMsg("");
    try {
      const r = await cloud.enablePush({ vapidKey: window.FIREBASE_VAPID_KEY, swUrl: "sw.js", device: deviceName() });
      if (r.ok) { onDone(true); return; }
      setState(r.permission === "denied" ? "blocked" : "off");
    } catch (e) {
      setMsg(errText(e));
    }
    setBusy(false);
  };
  return (
    <div className="overlay">
      <div className="sheet stack" style={{ gap: 12 }} role="dialog" aria-label="Turn on notifications">
        <div className="grabber" />
        <span className="h3">Your reminder is saved. Turn on notifications so it reaches you?</span>
        {state === "off" && <p className="lede" style={{ fontSize: 15 }}>This device won't show your reminders until notifications are on. Your phone will ask you to allow them.</p>}
        {state === "install" && <p className="lede" style={{ fontSize: 15 }}>On iPhone, reminders only work from the Home Screen. In Safari, tap Share, then Add to Home Screen. Open The Way from that icon, then turn notifications on from the About tab.</p>}
        {state === "blocked" && <p className="lede" style={{ fontSize: 15 }}>Notifications are blocked for The Way on this device. To get reminders, allow them for The Way in your device's settings.</p>}
        {msg && <p className="small form-error" role="alert">{msg}</p>}
        {state === "off" && <button className="btn btn-primary" disabled={busy} onClick={turnOn}>{busy ? "One moment…" : "Turn on notifications"}</button>}
        <button className={state === "off" ? "btn btn-text" : "btn btn-primary"} disabled={busy} onClick={() => onDone(false)}>Continue without notifications</button>
      </div>
    </div>
  );
}

function PushPanel({ where }) {
  const cloud = window.__cloud;
  const [state, setState] = useState("checking");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  React.useEffect(() => { pushState(cloud).then(setState); }, []);
  const turnOn = async () => {
    setBusy(true);
    setMsg("");
    try {
      const r = await cloud.enablePush({ vapidKey: window.FIREBASE_VAPID_KEY, swUrl: "sw.js", device: deviceName() });
      if (!r.ok) setState(r.permission === "denied" ? "blocked" : "off");
      else setState("on");
    } catch (e) {
      setMsg(errText(e));
    }
    setBusy(false);
  };
  const turnOff = async () => {
    setBusy(true);
    await cloud.disablePush();
    setBusy(false);
    setState("off");
  };
  if (state === "checking") return null;
  return (
    <div className="card-tint stack" style={{ gap: 8 }}>
      <span className="h3">{where === "remind" ? "Get these as notifications" : "Reminder notifications"}</span>
      {state === "unavailable" && <p className="small" style={{ margin: 0 }}>Reminder notifications aren't switched on for the beta yet.</p>}
      {state === "install" && <p className="small" style={{ margin: 0 }}>On iPhone, reminders only work from the Home Screen. In Safari, tap Share, then Add to Home Screen. Open The Way from that icon and turn notifications on here.</p>}
      {state === "unsupported" && <p className="small" style={{ margin: 0 }}>This browser can't show reminders. Use Chrome on Android, or add The Way to your iPhone's Home Screen.</p>}
      {state === "blocked" && <p className="small" style={{ margin: 0 }}>Notifications are blocked for The Way on this device. To get reminders, allow them for The Way in your device's settings.</p>}
      {state === "off" && <p className="small" style={{ margin: 0 }}>We'll send each reminder you set to this device, showing your habit. Reminders at moments in your day aren't sent yet.</p>}
      {state === "on" && <p className="small" style={{ margin: 0 }}>✓ Notifications are on for this device. Each reminder you set will arrive here.</p>}
      {msg && <p className="small form-error" role="alert">{msg}</p>}
      {state === "off" && <button className="btn btn-quiet" disabled={busy} onClick={turnOn}>{busy ? "One moment…" : "Turn on notifications on this device"}</button>}
      {state === "on" && where !== "remind" && <button className="btn btn-text" disabled={busy} onClick={turnOff}>Turn off notifications on this device</button>}
    </div>
  );
}

/* ─────────── TOP BAR (beta + admin) ─────────── */

function ProtoBar({ signedIn, openFeedback, admin, adminOpen, toggleAdmin, openInbox }) {
  return (
    <div className="proto">
      <b>Beta</b>
      <div className="links">
        {signedIn && <button className="fb" onClick={openFeedback}>Give feedback</button>}
        {admin && <button className={adminOpen ? "fb" : ""} aria-pressed={adminOpen} onClick={toggleAdmin}>Edit mode</button>}
        {admin && <button onClick={openInbox}>Read feedback</button>}
      </div>
    </div>
  );
}

function AdminStrip({ editOn, setEditOn, count, openList }) {
  return (
    <div className="admin-strip" role="region" aria-label="Edit mode">
      <span className="admin-tag">Edit mode</span>
      <span className="seg" role="group" aria-label="Edit text">
        <button className={!editOn ? "on" : ""} aria-pressed={!editOn} onClick={() => setEditOn(false)}>Use the app</button>
        <button className={editOn ? "on" : ""} aria-pressed={editOn} onClick={() => setEditOn(true)}>Edit text</button>
      </span>
      <button className="admin-link" onClick={openList}>{count} edit{count === 1 ? "" : "s"} live</button>
      <span className="admin-note">{editOn ? "Tap any outlined text to change it. Edits show for every tester right away." : "Switch to “Edit text” to change wording as you go."}</span>
    </div>
  );
}

function AdminList({ overrides, onRestore, onClose }) {
  const rows = Object.entries(overrides);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState("");
  const json = JSON.stringify(overrides, null, 1);
  const copy = async () => {
    try { await navigator.clipboard.writeText(json); setCopied("yes"); } catch (e) { setCopied("manual"); }
  };
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet stack" style={{ gap: 12 }} onClick={e => e.stopPropagation()} role="dialog" aria-label="Live edits">
        <div className="grabber" />
        <span className="h3">Live edits</span>
        <p className="lede" style={{ fontSize: 15 }}>These override the wording built into the app, for every tester. To make them permanent, copy them and paste them to Claude with “bake in my edits”.</p>
        {rows.length > 0 && <button className="btn btn-primary" onClick={copy}>{copied === "yes" ? "✓ Copied. Paste it to Claude." : "Copy my edits"}</button>}
        {copied === "manual" && <textarea className="textarea" rows={6} readOnly value={json} onFocus={e => e.target.select()} aria-label="Select and copy these edits" />}
        {err && <p className="small form-error"><b>Couldn't change it.</b> {err}</p>}
        {rows.length === 0 && <p className="small">No edits yet.</p>}
        {rows.map(([orig, text]) => (
          <div key={orig} className="card stack" style={{ gap: 6, padding: 14 }}>
            <span className="small" style={{ textDecoration: "line-through" }}>{orig}</span>
            <span style={{ fontSize: 15 }}>{text}</span>
            <button className="chip" style={{ alignSelf: "flex-start" }} onClick={async () => { const r = await onRestore(orig); if (!r.ok) setErr(r.msg); }}>Restore the original</button>
          </div>
        ))}
        <button className="btn btn-text" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

function AdminInbox({ cloud, onClose }) {
  const [items, setItems] = useState(null);
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);
  const refresh = async () => {
    try { const l = await cloud.listFeedback(); setItems(l.sort((x, y) => (y.at || "").localeCompare(x.at || ""))); }
    catch (e) { setErr(errText(e)); setItems([]); }
  };
  React.useEffect(() => { refresh(); }, []);
  const label = { q1: "Hesitated / put off", q2: "Would bring me back", q3: "Preachy, confusing, missing" };
  const asText = () => (items || []).map(f => `${(f.at || "").slice(0, 10)} · ${f.journey || "no journey"} · ${f.path || "no topic"} · day ${f.day || 0}\n` + ["q1", "q2", "q3"].filter(k => f[k]).map(k => `${label[k]}: ${f[k]}`).join("\n")).join("\n\n");
  const copyAll = async () => { try { await navigator.clipboard.writeText(asText()); setCopied(true); } catch (e) {} };
  const del = async id => {
    if (!window.confirm("Delete this feedback permanently?")) return;
    try { await cloud.deleteFeedback(id); setItems(l => l.filter(f => f.id !== id)); } catch (e) { setErr(errText(e)); }
  };
  return (
    <div className="overlay" onClick={onClose}>
      <div className="sheet stack" style={{ gap: 12 }} onClick={e => e.stopPropagation()} role="dialog" aria-label="Tester feedback">
        <div className="grabber" />
        <span className="h3">Tester feedback</span>
        <p className="small" style={{ margin: 0 }}>Sent without names or emails. Delete anything that includes personal details.</p>
        {err && <p className="small form-error">{err}</p>}
        {items === null && <p className="small">Loading…</p>}
        {items && items.length === 0 && !err && <p className="small">No feedback yet.</p>}
        {items && items.length > 0 && <button className="btn btn-quiet" onClick={copyAll}>{copied ? "✓ Copied" : "Copy all feedback"}</button>}
        {(items || []).map(f => (
          <div key={f.id} className="card stack" style={{ gap: 6, padding: 14 }}>
            <span className="small">{(f.at || "").slice(0, 10)} · {f.journey || "no journey"} · {f.path || "no topic"} · day {f.day || 0}</span>
            {["q1", "q2", "q3"].filter(k => f[k]).map(k => (
              <span key={k} style={{ fontSize: 15 }}><b>{label[k]}:</b> {f[k]}</span>
            ))}
            <button className="chip" style={{ alignSelf: "flex-start" }} onClick={() => del(f.id)}>Delete</button>
          </div>
        ))}
        <button className="btn btn-text" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

function Loading({ text }) {
  return (
    <div className="screen stack" style={{ gap: 14, paddingTop: 120, alignItems: "center" }}>
      <div className="welcome-mark"><Icon.path size={34} /></div>
      <span className="small">{text || "Loading…"}</span>
    </div>
  );
}

/* ─────────── ROOT ─────────── */

function App({ cloud }) {
  const [data, setData] = useState(load);
  const [stack, setStack] = useState([{ name: "welcome", params: {} }]);
  const [tab, setTabRaw] = useState("today");
  const [checkIn, setCheckIn] = useState(null);
  const [feedback, setFeedback] = useState(false);
  const [limit, setLimit] = useState(null);
  const [toast, setToast] = useState(null);
  const [legal, setLegal] = useState(null);
  const [delOpen, setDelOpen] = useState(false);
  const [user, setUser] = useState(undefined); // undefined = not known yet
  const [ready, setReady] = useState(false);
  const [admin, setAdmin] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [inbox, setInbox] = useState(false);
  const [editOn, setEditOn] = useState(false);
  const [editing, setEditing] = useState(null);
  const [showEdits, setShowEdits] = useState(false);
  const [, setRev] = useState(0);
  const pending = React.useRef(null);
  const saveTimer = React.useRef(null);
  const userRef = React.useRef(null);
  EDIT.on = admin && adminOpen && editOn;
  EDIT.open = (key, text) => setEditing({ key, text });

  const flash = m => { setToast(m); setTimeout(() => setToast(null), 2400); };

  /* Shared wording edits, for everyone. */
  const loadContent = async () => {
    try {
      const rows = await cloud.listContent();
      const ov = {};
      rows.forEach(x => { if (x && typeof x.orig === "string" && typeof x.text === "string") ov[x.orig] = x.text; });
      applyOverrides(ov);
      setRev(r => r + 1);
    } catch (e) { /* offline or blocked: keep the built-in wording */ }
  };

  /* Cloud save: shortly after each change, and again when the connection returns. */
  const pushNow = async () => {
    const d = pending.current;
    if (!d || !userRef.current) return;
    try {
      const merged = await cloud.save(d, newer);
      if (pending.current === d) pending.current = null;
      if (merged !== d) { persist(merged); setData(merged); }
    } catch (e) { /* stays pending; retried on the next change or when back online */ }
  };
  const queueSave = d => {
    pending.current = d;
    clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(pushNow, 1200);
  };
  React.useEffect(() => {
    const on = () => pushNow();
    const hide = () => { if (document.visibilityState === "hidden") pushNow(); };
    window.addEventListener("online", on);
    document.addEventListener("visibilitychange", hide);
    return () => { window.removeEventListener("online", on); document.removeEventListener("visibilitychange", hide); };
  }, []);

  /* Sign-in state drives everything. */
  React.useEffect(() => {
    loadContent();
    return cloud.onUser(async u => {
      userRef.current = u;
      if (!u) {
        setUser(null);
        setAdmin(false);
        setAdminOpen(false);
        setReady(true);
        return;
      }
      setReady(false);
      setUser(u);
      let local = load();
      try { if (localStorage.getItem(OWNER_KEY) !== u.uid) local = { ...blank(), journey: null }; localStorage.setItem(OWNER_KEY, u.uid); } catch (e) {}
      let next = local;
      try {
        const remote = await cloud.load();
        next = remote && remote.data ? remote.data : local;
        if (!(remote && remote.data)) { pending.current = local; pushNow(); }
      } catch (e) { /* offline: use this device's copy */ }
      persist(next);
      setData(next);
      setStack(s => {
        const top = s[s.length - 1];
        if (next.onboarded) return [{ name: "app", params: {} }];
        if (top.name === "auth") return top.params.next ? [...s.slice(0, -1), { name: top.params.next, params: {} }] : [{ name: "journey", params: {} }];
        return s;
      });
      setReady(true);
      cloud.isAdmin().then(setAdmin);
      cloud.touchPush();
    });
  }, []);

  const why = e => errText(e);
  const saveOverride = async (orig, text) => {
    try {
      await cloud.setContent(hashKey(orig), { orig, text, at: new Date().toISOString() });
      applyOverrides({ ...OV, [orig]: text });
      setRev(r => r + 1);
      return { ok: true };
    } catch (e) { return { ok: false, msg: "The database refused the save: " + why(e) }; }
  };
  const restoreOverride = async orig => {
    try {
      await cloud.deleteContent(hashKey(orig));
      const next = { ...OV };
      delete next[orig];
      applyOverrides(next);
      setRev(r => r + 1);
      return { ok: true };
    } catch (e) { return { ok: false, msg: "The database refused the change: " + why(e) }; }
  };

  const update = useCallback(fn => setData(d => {
    const n0 = typeof fn === "function" ? fn(d) : { ...d, ...fn };
    if (n0 === d) return d;
    const n = { ...n0, updated: new Date().toISOString() };
    persist(n);
    queueSave(n);
    return n;
  }), []);
  const set = patch => update(d => ({ ...d, ...patch }));
  const route = stack[stack.length - 1];
  const go = (name, params = {}, opts = {}) => {
    window.scrollTo(0, 0);
    if (name === "journey" && !userRef.current) { name = "auth"; params = { mode: "signup", next: "journey" }; }
    setStack(s => opts.replace ? [...s.slice(0, -1), { name, params }] : [...s, { name, params }]);
  };
  const back = () => { window.scrollTo(0, 0); setStack(s => s.length > 1 ? s.slice(0, -1) : s); };
  const toApp = (t = "today") => { window.scrollTo(0, 0); setTabRaw(t); setStack([{ name: "app", params: {} }]); };
  const setTab = t => { window.scrollTo(0, 0); setTabRaw(t); };

  /* Analytics: which screen, nothing typed, no account id. */
  const screenName = route.name === "app" ? "tab_" + tab : route.name;
  React.useEffect(() => { if (ready) cloud.logEvent("screen_view", { screen_name: screenName, firebase_screen: screenName }); }, [screenName, ready]);

  const signOut = async () => {
    await pushNow();
    try { await cloud.disablePush(); } catch (e) {}
    try { await cloud.signOut(); } catch (e) {}
    clearLocal();
    setData(blank());
    setTabRaw("today");
    setStack([{ name: "welcome", params: {} }]);
  };
  const deleted = () => {
    setDelOpen(false);
    pending.current = null;
    clearLocal();
    setData(blank());
    setTabRaw("today");
    setStack([{ name: "welcome", params: {} }]);
    flash("Your account and data were deleted");
  };

  const toggleSave = id => {
    const was = data.saved.includes(id);
    update(d => ({ ...d, saved: d.saved.includes(id) ? d.saved.filter(x => x !== id) : [...d.saved, id] }));
    flash(was ? "Removed from Favorites" : "Saved to Favorite verses on your Progress tab");
  };
  const markRung = id => update(d => d.rungs.includes(id) ? d : { ...d, rungs: [...d.rungs, id] });

  /* Habits: at most two active is the recommendation; a third needs the person's say-so. */
  const createHabit = h => {
    const id = uid();
    update(d => ({ ...d, habits: [...d.habits, { teachingId: h.teachingId, trigger: h.trigger, action: h.action, id, reminders: [], created: dkey(new Date()) }] }));
    return id;
  };
  const pauseHabit = id => update(d => ({ ...d, habits: d.habits.map(x => x.id === id ? { ...x, paused: true, pausedOn: dkey(new Date()) } : x) }));
  const addHabit = (draft, laterId, replaced) => {
    if (replaced) pauseHabit(replaced);
    const id = createHabit(draft);
    if (laterId) update(d => ({ ...d, later: d.later.filter(l => l.id !== laterId) }));
    const topic = tById(draft.teachingId).path;
    const needSnapshot = topic !== "explore" && !(data.baseline && data.baseline.focus && data.baseline.focus[topic]);
    go(needSnapshot ? "snapshot" : "remind", { habitId: id, topic, replaced });
  };
  const saveHabit = draft => {
    if (!data.onboarded) { const id = createHabit(draft); go("remind", { habitId: id }); return; }
    if (activeHabits(data).length >= 2) { setLimit({ kind: "new", draft }); return; }
    addHabit(draft);
  };
  const startLater = l => activeHabits(data).length >= 2 ? setLimit({ kind: "new", draft: l, laterId: l.id }) : addHabit(l, l.id);
  const removeLater = id => update(d => ({ ...d, later: d.later.filter(l => l.id !== id) }));
  const doResume = (id, replaced) => {
    if (replaced) pauseHabit(replaced);
    update(d => ({ ...d, habits: d.habits.map(x => x.id === id ? { ...x, paused: false, pausedOn: null } : x) }));
    toApp("today");
    flash("Practice brought back");
  };
  const resume = h => activeHabits(data).length >= 2 ? setLimit({ kind: "resume", habit: h }) : doResume(h.id);
  const pause = h => { pauseHabit(h.id); flash("Paused. Bring it back any time from Progress."); };
  const limitContinue = () => { const L = limit; setLimit(null); L.kind === "resume" ? doResume(L.habit.id) : addHabit(L.draft, L.laterId); };
  const limitSwap = rid => { const L = limit; setLimit(null); L.kind === "resume" ? doResume(L.habit.id, rid) : addHabit(L.draft, L.laterId, rid); };
  const limitLater = () => {
    const L = limit;
    setLimit(null);
    if (L.kind === "new" && !L.laterId) {
      update(d => ({ ...d, later: [...d.later, { id: uid(), teachingId: L.draft.teachingId, trigger: L.draft.trigger, action: L.draft.action }] }));
      toApp("today");
      flash("Saved for later");
    }
  };
  const [pushAsk, setPushAsk] = useState(null);
  const afterReminder = (habitId, edit, pushed) => {
    if (edit) { back(); flash(pushed ? "Reminders updated. Notifications are on." : "Reminders updated"); return; }
    if (data.onboarded) { toApp("today"); flash(pushed ? "New practice added. Notifications are on." : "New practice added"); } else { go("commit", { habitId }); if (pushed) flash("Notifications are on"); }
  };
  const finishReminder = async (habitId, edit, hasTimes) => {
    if (hasTimes) {
      const st = await pushState(cloud);
      if (st === "off" || st === "install" || st === "blocked") { setPushAsk({ habitId, edit, st }); return; }
    }
    afterReminder(habitId, edit, false);
  };

  const inApp = data.onboarded;
  const common = { data, set, update, go, back, params: route.params, inApp };
  const act = activeHabits(data);
  let body;
  if (!ready) body = <Loading text={user ? "Loading your progress…" : "Loading…"} />;
  else switch (route.name) {
    case "welcome": body = <Welcome {...common} />; break;
    case "intro": body = <Intro {...common} />; break;
    case "letter": body = <Letter {...common} />; break;
    case "auth": body = <Auth {...common} cloud={cloud} openLegal={setLegal} />; break;
    case "journey": body = <Journey {...common} />; break;
    case "choose": body = <Choose {...common} />; break;
    case "area": body = <Area {...common} />; break;
    case "topics": body = <Topics {...common} />; break;
    case "baseline": body = <Baseline {...common} />; break;
    case "snapshot": body = <Snapshot {...common} />; break;
    case "browse": body = <Browse key={route.params.path} {...common} />; break;
    case "teaching": body = <Teaching key={route.params.id} {...common} />; break;
    case "passage": body = <Passage {...common} markRung={inApp ? markRung : null} />; break;
    case "build": body = <Build {...common} onSave={saveHabit} />; break;
    case "remind": body = <Remind key={route.params.habitId} {...common} finish={finishReminder} />; break;
    case "commit": body = <Commit {...common} done={() => { set({ onboarded: true, start: dkey(new Date()) }); toApp("today"); }} />; break;
    case "weekly":
      body = act.length ? <Weekly {...common} onSave={r => {
        update(d => ({ ...d, reflections: [...d.reflections, { ...r, id: uid(), date: dkey(new Date()) }] }));
        toApp("progress");
        flash("Reflection saved");
      }} /> : null;
      break;
    default:
      body = (
        <>
          {tab === "today" && <Today data={data} go={go} openCheckIn={setCheckIn} toggleSave={toggleSave} markRung={markRung} setTab={setTab} pause={pause} startLater={startLater} removeLater={removeLater} />}
          {tab === "progress" && <Progress data={data} resume={resume} />}
          {tab === "teachings" && <Browse data={data} go={go} back={back} inApp={true} tab={true} params={{ path: act.length ? topicOf(act[0]) : data.path || "financial" }} />}
          {tab === "about" && <About go={go} user={user} openLegal={setLegal} onSignOut={signOut} onDelete={() => setDelOpen(true)} />}
          <nav className="tabs" aria-label="Main">
            {[["today", "Today", Icon.sun], ["progress", "Progress", Icon.chart], ["teachings", "Teachings", Icon.book], ["about", "About", Icon.info]].map(([id, label, I]) => (
              <button key={id} className={tab === id ? "on" : ""} onClick={() => setTab(id)} aria-current={tab === id ? "page" : undefined}><I />{label}</button>
            ))}
          </nav>
        </>
      );
  }
  return (
    <>
      <ProtoBar signedIn={!!user} openFeedback={() => setFeedback(true)} admin={admin} adminOpen={adminOpen} toggleAdmin={() => setAdminOpen(o => !o)} openInbox={() => setInbox(true)} />
      {admin && adminOpen && <AdminStrip editOn={editOn} setEditOn={setEditOn} count={Object.keys(OV).length} openList={() => setShowEdits(true)} />}
      <div className="shell">{body}</div>
      {checkIn && <CheckIn habit={checkIn} onClose={() => setCheckIn(null)} onSave={r => {
        update(d => ({ ...d, checkins: [...d.checkins.filter(c => !(c.habitId === checkIn.id && c.date === dkey(new Date()))), { ...r, habitId: checkIn.id, date: dkey(new Date()) }] }));
        setCheckIn(null);
        flash("Check-in saved");
      }} />}
      {limit && <LimitSheet data={data} limit={limit} onClose={() => setLimit(null)} onContinue={limitContinue} onSwap={limitSwap} onLater={limitLater} />}
      {feedback && <Feedback data={data} cloud={cloud} onClose={() => setFeedback(false)} onSent={() => { setFeedback(false); flash("Thank you. Your feedback was sent."); }} />}
      {legal && <Legal which={legal} onClose={() => setLegal(null)} />}
      {delOpen && <DeleteAccount cloud={cloud} onDone={deleted} onClose={() => setDelOpen(false)} />}
      {editing && <AdminSheet item={editing} onSave={saveOverride} onRestore={restoreOverride} onClose={() => setEditing(null)} />}
      {showEdits && <AdminList overrides={OV} onRestore={restoreOverride} onClose={() => setShowEdits(false)} />}
      {admin && inbox && <AdminInbox cloud={cloud} onClose={() => setInbox(false)} />}
      {pushAsk && <PushAsk cloud={cloud} initial={pushAsk.st} onDone={on => { const a = pushAsk; setPushAsk(null); afterReminder(a.habitId, a.edit, on); }} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}

/* ─────────── START ─────────── */

function boot() {
  const root = ReactDOM.createRoot(document.getElementById("root"));
  if (!window.UserCloud || !window.FIREBASE_CONFIG) {
    root.render(<div className="screen"><p className="lede">The app couldn't load its sign-in service. Check your connection and reload the page.</p></div>);
    return;
  }
  const cloud = window.UserCloud.createUserCloud({ firebaseConfig: window.FIREBASE_CONFIG, appId: "the-way", schema: 1, analytics: true });
  window.__cloud = cloud;
  root.render(<App cloud={cloud} />);
}
boot();

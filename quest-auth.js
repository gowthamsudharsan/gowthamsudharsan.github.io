// Shared sign-in and cloud save for SQL Quest and AI Quest.
// Players can always play as guests (progress in this browser). Signing in with Google
// copies progress to Firestore (EU, Belgium) so it follows them to any device.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut, deleteUser, reauthenticateWithPopup } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, doc, getDoc, setDoc, deleteDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const app = initializeApp({
  apiKey: "AIzaSyAh6OprWTMVO9U-e7StQfYCkwqbyo-lgxk",
  authDomain: "quest-games-f8909.firebaseapp.com",
  projectId: "quest-games-f8909",
  storageBucket: "quest-games-f8909.firebasestorage.app",
  messagingSenderId: "820637456937",
  appId: "1:820637456937:web:9c06bc4182aedb14e61a38"
});
const auth = getAuth(app), db = getFirestore(app), provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

const G = window.QuestGame; // { id, get(), apply(progress) } provided by each game
const host = document.getElementById("acct");
if (!G || !host) throw new Error("QuestGame or #acct missing");

const css = document.createElement("style");
css.textContent = `
#acct{position:relative}
.qa-btn{min-height:40px;padding:6px 12px;border-radius:10px;border:2px solid var(--line);background:var(--card);color:var(--ink);font:800 14px inherit;font-family:inherit;display:inline-flex;align-items:center;gap:8px;cursor:pointer;white-space:nowrap}
.qa-btn:hover{border-color:var(--acc)}
.qa-btn svg{width:18px;height:18px;flex:none}
.qa-av{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:var(--acc);color:#1a0d00;font-weight:800;font-size:13px;overflow:hidden}
.qa-av img{width:100%;height:100%;object-fit:cover}
.qa-menu{position:absolute;right:0;top:calc(100% + 8px);z-index:80;min-width:250px;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:14px;box-shadow:0 16px 40px rgba(0,0,0,.25);padding:8px;display:none}
.qa-menu.show{display:block}
.qa-menu p{margin:6px 10px 10px;font-size:13px;color:var(--mut);font-weight:600}
.qa-menu p b{display:block;color:var(--ink);font-size:14px}
.qa-menu button{display:block;width:100%;text-align:left;min-height:42px;padding:8px 10px;border:0;border-radius:8px;background:none;color:var(--ink);font:700 14px inherit;font-family:inherit;cursor:pointer}
.qa-menu button:hover{background:color-mix(in srgb,var(--acc) 14%,transparent)}
.qa-menu .danger{color:var(--bad)}
.qa-sync{font-size:12px;font-weight:700;color:var(--ok);margin:0 10px 6px}
.qa-modal{position:fixed;inset:0;z-index:90;background:rgba(5,15,25,.6);display:none;place-items:center;padding:20px}
.qa-modal.show{display:grid}
.qa-card{background:var(--card);color:var(--ink);border-radius:16px;padding:22px;max-width:520px;max-height:85vh;overflow:auto;border:1px solid var(--line)}
.qa-card h2{margin:0 0 10px;font-size:22px}.qa-card p,.qa-card li{font-size:15px;line-height:1.55}
.qa-card .row{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:14px}
@media(max-width:600px){.qa-btn .qa-lbl{display:none}}`;
document.head.appendChild(css);

const GICON = `<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>`;
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const modal = document.createElement("div");
modal.className = "qa-modal"; modal.setAttribute("role", "dialog"); modal.setAttribute("aria-modal", "true");
document.body.appendChild(modal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
function openModal(html) { modal.innerHTML = `<div class="qa-card">${html}</div>`; modal.classList.add("show"); modal.querySelector("button")?.focus(); }
function closeModal() { modal.classList.remove("show"); }

const PRIVACY = `<h2>Your data and privacy</h2>
<p>You can play without signing in. Your progress is then saved only in this browser.</p>
<p>If you sign in with Google, we store:</p>
<ul><li>Your Google account ID, name, email and profile photo, held by Google's Firebase Authentication so you can sign in.</li>
<li>Your game progress (which challenges you solved), stored in a Firebase database in the EU (Belgium).</li></ul>
<p>It is used only to save and restore your progress across devices. There are no ads, no analytics and no tracking, and your data is not shared or sold.</p>
<p>You can delete your account and all saved progress at any time from the account menu ("Delete my data").</p>
<p>Questions? Email gowthamreddy710@gmail.com.</p>
<div class="row"><button class="qa-btn" data-x="close">Close</button></div>`;

let user = null, syncing = false, pushTimer = 0, lastSync = null, clicked = false;

// Merge two progress objects: a challenge counts as solved if solved anywhere;
// "solved for XP" (1) beats "answer shown" (2).
function merge(a = {}, b = {}) {
  const s = { ...(a.s || {}) };
  for (const [k, v] of Object.entries(b.s || {})) s[k] = s[k] === 1 || v === 1 ? 1 : (s[k] || v);
  return { s, u: Math.max(+a.u || 0, +b.u || 0) };
}
const ref = () => doc(db, "progress", user.uid);

async function pullAndMerge() {
  syncing = true; render();
  try {
    const snap = await getDoc(ref());
    const remote = snap.exists() ? (snap.data()[G.id] || {}) : {};
    const merged = merge(G.get(), remote);
    G.apply(merged);
    await setDoc(ref(), { [G.id]: merged, updatedAt: serverTimestamp() }, { merge: true });
    lastSync = new Date();
  } catch (e) { console.warn("Sync failed", e); toast("Couldn't sync your progress. It's still saved in this browser."); }
  syncing = false; render();
}
async function push() {
  if (!user) return;
  try { await setDoc(ref(), { [G.id]: merge(G.get(), {}), updatedAt: serverTimestamp() }, { merge: true }); lastSync = new Date(); render(); }
  catch (e) { console.warn("Save failed", e); }
}
window.QuestSync = { changed() { if (!user) return; clearTimeout(pushTimer); pushTimer = setTimeout(push, 1200); } };
addEventListener("pagehide", () => { if (user && pushTimer) { clearTimeout(pushTimer); push(); } });

async function signIn() {
  clicked = true;
  try { await signInWithPopup(auth, provider); }
  catch (e) {
    if (e.code === "auth/popup-blocked" || e.code === "auth/operation-not-supported-in-this-environment") return signInWithRedirect(auth, provider);
    if (e.code !== "auth/popup-closed-by-user" && e.code !== "auth/cancelled-popup-request") toast("Sign-in didn't work. Please try again.");
  }
}
async function doSignOut() {
  await push();
  await signOut(auth);
  G.apply({ s: {}, u: 0 }); // keep this browser clean for the next person; progress is safe in the cloud
  toast("Signed out. Your progress is saved to your account.");
}
async function deleteMyData() {
  openModal(`<h2>Delete your data?</h2><p>This permanently deletes your account and your saved progress for both SQL Quest and AI Quest. It can't be undone.</p><div class="row"><button class="qa-btn" data-x="close">Cancel</button><button class="qa-btn" data-x="confirm-delete" style="border-color:var(--bad);color:var(--bad)">Delete permanently</button></div>`);
}
async function confirmDelete() {
  closeModal();
  try {
    await deleteDoc(ref());
    try { await deleteUser(auth.currentUser); }
    catch (e) { if (e.code === "auth/requires-recent-login") { await reauthenticateWithPopup(auth.currentUser, provider); await deleteUser(auth.currentUser); } else throw e; }
    G.apply({ s: {}, u: 0 });
    toast("Your account and saved progress have been deleted.");
  } catch (e) { console.warn(e); toast("Couldn't finish deleting. Please try again."); }
}

function render() {
  if (!user) {
    host.innerHTML = `<button class="qa-btn" id="qaIn" title="Sign in with Google to save your progress across devices">${GICON}<span class="qa-lbl">Sign in to save</span></button>`;
    host.querySelector("#qaIn").onclick = signIn;
    return;
  }
  const name = user.displayName || user.email || "Player", init = name.trim()[0]?.toUpperCase() || "P";
  const open = host.querySelector(".qa-menu")?.classList.contains("show");
  host.innerHTML = `<button class="qa-btn" id="qaMe" aria-haspopup="true" aria-expanded="${!!open}"><span class="qa-av">${user.photoURL ? `<img src="${esc(user.photoURL)}" alt="" referrerpolicy="no-referrer">` : esc(init)}</span><span class="qa-lbl">${esc(name.split(" ")[0])}</span></button>
  <div class="qa-menu${open ? " show" : ""}" role="menu"><p><b>${esc(name)}</b>${esc(user.email || "")}</p>
  <div class="qa-sync">${syncing ? "Syncing…" : lastSync ? "✓ Progress saved to your account" : "✓ Signed in"}</div>
  <button role="menuitem" data-x="privacy">Privacy &amp; your data</button><button role="menuitem" data-x="signout">Sign out</button><button role="menuitem" class="danger" data-x="delete">Delete my data</button></div>`;
  host.querySelector("#qaMe").onclick = e => { e.stopPropagation(); const m = host.querySelector(".qa-menu"); m.classList.toggle("show"); e.currentTarget.setAttribute("aria-expanded", m.classList.contains("show")); };
}
document.addEventListener("click", e => {
  const x = e.target.closest("[data-x]")?.dataset.x;
  if (x === "privacy") { host.querySelector(".qa-menu")?.classList.remove("show"); openModal(PRIVACY); }
  else if (x === "signout") doSignOut();
  else if (x === "delete") { host.querySelector(".qa-menu")?.classList.remove("show"); deleteMyData(); }
  else if (x === "confirm-delete") confirmDelete();
  else if (x === "close") closeModal();
  else if (!e.target.closest("#acct")) host.querySelector(".qa-menu")?.classList.remove("show");
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); host.querySelector(".qa-menu")?.classList.remove("show"); } });

function toast(t) { const el = document.getElementById("toast"); if (!el) return; el.textContent = t; el.classList.add("show"); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove("show"), 3000); }

onAuthStateChanged(auth, u => {
  const wasOut = !user; user = u; render();
  if (u && wasOut) { pullAndMerge(); if (clicked) toast("Signed in as " + (u.displayName || u.email) + ". Your progress now follows you to any device."); clicked = false; }
});
render();

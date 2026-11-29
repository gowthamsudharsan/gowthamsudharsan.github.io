/* Animations + story guide for the portfolio. Loaded by index.html with <script src="story.js" defer></script>. */
(() => {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- styles ---------- */
  const css = `
  .rv{opacity:0;transform:translateY(26px);transition:opacity .7s ease,transform .7s cubic-bezier(.2,.7,.2,1);transition-delay:var(--d,0s)}
  .rv.in{opacity:1;transform:none}
  .card{transition:transform .25s ease,box-shadow .25s ease}
  .card:hover{transform:translateY(-6px);box-shadow:0 14px 30px -14px color-mix(in srgb,var(--cob) 55%,transparent)}
  .hero h1 .ch{display:inline-block;opacity:0;transform:translateY(.4em) rotate(4deg);animation:chIn .6s cubic-bezier(.2,.7,.2,1) forwards}
  .hero h1 .sp{display:inline-block;width:.28em}
  @keyframes chIn{to{opacity:1;transform:none}}
  .btn{transition:transform .2s ease}.btn:hover{transform:translateY(-2px)}

  #guide{position:fixed;right:max(16px,2vw);bottom:16px;z-index:20;display:flex;align-items:flex-end;gap:8px;font:15px/1.5 Inter,system-ui,sans-serif;pointer-events:none}
  #guide>*{pointer-events:auto}
  .g-bubble{position:relative;max-width:300px;background:var(--bg);color:var(--ink);border:2px solid var(--cob);border-radius:16px 16px 4px 16px;padding:14px 16px 10px;margin-bottom:70px;box-shadow:0 18px 40px -18px rgba(0,0,0,.45);transform-origin:100% 100%;transition:transform .3s cubic-bezier(.2,.8,.2,1.2),opacity .25s}
  .g-bubble.hidden{transform:scale(.6);opacity:0;pointer-events:none}
  .g-bubble p{margin:0 0 10px;min-height:4.5em}
  .g-bubble p::after{content:"";display:inline-block;width:2px;height:1em;background:var(--cob);margin-left:2px;vertical-align:-2px;animation:caret 1s steps(1) infinite}
  .g-bubble.done p::after{display:none}
  @keyframes caret{50%{opacity:0}}
  .g-ctl{display:flex;justify-content:space-between;align-items:center;gap:8px}
  .g-ctl small{color:var(--mute);font-size:13px}
  .g-ctl button{min-height:36px;padding:0 14px;border-radius:999px;border:0;background:var(--cob);color:var(--cobInk);font:600 14px Inter,sans-serif;cursor:pointer}
  .g-ctl button.ghost{background:transparent;color:var(--mute);padding:0 6px}
  .g-ctl button:focus-visible,.g-buddy:focus-visible{outline:3px solid var(--cob);outline-offset:3px}
  .g-buddy{width:110px;height:146px;border:0;background:none;padding:0;cursor:pointer;filter:drop-shadow(0 10px 14px rgba(0,0,0,.25))}
  .g-buddy svg{width:100%;height:100%;overflow:visible}
  .g-buddy .bob{animation:bob 3.2s ease-in-out infinite;transform-origin:60px 150px}
  @keyframes bob{50%{transform:translateY(-4px)}}
  .g-buddy .arm{transform-origin:86px 112px}
  .g-buddy.waving .arm{animation:wave 1.6s ease-in-out 2}
  @keyframes wave{0%,100%{transform:rotate(0)}15%,45%,75%{transform:rotate(-38deg)}30%,60%{transform:rotate(-12deg)}}
  .g-buddy .lids{transform-origin:60px 58px;transform:scaleY(0);animation:blink 4.5s infinite}
  @keyframes blink{0%,94%,100%{transform:scaleY(0)}96%{transform:scaleY(1)}}
  .g-buddy .mouth{transform-origin:60px 74px;transition:transform .1s}
  .g-buddy.talk .mouth{animation:talk .22s ease-in-out infinite alternate}
  @keyframes talk{from{transform:scaleY(.4)}to{transform:scaleY(1.5)}}
  .g-buddy .barc rect{transform-origin:bottom;transform-box:fill-box;animation:barUp 2.4s ease-in-out infinite}
  .g-buddy .barc rect:nth-child(2){animation-delay:.3s}.g-buddy .barc rect:nth-child(3){animation-delay:.6s}
  @keyframes barUp{50%{transform:scaleY(.55)}}
  @media(max-width:600px){.g-buddy{width:72px;height:96px}.g-bubble{max-width:calc(100vw - 110px);margin-bottom:44px;font-size:14px;padding:12px 12px 8px}}
  @media(prefers-reduced-motion:reduce){.rv{opacity:1;transform:none;transition:none}.hero h1 .ch{animation:none;opacity:1;transform:none}.g-buddy *{animation:none!important}}
  @media print{#guide{display:none}}
  .sprog{position:fixed;top:0;left:0;height:3px;width:100%;background:var(--cob);transform-origin:0 50%;transform:scaleX(0);z-index:30;pointer-events:none}
  .mq{padding:24px 0;border-block:1px solid var(--line);overflow:hidden}
  .mq-t{text-align:center;font-size:13px;color:var(--mute);margin:0 0 12px}
  .mq-v{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent);mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
  .mq-r{display:flex;width:max-content;animation:mq 36s linear infinite}
  .mq-r span{margin-right:14px;padding:8px 16px;border:1px solid var(--line);border-radius:999px;background:var(--zone);font-weight:500;white-space:nowrap}
  .mq:hover .mq-r{animation-play-state:paused}
  @keyframes mq{to{transform:translateX(-50%)}}
  .con-grid{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:clamp(20px,4vw,48px);align-items:center}
  .term{background:#0d1117;color:#d6deeb;border-radius:12px;overflow:hidden;box-shadow:0 24px 50px -24px rgba(0,0,0,.5);border:1px solid #1f2937}
  .term-bar{display:flex;gap:6px;align-items:center;padding:10px 14px;background:#161b22}
  .term-bar i{width:11px;height:11px;border-radius:50%;background:#ff5f57}.term-bar i:nth-child(2){background:#febc2e}.term-bar i:nth-child(3){background:#28c840}
  .term-bar span{flex:1;text-align:center;font:12px ui-monospace,Menlo,Consolas,monospace;color:#8b949e;margin-right:45px}
  .term-b{margin:0;padding:16px 18px;min-height:330px;font:13.5px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;white-space:pre;overflow-x:auto}
  .term-b .p{color:#7ee787}.term-b .k{color:#79c0ff}.term-b .c{color:#8b949e}.term-b .s{color:#ffa657}
  .term-b .cur{display:inline-block;width:8px;height:1.1em;background:#79c0ff;vertical-align:-3px;animation:caret 1s steps(1) infinite}
  .wd{transition:color .3s}.wd:not(.on){color:color-mix(in srgb,currentColor 28%,transparent)}
  #work .case{position:relative;padding-left:34px}
  #work .case::before{content:"";position:absolute;left:7px;top:0;bottom:0;width:2px;background:linear-gradient(var(--cob) calc(var(--p,0) * 100%),var(--line) 0)}
  #work .case::after{content:"";position:absolute;left:0;top:32px;width:12px;height:12px;border-radius:50%;border:2px solid var(--cob);background:var(--bg);transition:background .3s,transform .3s}
  #work .case.lit::after{background:var(--cob);transform:scale(1.15)}
  @media(max-width:860px){.con-grid{grid-template-columns:minmax(0,1fr)}}
  @media(max-width:600px){.term-b{font-size:11.5px;min-height:290px;padding:14px}}
  @media(prefers-reduced-motion:reduce){.mq-r{animation:none;flex-wrap:wrap;width:auto;justify-content:center}.wd{color:inherit!important}}
  `;
  const st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);


  /* ---------- new sections: tech-stack marquee + SQL console ---------- */
  const hero = document.querySelector(".hero");
  const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  if (hero) {
    const tools = ["SQL (Oracle)", "Python", "pandas", "Tableau", "Power BI", "Qlik Sense", "Excel", "Alteryx", "Tableau Prep", "Azure Databricks", "ETL", "Git"];
    const mq = document.createElement("section");
    mq.className = "mq"; mq.setAttribute("aria-label", "Tech stack");
    mq.innerHTML = `<p class="mq-t">Tech stack</p><div class="mq-v"><div class="mq-r">${[...tools, ...tools].map((t, i) => `<span${i >= tools.length ? ' aria-hidden="true"' : ""}>${esc(t)}</span>`).join("")}</div></div>`;
    hero.after(mq);

    const con = document.createElement("section");
    con.className = "band"; con.id = "about";
    con.innerHTML = `<div class="wrap con-grid">
      <div><h2>My story, as a query</h2><p class="lede">I think in SQL, so here is who I am in three queries. Scroll here and watch them run.</p></div>
      <div class="term" aria-label="SQL console showing a summary of Gowtham's career"><div class="term-bar"><i></i><i></i><i></i><span>gowtham.sql</span></div><pre class="term-b"></pre></div>
    </div>`;
    mq.after(con);
    const nav = document.querySelector(".strip nav");
    if (nav && !nav.querySelector('a[href="#about"]')) nav.insertAdjacentHTML("afterbegin", '<a href="#about">About</a>');

    const script = [
      ["q", "SELECT name, role, city FROM analysts WHERE id = 'gowtham';"],
      ["r", "name               | role         | city"],
      ["r", "-------------------+--------------+-------"],
      ["r", "Gowtham Sudharsan  | Data Analyst | Dublin"],
      ["q", "SELECT employer, period, highlight FROM career ORDER BY start DESC;"],
      ["r", "employer        | period    | highlight"],
      ["r", "----------------+-----------+-------------------------------------"],
      ["r", "Vhi Healthcare  | 2026-now  | Tableau dashboards, Python scorecard"],
      ["r", "SuperValu       | 2025-2026 | Promoted to Trainee Manager"],
      ["r", "HSBC            | 2022-2024 | Led 4 analysts, best performer 2024"],
      ["q", "SELECT tool FROM toolkit WHERE used_daily = TRUE;"],
      ["r", "SQL, Python, Tableau, Power BI"],
      ["c", "-- 3 queries, 0 errors. Open to analyst roles in Ireland."]
    ];
    const kw = /\b(SELECT|FROM|WHERE|ORDER BY|DESC|TRUE)\b/g;
    const fmt = ([t, line]) => t === "q" ? `<span class="p">&gt;</span> ${esc(line).replace(kw, '<span class="k">$1</span>').replace(/&#39;(.*?)&#39;/g, '<span class="s">&#39;$1&#39;</span>')}`
                           : t === "c" ? `<span class="c">${esc(line)}</span>` : esc(line);
    const pre = con.querySelector(".term-b");
    pre.innerHTML = '<span class="cur"></span>';
    const run = () => {
      if (reduce) { pre.innerHTML = script.map(fmt).join("\n"); return; }
      const done = [];
      let li = 0, ci = 0;
      const tick = () => {
        if (li >= script.length) { pre.innerHTML = done.join("\n") + '\n<span class="cur"></span>'; return; }
        const [t, line] = script[li];
        if (t === "q" && ci < line.length) {
          ci += 2;
          pre.innerHTML = [...done, `<span class="p">&gt;</span> ${esc(line.slice(0, ci))}<span class="cur"></span>`].join("\n");
          return setTimeout(tick, 26);
        }
        done.push(fmt(script[li])); li++; ci = 0;
        pre.innerHTML = done.join("\n") + (li < script.length && script[li][0] !== "q" ? "" : '\n<span class="cur"></span>');
        setTimeout(tick, t === "q" ? 380 : script[li] && script[li][0] === "q" ? 700 : 140);
      };
      tick();
    };
    const termObs = new IntersectionObserver(([en]) => { if (en.isIntersecting) { termObs.disconnect(); setTimeout(run, 300); } }, { threshold: 0.35 });
    termObs.observe(pre);
  }

  /* ---------- word-by-word heading fill + scroll progress + timeline ---------- */
  const words = [];
  document.querySelectorAll("main .band:not(.contact) h2").forEach(h => {
    const t = h.textContent;
    h.setAttribute("aria-label", t);
    h.innerHTML = t.split(" ").map(w => `<span class="wd" aria-hidden="true">${esc(w)}</span>`).join(" ");
    words.push(h);
  });
  const prog = document.createElement("div");
  prog.className = "sprog";
  document.body.appendChild(prog);
  const cases = [...document.querySelectorAll("#work .case")];
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const vh = window.innerHeight, de = document.documentElement;
    prog.style.transform = `scaleX(${Math.min(1, de.scrollTop / Math.max(1, de.scrollHeight - vh))})`;
    words.forEach(h => {
      const r = h.getBoundingClientRect();
      const k = reduce ? 1 : Math.max(0, Math.min(1, (vh * 0.92 - r.top) / (vh * 0.45)));
      const spans = h.children, n = spans.length;
      for (let i = 0; i < n; i++) spans[i].classList.toggle("on", i < Math.ceil(k * n));
    });
    cases.forEach(c => {
      const r = c.getBoundingClientRect();
      const k = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / Math.max(1, r.height)));
      c.style.setProperty("--p", k.toFixed(3));
      c.classList.toggle("lit", k > 0);
    });
  };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- hero name: letter-by-letter ---------- */
  const h1 = document.querySelector(".hero h1");
  if (h1 && !reduce) {
    const txt = h1.textContent;
    h1.setAttribute("aria-label", txt);
    h1.innerHTML = [...txt].map((c, i) =>
      c === " " ? '<span class="sp" aria-hidden="true"></span>'
                : `<span class="ch" aria-hidden="true" style="animation-delay:${0.15 + i * 0.045}s">${c.replace(/[&<>]/g, "")}</span>`
    ).join("");
  }

  /* ---------- scroll reveal ---------- */
  const groups = [".hero .role", ".hero .heroGrid > div > p", ".facts div", ".hero .btns", ".panel",
    ".band h2", ".lede", ".filters", ".case", ".card", ".skills > div", ".certs li", ".contact p", ".contact .btns"];
  const els = [];
  groups.forEach(sel => document.querySelectorAll(sel).forEach((el, i) => {
    if (els.includes(el)) return;
    el.classList.add("rv");
    el.style.setProperty("--d", `${Math.min(i, 8) * 0.08}s`);
    els.push(el);
  }));
  if (reduce || !("IntersectionObserver" in window)) {
    els.forEach(e => e.classList.add("in"));
  } else {
    const revealObs = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); revealObs.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach(e => revealObs.observe(e));
  }

  /* ---------- count-up figures ---------- */
  document.querySelectorAll(".facts b").forEach(b => {
    const m = b.textContent.trim().match(/^(\d+)(.*)$/);
    if (!m || reduce) return;
    const end = +m[1], rest = m[2], start = end > 1000 ? end - 30 : 0;
    const countObs = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return;
      countObs.disconnect();
      const t0 = performance.now();
      const step = now => {
        const k = Math.min(1, (now - t0) / 1100), v = Math.round(start + (end - start) * (1 - Math.pow(1 - k, 3)));
        b.textContent = v + rest;
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
    countObs.observe(b);
  });

  /* ---------- story guide ---------- */
  const stops = [
    { el: document.querySelector(".hero"), text: "Hi, I'm Gowtham, a data analyst in Dublin. Let me show you around. Tap Next, or just scroll." },
    { el: document.getElementById("about"), text: "I think in SQL, so here's my career as a query. Watch it run, then keep scrolling." },
    { el: document.getElementById("work"), text: "At Vhi I own the reporting for a member-enrolment programme. At HSBC I led a team of four analysts. Here's what I built and what changed." },
    { el: document.getElementById("projects"), text: "These are public versions of the problems I solve at work, built on open data. Filter them by tool." },
    { el: document.getElementById("skills"), text: "My daily kit: SQL, Python, Tableau and Power BI. I also make sure the reports land on time, every week." },
    { el: document.getElementById("contact"), text: "That's the tour! If you need an analyst who turns data into decisions, let's talk." }
  ].filter(s => s.el);
  if (!stops.length) return;

  const SUIT = "#1d2742", SKIN = "#b07a52", SKIN2 = "#9c6844", HAIR = "#17120f";
  const svg = `
  <svg viewBox="0 0 120 160" aria-hidden="true"><g class="bob">
    <ellipse cx="60" cy="156" rx="34" ry="4" fill="#000" opacity=".15"/>
    <path d="M20 156c0-30 15-50 40-50s40 20 40 50z" fill="${SUIT}"/>
    <path d="M48 106l12 30 12-30z" fill="#f4f6fb"/>
    <path d="M57 110h6l2 6-5 26-5-26z" fill="#141a2e"/>
    <path d="M47 106l13 22-8 6-9-24zM73 106l-13 22 8 6 9-24z" fill="#2a3558"/>
    <rect x="53" y="92" width="14" height="16" rx="5" fill="${SKIN2}"/>
    <g class="arm"><path d="M88 114c8-4 14-14 16-27" stroke="${SUIT}" stroke-width="12" stroke-linecap="round" fill="none"/>
      <path d="M100 92l7 2" stroke="#f4f6fb" stroke-width="4" stroke-linecap="round"/>
      <circle cx="104" cy="83" r="7" fill="${SKIN}"/></g>
    <path d="M32 116c-6 8-8 18-6 26" stroke="${SUIT}" stroke-width="12" stroke-linecap="round" fill="none"/>
    <g transform="translate(12 128) rotate(-8)"><rect width="30" height="22" rx="3" fill="#fff" stroke="#c9d3f5"/>
      <g class="barc" fill="var(--cob)"><rect x="5" y="9" width="5" height="10"/><rect x="12.5" y="5" width="5" height="14"/><rect x="20" y="11" width="5" height="8"/></g></g>
    <circle cx="27" cy="140" r="6" fill="${SKIN}"/>
    <ellipse cx="60" cy="61" rx="24" ry="28" fill="${SKIN}"/>
    <ellipse cx="36" cy="63" rx="4" ry="6.5" fill="${SKIN2}"/><ellipse cx="84" cy="63" rx="4" ry="6.5" fill="${SKIN2}"/>
    <path d="M36 60c-1 19 9 31 24 31s25-12 24-31c-2 8-5 12-9 13-4-3-9-4-15-4s-11 1-15 4c-4-1-7-5-9-13z" fill="${HAIR}"/>
    <path d="M49 72c4-3 18-3 22 0-3 2-7 2-11 1-4 1-8 1-11-1z" fill="${HAIR}"/>
    <ellipse class="mouth" cx="60" cy="77.5" rx="4.6" ry="2" fill="#5a2a22"/>
    <path d="M35 56c-4-22 9-34 27-33 15 1 25 10 23 30-2-6-5-10-9-12-8 3-20 2-30-4-4 5-8 11-11 19z" fill="${HAIR}"/>
    <path d="M44 31c8-6 22-7 32-1-10-1-20 1-27 6z" fill="#2a221d"/>
    <path d="M43 51c3-2.4 8-2.6 11-.6M66 50.4c3-2 8-1.8 11 .6" stroke="${HAIR}" stroke-width="2.8" stroke-linecap="round" fill="none"/>
    <ellipse cx="49.5" cy="58" rx="2.6" ry="3" fill="${HAIR}"/><ellipse cx="70.5" cy="58" rx="2.6" ry="3" fill="${HAIR}"/>
    <circle cx="50.4" cy="57" r=".9" fill="#fff"/><circle cx="71.4" cy="57" r=".9" fill="#fff"/>
    <g class="lids" fill="${SKIN}"><rect x="44" y="53" width="11" height="9"/><rect x="65" y="53" width="11" height="9"/></g>
    <path d="M60 59c-1 4-2 7-3 9 2 1 4 1 6 0" stroke="${SKIN2}" stroke-width="1.8" stroke-linecap="round" fill="none"/>
  </g></svg>`;

  const g = document.createElement("div");
  g.id = "guide";
  g.innerHTML = `
    <div class="g-bubble" role="status" aria-live="polite">
      <p></p>
      <div class="g-ctl"><button class="ghost" data-a="hide" aria-label="Hide guide">Hide</button><small></small><button data-a="next">Next</button></div>
    </div>
    <button class="g-buddy waving" aria-label="Show or hide the story guide">${svg}</button>`;
  document.body.appendChild(g);

  const bubble = g.querySelector(".g-bubble"), para = bubble.querySelector("p"), count = bubble.querySelector("small");
  const nextBtn = bubble.querySelector('[data-a="next"]'), buddy = g.querySelector(".g-buddy");
  let current = -1, timer = null;

  const say = i => {
    if (i === current) return;
    current = i;
    clearInterval(timer);
    const text = stops[i].text;
    count.textContent = `${i + 1} / ${stops.length}`;
    nextBtn.textContent = i === stops.length - 1 ? "Back to top" : "Next";
    bubble.classList.remove("done");
    buddy.classList.remove("waving"); void buddy.offsetWidth;
    if (i === 0 || i === stops.length - 1) buddy.classList.add("waving");
    if (reduce) { para.textContent = text; bubble.classList.add("done"); return; }
    let n = 0;
    para.textContent = "";
    buddy.classList.add("talk");
    timer = setInterval(() => {
      n += 2;
      para.textContent = text.slice(0, n);
      if (n >= text.length) { clearInterval(timer); buddy.classList.remove("talk"); bubble.classList.add("done"); }
    }, 28);
  };

  let hidden = false;
  try { hidden = localStorage.getItem("guideHidden") === "1"; } catch (e) {}
  const setHidden = h => {
    hidden = h;
    bubble.classList.toggle("hidden", h);
    try { localStorage.setItem("guideHidden", h ? "1" : "0"); } catch (e) {}
    if (!h) { const i = current; current = -1; say(Math.max(i, 0)); }
  };
  if (hidden) bubble.classList.add("hidden");

  buddy.addEventListener("click", () => setHidden(!hidden));
  bubble.addEventListener("click", e => {
    const a = e.target.closest("button")?.dataset.a;
    if (a === "hide") setHidden(true);
    if (a === "next") {
      const to = current >= stops.length - 1 ? 0 : current + 1;
      stops[to].el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      say(to);
    }
  });

  const visible = new Map();
  const stopObs = new IntersectionObserver(entries => {
    entries.forEach(e => visible.set(e.target, e.isIntersecting ? e.intersectionRect.height : 0));
    let best = 0, bestR = -1;
    stops.forEach((s, i) => { const r = visible.get(s.el) || 0; if (r > bestR) { bestR = r; best = i; } });
    if (bestR > 0 && !hidden) say(best);
  }, { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] });
  stops.forEach(s => stopObs.observe(s.el));

  setTimeout(() => { if (!hidden && current < 0) say(0); }, reduce ? 0 : 900);
})();

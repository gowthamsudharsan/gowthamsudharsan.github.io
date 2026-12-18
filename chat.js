/* Chat assistant for the portfolio. Runs entirely in the browser: no server, nothing stored or sent
   anywhere unless the visitor chooses to email or message Gowtham. Edit the facts in KB below. */
(() => {
  const EMAIL = "gowthamreddy710@gmail.com";
  const LINKEDIN = "https://www.linkedin.com/in/gowtham-sudharsan";
  const GITHUB = "https://github.com/gowthamsudharsan";
  const a = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

  /* ---------- knowledge base: keywords -> answer ---------- */
  const KB = [
    { id: "greet", keys: ["hi", "hello", "hey", "hiya", "morning", "afternoon", "evening"],
      answer: "Hi! I can tell you about Gowtham's experience, skills, AI work and projects, or help you get in touch. What would you like to know?",
      chips: ["Why hire Gowtham?", "Experience", "Is he available?", "Connect with Gowtham"] },
    { id: "why", keys: ["why", "hire", "stand", "standout", "different", "unique", "strength", "strengths", "best", "value", "impact", "achievement", "achievements", "results"],
      answer: `Here's what sets Gowtham apart, all from real roles:
        <ul><li><b>Data people can trust:</b> raised accuracy from 83% to 96% across 5.8M+ customer records at HSBC, cutting about 100,000 data exceptions to 15,000.</li>
        <li><b>Automation:</b> turned a 2–3 hour weekly data load into a 1–2 minute Python job at Vhi, and built a scorecard that saves about 3 hours a week for around 10 users.</li>
        <li><b>Adoption:</b> another team asked to adopt his scorecard design.</li>
        <li><b>AI builder:</b> builds Microsoft Copilot agents and checks every AI output.</li>
        <li><b>Leadership:</b> led four analysts at HSBC and was named best performer for 2024.</li></ul>`,
      chips: ["AI and Copilot work", "Experience", "Connect with Gowtham"] },
    { id: "skills", keys: ["skills", "skill", "tools", "tool", "tech", "stack", "sql", "python", "tableau", "power", "bi", "powerbi", "excel", "qlik", "alteryx", "pandas", "databricks", "dax", "etl", "oracle"],
      answer: `<ul><li><b>Query and code:</b> SQL (Oracle), Python (pandas, NumPy), Excel (Power Query)</li>
        <li><b>BI and dashboards:</b> Tableau, Power BI, Qlik Sense</li>
        <li><b>AI and automation:</b> Microsoft Copilot, Copilot agents, AI-assisted SQL and Python</li>
        <li><b>Data prep and ETL:</b> Alteryx, Tableau Prep, Azure Databricks fundamentals</li>
        <li><b>Ways of working:</b> stakeholder reporting, SLAs, documentation, Jira and Confluence</li></ul>`,
      chips: ["Certifications", "AI and Copilot work", "Projects"] },
    { id: "experience", keys: ["experience", "background", "career", "years", "worked", "jobs", "history", "roles", "summary", "tell me about him"],
      answer: `Gowtham is a data analyst with over two years' experience across banking, health insurance and retail:
        <ul><li><b>Vhi Healthcare</b>, Dublin (Jun 2026 to Dec 2026): Data Analyst, Strategic Healthcare Efficiencies.</li>
        <li><b>SuperValu</b>, Dublin (2025–2026): Sales Assistant, promoted to Trainee Manager.</li>
        <li><b>HSBC</b>, Bengaluru (Oct 2022–Jul 2024): Data Analyst, Business Consulting, leading a team of four.</li></ul>
        He also has an MSc in Data Analytics from the National College of Ireland.`,
      chips: ["Vhi Healthcare", "HSBC", "Skills"] },
    { id: "vhi", keys: ["vhi", "current", "currently", "do now", "doing now", "right now", "healthcare", "health", "insurance", "enrolment", "programme", "tableau dashboards"],
      answer: "Most recently, at Vhi Healthcare (Jun to Dec 2026), Gowtham owned the weekly reporting for a member-enrolment programme, tracking every stage from first call to onboarding. He coordinated data from three operational teams with agreed SLAs, built weekly Tableau dashboards for leaders and operational teams, automated the weekly data load in Python, built an automated scorecard, and built Copilot agents. He presented insights to senior stakeholders, including the Chief Clinical Officer.",
      chips: ["AI and Copilot work", "HSBC", "Connect with Gowtham"] },
    { id: "hsbc", keys: ["hsbc", "bank", "banking", "bengaluru", "bangalore", "india", "consulting", "finance", "financial"],
      answer: "At HSBC in Bengaluru (Oct 2022–Jul 2024), Gowtham was a Data Analyst in Business Consulting. He led and mentored a team of four analysts, raised data accuracy from 83% to 96% across 5.8M+ customer records, produced MI packs for senior stakeholders, and was named best performer for 2024. He also helped organise the HSBC Data Summit 2024.",
      chips: ["Leadership", "Skills", "Why hire Gowtham?"] },
    { id: "retail", keys: ["supervalu", "retail", "supermarket", "store", "shop", "manager", "trainee"],
      answer: "After his MSc, Gowtham worked at SuperValu in Dublin. He was promoted from Sales Assistant to Trainee Manager within six months and awarded Best Employee. It gave him a hands-on view of how retail runs: stock, rosters, promotions and the numbers behind a store.",
      chips: ["Experience", "Why hire Gowtham?"] },
    { id: "leader", keys: ["lead", "leader", "leadership", "team", "manage", "managed", "mentor", "mentored", "stakeholder", "stakeholders", "communication", "present", "presented"],
      answer: "Gowtham led and mentored four analysts at HSBC and was named best performer for 2024. He was also lead organiser for diversity and inclusion events there. At Vhi he coordinated three operational teams and presented findings to senior stakeholders, including the Chief Clinical Officer.",
      chips: ["HSBC", "Connect with Gowtham"] },
    { id: "ai", keys: ["ai", "copilot", "agent", "agents", "automation", "automate", "automated", "llm", "gpt", "genai", "machine", "transcription", "transcriptions"],
      answer: "At Vhi, Gowtham used Microsoft Copilot every day to draft and review SQL and Python. He also built Copilot agents that automate everyday tasks and summarise call transcriptions. He checks every AI output before it reaches a report, which matters in healthcare and banking.",
      chips: ["Why hire Gowtham?", "Projects", "Connect with Gowtham"] },
    { id: "projects", keys: ["project", "projects", "portfolio", "github", "examples", "his work", "show me", "dashboard", "dashboards", "code"],
      answer: `His public projects use open data, so no company data is shared. They include SQL Quest, a live game he built with Claude AI and gen AI tools that teaches SQL from zero to window functions, with a story and an animation for every level (${a("sql-quest/", "play it")}), AI Quest, a game teaching AI for data analytics with hands-on ML labs (${a("ai-quest/", "play it")}), ML Quest, a game that starts from zero and explains every core machine learning model with live animations and step-by-step Python (${a("ml-quest/", "play it")}), AI Quest: Building with AI, a sequel that takes beginners from zero AI knowledge to building real AI systems, from neural networks and LLMs to RAG, agents, evaluation, guardrails, cost, Azure and CI/CD (${a("ai-quest-build/", "play it")}), plus finished projects on GitHub: credit card fraud detection with Spark, MongoDB and Azure, a Primark US sales and BI strategy in Tableau and Salesforce, weather vs crop production and food prices in Power BI, vehicle detection in bad weather with YOLOv7 and ResNet50, and machine learning projects on credit card approval, forecasting, shipping costs and review sentiment. See the Projects section on this page, or his ${a(GITHUB, "GitHub")}.`,
      chips: ["Skills", "Connect with Gowtham"] },
    { id: "certs", keys: ["certification", "certifications", "certified", "certificate", "certificates", "qualification", "qualifications"],
      answer: "Gowtham is a Salesforce Certified Tableau Data Analyst (2026) and also holds Tableau Desktop II and Tableau Prep I (Salesforce), AI for Data Analysis (Google), Fundamentals of Azure Databricks, Mastering Advanced SQL Queries (Coursera), and LinkedIn Learning certificates in Alteryx, Python and machine learning.",
      chips: ["Education", "Skills"] },
    { id: "edu", keys: ["education", "degree", "masters", "msc", "university", "college", "nci", "study", "studied", "graduate", "engineering"],
      answer: "Gowtham has an MSc in Data Analytics (2:1) from the National College of Ireland (2025) and a BE in Electronics and Communication.",
      chips: ["Certifications", "Experience"] },
    { id: "avail", keys: ["available", "availability", "start", "notice", "open", "looking", "location", "located", "based", "dublin", "ireland", "remote", "hybrid", "onsite", "relocate", "visa", "stamp", "permit", "sponsorship", "eligible", "right"],
      answer: "Gowtham is based in Dublin and open to data analyst, BI, insights and reporting roles in Ireland: on-site, hybrid or remote. He holds Stamp 1G, which allows him to work full-time in Ireland. For start dates, the quickest way is to ask him directly.",
      chips: ["Connect with Gowtham", "Why hire Gowtham?"] },
    { id: "salary", keys: ["salary", "pay", "rate", "compensation", "expectations", "expected", "money", "package"],
      answer: "That's best discussed with Gowtham directly. Want me to help you send him a message?",
      chips: ["Connect with Gowtham", "Is he available?"] },
    { id: "cv", keys: ["cv", "resume", "résumé"],
      answer: "Gowtham can send you his latest CV. Leave your details and I'll prepare an email to him asking for it, or message him on LinkedIn.",
      chips: ["Request his CV", "Open LinkedIn"] },
    { id: "bot", keys: ["who are you", "are you a", "bot", "assistant", "human", "real", "chatgpt"],
      answer: "I'm Gowtham's portfolio assistant. I answer from the facts on this site and can help you contact him. For anything I can't answer, he's happy to hear from you directly.",
      chips: ["Connect with Gowtham", "Why hire Gowtham?"] },
    { id: "thanks", keys: ["thanks", "thank", "cheers", "great", "brilliant", "perfect", "ok", "okay", "cool", "nice"],
      answer: "You're welcome! Anything else you'd like to know, or shall I help you get in touch?",
      chips: ["Connect with Gowtham", "Projects"] },
    { id: "bye", keys: ["bye", "goodbye", "later"],
      answer: `Thanks for stopping by! You can always reach Gowtham at ${a("mailto:" + EMAIL, EMAIL)}.`, chips: [] }
  ];
  const CHIP_MAP = {
    "Why hire Gowtham?": "why", "Experience": "experience", "Vhi Healthcare": "vhi", "HSBC": "hsbc",
    "Skills": "skills", "AI and Copilot work": "ai", "Projects": "projects", "Certifications": "certs",
    "Education": "edu", "Is he available?": "avail", "Leadership": "leader"
  };
  const CONNECT_WORDS = ["connect", "contact", "reach", "email", "mail", "message", "call", "phone", "interview", "meet", "meeting", "chat", "talk", "touch", "linkedin", "role", "opportunity", "vacancy", "position", "recruit", "recruiter", "recruiting"];

  const words = t => t.toLowerCase().replace(/[^a-z0-9éÀ-ÿ\s]/g, " ").split(/\s+/).filter(Boolean);
  const match = text => {
    const w = words(text);
    let best = null, bestScore = 0;
    for (const item of KB) {
      let score = 0;
      for (const k of item.keys) {
        if (k.includes(" ")) { if (text.toLowerCase().includes(k)) score += 2; }
        else if (w.includes(k)) score += 1.5;
        else if (k.length > 4 && w.some(x => x.length > 4 && (x.startsWith(k.slice(0, 5)) || k.startsWith(x.slice(0, 5))))) score += 0.8;
      }
      if (score > bestScore) { bestScore = score; best = item; }
    }
    const wantsConnect = w.some(x => CONNECT_WORDS.includes(x)) && !["what", "which"].includes(w[0]);
    return { item: bestScore >= 1 ? best : null, wantsConnect, score: bestScore };
  };

  /* ---------- styles ---------- */
  const css = `
  .cb-btn{position:fixed;right:18px;bottom:18px;z-index:40;width:60px;height:60px;border-radius:50%;border:0;cursor:pointer;background:var(--cob);color:var(--cobInk);box-shadow:0 12px 30px -10px color-mix(in srgb,var(--cob) 70%,#000);display:grid;place-items:center;transition:transform .2s}
  .cb-btn:hover{transform:scale(1.06)}
  .cb-btn svg{width:28px;height:28px}
  .cb-btn .dot{position:absolute;top:6px;right:6px;width:12px;height:12px;border-radius:50%;background:#2fd17a;border:2px solid var(--cob)}
  .cb-hint{position:fixed;right:88px;bottom:30px;z-index:40;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:8px 12px;font:500 14px/1.3 Inter,system-ui,sans-serif;box-shadow:0 10px 24px -14px rgba(0,0,0,.5);cursor:pointer;transition:opacity .3s,transform .3s}
  .cb-hint.gone{opacity:0;transform:translateX(8px);pointer-events:none}
  .cb-panel{position:fixed;right:18px;bottom:90px;z-index:41;width:min(380px,calc(100vw - 24px));height:min(560px,calc(100vh - 120px));display:flex;flex-direction:column;background:var(--bg);color:var(--ink);border:1px solid var(--line);border-radius:16px;box-shadow:0 30px 60px -20px rgba(0,0,0,.55);overflow:hidden;font:15px/1.5 Inter,system-ui,sans-serif;transform-origin:100% 100%;transition:transform .2s cubic-bezier(.2,.8,.2,1.1),opacity .2s}
  .cb-panel[hidden]{display:flex;transform:scale(.85);opacity:0;pointer-events:none;visibility:hidden}
  .cb-head{display:flex;align-items:center;gap:10px;padding:12px 14px;background:var(--cob);color:var(--cobInk)}
  .cb-head b{font:600 16px "Space Grotesk",Inter,sans-serif;display:block}
  .cb-head small{opacity:.85;font-size:12px}
  .cb-av{width:34px;height:34px;border-radius:50%;background:var(--cobInk);color:var(--cob);display:grid;place-items:center;font:700 14px Inter,sans-serif;flex:none}
  .cb-x{margin-left:auto;background:none;border:0;color:inherit;font-size:24px;line-height:1;cursor:pointer;width:36px;height:36px;border-radius:8px}
  .cb-x:hover{background:color-mix(in srgb,var(--cobInk) 15%,transparent)}
  .cb-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}
  .cb-m{max-width:86%;padding:9px 12px;border-radius:14px;word-wrap:break-word}
  .cb-m.bot{align-self:flex-start;background:var(--zone);border:1px solid var(--line);border-bottom-left-radius:4px}
  .cb-m.me{align-self:flex-end;background:var(--cob);color:var(--cobInk);border-bottom-right-radius:4px}
  .cb-m ul{margin:6px 0 0;padding-left:18px}.cb-m li{margin-bottom:4px}
  .cb-m a{color:var(--cob);font-weight:600}
  .cb-m.me a{color:inherit}
  .cb-typing{align-self:flex-start;display:flex;gap:4px;padding:12px;background:var(--zone);border:1px solid var(--line);border-radius:14px}
  .cb-typing i{width:6px;height:6px;border-radius:50%;background:var(--mute);animation:cbDot 1s infinite}
  .cb-typing i:nth-child(2){animation-delay:.15s}.cb-typing i:nth-child(3){animation-delay:.3s}
  @keyframes cbDot{50%{transform:translateY(-4px);opacity:.5}}
  .cb-chips{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:100%}
  .cb-chips button,.cb-act{border:1px solid var(--cob);background:var(--bg);color:var(--cob);border-radius:999px;padding:6px 12px;font:600 13px Inter,sans-serif;cursor:pointer;text-decoration:none;display:inline-block}
  .cb-chips button:hover,.cb-act:hover{background:var(--cob);color:var(--cobInk)}
  .cb-act.primary{background:var(--cob);color:var(--cobInk)}
  .cb-form{display:flex;gap:8px;padding:10px;border-top:1px solid var(--line)}
  .cb-form input{flex:1;min-width:0;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;padding:10px 12px;font:15px Inter,sans-serif}
  .cb-form input:focus{outline:2px solid var(--cob);outline-offset:0;border-color:var(--cob)}
  .cb-form button{border:0;background:var(--cob);color:var(--cobInk);border-radius:10px;padding:0 14px;font:600 14px Inter,sans-serif;cursor:pointer}
  .cb-note{font-size:11px;color:var(--mute);text-align:center;padding:0 10px 8px}
  .cb-btn:focus-visible,.cb-x:focus-visible,.cb-chips button:focus-visible,.cb-act:focus-visible{outline:3px solid var(--cob);outline-offset:2px}
  @media(max-width:600px){.cb-panel{right:12px;left:12px;width:auto;bottom:84px;height:calc(100vh - 110px)}.cb-btn{width:54px;height:54px;right:14px;bottom:14px}.cb-hint{right:76px;bottom:24px}}
  @media(prefers-reduced-motion:reduce){.cb-panel,.cb-btn,.cb-hint{transition:none}.cb-typing i{animation:none}}
  @media print{.cb-btn,.cb-panel,.cb-hint{display:none}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- markup ---------- */
  const root = document.createElement("div");
  root.innerHTML = `
    <div class="cb-hint" role="button" tabindex="0">Questions about Gowtham? Ask me</div>
    <button class="cb-btn" aria-label="Open chat with Gowtham's assistant" aria-expanded="false" aria-controls="cbPanel">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/></svg>
      <span class="dot" aria-hidden="true"></span>
    </button>
    <section class="cb-panel" id="cbPanel" role="dialog" aria-label="Chat with Gowtham's assistant" hidden>
      <div class="cb-head"><div class="cb-av" aria-hidden="true">GS</div><div><b>Ask about Gowtham</b><small>Portfolio assistant · usually answers instantly</small></div>
        <button class="cb-x" aria-label="Close chat">&times;</button></div>
      <div class="cb-log" role="log" aria-live="polite"></div>
      <form class="cb-form" autocomplete="off"><input type="text" aria-label="Type your message" placeholder="Ask about experience, skills, availability…" maxlength="400"><button type="submit">Send</button></form>
      <div class="cb-note">Nothing you type is stored. Messages are only sent if you choose to email or message Gowtham.</div>
    </section>`;
  document.body.appendChild(root);

  const btn = root.querySelector(".cb-btn"), panel = root.querySelector(".cb-panel"), hint = root.querySelector(".cb-hint");
  const log = root.querySelector(".cb-log"), form = root.querySelector(".cb-form"), input = form.querySelector("input");
  const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let started = false;

  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const addMe = text => { const d = document.createElement("div"); d.className = "cb-m me"; d.textContent = text; log.appendChild(d); scroll(); };
  const clearChips = () => log.querySelectorAll(".cb-chips").forEach(c => c.remove());
  const addChips = (list, html) => {
    if (!list.length && !html) return;
    const c = document.createElement("div"); c.className = "cb-chips";
    c.innerHTML = (html || "") + list.map(t => `<button type="button" data-chip="${esc(t)}">${esc(t)}</button>`).join("");
    log.appendChild(c); scroll();
  };
  const addBot = (html, chips = [], extra = "") => new Promise(res => {
    clearChips();
    const t = document.createElement("div"); t.className = "cb-typing"; t.innerHTML = "<i></i><i></i><i></i>";
    log.appendChild(t); scroll();
    setTimeout(() => {
      t.remove();
      const d = document.createElement("div"); d.className = "cb-m bot"; d.innerHTML = html; log.appendChild(d);
      addChips(chips, extra); scroll(); res();
    }, reduce ? 0 : 450);
  });

  /* ---------- connect flow ---------- */
  let flow = null; // {step, name, email, company, message, purpose}
  const startConnect = (purpose = "connect") => {
    flow = { step: "name", purpose };
    const lead = purpose === "cv" ? "Happy to help you get Gowtham's CV." : "Great, let's get you in touch with Gowtham.";
    addBot(`${lead} What's your name?`, [], `<a class="cb-act" href="${LINKEDIN}" target="_blank" rel="noopener">Or message him on LinkedIn</a>`);
  };
  const mailtoLink = () => {
    const who = flow.company ? `${flow.name} (${flow.company})` : flow.name;
    const subject = flow.purpose === "cv" ? `CV request from ${who}` : `Portfolio enquiry from ${who}`;
    const body = `Hi Gowtham,\n\n${flow.message}\n\nName: ${flow.name}\nEmail: ${flow.email}${flow.company ? `\nCompany / role: ${flow.company}` : ""}\n\nSent from your portfolio chat.`;
    return `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  const flowStep = text => {
    const t = text.trim();
    if (/^(cancel|stop|never ?mind|quit)$/i.test(t)) { flow = null; return addBot("No problem. What else would you like to know?", ["Why hire Gowtham?", "Skills", "Connect with Gowtham"]); }
    if (flow.step === "name") {
      flow.name = t.slice(0, 80); flow.step = "email";
      return addBot(`Thanks, ${esc(flow.name.split(" ")[0])}. What's the best email to reach you on?`);
    }
    if (flow.step === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(t)) return addBot("That doesn't look like an email address. Could you check it? (Type <b>cancel</b> to stop.)");
      flow.email = t; flow.step = "company";
      return addBot("Which company or role is this about? (Type <b>skip</b> if you'd rather not say.)", ["skip"]);
    }
    if (flow.step === "company") {
      flow.company = /^skip$/i.test(t) ? "" : t.slice(0, 120); flow.step = "message";
      const ask = flow.purpose === "cv" ? "Anything you'd like to add to your CV request? (Or type <b>skip</b>.)" : "What would you like to say to Gowtham? For example, the role, or a good time to talk.";
      return addBot(ask, flow.purpose === "cv" ? ["skip"] : []);
    }
    if (flow.step === "message") {
      flow.message = /^skip$/i.test(t) ? (flow.purpose === "cv" ? "Could you please send me your latest CV?" : "I'd like to connect about a possible opportunity.") : t.slice(0, 1500);
      if (flow.purpose === "cv" && !/^skip$/i.test(t)) flow.message = "Could you please send me your latest CV?\n\n" + flow.message;
      const summary = `<b>Ready to send</b><br>Name: ${esc(flow.name)}<br>Email: ${esc(flow.email)}${flow.company ? `<br>Company / role: ${esc(flow.company)}` : ""}<br>Message: ${esc(flow.message).replace(/\n/g, "<br>")}`;
      const link = mailtoLink();
      const actions = `<a class="cb-act primary" href="${esc(link)}">Send email to Gowtham</a><a class="cb-act" href="${LINKEDIN}" target="_blank" rel="noopener">Message on LinkedIn</a><button type="button" data-copy="1">Copy his email</button>`;
      flow = null;
      return addBot(summary + "<br><br>Tap below to open your email app with this message ready. Gowtham usually replies within a day or two.", [], actions);
    }
  };

  /* ---------- answering ---------- */
  const looksLikeQuestion = t => /\?\s*$/.test(t) || /^(what|how|why|when|where|which|who|does|do|is|are|can|could|has|have|tell)\b/i.test(t.trim());
  const reply = text => {
    // A question typed mid-form ends the form and gets answered instead of being taken as a name or message.
    if (flow && ["name", "company"].includes(flow.step) && looksLikeQuestion(text) && !/^skip$/i.test(text)) flow = null;
    if (flow) return flowStep(text);
    const chipId = CHIP_MAP[text];
    if (chipId) { const it = KB.find(k => k.id === chipId); return addBot(it.answer, it.chips); }
    if (text === "Connect with Gowtham") return startConnect();
    if (text === "Request his CV") return startConnect("cv");
    if (text === "Open LinkedIn") { window.open(LINKEDIN, "_blank", "noopener"); return addBot(`Opened ${a(LINKEDIN, "Gowtham's LinkedIn")} in a new tab.`, ["Why hire Gowtham?", "Connect with Gowtham"]); }
    const { item, wantsConnect, score } = match(text);
    if (item && item.id === "cv") return addBot(item.answer, item.chips);
    if (wantsConnect && (!item || score < 2.5 || ["greet", "thanks"].includes(item.id))) return startConnect();
    if (item) return addBot(item.answer, wantsConnect ? ["Connect with Gowtham", ...item.chips.filter(c => c !== "Connect with Gowtham")].slice(0, 4) : item.chips);
    return addBot("I'm not sure about that one, but Gowtham can answer it himself. Here's what I can help with:", ["Why hire Gowtham?", "Experience", "Skills", "Is he available?", "Connect with Gowtham"]);
  };

  const open = () => {
    panel.hidden = false; btn.setAttribute("aria-expanded", "true"); hint.classList.add("gone");
    document.body.classList.add("chat-open"); document.dispatchEvent(new Event("chat:open"));
    try { sessionStorage.setItem("cbSeen", "1"); } catch (e) {}
    if (!started) {
      started = true;
      addBot("Hi! I'm Gowtham's portfolio assistant. Ask me anything about his experience, skills or availability, or I can help you get in touch.",
        ["Why hire Gowtham?", "Experience", "Skills", "AI and Copilot work", "Is he available?", "Connect with Gowtham"]);
    }
    setTimeout(() => input.focus(), 50);
  };
  const close = () => { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); document.body.classList.remove("chat-open"); btn.focus(); };

  btn.addEventListener("click", () => panel.hidden ? open() : close());
  hint.addEventListener("click", open);
  hint.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  root.querySelector(".cb-x").addEventListener("click", close);
  panel.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const t = input.value.trim(); if (!t) return;
    input.value = ""; addMe(t); reply(t);
  });
  log.addEventListener("click", e => {
    const chip = e.target.closest("[data-chip]");
    if (chip) { const t = chip.dataset.chip; addMe(t); reply(t); return; }
    const cp = e.target.closest("[data-copy]");
    if (cp) {
      const done = () => { cp.textContent = "Copied!"; setTimeout(() => (cp.textContent = "Copy his email"), 1600); };
      if (navigator.clipboard) navigator.clipboard.writeText(EMAIL).then(done, () => (cp.textContent = EMAIL)); else cp.textContent = EMAIL;
    }
  });

  // Let other parts of the page open the chat (e.g. the contact section button).
  document.querySelectorAll("[data-open-chat]").forEach(el => el.addEventListener("click", e => { e.preventDefault(); open(); }));

  // Show the "Ask me" hint for a few seconds on first visit in this session.
  let seen = false; try { seen = sessionStorage.getItem("cbSeen") === "1"; } catch (e) {}
  if (seen) hint.classList.add("gone"); else setTimeout(() => hint.classList.add("gone"), 9000);
})();

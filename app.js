/* SC-900 Learning PWA
   Offline-first • Modules • Flashcards • Quiz • Search • Notes • Progress
*/

const STORAGE_KEY = "sc900_progress_v1";
const NOTES_KEY = "sc900_notes_v1";
const QUIZ_KEY = "sc900_lastscore_v1";

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

/** ---------- DATA (based on your provided skills measured) ---------- **/
const DATA = [
  {
    id: "concepts",
    title: "Describe concepts of security, compliance, and identity",
    weight: "10–15%",
    topics: [
      { id: "sec_comp_concepts", title: "Security and compliance concepts", desc: "Core goals: confidentiality, integrity, availability; compliance obligations and controls." },
      { id: "shared_responsibility", title: "Shared responsibility model", desc: "What Microsoft manages vs what customers manage (varies by IaaS/PaaS/SaaS)." },
      { id: "defense_in_depth", title: "Defense in depth", desc: "Layered security: identity, perimeter, network, compute, app, data." },
      { id: "zero_trust", title: "Zero Trust model", desc: "Verify explicitly, use least privilege, assume breach." },
      { id: "encryption_hashing", title: "Encryption and hashing", desc: "Encryption protects data confidentiality; hashing helps integrity and password storage." },
      { id: "compliance_concepts", title: "Compliance concepts", desc: "Standards/regulations, audits, risk management, governance frameworks." },
      { id: "identity_primary", title: "Identity as primary security perimeter", desc: "Identity controls access in cloud-first environments." },
      { id: "authentication", title: "Authentication", desc: "Proving who you are (password, MFA, biometrics, certificates)." },
      { id: "authorization", title: "Authorization", desc: "What you can do after authentication (roles, policies, permissions)." },
      { id: "id_providers", title: "Identity providers", desc: "Services that authenticate users (e.g., Azure AD / Entra ID) and issue tokens." },
      { id: "active_directory", title: "Active Directory", desc: "Directory service (on-prem) for identities, computers, policies, authentication." },
      { id: "federation", title: "Federation", desc: "Trust between identity systems enabling SSO across organizations." },
    ]
  },
  {
    id: "entra",
    title: "Describe capabilities of Microsoft Azure AD (Azure AD), part of Microsoft Entra",
    weight: "25–30%",
    topics: [
      { id: "describe_aad", title: "Azure AD / Microsoft Entra ID overview", desc: "Cloud identity and access management for users, apps, and devices." },
      { id: "aad_identities", title: "Azure AD identities", desc: "Users, groups, service principals, managed identities." },
      { id: "hybrid_identity", title: "Hybrid identity", desc: "Connect on-prem AD with cloud identity (sync/federation) for unified access." },
      { id: "external_identities", title: "External identity types", desc: "B2B collaboration, guest users, external partners." },

      { id: "auth_methods", title: "Authentication methods in Azure AD", desc: "Passwords, passwordless, FIDO2, Authenticator, certificates, etc." },
      { id: "mfa", title: "Multi-factor Authentication (MFA)", desc: "Extra verification step to reduce account compromise." },
      { id: "sspr", title: "Self-service password reset (SSPR)", desc: "Users reset passwords with verification methods and policy rules." },
      { id: "password_protection", title: "Password protection & management", desc: "Ban weak passwords, manage credentials securely." },

      { id: "conditional_access", title: "Conditional Access", desc: "Policy-based controls (device, location, risk, app) to allow/require MFA/block." },
      { id: "aad_roles", title: "Benefits of Azure AD roles", desc: "Pre-built admin roles to delegate tasks safely." },
      { id: "rbac", title: "Role-based access control (RBAC)", desc: "Assign permissions via roles at scope (tenant/subscription/resource)." },

      { id: "identity_governance", title: "Identity governance", desc: "Ensure the right people have the right access, for the right time." },
      { id: "entitlement_access_reviews", title: "Entitlement management & access reviews", desc: "Packages + reviews to manage and validate access." },
      { id: "pim", title: "Privileged Identity Management (PIM)", desc: "Just-in-time privileged access with approvals and auditing." },
      { id: "identity_protection", title: "Azure AD Identity Protection", desc: "Risk-based detection and remediation for identity threats." },
    ]
  },
  {
    id: "security",
    title: "Describe capabilities of Microsoft Security solutions",
    weight: "25–30%",
    topics: [
      { id: "ddos", title: "Azure DDoS Protection", desc: "Protects against volumetric and protocol attacks targeting public endpoints." },
      { id: "azure_firewall", title: "Azure Firewall", desc: "Managed network firewall for controlling inbound/outbound traffic." },
      { id: "waf", title: "Web Application Firewall (WAF)", desc: "Protects web apps from common attacks (e.g., injection) at the HTTP layer." },
      { id: "vnet_segmentation", title: "Network segmentation with Virtual Networks", desc: "Segment workloads using VNets/subnets and routing to reduce blast radius." },
      { id: "nsg", title: "Network Security Groups (NSGs)", desc: "Rules that allow/deny network traffic to subnets or NICs." },
      { id: "bastion_jit", title: "Azure Bastion & JIT access", desc: "Safer admin access without exposing RDP/SSH publicly; time-limited access." },
      { id: "azure_data_encryption", title: "Ways Azure encrypts data", desc: "Encryption at rest and in transit, key management (Key Vault concepts)." },

      { id: "cspm", title: "Cloud Security Posture Management (CSPM)", desc: "Assess and improve security posture through recommendations and policies." },
      { id: "defender_for_cloud", title: "Microsoft Defender for Cloud", desc: "Security posture + workload protection across cloud environments." },
      { id: "enhanced_defender", title: "Enhanced security features", desc: "Advanced threat protection features and improved recommendations." },
      { id: "security_baselines", title: "Security baselines for Azure", desc: "Standard configurations and best practices for secure deployments." },

      { id: "siem_soar", title: "SIEM and SOAR concepts", desc: "SIEM: collect/analyze logs; SOAR: automate response and playbooks." },
      { id: "sentinel", title: "Microsoft Sentinel capabilities", desc: "Cloud-native SIEM/SOAR for detection, investigation, automated response." },
      { id: "sentinel_integrated", title: "Integrated threat management", desc: "Connect data sources; analytics rules; incidents; automation." },

      { id: "m365_defender_services", title: "Microsoft 365 Defender services", desc: "Suite across endpoint, identity, email, apps; unified portal." },
      { id: "defender_o365", title: "Defender for Office 365", desc: "Protect against phishing, malicious attachments, unsafe links." },
      { id: "defender_endpoint", title: "Defender for Endpoint", desc: "Endpoint detection and response (EDR), vulnerability management." },
      { id: "defender_cloud_apps", title: "Defender for Cloud Apps", desc: "CASB capabilities for SaaS visibility, control, and threat protection." },
      { id: "defender_identity", title: "Defender for Identity", desc: "Detect identity-based threats, suspicious AD activities." },
      { id: "m365_portal", title: "Microsoft 365 Defender portal", desc: "Unified experience for incidents, alerts, hunting, and response." },
    ]
  },
  {
    id: "compliance",
    title: "Describe capabilities of Microsoft compliance solutions",
    weight: "25–30%",
    topics: [
      { id: "service_trust_portal", title: "Service Trust Portal offerings", desc: "Access compliance reports, audit documents, and trust resources." },
      { id: "privacy_principles", title: "Microsoft privacy principles", desc: "Principles guiding data handling and privacy protections." },

      { id: "purview_portal", title: "Microsoft Purview compliance portal", desc: "Central place for compliance management and policy configuration." },
      { id: "compliance_manager", title: "Compliance Manager", desc: "Assess compliance posture and manage improvement actions." },
      { id: "compliance_score", title: "Compliance score", desc: "Measure and improve compliance posture with recommended actions." },

      { id: "data_classification", title: "Data classification capabilities", desc: "Discover/classify data using labels, classifiers, and policies." },
      { id: "content_activity_explorer", title: "Content explorer & activity explorer", desc: "Visibility into labeled content and related activities." },
      { id: "sensitivity_labels", title: "Sensitivity labels & policies", desc: "Protect content with classification, encryption, and access restrictions." },
      { id: "dlp", title: "Data Loss Prevention (DLP)", desc: "Prevent sensitive data from leaving approved boundaries." },
      { id: "records_management", title: "Records Management", desc: "Manage records retention and disposition for compliance." },
      { id: "retention", title: "Retention policies & labels", desc: "Keep or delete content automatically based on rules and timelines." },

      { id: "insider_risk", title: "Insider Risk Management", desc: "Detect and act on risky behavior patterns inside the organization." },
      { id: "communication_compliance", title: "Communication compliance", desc: "Detect inappropriate communication and policy violations." },
      { id: "information_barriers", title: "Information barriers", desc: "Prevent communication between specific groups to reduce conflicts." },

      { id: "azure_policy", title: "Azure Policy", desc: "Govern resources with policy definitions, assignments, and compliance." },
      { id: "azure_blueprints", title: "Azure Blueprints", desc: "Package governance: policies, role assignments, templates for repeatable environments." },
      { id: "unified_data_governance", title: "Purview unified data governance", desc: "Data cataloging/governance concepts for visibility and control." },
    ]
  }
];

/** ---------- PROGRESS MODEL ---------- **/
function loadProgress(){
  try{
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  }catch{
    return {};
  }
}
function saveProgress(p){ localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); }

function allTopicIds(){
  const ids = [];
  for(const m of DATA) for(const t of m.topics) ids.push(`${m.id}.${t.id}`);
  return ids;
}

function calcPercent(progress){
  const ids = allTopicIds();
  const done = ids.filter(id => progress[id] === true).length;
  return { done, total: ids.length, pct: ids.length ? Math.round((done/ids.length)*100) : 0 };
}

function setProgressPill(){
  const p = loadProgress();
  const {done,total,pct} = calcPercent(p);
  $("#progressPill").textContent = `${pct}% complete (${done}/${total})`;
}

/** ---------- RENDER MODULES ---------- **/
function renderModules(){
  const progress = loadProgress();
  const root = $("#modulesRoot");
  root.innerHTML = "";

  for(const mod of DATA){
    const total = mod.topics.length;
    const done = mod.topics.filter(t => progress[`${mod.id}.${t.id}`] === true).length;

    const wrap = document.createElement("div");
    wrap.className = "module";

    const head = document.createElement("div");
    head.className = "moduleHead";
    head.innerHTML = `
      <div>
        <div class="moduleTitle">${escapeHtml(mod.title)}</div>
        <div class="moduleMeta">${mod.weight} • ${done}/${total} done</div>
      </div>
      <div class="pill">${Math.round((done/total)*100)}%</div>
    `;

    const body = document.createElement("div");
    body.className = "moduleBody";
    body.hidden = true;

    for(const topic of mod.topics){
      const id = `${mod.id}.${topic.id}`;
      const item = document.createElement("div");
      item.className = "topic";
      item.innerHTML = `
        <input type="checkbox" ${progress[id] ? "checked" : ""} data-topic="${id}" aria-label="Mark done" />
        <div>
          <div class="tTitle">${escapeHtml(topic.title)}</div>
          <div class="tDesc">${escapeHtml(topic.desc)}</div>
        </div>
      `;
      body.appendChild(item);
    }

    head.addEventListener("click", () => { body.hidden = !body.hidden; });

    wrap.appendChild(head);
    wrap.appendChild(body);
    root.appendChild(wrap);
  }

  root.addEventListener("change", (e) => {
    const cb = e.target;
    if(!(cb instanceof HTMLInputElement)) return;
    const id = cb.dataset.topic;
    if(!id) return;
    const progress = loadProgress();
    progress[id] = cb.checked;
    saveProgress(progress);
    setProgressPill();
    renderModules(); // update percentages
    buildSearchIndex(); // keep search reflecting progress
  }, { once: true }); // prevent stacking listeners
}

/** ---------- SEARCH ---------- **/
let SEARCH_INDEX = [];
function buildSearchIndex(){
  const progress = loadProgress();
  SEARCH_INDEX = [];
  for(const mod of DATA){
    for(const t of mod.topics){
      SEARCH_INDEX.push({
        domainId: mod.id,
        domainTitle: mod.title,
        id: `${mod.id}.${t.id}`,
        title: t.title,
        desc: t.desc,
        done: progress[`${mod.id}.${t.id}`] === true
      });
    }
  }
}

function runSearch(q){
  q = (q || "").trim().toLowerCase();
  const out = $("#searchResults");
  out.innerHTML = "";
  if(!q){
    out.innerHTML = `<div class="muted">Type to search the skills list.</div>`;
    return;
  }
  const results = SEARCH_INDEX.filter(x =>
    (x.title + " " + x.desc + " " + x.domainTitle).toLowerCase().includes(q)
  ).slice(0, 20);

  if(results.length === 0){
    out.innerHTML = `<div class="muted">No matches. Try another keyword (e.g., MFA, DLP, Sentinel).</div>`;
    return;
  }

  for(const r of results){
    const div = document.createElement("div");
    div.className = "resultItem";
    div.innerHTML = `
      <div class="row">
        <div><b>${escapeHtml(r.title)}</b> <span class="muted">— ${escapeHtml(r.domainTitle)}</span></div>
        <span class="pill" style="border-color: rgba(34,48,73,.7); background: rgba(11,15,20,.25)">
          ${r.done ? "Done ✓" : "Not done"}
        </span>
      </div>
      <div class="muted" style="margin-top:6px">${escapeHtml(r.desc)}</div>
      <div style="margin-top:10px">
        <button class="btn ghost" data-jump="${r.domainId}">Open module</button>
      </div>
    `;
    out.appendChild(div);
  }

  out.querySelectorAll("button[data-jump]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      switchTab("modules");
      // open the matching module body
      const domainId = btn.dataset.jump;
      // find the module in DOM by matching the title text (simple)
      // better: re-render then expand first matching module
      setTimeout(()=>{
        const moduleHeads = $$("#modulesRoot .moduleHead");
        for(const head of moduleHeads){
          const title = head.querySelector(".moduleTitle")?.textContent || "";
          const mod = DATA.find(m=>m.id===domainId);
          if(mod && title === mod.title){
            head.click(); // expand
            head.scrollIntoView({behavior:"smooth", block:"start"});
            break;
          }
        }
      }, 50);
    });
  });
}

/** ---------- FLASHCARDS ---------- **/
function toFlashcards(){
  // Turn the topic list into Q/A cards.
  // Q: "What is X?" A: description
  const cardsByDomain = {};
  for(const mod of DATA){
    cardsByDomain[mod.id] = mod.topics.map(t => ({
      q: `What is ${t.title}?`,
      a: t.desc
    }));
  }
  return cardsByDomain;
}

let CARDS = toFlashcards();
let currentDomain = DATA[0].id;
let cardOrder = [];
let cardIndex = 0;

function initFlashDomains(){
  const sel = $("#flashDomain");
  sel.innerHTML = "";
  for(const mod of DATA){
    const opt = document.createElement("option");
    opt.value = mod.id;
    opt.textContent = mod.title;
    sel.appendChild(opt);
  }
  sel.value = currentDomain;
  sel.addEventListener("change", ()=>{
    currentDomain = sel.value;
    resetCards(false);
  });
}

function resetCards(shuffle=true){
  const arr = CARDS[currentDomain] || [];
  cardOrder = arr.map((_,i)=>i);
  if(shuffle) cardOrder.sort(()=>Math.random()-0.5);
  cardIndex = 0;
  $("#flashInner").classList.remove("flipped");
  showCard();
}

function showCard(){
  const arr = CARDS[currentDomain] || [];
  const total = arr.length;
  if(total === 0){
    $("#flashQ").textContent = "No cards";
    $("#flashA").textContent = "—";
    $("#cardCounter").textContent = "0 / 0";
    return;
  }
  const idx = cardOrder[cardIndex];
  const card = arr[idx];
  $("#flashQ").textContent = card.q;
  $("#flashA").textContent = card.a;
  $("#cardCounter").textContent = `${cardIndex+1} / ${total}`;
}

/** ---------- QUIZ ---------- **/
function initQuizDomains(){
  const sel = $("#quizDomain");
  sel.innerHTML = "";
  const all = document.createElement("option");
  all.value = "all";
  all.textContent = "All domains";
  sel.appendChild(all);

  for(const mod of DATA){
    const opt = document.createElement("option");
    opt.value = mod.id;
    opt.textContent = mod.title;
    sel.appendChild(opt);
  }
  sel.value = "all";
}

function buildQuestionBank(domain){
  let topics = [];
  if(domain === "all"){
    for(const mod of DATA) topics = topics.concat(mod.topics.map(t=>({mod, t})));
  }else{
    const mod = DATA.find(m=>m.id===domain);
    if(mod) topics = mod.topics.map(t=>({mod, t}));
  }

  // Create basic Qs from topics:
  // - definition
  // - scenario-style
  const bank = [];
  for(const item of topics){
    const {mod, t} = item;
    bank.push({
      type: "def",
      domain: mod.title,
      correct: t.desc,
      prompt: `Which description best matches: "${t.title}"?`,
      choices: [] // filled later
    });

    bank.push({
      type: "why",
      domain: mod.title,
      correct: `It relates to: ${t.title}.`,
      prompt: `If you see this in a study plan, what is it mainly about?`,
      choices: [] // filled later
    });
  }
  return bank;
}

function pickRandom(arr, n){
  const copy = arr.slice();
  copy.sort(()=>Math.random()-0.5);
  return copy.slice(0, n);
}

function makeMCQ(bank, count){
  // Build choices using other descriptions/titles as distractors.
  const descriptions = [];
  const titles = [];
  for(const mod of DATA){
    for(const t of mod.topics){
      descriptions.push(t.desc);
      titles.push(t.title);
    }
  }

  const selected = pickRandom(bank, count);
  const questions = selected.map(q=>{
    let correct;
    let choices;

    if(q.type === "def"){
      correct = q.correct;
      const distractors = pickRandom(descriptions.filter(d=>d!==correct), 3);
      choices = pickRandom([correct, ...distractors], 4);
    }else{
      correct = q.correct;
      // for "why" type, correct is a sentence that includes title
      const title = q.correct.replace("It relates to: ", "").replace(".", "");
      const distractTitles = pickRandom(titles.filter(x=>x!==title), 3);
      choices = pickRandom([title, ...distractTitles], 4);
      // store correct as the title
      correct = title;
    }

    return {
      prompt: q.prompt,
      domain: q.domain,
      choices,
      correct
    };
  });

  return questions;
}

function makeTF(bank, count){
  const selected = pickRandom(bank, count);
  const questions = selected.map(q=>{
    // 50% true, 50% false by swapping description/title
    const isTrue = Math.random() > 0.5;

    if(q.type === "def"){
      const correctDesc = q.correct;
      const falseDesc = pickRandom(
        DATA.flatMap(m=>m.topics.map(t=>t.desc)).filter(d=>d!==correctDesc),
        1
      )[0];

      const shown = isTrue ? correctDesc : falseDesc;
      const correct = isTrue ? "True" : "False";

      return {
        prompt: `${q.prompt}\n\nShown: ${shown}`,
        domain: q.domain,
        choices: ["True", "False"],
        correct
      };
    }else{
      const correctTitle = q.correct.replace("It relates to: ", "").replace(".", "");
      const falseTitle = pickRandom(
        DATA.flatMap(m=>m.topics.map(t=>t.title)).filter(t=>t!==correctTitle),
        1
      )[0];

      const shown = isTrue ? correctTitle : falseTitle;
      const correct = isTrue ? "True" : "False";
      return {
        prompt: `This question is about: "${shown}".\n\nIs that correct for the prompt?\n\nPrompt: ${q.prompt}`,
        domain: q.domain,
        choices: ["True", "False"],
        correct
      };
    }
  });
  return questions;
}

function renderQuiz(questions){
  const area = $("#quizArea");
  area.hidden = false;
  area.innerHTML = "";

  questions.forEach((q, idx)=>{
    const card = document.createElement("div");
    card.className = "qCard";
    card.innerHTML = `
      <div class="muted">Q${idx+1} • ${escapeHtml(q.domain)}</div>
      <div style="margin-top:8px; font-weight:800; white-space:pre-line">${escapeHtml(q.prompt)}</div>
      <div class="choices" style="margin-top:10px"></div>
    `;
    const choicesWrap = card.querySelector(".choices");

    q.choices.forEach((c, cidx)=>{
      const id = `q${idx}_c${cidx}`;
      const opt = document.createElement("label");
      opt.className = "choice";
      opt.innerHTML = `
        <input type="radio" name="q${idx}" value="${escapeAttr(c)}" />
        <div>${escapeHtml(c)}</div>
      `;
      choicesWrap.appendChild(opt);
    });

    area.appendChild(card);
  });

  const submit = document.createElement("button");
  submit.className = "btn";
  submit.textContent = "Submit quiz";
  submit.addEventListener("click", ()=>{
    gradeQuiz(questions);
  });
  area.appendChild(submit);
}

function gradeQuiz(questions){
  const answers = [];
  for(let i=0;i<questions.length;i++){
    const chosen = document.querySelector(`input[name="q${i}"]:checked`);
    answers.push(chosen ? chosen.value : null);
  }

  let correctCount = 0;
  const review = [];

  answers.forEach((a, i)=>{
    const q = questions[i];
    const ok = a === q.correct;
    if(ok) correctCount++;
    review.push({i, ok, chosen:a, correct:q.correct, prompt:q.prompt, domain:q.domain});
  });

  const pct = Math.round((correctCount / questions.length) * 100);
  $("#scoreNum").textContent = `${pct}%`;
  $("#scoreHint").textContent = `${correctCount}/${questions.length} correct`;
  localStorage.setItem(QUIZ_KEY, JSON.stringify({pct, correctCount, total: questions.length, at: Date.now()}));

  // Append review
  const area = $("#quizArea");
  const div = document.createElement("div");
  div.className = "note";
  div.innerHTML = `<b>Review:</b> Tap “Modules” and mark weak topics for review.`;
  area.appendChild(div);

  review.forEach(r=>{
    if(r.ok) return;
    const bad = document.createElement("div");
    bad.className = "resultItem";
    bad.innerHTML = `
      <div class="row">
        <div><b>Missed:</b> <span class="muted">${escapeHtml(r.domain)}</span></div>
        <span class="pill" style="border-color: rgba(251,113,133,.45); background: rgba(251,113,133,.08)">Wrong</span>
      </div>
      <div style="margin-top:8px; white-space:pre-line"><b>Prompt:</b> ${escapeHtml(r.prompt)}</div>
      <div class="muted" style="margin-top:8px"><b>Your answer:</b> ${escapeHtml(r.chosen || "—")}</div>
      <div class="muted" style="margin-top:4px"><b>Correct:</b> ${escapeHtml(r.correct)}</div>
    `;
    area.appendChild(bad);
  });
}

/** ---------- TABS ---------- **/
function switchTab(tab){
  $$(".segbtn").forEach(b=>b.classList.toggle("active", b.dataset.tab === tab));
  $$(".tab").forEach(t=>t.classList.remove("active"));
  $(`#tab-${tab}`).classList.add("active");
}

function initTabs(){
  $$(".segbtn").forEach(btn=>{
    btn.addEventListener("click", ()=> switchTab(btn.dataset.tab));
  });
}

/** ---------- NOTES ---------- **/
function loadNotes(){ return localStorage.getItem(NOTES_KEY) || ""; }
function saveNotes(txt){ localStorage.setItem(NOTES_KEY, txt); }

function initNotes(){
  $("#notesBox").value = loadNotes();
  $("#saveNotes").addEventListener("click", ()=>{
    saveNotes($("#notesBox").value);
    $("#notesStatus").textContent = "Saved ✓";
    setTimeout(()=> $("#notesStatus").textContent = "", 1200);
  });
}

/** ---------- PWA INSTALL + SW ---------- **/
let deferredPrompt = null;

function initInstall(){
  const installBtn = $("#installBtn");

  window.addEventListener("beforeinstallprompt", (e)=>{
    e.preventDefault();
    deferredPrompt = e;
    installBtn.hidden = false;
  });

  installBtn.addEventListener("click", async ()=>{
    if(!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.hidden = true;
  });

  // Register SW
  if("serviceWorker" in navigator){
    window.addEventListener("load", async ()=>{
      try{
        await navigator.serviceWorker.register("./sw.js?v=1");
      }catch(err){
        console.warn("SW registration failed", err);
      }
    });
  }
}

/** ---------- RESET ---------- **/
function initReset(){
  $("#resetBtn").addEventListener("click", ()=>{
    if(!confirm("Reset all progress and notes on this device?")) return;
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(NOTES_KEY);
    localStorage.removeItem(QUIZ_KEY);
    $("#notesBox").value = "";
    setProgressPill();
    buildSearchIndex();
    renderModules();
    resetCards(true);
    $("#scoreNum").textContent = "—";
    $("#scoreHint").textContent = "Finish a quiz to see results.";
  });
}

/** ---------- HELPERS ---------- **/
function escapeHtml(s){
  return String(s)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#039;");
}
function escapeAttr(s){
  // for attribute values
  return String(s).replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;");
}

/** ---------- INIT ---------- **/
function initSearch(){
  buildSearchIndex();
  runSearch("");
  $("#searchInput").addEventListener("input", (e)=> runSearch(e.target.value));
}

function initFlashcards(){
  initFlashDomains();
  $("#flashCard").addEventListener("click", ()=> $("#flashInner").classList.toggle("flipped"));
  $("#flashCard").addEventListener("keydown", (e)=>{
    if(e.key === "Enter" || e.key === " "){
      e.preventDefault();
      $("#flashInner").classList.toggle("flipped");
    }
  });
  $("#prevCard").addEventListener("click", ()=>{
    if(cardOrder.length === 0) return;
    cardIndex = (cardIndex - 1 + cardOrder.length) % cardOrder.length;
    $("#flashInner").classList.remove("flipped");
    showCard();
  });
  $("#nextCard").addEventListener("click", ()=>{
    if(cardOrder.length === 0) return;
    cardIndex = (cardIndex + 1) % cardOrder.length;
    $("#flashInner").classList.remove("flipped");
    showCard();
  });
  $("#shuffleCards").addEventListener("click", ()=> resetCards(true));

  resetCards(true);
}

function initQuiz(){
  initQuizDomains();
  const last = localStorage.getItem(QUIZ_KEY);
  if(last){
    try{
      const j = JSON.parse(last);
      $("#scoreNum").textContent = `${j.pct}%`;
      $("#scoreHint").textContent = `${j.correctCount}/${j.total} correct (last quiz)`;
    }catch{}
  }

  $("#startQuiz").addEventListener("click", ()=>{
    const domain = $("#quizDomain").value;
    const count = parseInt($("#quizCount").value, 10);
    const mode = $("#quizMode").value;

    const bank = buildQuestionBank(domain);
    let questions = [];

    if(mode === "mcq"){
      questions = makeMCQ(bank, count);
    }else if(mode === "tf"){
      questions = makeTF(bank, count);
    }else{
      const half = Math.floor(count/2);
      const q1 = makeMCQ(bank, half);
      const q2 = makeTF(bank, count - half);
      questions = pickRandom(q1.concat(q2), count);
    }

    renderQuiz(questions);
    $("#quizArea").scrollIntoView({behavior:"smooth", block:"start"});
  });
}

function main(){
  setProgressPill();
  initTabs();
  initSearch();
  renderModules();
  initFlashcards();
  initQuiz();
  initNotes();
  initInstall();
  initReset();
}

main();
const dataStore = {
  vessels: [
    {
      id: "Sammio-01",
      product: "Kesä Lager",
      type: "Olut",
      batch: "LGR-2409",
      status: "Käyminen",
      state: "running",
      owner: "Tuotanto",
      nextStep: "Kylmäkypsytys",
    },
    {
      id: "Sammio-02",
      product: "Metsämarja Lonkero",
      type: "Lonkero",
      batch: "LNK-112",
      status: "Sekoitus",
      state: "running",
      owner: "Valmistus",
      nextStep: "Hiilitus",
    },
    {
      id: "Sammio-03",
      product: "Kuiva Siideri",
      type: "Siideri",
      batch: "SID-008",
      status: "Puhdistus",
      state: "cleaning",
      owner: "Ylläpito",
      nextStep: "Valmiina tuotantoon",
    },
    {
      id: "Sammio-04",
      product: "--",
      type: "--",
      batch: "--",
      status: "Vapaa",
      state: "free",
      owner: "",
      nextStep: "Varattavissa",
    },
  ],
  timeline: [
    {
      vessel: "Sammio-01",
      entries: [
        "Käyminen",
        "Kylmäkypsytys",
        "Pakkaus",
        "--",
        "--",
      ],
    },
    {
      vessel: "Sammio-02",
      entries: [
        "Sekoitus",
        "Hiilitus",
        "Kypsytys",
        "Pakkaus",
        "--",
      ],
    },
    {
      vessel: "Sammio-03",
      entries: ["Puhdistus", "Valmiina", "--", "--", "--"],
    },
  ],
  processes: [
    {
      title: "Kesä Lager (LGR-2409)",
      type: "Olut",
      owner: "Tuotanto",
      steps: [
        { label: "Mäskäys", status: "Valmis" },
        { label: "Keitto", status: "Valmis" },
        { label: "Käyminen", status: "Käynnissä" },
        { label: "Kylmäkypsytys", status: "Tulossa" },
      ],
    },
    {
      title: "Metsämarja Lonkero (LNK-112)",
      type: "Lonkero",
      owner: "Valmistus",
      steps: [
        { label: "Sekoitus", status: "Käynnissä" },
        { label: "Hiilitus", status: "Tulossa" },
        { label: "Pakkaus", status: "Tulossa" },
      ],
    },
    {
      title: "Kuiva Siideri (SID-008)",
      type: "Siideri",
      owner: "Ylläpito",
      steps: [
        { label: "Puhdistus", status: "Käynnissä" },
        { label: "Täyttö", status: "Tulossa" },
      ],
    },
  ],
  logs: [
    {
      time: "09:12",
      author: "Emma",
      action: "Käynnisti käymisvaiheen",
      target: "Kesä Lager - Sammio-01",
    },
    {
      time: "08:45",
      author: "Ari",
      action: "Päivitti hiilitason",
      target: "Metsämarja Lonkero - Sammio-02",
    },
    {
      time: "08:10",
      author: "Saara",
      action: "Merkkasi puhdistuksen alkaneeksi",
      target: "Kuiva Siideri - Sammio-03",
    },
  ],
};

const elements = {
  loginSection: document.getElementById("loginSection"),
  appSection: document.getElementById("appSection"),
  loginForm: document.getElementById("loginForm"),
  logoutBtn: document.getElementById("logoutBtn"),
  overviewGrid: document.getElementById("overviewGrid"),
  calendarGrid: document.getElementById("calendarGrid"),
  processBoard: document.getElementById("processBoard"),
  logList: document.getElementById("logList"),
  nextRefresh: document.getElementById("nextRefresh"),
  refreshNow: document.getElementById("refreshNow"),
  infoScreenToggle: document.getElementById("infoScreenToggle"),
  infoScreen: document.getElementById("infoScreen"),
  infoGrid: document.getElementById("infoGrid"),
  closeInfo: document.getElementById("closeInfo"),
  breweryName: document.getElementById("breweryName"),
  brandLogo: document.getElementById("brandLogo"),
};

const tabs = Array.from(document.querySelectorAll(".tab"));
const views = {
  overview: document.getElementById("overviewView"),
  calendar: document.getElementById("calendarView"),
  process: document.getElementById("processView"),
  logs: document.getElementById("logsView"),
};

const config = window.BREWERY_CONFIG || {};

function applyTheme() {
  if (!config.theme) return;
  const root = document.documentElement.style;
  root.setProperty("--brand-primary", config.theme.primary || "#f4b740");
  root.setProperty("--brand-secondary", config.theme.secondary || "#2a2a2a");
  root.setProperty("--brand-background", config.theme.background || "#f7f5f2");
  root.setProperty("--brand-surface", config.theme.surface || "#ffffff");
  root.setProperty("--brand-accent", config.theme.accent || "#4e7fff");
}

function renderOverview() {
  elements.overviewGrid.innerHTML = dataStore.vessels
    .map((vessel) => {
      return `
      <article class="vessel-card">
        <div class="badge ${vessel.state}">${vessel.status}</div>
        <h3>${vessel.id}</h3>
        <p><strong>${vessel.product}</strong></p>
        <p>${vessel.type} · Erä ${vessel.batch}</p>
        <p>Vastuuhenkilö: ${vessel.owner || "--"}</p>
        <p>Seuraava: ${vessel.nextStep}</p>
      </article>
    `;
    })
    .join("");
}

function renderCalendar() {
  const header = `
    <div class="calendar-row">
      <span>Sammio</span>
      <span>Tänään</span>
      <span>+1 pv</span>
      <span>+2 pv</span>
      <span>+3 pv</span>
      <span>+4 pv</span>
    </div>
  `;

  const rows = dataStore.timeline
    .map((row) => {
      const blocks = row.entries
        .map((entry) => `<div class="timeline-block">${entry}</div>`)
        .join("");
      return `
        <div class="calendar-row">
          <span>${row.vessel}</span>
          ${blocks}
        </div>
      `;
    })
    .join("");

  elements.calendarGrid.innerHTML = header + rows;
}

function renderProcesses() {
  elements.processBoard.innerHTML = dataStore.processes
    .map((process) => {
      const steps = process.steps
        .map(
          (step) => `
        <div class="step">
          <span>${step.label}</span>
          <strong>${step.status}</strong>
        </div>
      `
        )
        .join("");

      return `
        <article class="process-card">
          <h3>${process.title}</h3>
          <p>${process.type} · Vastuuhenkilö: ${process.owner}</p>
          <div class="process-steps">${steps}</div>
        </article>
      `;
    })
    .join("");
}

function renderLogs() {
  elements.logList.innerHTML = dataStore.logs
    .map(
      (log) => `
      <li class="log-item">
        <div>
          <strong>${log.author}</strong> · ${log.action}
          <div class="muted">${log.target}</div>
        </div>
        <span>${log.time}</span>
      </li>
    `
    )
    .join("");
}

function renderInfoScreen() {
  elements.infoGrid.innerHTML = dataStore.vessels
    .map(
      (vessel) => `
      <article class="info-card">
        <h3>${vessel.id}</h3>
        <p>${vessel.product}</p>
        <p><strong>${vessel.status}</strong></p>
        <p>Seuraava: ${vessel.nextStep}</p>
      </article>
    `
    )
    .join("");
}

function showView(viewKey) {
  tabs.forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.view === viewKey);
  });

  Object.entries(views).forEach(([key, element]) => {
    element.hidden = key !== viewKey;
  });
}

function updateRefreshCountdown() {
  const intervalMinutes = config.refreshIntervalMinutes || 5;
  const nextRefresh = new Date(Date.now() + intervalMinutes * 60 * 1000);
  elements.nextRefresh.textContent = `Seuraava päivitys: ${nextRefresh.toLocaleTimeString("fi-FI", {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}

function updateAllViews() {
  renderOverview();
  renderCalendar();
  renderProcesses();
  renderLogs();
  renderInfoScreen();
  updateRefreshCountdown();
}

function setLoggedIn(isLoggedIn) {
  elements.loginSection.hidden = isLoggedIn;
  elements.appSection.hidden = !isLoggedIn;
  elements.logoutBtn.hidden = !isLoggedIn;
}

function handleLogin(event) {
  event.preventDefault();
  setLoggedIn(true);
}

function handleLogout() {
  setLoggedIn(false);
}

function handleInfoToggle() {
  elements.infoScreen.hidden = !elements.infoScreen.hidden;
}

applyTheme();
if (elements.breweryName && config.breweryName) {
  elements.breweryName.textContent = config.breweryName;
}
if (elements.brandLogo && config.logoUrl) {
  elements.brandLogo.src = config.logoUrl;
}

updateAllViews();
setLoggedIn(false);

elements.loginForm.addEventListener("submit", handleLogin);
elements.logoutBtn.addEventListener("click", handleLogout);
elements.refreshNow.addEventListener("click", updateAllViews);
elements.infoScreenToggle.addEventListener("click", handleInfoToggle);
elements.closeInfo.addEventListener("click", handleInfoToggle);

tabs.forEach((tab) => {
  tab.addEventListener("click", () => showView(tab.dataset.view));
});

const refreshIntervalMinutes = config.refreshIntervalMinutes || 5;
setInterval(updateAllViews, refreshIntervalMinutes * 60 * 1000);

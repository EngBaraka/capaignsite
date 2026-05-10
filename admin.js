
AOS.init();

// ============ HARD-CODED ADMIN LOGIN ============
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "12345";

document.getElementById("adminLink").addEventListener("click", (e) => {
  e.preventDefault();
  const user = prompt("Enter admin username:");
  const pass = prompt("Enter admin password:");

  if (user === ADMIN_USERNAME && pass === ADMIN_PASSWORD) {
    document.getElementById("adminSection").classList.remove("hidden");
    alert("Welcome Admin!");
  } else {
    alert("Access Denied!");
  }
});

// ============ LOCAL STORAGE DATA ============
let aspirants = JSON.parse(localStorage.getItem("aspirants")) || [];
let delegates = JSON.parse(localStorage.getItem("delegates")) || [];
let manifesto = localStorage.getItem("manifesto") || "";
let votingUpdates = JSON.parse(localStorage.getItem("votingUpdates")) || [];

// ============ LANDING BUTTONS ============
document.getElementById("manifestoBtn").addEventListener("click", () => {
  document.getElementById("manifestoSection").classList.remove("hidden");
  document.getElementById("manifestoContent").textContent = manifesto || "No manifesto uploaded yet.";
  window.scrollTo({ top: document.getElementById("manifestoSection").offsetTop, behavior: "smooth" });
});

document.getElementById("meetAspirantsBtn").addEventListener("click", () => {
  document.getElementById("aspirants").scrollIntoView({ behavior: "smooth" });
});

// ============ ADMIN FUNCTIONS ============
function addAspirant() {
  const name = prompt("Enter aspirant name:");
  const position = prompt("Enter position:");
  const achievements = prompt("Enter achievements:");
  const manifestoText = prompt("Enter aspirant manifesto:");
  const image = prompt("Enter image URL:");

  if (name && position) {
    aspirants.push({ name, position, achievements, manifestoText, image });
    localStorage.setItem("aspirants", JSON.stringify(aspirants));
    renderAspirants();
  }
}

function addDelegate() {
  const name = prompt("Enter delegate name:");
  const reg = prompt("Enter registration number:");
  const school = prompt("Enter school (Business/Social/Computing/Finance):");
  const image = prompt("Enter image URL:");

  if (name && reg && school) {
    delegates.push({ name, reg, school, image });
    localStorage.setItem("delegates", JSON.stringify(delegates));
    renderDelegates();
  }
}

function uploadManifesto() {
  const text = prompt("Paste your manifesto text:");
  if (text) {
    manifesto = text;
    localStorage.setItem("manifesto", text);
    alert("Manifesto uploaded!");
  }
}

function postVotingUpdate() {
  const update = prompt("Enter voting process update:");
  if (update) {
    votingUpdates.push(update);
    localStorage.setItem("votingUpdates", JSON.stringify(votingUpdates));
    renderVotingUpdates();
  }
}

function changeLogo() {
  const newLogo = prompt("Enter the logo image URL:");
  if (newLogo) {
    document.getElementById("allianceLogo").src = newLogo;
    alert("Logo updated!");
  }
}

// ============ DISPLAY FUNCTIONS ============
function renderAspirants() {
  const container = document.getElementById("aspirantList");
  container.innerHTML = "";
  aspirants.forEach((a, index) => {
    const div = document.createElement("div");
    div.className = "aspirant";
    div.innerHTML = `
      <img src="${a.image || 'https://via.placeholder.com/200'}" alt="${a.name}">
      <h3>${a.name}</h3>
      <p><strong>${a.position}</strong></p>
      <p>${a.achievements}</p>
      <button onclick="deleteAspirant(${index})">Delete</button>
    `;
    container.appendChild(div);
  });
}

function renderDelegates() {
  const schools = {
    businessDelegates: "Business",
    socialDelegates: "Social",
    computingDelegates: "Computing",
    financeDelegates: "Finance"
  };

  Object.keys(schools).forEach(id => {
    const container = document.getElementById(id);
    container.innerHTML = "";
    delegates.filter(d => d.school.toLowerCase().includes(schools[id].toLowerCase()))
      .forEach((d, i) => {
        const div = document.createElement("div");
        div.className = "delegate";
        div.innerHTML = `
          <img src="${d.image || 'https://via.placeholder.com/150'}" alt="${d.name}">
          <div class="delegate-info">
            <p><strong>${d.name}</strong></p>
            <p>${d.reg}</p>
            <button onclick="deleteDelegate(${i})">Delete</button>
          </div>
        `;
        container.appendChild(div);
      });
  });
}

function renderVotingUpdates() {
  const container = document.getElementById("votingPosts");
  container.innerHTML = "";
  votingUpdates.forEach(update => {
    const div = document.createElement("div");
    div.textContent = "🗳️ " + update;
    container.appendChild(div);
  });
}

// ============ DELETE FUNCTIONS ============
function deleteAspirant(index) {
  aspirants.splice(index, 1);
  localStorage.setItem("aspirants", JSON.stringify(aspirants));
  renderAspirants();
}

function deleteDelegate(index) {
  delegates.splice(index, 1);
  localStorage.setItem("delegates", JSON.stringify(delegates));
  renderDelegates();
}

// ============ FOOTER YEAR ============
document.getElementById("year").textContent = new Date().getFullYear();

// Initialize content
renderAspirants();
renderDelegates();
renderVotingUpdates();

const STORAGE_KEY = "mapleHollowVisited";
const visited = new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));

let currentIndex = null;
let pendingTargetId = null;
let pos = { x: 50, y: 88 };

const mapEl = document.getElementById("map");
const buildingsEl = document.getElementById("buildings");
const avatarEl = document.getElementById("avatar");
const listEl = document.getElementById("restaurant-list");
const progressEl = document.getElementById("progress");
const backdrop = document.getElementById("modal-backdrop");
const modalBody = document.getElementById("modal-body");

function saveVisited() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...visited]));
}

function updateProgress() {
  progressEl.textContent = `Visited ${visited.size} / ${RESTAURANTS.length}`;
}

function renderBuildings() {
  buildingsEl.innerHTML = "";
  RESTAURANTS.forEach((r, i) => {
    const div = document.createElement("div");
    div.className = "building" + (visited.has(r.id) ? " visited" : "");
    div.style.left = r.x + "%";
    div.style.top = r.y + "%";
    div.dataset.id = r.id;
    div.innerHTML = buildFacadeSVG(r, "small") + `<span class="b-label">${escapeXML(r.name)}</span>`;
    div.addEventListener("click", () => walkTo(i));
    buildingsEl.appendChild(div);
  });
}

function renderList() {
  listEl.innerHTML = "";
  RESTAURANTS.forEach((r, i) => {
    const li = document.createElement("li");
    li.className = visited.has(r.id) ? "visited" : "";
    li.innerHTML = `<span><span class="name">${escapeXML(r.name)}</span><span class="cuisine">${escapeXML(r.cuisine)}</span></span><span class="check">✓</span>`;
    li.addEventListener("click", () => walkTo(i));
    listEl.appendChild(li);
  });
}

function walkTo(index) {
  const r = RESTAURANTS[index];
  pendingTargetId = index;
  pos = { x: r.x, y: Math.min(r.y + 9, 96) };
  avatarEl.style.left = pos.x + "%";
  avatarEl.style.top = pos.y + "%";
}

avatarEl.addEventListener("transitionend", (e) => {
  if (e.propertyName !== "left" && e.propertyName !== "top") return;
  if (pendingTargetId !== null) {
    openModal(pendingTargetId);
    pendingTargetId = null;
  }
});

function moveAvatarFree(dx, dy) {
  pendingTargetId = null;
  pos.x = Math.max(4, Math.min(96, pos.x + dx));
  pos.y = Math.max(6, Math.min(97, pos.y + dy));
  avatarEl.style.left = pos.x + "%";
  avatarEl.style.top = pos.y + "%";
}

const KEY_MOVES = {
  ArrowUp: [0, -4], w: [0, -4], W: [0, -4],
  ArrowDown: [0, 4], s: [0, 4], S: [0, 4],
  ArrowLeft: [-4, 0], a: [-4, 0], A: [-4, 0],
  ArrowRight: [4, 0], d: [4, 0], D: [4, 0],
};

document.addEventListener("keydown", (e) => {
  const move = KEY_MOVES[e.key];
  if (!move) return;
  if (backdrop.classList.contains("open")) return;
  e.preventDefault();
  moveAvatarFree(move[0], move[1]);
});

function openModal(index) {
  currentIndex = index;
  const r = RESTAURANTS[index];
  visited.add(r.id);
  saveVisited();
  updateProgress();
  renderBuildings();
  renderList();

  modalBody.innerHTML = `
    <div class="facade-large">${buildFacadeSVG(r, "large")}</div>
    <div class="modal-info">
      <h2>${escapeXML(r.name)}</h2>
      <p class="tagline">${escapeXML(r.tagline)}</p>
      <div class="tags">
        <span class="tag">${escapeXML(r.cuisine)}</span>
        <span class="tag">${escapeXML(r.price)}</span>
      </div>
      <p class="desc">${escapeXML(r.description)}</p>
      <p><strong>Hours:</strong> ${escapeXML(r.hours)}</p>
    </div>
  `;
  backdrop.classList.add("open");
}

function closeModal() {
  backdrop.classList.remove("open");
  currentIndex = null;
}

document.getElementById("close-modal").addEventListener("click", closeModal);
backdrop.addEventListener("click", (e) => { if (e.target === backdrop) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && backdrop.classList.contains("open")) closeModal(); });

document.getElementById("prev-btn").addEventListener("click", () => {
  const next = (currentIndex - 1 + RESTAURANTS.length) % RESTAURANTS.length;
  walkTo(next);
});
document.getElementById("next-btn").addEventListener("click", () => {
  const next = (currentIndex + 1) % RESTAURANTS.length;
  walkTo(next);
});

renderBuildings();
renderList();
updateProgress();
mapEl.setAttribute("tabindex", "0");

const form = document.querySelector("#item-form");
const nameInput = document.querySelector("#item-name");
const priceInput = document.querySelector("#item-price");
const quantityInput = document.querySelector("#item-quantity");
const budgetInput = document.querySelector("#budget-input");
const itemList = document.querySelector("#item-list");
const totalDisplay = document.querySelector("#total");
const remainingDisplay = document.querySelector("#remaining");
const statusDisplay = document.querySelector("#status");
const itemCountDisplay = document.querySelector("#item-count");
const progressBar = document.querySelector("#budget-progress");
const progressTrack = document.querySelector(".progress-track");
const spentLabel = document.querySelector("#spent-label");
const progressPercent = document.querySelector("#progress-percent");
const listTotal = document.querySelector("#list-total");
const listFooter = document.querySelector("#list-footer");
const clearButton = document.querySelector("#clear-button");
const installButton = document.querySelector("#install-button");
const connectionStatus = document.querySelector("#connection-status");

const STORAGE_KEY = "school-supply-budget-planner-v2";
const peso = new Intl.NumberFormat("en-PH", { style: "currency", currency: "PHP" });
let installPrompt = null;
let saved = loadSavedData();
let items = saved.items;
if (saved.budget !== null) budgetInput.value = saved.budget;

function loadSavedData() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      items: Array.isArray(data.items) ? data.items : [],
      budget: Number.isFinite(Number(data.budget)) && data.budget !== undefined ? Number(data.budget) : null
    };
  } catch {
    return { items: [], budget: null };
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, budget: Number(budgetInput.value) || 0 }));
}

function totalCost() {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function render() {
  const budget = Math.max(0, Number(budgetInput.value) || 0);
  const total = totalCost();
  const remaining = budget - total;
  const usedPercent = budget > 0 ? (total / budget) * 100 : total > 0 ? 100 : 0;
  const barPercent = Math.min(100, usedPercent);

  totalDisplay.textContent = peso.format(total);
  remainingDisplay.textContent = peso.format(Math.abs(remaining));
  remainingDisplay.classList.toggle("over", remaining < 0);
  statusDisplay.className = "status";
  if (items.length === 0) {
    statusDisplay.textContent = "Ready to plan";
  } else if (remaining >= 0) {
    statusDisplay.classList.add("good");
    statusDisplay.textContent = "Within budget";
  } else {
    statusDisplay.classList.add("over");
    statusDisplay.textContent = "Over budget";
  }
  progressBar.style.width = `${barPercent}%`;
  progressTrack.setAttribute("aria-valuenow", String(Math.round(barPercent)));
  spentLabel.textContent = `${peso.format(total)} spent`;
  progressPercent.textContent = `${Math.round(usedPercent)}%`;
  itemCountDisplay.textContent = String(items.length);
  listTotal.textContent = peso.format(total);
  listFooter.hidden = items.length === 0;
  clearButton.hidden = items.length === 0;

  itemList.replaceChildren();
  if (items.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty-list";
    const message = document.createElement("div");
    const icon = document.createElement("span");
    icon.textContent = "✎";
    const text = document.createElement("span");
    text.textContent = "Your list is ready for supplies.\nAdd your first item to get started.";
    message.append(icon, text);
    empty.append(message);
    itemList.append(empty);
    return;
  }

  for (const item of items) {
    const row = document.createElement("div");
    row.className = "supply-row";
    const details = document.createElement("div");
    const name = document.createElement("div");
    name.className = "supply-name";
    name.textContent = item.name;
    const breakdown = document.createElement("div");
    breakdown.className = "supply-detail";
    breakdown.textContent = `${item.quantity} × ${peso.format(item.price)}`;
    details.append(name, breakdown);

    const subtotal = document.createElement("strong");
    subtotal.className = "supply-subtotal";
    subtotal.textContent = peso.format(item.price * item.quantity);

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Remove ${item.name}`);
    remove.addEventListener("click", () => removeItem(item.id));
    row.append(details, subtotal, remove);
    itemList.append(row);
  }
}

function removeItem(id) {
  items = items.filter((item) => item.id !== id);
  saveData();
  render();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();
  const price = Number(priceInput.value);
  const quantity = Number(quantityInput.value);
  if (!name || !Number.isFinite(price) || price <= 0 || !Number.isInteger(quantity) || quantity < 1) {
    alert("Enter a supply name, a valid price, and a whole-number quantity greater than zero.");
    return;
  }
  items.push({ id: `${Date.now()}-${Math.random().toString(16).slice(2)}`, name, price, quantity });
  saveData();
  form.reset();
  quantityInput.value = "1";
  nameInput.focus();
  render();
});

budgetInput.addEventListener("input", () => {
  saveData();
  render();
});

clearButton.addEventListener("click", () => {
  items = [];
  saveData();
  render();
});

function updateConnection() {
  const online = navigator.onLine;
  connectionStatus.classList.toggle("online", online);
  connectionStatus.classList.toggle("offline", !online);
  connectionStatus.lastChild.textContent = online ? " Online" : " Offline mode";
}

window.addEventListener("online", updateConnection);
window.addEventListener("offline", updateConnection);
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

installButton.addEventListener("click", async () => {
  if (!installPrompt) {
    alert("To install, use your browser menu and choose Install app or Add to Home Screen.");
    return;
  }
  await installPrompt.prompt();
  installPrompt = null;
});

window.addEventListener("appinstalled", () => {
  installButton.textContent = "App installed";
  installButton.disabled = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch((error) => {
      console.error("Offline support could not start:", error);
    });
  });
}

render();
updateConnection();

// Cursor & sparkle/ripple effects
const cursor = document.querySelector(".cursor");

document.addEventListener("mousemove", e => {
  requestAnimationFrame(() => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });
});

document.addEventListener("mousemove", e => {
  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  sparkle.style.left = e.clientX + "px";
  sparkle.style.top = e.clientY + "px";
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 500);
});

document.addEventListener("click", e => {
  const ripple = document.createElement("div");
  ripple.className = "ripple";
  ripple.style.left = e.clientX + "px";
  ripple.style.top = e.clientY + "px";
  document.body.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
});

// Projects array
let projects = [];

// Elements
const addBtn = document.getElementById("addProjectBtn");
const modal = document.getElementById("projectModal");
const saveBtn = document.getElementById("saveProjectBtn");
const projectNameInput = document.getElementById("projectNameInput");
const projectDescInput = document.getElementById("projectDescInput");

// Open modal
addBtn.addEventListener("click", () => {
  projectNameInput.value = "";
  projectDescInput.value = "";
  modal.style.display = "flex";
});

// Save project
saveBtn.addEventListener("click", () => {
  const name = projectNameInput.value.trim();
  const desc = projectDescInput.value.trim() || "(No description)";

  if (!name) {
    alert("Please enter a project name!");
    return;
  }

  if (projects.some(p => p.name.toLowerCase() === name.toLowerCase())) {
    alert("Project already exists!");
    return;
  }

  projects.push({ name, description: desc });
  console.log("Projects:", projects);
  modal.style.display = "none";
});

// Close modal if clicking outside content
window.addEventListener("click", e => {
  if (e.target === modal) modal.style.display = "none";
});


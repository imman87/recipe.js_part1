// Recipe Data
const recipes = [
  { id: 1, title: "Pasta Alfredo", time: 25, difficulty: "easy" },
  { id: 2, title: "Chicken Curry", time: 45, difficulty: "medium" },
  { id: 3, title: "Beef Steak", time: 60, difficulty: "hard" },
  { id: 4, title: "Vegetable Salad", time: 15, difficulty: "easy" },
  { id: 5, title: "Biryani", time: 50, difficulty: "hard" },
  { id: 6, title: "Omelette", time: 10, difficulty: "easy" },
  { id: 7, title: "Fried Rice", time: 30, difficulty: "medium" },
  { id: 8, title: "Grilled Fish", time: 35, difficulty: "medium" }
];

// State
let currentFilter = "all";
let currentSort = "none";

const recipeContainer = document.getElementById("recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

// Render Function
function renderRecipes(data) {
  recipeContainer.innerHTML = "";

  data.forEach(recipe => {
    const card = document.createElement("div");
    card.classList.add("recipe-card");

    card.innerHTML = `
      <h3>${recipe.title}</h3>
      <p>Time: ${recipe.time} mins</p>
      <p class="${recipe.difficulty}">Difficulty: ${recipe.difficulty}</p>
    `;

    recipeContainer.appendChild(card);
  });
}

// Pure Filter Function
function applyFilter(data, filterType) {
  switch (filterType) {
    case "easy":
      return data.filter(r => r.difficulty === "easy");
    case "medium":
      return data.filter(r => r.difficulty === "medium");
    case "hard":
      return data.filter(r => r.difficulty === "hard");
    case "quick":
      return data.filter(r => r.time < 30);
    default:
      return data;
  }
}

// Pure Sort Function
function applySort(data, sortType) {
  const copied = [...data];

  switch (sortType) {
    case "name":
      return copied.sort((a, b) => a.title.localeCompare(b.title));
    case "time":
      return copied.sort((a, b) => a.time - b.time);
    default:
      return copied;
  }
}

// Update Active Buttons
function updateActiveButtons() {
  filterButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.filter === currentFilter);
  });

  sortButtons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.sort === currentSort);
  });
}

// Main Update Function
function updateDisplay() {
  let result = applyFilter(recipes, currentFilter);
  result = applySort(result, currentSort);

  renderRecipes(result);
  updateActiveButtons();
}

// Event Listeners
filterButtons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    currentFilter = e.target.dataset.filter;
    updateDisplay();
  });
});

sortButtons.forEach(btn => {
  btn.addEventListener("click", (e) => {
    currentSort = e.target.dataset.sort;
    updateDisplay();
  });
});

// Initialize
updateDisplay();

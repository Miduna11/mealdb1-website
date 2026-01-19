const API_BASE = "https://www.themealdb.com/api/json/v1/1/";

const mealContainer = document.getElementById("mealContainer");
const categorySelect = document.getElementById("categorySelect");
const areaSelect = document.getElementById("areaSelect");

window.onload = () => {
  loadCategories();
  loadAreas();
};

// Load Categories
function loadCategories() {
  fetch(API_BASE + "list.php?c=list")
    .then(res => res.json())
    .then(data => {
      data.meals.forEach(cat => {
        const option = document.createElement("option");
        option.value = cat.strCategory;
        option.textContent = cat.strCategory;
        categorySelect.appendChild(option);
      });
    });
}

// Load Areas
function loadAreas() {
  fetch(API_BASE + "list.php?a=list")
    .then(res => res.json())
    .then(data => {
      data.meals.forEach(area => {
        const option = document.createElement("option");
        option.value = area.strArea;
        option.textContent = area.strArea;
        areaSelect.appendChild(option);
      });
    });
}

// Search Functions
function searchByName() {
  const name = document.getElementById("searchName").value;
  fetchMeals(API_BASE + "search.php?s=" + name);
}

function searchByLetter() {
  const letter = document.getElementById("searchLetter").value;
  fetchMeals(API_BASE + "search.php?f=" + letter);
}

function filterByCategory() {
  const category = categorySelect.value;
  fetchMeals(API_BASE + "filter.php?c=" + category);
}

function filterByArea() {
  const area = areaSelect.value;
  fetchMeals(API_BASE + "filter.php?a=" + area);
}

// Fetch Meals
function fetchMeals(url) {
  mealContainer.innerHTML = "<p>Loading...</p>";

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (!data.meals) {
        mealContainer.innerHTML =
          "<p class='text-danger'>No meals found.</p>";
        return;
      }
      displayMeals(data.meals);
    });
}

// Display Meals
function displayMeals(meals) {
  mealContainer.innerHTML = "";

  meals.forEach(meal => {
    const col = document.createElement("div");
    col.className = "col-md-4 mb-4";

    let ingredients = "";
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ing && ing.trim() !== "") {
        ingredients += `<li>${ing} - ${measure}</li>`;
      }
    }

    col.innerHTML = `
      <div class="card meal-card h-100 shadow-sm">
        <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
        <div class="card-body">
          <h5 class="card-title">${meal.strMeal}</h5>
          <p><strong>Category:</strong> ${meal.strCategory || "N/A"}</p>
          <p><strong>Area:</strong> ${meal.strArea || "N/A"}</p>
          <ul class="ingredient-list">
            ${ingredients}
          </ul>
        </div>
      </div>
    `;

    mealContainer.appendChild(col);
  });
}

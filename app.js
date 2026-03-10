const nameInput = document.querySelector("#name");
const ingredientsInput = document.querySelector("#ingredients");
const instructionsInput = document.querySelector("#instructions");
const durationInput = document.querySelector("#duration");
const recipeList = document.querySelector("#recipe-list");

const recipes = JSON.parse(localStorage.getItem("recipes")) || [];

function generateId() {
  return Date.now();
}

function addRecipe() {
  const name = nameInput.value;
  const ingredients = ingredientsInput.value;
  const instructions = instructionsInput.value;
  const duration = durationInput.value;

  let newRecipe = {
    id: generateId(),
    name: name,
    ingredients: ingredients,
    instructions: instructions,
    duration: duration,
  };

  recipes.push(newRecipe);
  displayRecipes(recipes);
  localStorage.setItem("recipes", JSON.stringify(recipes));

  nameInput.value = "";
  ingredientsInput.value = "";
  instructionsInput.value = "";
  durationInput.value = "";
}

function displayRecipes(recipes) {
  recipeList.innerHTML = "";
  recipes.forEach(function (recipe) {
    let tr = document.createElement("tr");
    tr.innerHTML = `
            <td class="space"><span>${recipe.name}</span></td>
            <td class="space"><span >${recipe.ingredients}</span></td>
            <td class="space"><span >${recipe.instructions}</span></td>
            <td class="space"><span>${recipe.duration}</span></td>
            <td class="space"><span ><button onclick="deleteRecipe(${recipe.id})">Fshi</button></span></td> 
        `;
    recipeList.appendChild(tr);
  });
}

function deleteRecipe(id) {
  const index = recipes.findIndex(function (recipe) {
    recipe.id === id;
  });
  if (index !== -1) {
    recipes.splice(index, 1);
    displayRecipes(recipes);
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }
}

function searchRecipes() {
  const searchInput = document
    .querySelector("#search-input")
    .value.toLowerCase();
  const filteredRecipes = recipes.filter(function (recipe) {
    recipe.name.toLowerCase().includes(searchInput) ||
      recipe.ingredients.toLowerCase().includes(searchInput) ||
      recipe.instructions.toLowerCase().includes(searchInput) ||
      recipe.duration.toLowerCase().includes(searchInput);
  });
  displayRecipes(filteredRecipes);
}

displayRecipes(recipes);

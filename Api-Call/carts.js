document.addEventListener("DOMContentLoaded", function () {
  const fetchDataBtn = document.getElementById("fetchDataBtn");
  const dataContainer = document.getElementById("dataContainer");

  let isDataVisible = localStorage.getItem("isDataVisible") === "true";

  function toggleDataVisibility() {
    isDataVisible = !isDataVisible;
    localStorage.setItem("isDataVisible", isDataVisible);

    if (isDataVisible) {
      fetchData();
    } else {
      dataContainer.innerHTML = "";
    }
  }

  fetchDataBtn.addEventListener("click", toggleDataVisibility);

  async function fetchData() {
    const response = await fetch("https://dummyjson.com/recipes?limit=10");
    const data = await response.json();

    dataContainer.innerHTML = "";
    data.recipes.forEach((recipe) => {
      const div = document.createElement("div");
      div.classList.add("recipe");
      div.innerHTML = `
            <img src="${recipe.image}" alt="${recipe.name}">
            <div class="details">
              <p><strong>Recipe Name:</strong> ${recipe.name}</p>
              <p><strong>Ingredients:</strong> ${recipe.ingredients.join(
                ", "
              )}</p>
              <p><strong>Instructions:</strong> ${recipe.instructions}</p>
            </div>
          `;
      dataContainer.appendChild(div);
    });
  }

  if (isDataVisible) {
    fetchData();
  }
});

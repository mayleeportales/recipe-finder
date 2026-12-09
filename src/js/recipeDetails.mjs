import { setFooterDates, getParam, setupMenu } from "./utils.mjs";
import { getRecipeById } from "./mealdbData.mjs";
import { isFavorite, addFavorite, removeFavorite } from "./favoriteRecipes.mjs";
import { getNutrition } from "./spoonacularData.mjs";

setFooterDates();
setupMenu();

// Joins the 20 separate ingredient fields into one list
function getIngredients(recipe) {
    const ingredients = [];

    for (let i = 1; i <= 20; i++) {
        const name = recipe[`strIngredient${i}`];
        const measure = recipe[`strMeasure${i}`];

        if (name && name.trim()) {
            ingredients.push(`${measure ? measure.trim() : ""} ${name.trim()}`.trim());
        }
    }
    return ingredients;
}

// Breaks the long instructions text into steps
function getSteps(instructions) {
    let steps = instructions.split(/\r?\n/).map((step) => step.trim()).filter((step) => /[a-z]/i.test(step));  
    
    // Some recipes come as one big paragraph: split it into sentences 
    if (steps.length === 1) {
        steps = steps[0].split(". ").map((step) => (step.endsWith(".") ? step : `${step}.`));
    }

    return steps;
}

function recipeDetailsTemplate(recipe) {
    const ingredients = getIngredients(recipe).map((item) => `<li>${item}</li>`).join("");
    const steps = getSteps(recipe.strInstructions).map((step) => `<li>${step}</li>`).join("");

    return `
    <h1>${recipe.strMeal}</h1>
    <p class="recipe-tags">${recipe.strCategory} · ${recipe.strArea}</p>
    <div class="recipe-photo">
        <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}" width="500" height="500" />
        <button id="favorite-button" type="button"></button>
    </div>
    <section class="ingredients">
        <h2>Ingredients</h2>
        <ul>${ingredients}</ul>
    </section>
    <section class="nutrition">
      <h2>Estimated Nutrition</h2>
      <div id="nutrition"><p>Loading nutrition...</p></div>
      <p class="attribution">
        Powered by <a href="https://spoonacular.com/food-api" target="_blank" rel="noopener">Spoonacular</a>
      </p>
    </section>
    <section class="instructions">
        <h2>Instructions</h2>
        <ol>${steps}</ol>
    </section>
    `
}

function setupFavoriteButton(recipe) {
    const button = document.getElementById("favorite-button");

    function updateButton() {
        const saved = isFavorite(recipe.idMeal);
        button.textContent = saved ? "★ Saved to favorites" : "☆ Save to favorites";
        button.setAttribute("aria-pressed", saved);
    }

    button.addEventListener("click", () => {
        if (isFavorite(recipe.idMeal)) {
            removeFavorite(recipe.idMeal);
        } else {
            addFavorite(recipe);
        }
        updateButton();
    });

    updateButton();
}

async function showNutrition(recipeName) {
    const box = document.getElementById("nutrition");

    try {
        const data = await getNutrition(recipeName);

        if (!data.calories) {
            box.innerHTML = "<p>Nutrition information is not available for this recipe.</p>";
            return;
        }

        box.innerHTML = `
        <ul class="nutrition-list">
            <li><strong>${data.calories.value}</strong> calories</li>
            <li><strong>${data.protein.value}${data.protein.unit}</strong> protein</li>
            <li><strong>${data.carbs.value}${data.carbs.unit}</strong> carbs</li>
            <li><strong>${data.fat.value}${data.fat.unit}</strong> fat</li>
        </ul>`;
    } catch (error) {
        box.innerHTML = `<p>${error.message}</p>`
    }
}

async function init() {
    const container = document.getElementById("recipe-details");
    const id = getParam("id");

    if (!id) {
        container.innerHTML = "<p>No recipe selected. Go back and choose a recipe.</p>";
        return;
    }

    try {
        const recipe = await getRecipeById(id);

        if (!recipe) {
            container.innerHTML = "<p>Recipe not found.</p>";
            return;
        }

        document.title = `Recipe Finder | ${recipe.strMeal}`;
        container.innerHTML = recipeDetailsTemplate(recipe);
        setupFavoriteButton(recipe);
        showNutrition(recipe.strMeal);
    } catch (error) {
        container.innerHTML = `<p>${error.message}</p>`;
    }
}

init()
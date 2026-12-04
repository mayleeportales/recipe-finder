import { setFooterDates, getParam } from "./utils.mjs";
import { getRecipeById } from "./mealdbData.mjs";
import { isFavorite, addFavorite, removeFavorite } from "./favoriteRecipes.mjs";

setFooterDates();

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
    if (steps === 1) {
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
    <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}" width="500" height="500" />
    <button id="favorite-button" type="button"></button>
    <section class="ingredients">
        <h2>Ingredients</h2>
        <ul>${ingredients}</ul>
    </section>
    <section class="nutrition">
        <h2>Nutrition</h2>
        <p>Coming soon.</p>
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
    } catch (error) {
        container.innerHTML = `<p>${error.message}</p>`;
    }
}

init();
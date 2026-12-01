import { setFooterDates } from "./utils.mjs";
import { searchByIngredient, getRandomRecipe } from "./mealdbData.mjs";
import { renderRecipeList } from "./recipeList.mjs";

setFooterDates();

const searchForm = document.getElementById("search-form");
const recipeList = document.getElementById("recipe-list");
const resultsTitle = document.getElementById("results-title");

if (searchForm) {
    searchForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const ingredient = document.getElementById("ingredient").value.trim();
        const recipes = await searchByIngredient(ingredient);

        resultsTitle.hidden = false;

        if(recipes.length === 0) {
            resultsTitle.textContent = `No recipes found with "${ingredient}"`;
            recipeList.innerHTML = "";
        } else {
            resultsTitle.textContent = `Recipes with "${ingredient}" (${recipes.length})`;
            renderRecipeList(recipeList, recipes);
        }
    });
} 

const randomButton = document.getElementById("random-button");

if (randomButton) {
    randomButton.addEventListener("click", async () => {
        const recipe = await getRandomRecipe();
        resultsTitle.hidden = false;
        resultsTitle.textContent = "Your random recipe";
        renderRecipeList(recipeList, [recipe]);
    });
}
import { setFooterDates, setupMenu } from "./utils.mjs";
import { searchByIngredient, getRandomRecipe, getCategories, searchByCategory } from "./mealdbData.mjs";
import { renderRecipeList, renderCategoryList } from "./recipeList.mjs";

setFooterDates();
setupMenu();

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

        resultsTitle.scrollIntoView({ behavior: "smooth"});
    });
} 

const randomButton = document.getElementById("random-button");

if (randomButton) {
    randomButton.addEventListener("click", async () => {
        const recipe = await getRandomRecipe();
        resultsTitle.hidden = false;
        resultsTitle.textContent = "Your random recipe";
        renderRecipeList(recipeList, [recipe]);
        resultsTitle.scrollIntoView({ behavior: "smooth"});
    });
}

const categoryList = document.getElementById("category-list");

async function showCategories() {
    const categories = await getCategories();
    renderCategoryList(categoryList, categories);

    categoryList.querySelectorAll(".category-card").forEach((button) => {
        button.addEventListener("click", async () => {
            const category = button.dataset.category;
            const recipes = await searchByCategory(category);
            resultsTitle.hidden = false;
            resultsTitle.textContent = `${category} recipes (${recipes.length})`;
            renderRecipeList(recipeList, recipes);
            resultsTitle.scrollIntoView({behavior : "smooth"});
        });
    });
}

if (categoryList) {
    showCategories();
}
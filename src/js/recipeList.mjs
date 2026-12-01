function recipeCardTemplate(recipe) {
    return `<li class="recipe-card">
    <a href="/details.html?id=${recipe.idMeal}">
        <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}" loading="lazy" width="250" height="250" />
        <h3>${recipe.strMeal}</h3>
    </a>
    </li>`;
}

export function renderRecipeList(listElement, recipes) {
    listElement.innerHTML = recipes.map(recipeCardTemplate).join("");
}
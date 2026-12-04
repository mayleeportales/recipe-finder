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

function categoryCardTemplate(category) {
    return `<li>
        <button type="button" class="category-card" data-category="${category.strCategory}">
            <img src="${category.strCategoryThumb}" alt="" loading="lazy" width="160" height="100" />
            <span>${category.strCategory}</span>
        </button>
    </li>`;
}

export function renderCategoryList(listElement, categories) {
    listElement.innerHTML = categories.map(categoryCardTemplate).join("");
}
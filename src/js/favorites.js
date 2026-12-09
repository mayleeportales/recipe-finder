import { setFooterDates, setupMenu } from "./utils.mjs";
import { getFavorites, removeFavorite } from "./favoriteRecipes.mjs";

setFooterDates();
setupMenu();

const list = document.getElementById("favorites-list");
const message = document.getElementById("favorites-message");

function favoriteCardTemplate(recipe) {
    return `<li class="recipe-card">
        <a href="/details.html?id=${recipe.idMeal}">
            <img src="${recipe.strMealThumb}" alt="${recipe.strMeal}" loading="lazy" width="250" height="250" />
            <h3>${recipe.strMeal}</h3>
        </a>
        
        <button type="button" class="remove-button" data-id="${recipe.idMeal}" aria-label="Remove ${recipe.strMeal} from favorites">Remove</button>
    </li>`;
}

function renderFavorites() {
    const favorites = getFavorites();

    message.hidden = favorites.length > 0;
    list.innerHTML = favorites.map(favoriteCardTemplate).join("");

    list.querySelectorAll(".remove-button").forEach((button) => {
        button.addEventListener("click", () => {
            removeFavorite(button.dataset.id);
            renderFavorites();
        });
    });
}

renderFavorites();
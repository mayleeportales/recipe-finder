import { getLocalStorage, setLocalStorage } from "./utils.mjs";

const KEY = "rf-favorites";

export function getFavorites() {
    return getLocalStorage(KEY) || [];
}

export function isFavorite(id) {
    return getFavorites().some((recipe) => recipe.idMeal === id);
}

export function addFavorite(recipe) {
    if (isFavorite(recipe.idMeal)) return;

    const favorites = getFavorites();
    favorites.push({
        idMeal: recipe.idMeal,
        strMeal: recipe.strMeal,
        strMealThumb: recipe.strMealThumb,
    });
    setLocalStorage(KEY, favorites);
}

export function removeFavorite(id) {
    const favorites = getFavorites().filter((recipe) => recipe.idMeal !== id);
    setLocalStorage(KEY, favorites);
}
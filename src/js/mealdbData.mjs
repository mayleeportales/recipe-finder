const baseURL = "https://www.themealdb.com/api/json/v1/1/";

async function convertToJson(response) {
    if (!response.ok) {
        throw new Error("Could not load recipes. Please try again later.")
    }
    return response.json();
}

export async function searchByIngredient(ingredient) {
    const response = await fetch(`${baseURL}filter.php?i=${encodeURIComponent(ingredient)}`,);
    const data = await convertToJson(response);
    return data.meals || [];
}

export async function getRandomRecipe() {
    const response = await fetch(`${baseURL}random.php`);
    const data = await convertToJson(response);
    return data.meals[0];
}

export async function getRecipeById(id) {
    const response = await fetch(
        `${baseURL}lookup.php?i=${encodeURIComponent(id)}`,
    );

    const data = await convertToJson(response);
    return data.meals ? data.meals[0] : null;
}

export async function getCategories() {
    const response = await fetch(`${baseURL}categories.php`);
    const data = await convertToJson(response);
    
    return data.categories || [];
}

export async function searchByCategory(category) {
    const response = await fetch(`${baseURL}filter.php?c=${encodeURIComponent(category)}`,);

    const data = await convertToJson(response);
    return data.meals || [];
}
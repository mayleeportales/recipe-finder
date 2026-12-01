const baseURL = "https://www.themealdb.com/api/json/v1/1/";

async function convertToJason(response) {
    if (!response.ok) {
        throw new Error("Could nto load recipes. Please try again later.")
    }
    return response.json();
}

export async function searchByIngredient(ingredient) {
    const response = await fetch(`${baseURL}filter.php?i=${encodeURIComponent(ingredient)}`,);
    const data = await convertToJason(response);
    return data.meals || [];
}

export async function getRandomRecipe() {
    const response = await fetch(`${baseURL}random.php`);
    const data = await convertToJason(response);
    return data.meals[0];
}
const baseURL = "https://api.spoonacular.com/";
const apiKey = import.meta.env.VITE_SPOONACULAR_KEY;

export async function getNutrition(dishName) {
    const response = await fetch(`${baseURL}recipes/guessNutrition?title=${encodeURIComponent(dishName)}&apiKey=${apiKey}`);

    if (!response.ok) {
        throw new Error("Could not load nutrition information.");
    }

    return response.json();
}
    
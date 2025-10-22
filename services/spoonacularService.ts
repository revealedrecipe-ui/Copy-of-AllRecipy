import { Recipe, Product } from '../types';

// IMPORTANT: In a real-world application, this API key should be stored on a secure server/proxy
// and not exposed on the client-side. For this demonstration, we are using it here
// but will be returning mocked data to ensure functionality without live API calls.
const API_KEY = '57a933db170f432982aa69948f489b46';
const BASE_URL = 'https://api.spoonacular.com';

// MOCKED DATA to ensure app functionality without exhausting API quotas.
// Fix: Add missing properties to mock recipe data to conform to Ingredient and Step types.
const mockRecipes: Recipe[] = [
  { id: 716429, title: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs', image: 'https://img.spoonacular.com/recipes/716429-312x231.jpg', readyInMinutes: 45, servings: 2, healthScore: 85, aggregateLikes: 209, summary: 'A delicious and healthy pasta dish.', extendedIngredients: [{id: 1, aisle: 'Produce', image: 'cauliflower.jpg', consistency: 'solid', name: 'Cauliflower', nameClean: 'cauliflower', original: '1 head of cauliflower', originalName: 'cauliflower', amount: 1, unit: 'head', meta: []}], analyzedInstructions: [{name: '', steps: [{number: 1, step: 'Cook pasta', ingredients: [], equipment: []}]}], nutrition: { nutrients: [{ name: 'Calories', amount: 550, unit: 'kcal' }] } },
  { id: 715538, title: 'What to make for dinner tonight?? Bruschetta Style Pork & Pasta', image: 'https://img.spoonacular.com/recipes/715538-312x231.jpg', readyInMinutes: 30, servings: 4, healthScore: 70, aggregateLikes: 183, summary: 'A quick and flavorful pork and pasta recipe.', extendedIngredients: [{id: 2, aisle: 'Meat', image: 'pork.jpg', consistency: 'solid', name: 'Pork', nameClean: 'pork', original: '1 lb pork tenderloin', originalName: 'pork tenderloin', amount: 1, unit: 'lb', meta: []}], analyzedInstructions: [{name: '', steps: [{number: 1, step: 'Sear pork', ingredients: [], equipment: []}]}], nutrition: { nutrients: [{ name: 'Calories', amount: 620, unit: 'kcal' }] } },
  { id: 631814, title: 'Spicy Vegan Potato Curry', image: 'https://img.spoonacular.com/recipes/631814-312x231.jpg', readyInMinutes: 35, servings: 4, healthScore: 95, aggregateLikes: 541, summary: 'A hearty and spicy vegan curry.', extendedIngredients: [{id: 3, aisle: 'Produce', image: 'potatoes.jpg', consistency: 'solid', name: 'Potatoes', nameClean: 'potatoes', original: '4 large potatoes', originalName: 'potatoes', amount: 4, unit: '', meta: []}], analyzedInstructions: [{name: '', steps: [{number: 1, step: 'Sauté onions and spices.', ingredients: [], equipment: []}]}], nutrition: { nutrients: [{ name: 'Calories', amount: 480, unit: 'kcal' }] } },
  { id: 641122, title: 'Crystal\'s Custom Egg Creation', image: 'https://img.spoonacular.com/recipes/641122-312x231.jpg', readyInMinutes: 15, servings: 1, healthScore: 65, aggregateLikes: 42, summary: 'A simple and customizable egg dish.', extendedIngredients: [{id: 4, aisle: 'Dairy', image: 'eggs.png', consistency: 'solid', name: 'Eggs', nameClean: 'eggs', original: '2 large eggs', originalName: 'eggs', amount: 2, unit: '', meta: []}], analyzedInstructions: [{name: '', steps: [{number: 1, step: 'Scramble eggs', ingredients: [], equipment: []}]}], nutrition: { nutrients: [{ name: 'Calories', amount: 250, unit: 'kcal' }] } },
];

const mockRecipeDetail: Recipe = {
    id: 716429,
    title: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs',
    image: 'https://img.spoonacular.com/recipes/716429-556x370.jpg',
    readyInMinutes: 45,
    servings: 2,
    healthScore: 85,
    aggregateLikes: 209,
    summary: 'Pasta with Garlic, Scallions, Cauliflower & Breadcrumbs might be a good recipe to expand your main course repertoire. This recipe serves 2 and costs $1.63 per serving. One serving contains <b>584 calories</b>, <b>21g of protein</b>, and <b>16g of fat</b>. From preparation to the plate, this recipe takes approximately <b>45 minutes</b>. This recipe is liked by 209 foodies and cooks. A mixture of butter, white wine, pasta, and a handful of other ingredients are all it takes to make this recipe so yummy. It is a good option if you\'re following a <b>lacto ovo vegetarian</b> diet. All things considered, we decided this recipe <b>deserves a spoonacular score of 99%</b>. This score is awesome. Try <a href="https://spoonacular.com/recipes/cauliflower-penne-with-garlic-and-breadcrumbs-30602">Cauliflower Penne with Garlic and Breadcrumbs</a>, <a href="https://spoonacular.com/recipes/cauliflower-with-garlic-and-breadcrumbs-30541">Cauliflower with Garlic and Breadcrumbs</a>, and <a href="https://spoonacular.com/recipes/pasta-with-cauliflower-sausage-breadcrumbs-123791">Pasta with Cauliflower, Sausage, & Breadcrumbs</a> for similar recipes.',
    extendedIngredients: [
        { id: 1, aisle: 'Pantry', name: 'breadcrumbs', original: '1/2 cup breadcrumbs', amount: 0.5, unit: 'cup', nameClean: 'breadcrumbs', consistency: 'solid', image: 'breadcrumbs.jpg', meta: [], originalName: 'breadcrumbs' },
        { id: 2, aisle: 'Produce', name: 'cauliflower', original: '1 head of cauliflower', amount: 1, unit: 'head', nameClean: 'cauliflower', consistency: 'solid', image: 'cauliflower.jpg', meta: [], originalName: 'cauliflower' },
        { id: 3, aisle: 'Produce', name: 'garlic', original: '5 cloves garlic', amount: 5, unit: 'cloves', nameClean: 'garlic', consistency: 'solid', image: 'garlic.png', meta: [], originalName: 'garlic' },
        { id: 4, aisle: 'Pasta and Rice', name: 'pasta', original: '6-8 ounces pasta', amount: 6, unit: 'ounces', nameClean: 'pasta', consistency: 'solid', image: 'pasta.jpg', meta: [], originalName: 'pasta' },
    ],
    analyzedInstructions: [
        {
            name: '',
            steps: [
                { number: 1, step: 'Cut the cauliflower into small florets.', ingredients: [{id: 11135, name: 'cauliflower', localizedName: 'cauliflower', image: 'cauliflower.jpg'}], equipment: []},
                { number: 2, step: 'Bring a large pot of salted water to a boil.', ingredients: [{id: 14412, name: 'water', localizedName: 'water', image: 'water.png'}], equipment: [{id: 404752, name: 'pot', localizedName: 'pot', image: 'stock-pot.jpg'}] },
                { number: 3, step: 'Add the pasta and cook until al dente.', ingredients: [{id: 20420, name: 'pasta', localizedName: 'pasta', image: 'fusilli.jpg'}], equipment: [], length: {number: 8, unit: 'minutes'}},
                { number: 4, step: 'While the pasta is cooking, heat olive oil in a large skillet over medium heat.', ingredients: [{id: 4053, name: 'olive oil', localizedName: 'olive oil', image: 'olive-oil.jpg'}], equipment: [{id: 404645, name: 'frying pan', localizedName: 'frying pan', image: 'pan.png'}] },
                { number: 5, step: 'Add the garlic and scallions and cook until fragrant, about 1 minute.', ingredients: [{id: 11291, name: 'scallions', localizedName: 'scallions', image: 'spring-onions.jpg'}, {id: 11215, name: 'garlic', localizedName: 'garlic', image: 'garlic.png'}], equipment: [], length: {number: 1, unit: 'minutes'}},
                { number: 6, step: 'Add the cauliflower florets and cook until tender-crisp.', ingredients: [{id: 11135, name: 'cauliflower', localizedName: 'cauliflower', image: 'cauliflower.jpg'}], equipment: [], length: {number: 5, unit: 'minutes'}},
                { number: 7, step: 'Drain the pasta, reserving 1 cup of the pasta water.', ingredients: [{id: 20420, name: 'pasta', localizedName: 'pasta', image: 'fusilli.jpg'}], equipment: []},
                { number: 8, step: 'Add the pasta to the skillet with the cauliflower. Add the reserved pasta water, breadcrumbs, and cheese. Toss to combine and serve immediately.', ingredients: [{id: 6016, name: 'breadcrumbs', localizedName: 'breadcrumbs', image: 'breadcrumbs.jpg'}, {id: 11135, name: 'cauliflower', localizedName: 'cauliflower', image: 'cauliflower.jpg'}, {id: 1041009, name: 'cheese', localizedName: 'cheese', image: 'cheddar-cheese.png'}, {id: 20420, name: 'pasta', localizedName: 'pasta', image: 'fusilli.jpg'}], equipment: [{id: 404645, name: 'frying pan', localizedName: 'frying pan', image: 'pan.png'}]}
            ]
        }
    ],
    nutrition: {
        nutrients: [
            { name: 'Calories', amount: 584.46, unit: 'kcal' },
            { name: 'Fat', amount: 16.23, unit: 'g' },
            { name: 'Saturated Fat', amount: 4.84, unit: 'g' },
            { name: 'Carbohydrates', amount: 89.83, unit: 'g' },
            { name: 'Sugar', amount: 15.21, unit: 'g' },
            { name: 'Protein', amount: 21.01, unit: 'g' },
        ]
    }
};

const mockProducts: Product[] = [
    { id: 4321, title: 'Organic Whole Milk', image: 'https://img.spoonacular.com/products/221685-312x231.jpg' },
    { id: 4322, title: 'Gluten-Free Bread', image: 'https://img.spoonacular.com/products/423830-312x231.jpg' },
    { id: 4323, title: 'Cage-Free Brown Eggs', image: 'https://img.spoonacular.com/products/184422-312x231.jpg' },
    { id: 4324, title: 'Greek Yogurt, Plain', image: 'https://img.spoonacular.com/products/182408-312x231.jpg' }
];


export const findRecipesByIngredients = async (ingredients: string[]): Promise<Recipe[]> => {
    console.log(`Searching recipes with ingredients: ${ingredients.join(', ')}`);
    // In a real app:
    // const response = await fetch(`${BASE_URL}/recipes/findByIngredients?ingredients=${ingredients.join(',')}&number=10&apiKey=${API_KEY}`);
    // const data = await response.json();
    // return data;
    return new Promise(resolve => setTimeout(() => resolve(mockRecipes), 500));
};

export const findRecipesByQuery = async (query: string): Promise<Recipe[]> => {
    console.log(`Searching recipes with query: ${query}`);
    return new Promise(resolve => setTimeout(() => resolve(mockRecipes), 500));
};

export const getRecipeInformation = async (id: number): Promise<Recipe> => {
    console.log(`Fetching recipe with id: ${id}`);
    return new Promise(resolve => setTimeout(() => resolve(mockRecipeDetail), 500));
};

export const searchProducts = async(query: string): Promise<Product[]> => {
    console.log(`Searching products with query: ${query}`);
    return new Promise(resolve => setTimeout(() => resolve(mockProducts), 500));
};

export const getRandomRecipes = async (count: number = 4): Promise<Recipe[]> => {
    console.log(`Fetching ${count} random recipes`);
    const shuffled = [...mockRecipes].sort(() => 0.5 - Math.random());
    return new Promise(resolve => setTimeout(() => resolve(shuffled.slice(0, count)), 500));
};
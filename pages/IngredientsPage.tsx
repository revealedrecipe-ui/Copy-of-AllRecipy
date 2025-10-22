import React, { useState } from 'react';
import RecipeCard from '../components/common/RecipeCard';
import { Recipe } from '../types';
import { findRecipesByIngredients } from '../services/spoonacularService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { SearchIcon, TagIcon } from '../components/Icons';

const diets = ['Vegan', 'Gluten-Free', 'Vegetarian', 'Ketogenic', 'Paleo'];

const IngredientsPage: React.FC = () => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [ingredients, setIngredients] = useState('');
  const [selectedDiets, setSelectedDiets] = useState<string[]>([]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const ingredientTerms = ingredients.split(',').map(i => i.trim()).filter(Boolean);
    const searchTerms = [...ingredientTerms, ...selectedDiets];
    if (searchTerms.length === 0) return;
    
    setLoading(true);
    const data = await findRecipesByIngredients(searchTerms);
    setRecipes(data);
    setLoading(false);
  };

  const toggleDiet = (diet: string) => {
    setSelectedDiets(prev => 
      prev.includes(diet) ? prev.filter(d => d !== diet) : [...prev, diet]
    );
  };

  return (
    <div className="animate-fadeIn space-y-6">
      <div>
        <h2 className="text-xl font-bold text-brand-text mb-4">Find by Ingredients</h2>
        <form onSubmit={handleSearch} className="flex items-center gap-2">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <TagIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={ingredients}
              onChange={e => setIngredients(e.target.value)}
              placeholder="e.g. chicken, rice, broccoli"
              className="w-full bg-white border border-gray-300 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-green/50"
            />
          </div>
          <button type="submit" className="bg-brand-green text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-brand-green/90 transition-colors">
            <SearchIcon className="h-5 w-5" />
          </button>
        </form>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-brand-text mb-3">Dietary Preferences</h3>
        <div className="flex flex-wrap gap-2">
          {diets.map(diet => (
            <button
              key={diet}
              onClick={() => toggleDiet(diet)}
              className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${
                selectedDiets.includes(diet)
                  ? 'bg-brand-green text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              {diet}
            </button>
          ))}
        </div>
      </div>

      <div>
        {loading ? (
          <LoadingSpinner />
        ) : recipes.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {recipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        ) : (
          <p className="text-center text-brand-text-light mt-8">Search for recipes using the ingredients you have!</p>
        )}
      </div>
    </div>
  );
};

export default IngredientsPage;
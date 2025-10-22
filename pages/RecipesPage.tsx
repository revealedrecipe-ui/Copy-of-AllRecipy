
import React, { useState, useEffect } from 'react';
import RecipeCard from '../components/common/RecipeCard';
import { Recipe, ExtractedRecipe } from '../types';
import { getRandomRecipes } from '../services/spoonacularService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useAppContext } from '../context/AppContext';

const RecipesPage: React.FC = () => {
  const [recipes, setRecipes] = useState<(Recipe | ExtractedRecipe)[]>([]);
  const [loading, setLoading] = useState(true);
  const { importedRecipes } = useAppContext();

  useEffect(() => {
    const fetchInitialRecipes = async () => {
      setLoading(true);
      const data = await getRandomRecipes(8);
      // Combine imported recipes with fetched recipes
      setRecipes([...importedRecipes, ...data]);
      setLoading(false);
    };
    fetchInitialRecipes();
  }, [importedRecipes]);
  
  return (
    <div className="animate-fadeIn space-y-8">
      <div>
        <h2 className="text-xl font-bold text-brand-text mb-4">Discover Recipes</h2>
        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {recipes.map(recipe => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipesPage;
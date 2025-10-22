
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import RecipeCard from '../components/common/RecipeCard';
import { Recipe, ExtractedRecipe } from '../types';
import { getRandomRecipes } from '../services/spoonacularService';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { BookOpenIcon, TagIcon, CubeIcon, CalendarIcon } from '../components/Icons';
import { useAppContext } from '../context/AppContext';

const actionButtons = [
  { to: '/recipes', text: 'Recipes', icon: BookOpenIcon, color: 'bg-green-100 text-green-700' },
  { to: '/ingredients', text: 'Ingredients', icon: TagIcon, color: 'bg-orange-100 text-orange-700' },
  { to: '/products', text: 'Products', icon: CubeIcon, color: 'bg-blue-100 text-blue-700' },
  { to: '/planner', text: 'Meal Planning', icon: CalendarIcon, color: 'bg-purple-100 text-purple-700' },
];

const categories = [
    { title: 'Quick & Easy', count: 4 },
    { title: 'Vegan Delights', count: 4 },
    { title: 'Healthy Choices', count: 4 },
];

const HomePage: React.FC = () => {
  const [categorizedRecipes, setCategorizedRecipes] = useState<Record<string, (Recipe | ExtractedRecipe)[]>>({});
  const [loading, setLoading] = useState(true);
  const { importedRecipes } = useAppContext();

  useEffect(() => {
    const fetchAndCategorize = async () => {
      setLoading(true);
      try {
        const recipePromises = categories.map(category => getRandomRecipes(category.count));
        const results = await Promise.all(recipePromises);
        
        const recipesByCategory: Record<string, (Recipe | ExtractedRecipe)[]> = {};
        categories.forEach((category, index) => {
          recipesByCategory[category.title] = results[index];
        });
        
        const myImported: ExtractedRecipe[] = [];
        const predefinedCategories = categories.map(c => c.title);

        importedRecipes.forEach(recipe => {
            if (recipe.category && predefinedCategories.includes(recipe.category)) {
                recipesByCategory[recipe.category].unshift(recipe);
            } else {
                myImported.unshift(recipe); // unshift to show newest first
            }
        });
        
        if (myImported.length > 0) {
            recipesByCategory['My Imported Recipes'] = myImported;
        }

        setCategorizedRecipes(recipesByCategory);

      } catch (error) {
        console.error("Failed to fetch and categorize recipes for homepage:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAndCategorize();
  }, [importedRecipes]);

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {actionButtons.map(button => (
          <Link 
            key={button.text} 
            to={button.to} 
            className={`flex flex-col items-center justify-center p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow ${button.color}`}
          >
            <button.icon className="h-8 w-8 mb-2" />
            <span className="font-semibold text-sm text-center">{button.text}</span>
          </Link>
        ))}
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : (
        <>
          {categorizedRecipes['My Imported Recipes']?.length > 0 && (
            <div key="my-imported-recipes">
              <h2 className="text-xl font-bold text-brand-text mb-4">My Imported Recipes</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categorizedRecipes['My Imported Recipes'].map(recipe => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </div>
          )}
          {categories.map(category => (
            categorizedRecipes[category.title]?.length > 0 && (
              <div key={category.title}>
                <h2 className="text-xl font-bold text-brand-text mb-4">{category.title}</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {categorizedRecipes[category.title].map(recipe => (
                    <RecipeCard key={recipe.id} recipe={recipe} />
                  ))}
                </div>
              </div>
            )
          ))}
        </>
      )}
    </div>
  );
};

export default HomePage;
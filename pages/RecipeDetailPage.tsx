
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getRecipeInformation } from '../services/spoonacularService';
import { Recipe } from '../types';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useAppContext } from '../context/AppContext';
import { ClockIcon, UsersIcon, FireIcon, CheckCircleIcon } from '../components/Icons';

const RecipeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [loading, setLoading] = useState(true);
  const { addToPlanner, addToGroceryList } = useAppContext();

  useEffect(() => {
    const fetchRecipe = async () => {
      if (id) {
        setLoading(true);
        const data = await getRecipeInformation(Number(id));
        setRecipe(data);
        setLoading(false);
      }
    };
    fetchRecipe();
  }, [id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!recipe) {
    return <div className="text-center py-10">Recipe not found.</div>;
  }
  
  const handleAddToGrocery = () => {
    addToGroceryList(recipe);
    alert(`${recipe.title} ingredients added to your grocery list!`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-fadeIn">
      <div className="md:flex">
        <div className="md:w-1/2">
          <img className="h-64 w-full object-cover md:h-full" src={recipe.image} alt={recipe.title} />
        </div>
        <div className="p-6 md:p-8 md:w-1/2">
          <h1 className="text-3xl font-bold text-brand-text mb-2">{recipe.title}</h1>
          <div dangerouslySetInnerHTML={{ __html: recipe.summary.split('. ').slice(0, 2).join('. ') + '.' }} className="text-brand-text-light text-sm mb-6" />

          <div className="grid grid-cols-3 gap-4 text-center mb-6">
            <div className="bg-brand-green-light p-3 rounded-lg">
              <ClockIcon className="h-6 w-6 mx-auto text-brand-green mb-1" />
              <span className="text-sm font-semibold">{recipe.readyInMinutes}</span>
              <p className="text-xs text-brand-text-light">Mins</p>
            </div>
            <div className="bg-brand-green-light p-3 rounded-lg">
              <UsersIcon className="h-6 w-6 mx-auto text-brand-green mb-1" />
              <span className="text-sm font-semibold">{recipe.servings}</span>
              <p className="text-xs text-brand-text-light">Servings</p>
            </div>
            <div className="bg-brand-green-light p-3 rounded-lg">
              <FireIcon className="h-6 w-6 mx-auto text-brand-green mb-1" />
              <span className="text-sm font-semibold">{recipe.nutrition.nutrients[0]?.amount.toFixed(0)}</span>
              <p className="text-xs text-brand-text-light">Calories</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3">
             <button onClick={handleAddToGrocery} className="w-full bg-brand-orange text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-orange/90 transition-colors">Add to Grocery List</button>
             <Link to={`/cook/${recipe.id}`} className="w-full text-center bg-brand-green text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-green/90 transition-colors">Start Cooking</Link>
          </div>
        </div>
      </div>
      
      <div className="p-6 md:p-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-brand-text mb-4">Ingredients</h2>
            <ul className="space-y-3">
              {recipe.extendedIngredients.map(ing => (
                <li key={ing.id} className="flex items-center">
                   <CheckCircleIcon className="h-5 w-5 text-brand-green mr-3 flex-shrink-0" />
                   <span className="text-brand-text">{ing.original}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-brand-text mb-4">Instructions</h2>
            <ol className="space-y-4">
              {recipe.analyzedInstructions[0]?.steps.map(step => (
                <li key={step.number} className="flex">
                  <span className="bg-brand-green text-white rounded-full h-8 w-8 text-center leading-8 font-bold flex-shrink-0 mr-4">{step.number}</span>
                  <p className="text-brand-text-light self-center">{step.step}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetailPage;

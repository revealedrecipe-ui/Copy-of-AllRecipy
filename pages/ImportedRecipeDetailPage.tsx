import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ChevronLeftIcon, ClockIcon, FireIcon } from '../components/Icons';

const ImportedRecipeDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { importedRecipes } = useAppContext();
  const navigate = useNavigate();

  const recipe = importedRecipes.find(r => r.id === id);

  if (!recipe) {
    return (
      <div className="text-center py-10">
        <h2 className="text-2xl font-bold mb-4">Recipe not found.</h2>
        <Link to="/recipes" className="text-brand-green hover:underline">
          Go back to recipes
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-fadeIn p-6 md:p-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-lg font-semibold hover:text-brand-green transition-colors mb-4">
          <ChevronLeftIcon className="w-6 h-6"/>
          <span>Back</span>
      </button>

      <div className="flex flex-col md:flex-row gap-6 mb-6">
          <img src={recipe.image} alt={recipe.title} className="w-full md:w-1/3 h-auto object-cover rounded-lg shadow-md" />
          <div className="flex-1">
              <h1 className="text-3xl font-bold text-brand-text mb-2">{recipe.title}</h1>
              <p className="text-brand-text-light mt-2">{recipe.summary}</p>
              <div className="flex gap-4 mt-4">
                {recipe.readyInMinutes && (
                    <div className="flex items-center text-brand-text">
                        <ClockIcon className="w-5 h-5 mr-2 text-gray-400" />
                        <span className="font-semibold">{recipe.readyInMinutes} minutes</span>
                    </div>
                )}
                 {recipe.calories && (
                    <div className="flex items-center text-brand-text">
                        <FireIcon className="w-5 h-5 mr-2 text-gray-400" />
                        <span className="font-semibold">{recipe.calories.toFixed(0)} kcal</span>
                    </div>
                )}
              </div>
          </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
              <h2 className="text-2xl font-bold text-brand-text mb-4">Ingredients</h2>
              <ul className="list-disc list-inside space-y-2 text-brand-text-light columns-1">
                  {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
              </ul>
          </div>
          <div>
              <h2 className="text-2xl font-bold text-brand-text mb-4">Instructions Summary</h2>
              <p className="text-brand-text-light whitespace-pre-wrap">{recipe.instructions}</p>
          </div>
      </div>

      <div className="mt-8 pt-6 border-t">
          <a 
            href={recipe.sourceUrl} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="w-full block text-center bg-brand-orange text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-orange/90 transition-colors"
          >
              Read Full Recipe on Original Site
          </a>
      </div>
    </div>
  );
};

export default ImportedRecipeDetailPage;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Recipe, ExtractedRecipe } from '../../types';
import { HeartIcon, ClockIcon, FireIcon } from '../Icons';

interface RecipeCardProps {
  recipe: Recipe | ExtractedRecipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  // Type guard to check if it's an ExtractedRecipe
  const isImported = (r: Recipe | ExtractedRecipe): r is ExtractedRecipe => 'sourceUrl' in r;

  const readyInMinutes = recipe.readyInMinutes;
  const calories = isImported(recipe)
    ? recipe.calories
    : recipe.nutrition?.nutrients?.[0]?.amount;

  const content = (
    <>
      <div className="relative">
        <img className="w-full h-32 sm:h-40 object-cover" src={recipe.image || 'https://via.placeholder.com/400x300.png?text=No+Image'} alt={recipe.title} />
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation(); // Stop link navigation when favoriting
            setIsFavorite(!isFavorite);
          }}
          className="absolute top-2 right-2 bg-white/80 rounded-full p-1.5 text-brand-orange backdrop-blur-sm"
        >
          <HeartIcon className="w-5 h-5" isFilled={isFavorite} />
        </button>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-brand-text text-base leading-tight h-12 line-clamp-2" title={recipe.title}>
          {recipe.title}
        </h3>
        <div className="mt-auto pt-2">
          <div className="flex justify-between items-center text-xs text-brand-text-light h-5">
            <div className="flex items-center">
              {readyInMinutes ? (
                <>
                  <ClockIcon className="w-4 h-4 mr-1 text-gray-400" />
                  <span>{readyInMinutes} min</span>
                </>
              ) : null}
            </div>
            <div className="flex items-center">
              {calories ? (
                <>
                  <FireIcon className="w-4 h-4 mr-1 text-gray-400" />
                  <span>{calories.toFixed(0)} kcal</span>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </>
  );
  
  const Wrapper = isImported(recipe)
    ? ({ children }: { children: React.ReactNode }) => <Link to={`/imported-recipe/${recipe.id}`} className="block h-full flex flex-col">{children}</Link>
    : ({ children }: { children: React.ReactNode }) => <Link to={`/recipe/${recipe.id}`} className="block h-full flex flex-col">{children}</Link>;

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-lg flex flex-col">
      <Wrapper>{content}</Wrapper>
    </div>
  );
};

export default RecipeCard;
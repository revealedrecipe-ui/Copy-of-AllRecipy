import React from 'react';
import { useAppContext } from '../context/AppContext';
import { PlannerItem } from '../types';
import { Link } from 'react-router-dom';
import { ClockIcon, UsersIcon } from '../components/Icons';

const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const meals: ('Breakfast' | 'Lunch' | 'Dinner')[] = ['Breakfast', 'Lunch', 'Dinner'];

const PlannerPage: React.FC = () => {
  const { plannerItems } = useAppContext();

  const getPlannedRecipe = (day: string, meal: 'Breakfast' | 'Lunch' | 'Dinner'): PlannerItem | undefined => {
    return plannerItems.find(item => item.day === day && item.meal === meal);
  };

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-brand-text">Meal Planner</h1>
      </div>

      <div className="overflow-x-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-7 gap-4 min-w-[700px] md:min-w-full">
          {daysOfWeek.map(day => {
            const hasPlannedMeals = meals.some(meal => getPlannedRecipe(day, meal));
            return (
              <div key={day} className="bg-white p-3 rounded-lg shadow-sm">
                <h2 className="font-bold text-center text-brand-text mb-3 flex items-center justify-center">
                  {day}
                  {hasPlannedMeals && <span className="ml-2 h-2 w-2 bg-brand-orange rounded-full"></span>}
                </h2>
                <div className="space-y-3">
                  {meals.map(meal => {
                    const plannedItem = getPlannedRecipe(day, meal);
                    return (
                      <div key={meal} className="bg-brand-gray p-3 rounded-md min-h-[120px] flex flex-col justify-between">
                        <h3 className="text-sm font-semibold text-brand-text-light">{meal}</h3>
                        {plannedItem ? (
                          <Link to={`/recipe/${plannedItem.recipe.id}`} className="block group">
                            <div className="mt-1">
                              <img src={plannedItem.recipe.image} alt={plannedItem.recipe.title} className="w-full h-16 object-cover rounded-md mb-2"/>
                              <p className="text-xs font-bold text-brand-text group-hover:text-brand-green transition-colors truncate">{plannedItem.recipe.title}</p>
                              <div className="flex justify-between text-xs text-brand-text-light mt-1">
                                  <span className="flex items-center"><ClockIcon className="w-3 h-3 mr-1"/>{plannedItem.recipe.readyInMinutes}m</span>
                                  <span className="flex items-center"><UsersIcon className="w-3 h-3 mr-1"/>{plannedItem.recipe.servings}</span>
                              </div>
                            </div>
                          </Link>
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <p className="text-xs text-gray-400">No meal planned</p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
       {plannerItems.length === 0 && (
          <div className="text-center py-10 bg-white rounded-lg shadow-sm">
            <p className="text-brand-text-light">Your meal planner is empty.</p>
            <p className="text-sm text-gray-400 mt-2">Find recipes and add them to your planner!</p>
            <Link to="/recipes" className="mt-4 inline-block bg-brand-orange text-white font-bold py-2 px-5 rounded-lg hover:bg-brand-orange/90 transition-colors">
              Discover Recipes
            </Link>
          </div>
        )}
    </div>
  );
};

export default PlannerPage;
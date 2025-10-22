import React from 'react';
import { useAppContext } from '../context/AppContext';
import { GroceryItem } from '../types';

const GroceryListPage: React.FC = () => {
  const { groceryList, toggleGroceryItem, clearGroceryList } = useAppContext();

  // Fix: Add a type parameter to `reduce` to ensure correct type inference for the accumulator.
  const groupedItems = groceryList.reduce<Record<string, GroceryItem[]>>((acc, item) => {
    const aisle = item.aisle || 'Uncategorized';
    if (!acc[aisle]) {
      acc[aisle] = [];
    }
    acc[aisle].push(item);
    return acc;
  }, {});

  return (
    <div className="animate-fadeIn space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-brand-text">Grocery List</h1>
        {groceryList.length > 0 && (
             <button onClick={clearGroceryList} className="bg-red-500 text-white font-semibold text-sm py-2 px-4 rounded-lg hover:bg-red-600 transition-colors">
                Clear List
            </button>
        )}
      </div>

      {Object.keys(groupedItems).length > 0 ? (
        <div className="space-y-6">
          {Object.entries(groupedItems).map(([aisle, items]) => (
            <div key={aisle} className="bg-white p-4 rounded-lg shadow-sm">
              <h2 className="text-lg font-bold text-brand-text border-b pb-2 mb-3 capitalize">{aisle}</h2>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item.id} className="flex items-center">
                    <label className="flex items-center cursor-pointer w-full">
                      <input
                        type="checkbox"
                        checked={item.checked}
                        onChange={() => toggleGroceryItem(item.id)}
                        className="h-5 w-5 rounded border-gray-300 text-brand-green focus:ring-brand-green/50"
                      />
                      <span className={`ml-3 text-brand-text ${item.checked ? 'line-through text-gray-400' : ''}`}>
                        {item.name} - {item.amount.toFixed(2)} {item.unit}
                      </span>
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-white rounded-lg shadow-sm">
          <p className="text-brand-text-light">Your grocery list is empty.</p>
          <p className="text-sm text-gray-400 mt-2">Add recipes to automatically generate a list.</p>
        </div>
      )}
    </div>
  );
};

export default GroceryListPage;
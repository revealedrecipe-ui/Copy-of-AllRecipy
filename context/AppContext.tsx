

import React, { createContext, useState, useContext, ReactNode, useCallback, useEffect } from 'react';
import { PlannerItem, GroceryItem, Recipe, Ingredient, ExtractedRecipe } from '../types';

interface AppContextType {
  plannerItems: PlannerItem[];
  groceryList: GroceryItem[];
  importedRecipes: ExtractedRecipe[];
  addToPlanner: (item: PlannerItem) => void;
  addToGroceryList: (recipe: Recipe) => void;
  toggleGroceryItem: (id: number) => void;
  clearGroceryList: () => void;
  addImportedRecipe: (recipe: Omit<ExtractedRecipe, 'id'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [plannerItems, setPlannerItems] = useState<PlannerItem[]>([]);
  const [groceryList, setGroceryList] = useState<GroceryItem[]>([]);
  
  const [importedRecipes, setImportedRecipes] = useState<ExtractedRecipe[]>(() => {
    try {
      const storedRecipes = window.localStorage.getItem('importedRecipes');
      return storedRecipes ? JSON.parse(storedRecipes) : [];
    } catch (error) {
      console.error("Error reading recipes from localStorage", error);
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem('importedRecipes', JSON.stringify(importedRecipes));
    } catch (error) {
      console.error("Error saving recipes to localStorage", error);
    }
  }, [importedRecipes]);

  const addToPlanner = useCallback((item: PlannerItem) => {
    setPlannerItems(prevItems => [...prevItems, item]);
    // Optionally remove duplicates for the same day/meal
  }, []);

  const addImportedRecipe = useCallback((recipe: Omit<ExtractedRecipe, 'id'>) => {
    setImportedRecipes(prev => {
        const newRecipe = { ...recipe, id: new Date().toISOString() };
        // avoid duplicates
        if (prev.some(r => r.sourceUrl === newRecipe.sourceUrl)) {
            alert('This recipe has already been imported.');
            return prev;
        }
        return [newRecipe, ...prev];
    });
  }, []);

  const addToGroceryList = useCallback((recipe: Recipe) => {
    const newItems: GroceryItem[] = recipe.extendedIngredients.map((ing: Ingredient) => ({
        id: ing.id,
        name: ing.nameClean || ing.name,
        amount: ing.amount,
        unit: ing.unit,
        aisle: ing.aisle || 'Uncategorized',
        checked: false
    }));

    setGroceryList(prevList => {
        const updatedList = [...prevList];
        newItems.forEach(newItem => {
            const existingItem = updatedList.find(item => item.id === newItem.id);
            if (existingItem) {
                // simple addition, a real app might need unit conversion
                existingItem.amount += newItem.amount;
            } else {
                updatedList.push(newItem);
            }
        });
        return updatedList;
    });
  }, []);

  const toggleGroceryItem = useCallback((id: number) => {
    setGroceryList(prevList =>
      prevList.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  }, []);
  
  const clearGroceryList = useCallback(() => {
    setGroceryList([]);
  }, []);

  return (
    <AppContext.Provider value={{ plannerItems, groceryList, importedRecipes, addToPlanner, addToGroceryList, toggleGroceryItem, clearGroceryList, addImportedRecipe }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppContextProvider');
  }
  return context;
};
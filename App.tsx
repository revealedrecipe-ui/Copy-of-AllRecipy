
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './components/layout/MainLayout';
import HomePage from './pages/HomePage';
import RecipesPage from './pages/RecipesPage';
import RecipeDetailPage from './pages/RecipeDetailPage';
import IngredientsPage from './pages/IngredientsPage';
import ProductsPage from './pages/ProductsPage';
import PlannerPage from './pages/PlannerPage';
import GroceryListPage from './pages/GroceryListPage';
import CookModePage from './pages/CookModePage';
import { AppContextProvider } from './context/AppContext';
import AIChefPage from './pages/AIChefPage';
import ImportRecipePage from './pages/ImportRecipePage';
import ImportedRecipeDetailPage from './pages/ImportedRecipeDetailPage';

const App: React.FC = () => {
  return (
    <AppContextProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<HomePage />} />
            <Route path="recipes" element={<RecipesPage />} />
            <Route path="recipe/:id" element={<RecipeDetailPage />} />
            <Route path="imported-recipe/:id" element={<ImportedRecipeDetailPage />} />
            <Route path="ingredients" element={<IngredientsPage />} />
            <Route path="products" element={<ProductsPage />} />
            <Route path="planner" element={<PlannerPage />} />
            <Route path="grocery-list" element={<GroceryListPage />} />
            <Route path="ai-chef" element={<AIChefPage />} />
            <Route path="import-recipe" element={<ImportRecipePage />} />
          </Route>
          <Route path="/cook/:id" element={<CookModePage />} />
        </Routes>
      </HashRouter>
    </AppContextProvider>
  );
};

export default App;
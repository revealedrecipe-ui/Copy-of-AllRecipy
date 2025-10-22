

import React, { useState } from 'react';
import { ExtractedRecipe } from '../types';
import { extractRecipeFromUrl, generateImageForRecipe, categorizeRecipe } from '../services/geminiService';
import { useAppContext } from '../context/AppContext';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { LinkIcon } from '../components/Icons';

const ImportRecipePage: React.FC = () => {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('Extracting...');
    const [error, setError] = useState<string | null>(null);
    const [extractedRecipe, setExtractedRecipe] = useState<Omit<ExtractedRecipe, 'id'> | null>(null);
    const [isAdded, setIsAdded] = useState(false);
    const { addImportedRecipe, importedRecipes } = useAppContext();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!url.trim()) return;

        setLoading(true);
        setLoadingMessage('Extracting recipe details...');
        setError(null);
        setExtractedRecipe(null);
        setIsAdded(false);

        const recipeData = await extractRecipeFromUrl(url);

        if (recipeData && recipeData.title) {
            const titleParts = recipeData.title.split(':');
            const shortTitle = titleParts[0].trim();
            
            let imageUrl = recipeData.imageUrl;

            // More robust check: if the extracted URL is missing, invalid, or a known placeholder, generate a new one.
            const isInvalidUrl = !imageUrl || (!imageUrl.startsWith('http') && !imageUrl.startsWith('data:')) || imageUrl.includes('placeholder');

            if (isInvalidUrl) {
                setLoadingMessage('Article has no valid image, generating one...');
                const generatedImage = await generateImageForRecipe(shortTitle);
                imageUrl = generatedImage || 'https://via.placeholder.com/400x300.png?text=Image+Not+Available';
            }

            setLoadingMessage('Categorizing recipe...');
            const category = await categorizeRecipe(shortTitle, recipeData.summary);

            setExtractedRecipe({
                title: shortTitle,
                summary: recipeData.summary,
                ingredients: recipeData.ingredients,
                instructions: recipeData.instructions,
                sourceUrl: url,
                image: imageUrl,
                readyInMinutes: recipeData.readyInMinutes,
                calories: recipeData.calories,
                category: category,
            });
        } else {
            setError('Could not extract a recipe from this URL. Please check the link or try another one.');
        }
        setLoading(false);
    };
    
    const handleAddRecipe = () => {
        if (extractedRecipe) {
            addImportedRecipe(extractedRecipe);
            setIsAdded(true);
        }
    };

    return (
        <div className="animate-fadeIn space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-brand-text mb-4">Import Recipe from URL</h1>
                <p className="text-brand-text-light mb-4">Paste a link to a recipe article, and our AI will extract the details for you.</p>
                <form onSubmit={handleSubmit} className="flex items-center gap-2">
                    <div className="relative flex-grow">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <LinkIcon className="h-5 w-5 text-gray-400" />
                        </div>
                        <input
                            type="url"
                            value={url}
                            onChange={e => setUrl(e.target.value)}
                            placeholder="https://yourfavoritefoodblog.com/recipes/..."
                            className="w-full bg-white border border-gray-300 rounded-lg py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-brand-green/50"
                        />
                    </div>
                    <button type="submit" disabled={loading} className="bg-brand-green text-white font-semibold py-2 px-4 rounded-lg shadow-sm hover:bg-brand-green/90 transition-colors disabled:opacity-50 disabled:cursor-wait">
                        {loading ? 'Processing...' : 'Extract'}
                    </button>
                </form>
            </div>

            {loading && <div className="text-center"><LoadingSpinner /><p className="text-brand-text-light mt-2">{loadingMessage}</p></div>}
            {error && <p className="text-center text-red-500 bg-red-100 p-3 rounded-lg">{error}</p>}
            
            {extractedRecipe && (
                <div className="bg-white p-6 rounded-2xl shadow-lg animate-fadeIn space-y-4">
                    <div className="flex flex-col md:flex-row gap-6">
                        <img src={extractedRecipe.image} alt={extractedRecipe.title} className="w-full md:w-1/3 h-auto object-cover rounded-lg" />
                        <div className="flex-1">
                            <h2 className="text-2xl font-bold text-brand-text">{extractedRecipe.title}</h2>
                            <p className="text-brand-text-light mt-2">{extractedRecipe.summary}</p>
                        </div>
                    </div>
                    
                    <div>
                        <h3 className="text-lg font-bold text-brand-text mb-2">Ingredients</h3>
                        <ul className="list-disc list-inside space-y-1 text-brand-text-light columns-1 md:columns-2">
                            {extractedRecipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                        </ul>
                    </div>
                    
                    <div>
                        <h3 className="text-lg font-bold text-brand-text mb-2">Instructions Summary</h3>
                        <p className="text-brand-text-light">{extractedRecipe.instructions}</p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t">
                        <a href={extractedRecipe.sourceUrl} target="_blank" rel="noopener noreferrer" className="w-full text-center bg-brand-orange text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-orange/90 transition-colors">
                            Read Full Recipe
                        </a>
                        <button onClick={handleAddRecipe} disabled={isAdded || importedRecipes.some(r => r.sourceUrl === extractedRecipe.sourceUrl)} className="w-full bg-brand-green text-white font-bold py-3 px-4 rounded-lg hover:bg-brand-green/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                            {isAdded || importedRecipes.some(r => r.sourceUrl === extractedRecipe.sourceUrl) ? 'Added to My Recipes' : 'Add to My Recipes'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ImportRecipePage;
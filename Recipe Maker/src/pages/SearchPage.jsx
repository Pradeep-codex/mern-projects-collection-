import React, { useState } from 'react';
import RecipeCard from '../components/RecipeCard';
import LoadingSpinner from '../components/LoadingSpinner';
import './SearchPage.css';

// API Configuration
const API_KEY = "AIzaSyCWUeKUFyg0mT9aTEoB1W5SUbtHEJ8oLdU";
const AI_PROVIDER = "gemini";

function SearchPage() {
    const [groceryInput, setGroceryInput] = useState('');
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [savedRecipes, setSavedRecipes] = useState(() => {
        const saved = localStorage.getItem('savedRecipes');
        return saved ? JSON.parse(saved) : [];
    });

    const findRecipes = async () => {
        if (!groceryInput.trim()) {
            setError('Please enter some grocery items');
            return;
        }

        setError('');
        setRecipes([]);
        setLoading(true);

        try {
            const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

            const prompt = `You are a recipe generator. User will give grocery items. 
You must return strictly valid JSON:
{
   "recipes": [
      {
        "title": "string",
        "ingredients": ["string"],
        "steps": ["string"],
        "missingItems": ["string"]
      }
   ]
}
Use available items as much as possible. 
Return max 5 recipes.

Available grocery items: ${groceryInput}`;

            const response = await fetch(GEMINI_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }]
                })
            });

            const data = await response.json();

            if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
                const textResponse = data.candidates[0].content.parts[0].text;
                const jsonMatch = textResponse.match(/```json\n?([\s\S]*?)\n?```/) ||
                    textResponse.match(/\{[\s\S]*\}/);

                if (jsonMatch) {
                    const jsonText = jsonMatch[1] || jsonMatch[0];
                    const parsedData = JSON.parse(jsonText);
                    setRecipes(parsedData.recipes || []);
                } else {
                    throw new Error('Could not parse recipe data from AI response');
                }
            } else {
                if (data.error) {
                    throw new Error(`Gemini API Error: ${data.error.message || JSON.stringify(data.error)}`);
                }
                throw new Error('Invalid response from Gemini API');
            }
        } catch (err) {
            console.error('Error fetching recipes:', err);
            setError(`Failed to fetch recipes: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    const handleSaveRecipe = (recipe) => {
        const isAlreadySaved = savedRecipes.some(r => r.title === recipe.title);
        let newSaved;

        if (isAlreadySaved) {
            newSaved = savedRecipes.filter(r => r.title !== recipe.title);
        } else {
            newSaved = [...savedRecipes, recipe];
        }

        setSavedRecipes(newSaved);
        localStorage.setItem('savedRecipes', JSON.stringify(newSaved));
    };

    const isRecipeSaved = (recipe) => {
        return savedRecipes.some(r => r.title === recipe.title);
    };

    return (
        <div className="search-page">
            <div className="container">
                {/* Search Header */}
                <div className="search-header">
                    <h1 className="page-title">
                        <span className="title-icon">🔍</span>
                        Find Your Perfect Recipe
                    </h1>
                    <p className="page-subtitle">
                        Enter your available ingredients and let AI create amazing recipes for you!
                    </p>
                </div>

                {/* Search Input */}
                <div className="search-box">
                    <div className="input-wrapper">
                        <span className="input-icon">🥗</span>
                        <input
                            type="text"
                            placeholder="e.g., chicken, rice, tomatoes, onions, garlic..."
                            value={groceryInput}
                            onChange={(e) => setGroceryInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && findRecipes()}
                            className="search-input"
                        />
                    </div>
                    <button
                        onClick={findRecipes}
                        disabled={loading}
                        className="btn btn-primary search-btn"
                    >
                        {loading ? 'Searching...' : 'Find Recipes'}
                    </button>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="error-message">
                        <span className="error-icon">⚠️</span>
                        {error}
                    </div>
                )}

                {/* Loading */}
                {loading && <LoadingSpinner variant="pot" />}

                {/* Results */}
                {!loading && recipes.length > 0 && (
                    <div className="results-section">
                        <h2 className="results-title">
                            Found {recipes.length} Delicious Recipe{recipes.length > 1 ? 's' : ''}! 🎉
                        </h2>
                        <div className="recipes-grid">
                            {recipes.map((recipe, index) => (
                                <RecipeCard
                                    key={index}
                                    recipe={recipe}
                                    onSave={handleSaveRecipe}
                                    isSaved={isRecipeSaved(recipe)}
                                />
                            ))}
                        </div>
                    </div>
                )}

                {/* No Results */}
                {!loading && recipes.length === 0 && groceryInput && !error && (
                    <div className="no-results">
                        <div className="no-results-icon">🤔</div>
                        <h3>No recipes found</h3>
                        <p>Try different ingredients or check your spelling</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default SearchPage;

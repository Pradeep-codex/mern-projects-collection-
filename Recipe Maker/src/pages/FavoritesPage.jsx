import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import './FavoritesPage.css';

function FavoritesPage() {
    const navigate = useNavigate();
    const [savedRecipes, setSavedRecipes] = useState([]);

    useEffect(() => {
        const saved = localStorage.getItem('savedRecipes');
        if (saved) {
            setSavedRecipes(JSON.parse(saved));
        }
    }, []);

    const handleRemoveRecipe = (recipe) => {
        const newSaved = savedRecipes.filter(r => r.title !== recipe.title);
        setSavedRecipes(newSaved);
        localStorage.setItem('savedRecipes', JSON.stringify(newSaved));
    };

    const isRecipeSaved = () => true; // All recipes on this page are saved

    return (
        <div className="favorites-page">
            <div className="container">
                {/* Page Header */}
                <div className="favorites-header">
                    <h1 className="page-title">
                        <span className="title-icon">❤️</span>
                        Your Favorite Recipes
                    </h1>
                    <p className="page-subtitle">
                        {savedRecipes.length > 0
                            ? `You have ${savedRecipes.length} saved recipe${savedRecipes.length > 1 ? 's' : ''}`
                            : 'No saved recipes yet'}
                    </p>
                </div>

                {/* Recipes Grid */}
                {savedRecipes.length > 0 ? (
                    <div className="favorites-grid">
                        {savedRecipes.map((recipe, index) => (
                            <RecipeCard
                                key={index}
                                recipe={recipe}
                                onSave={handleRemoveRecipe}
                                isSaved={isRecipeSaved()}
                            />
                        ))}
                    </div>
                ) : (
                    /* Empty State */
                    <div className="empty-state">
                        <div className="empty-icon">💔</div>
                        <h2>No Favorites Yet</h2>
                        <p>Start searching for recipes and save your favorites!</p>
                        <button
                            className="btn btn-primary btn-large"
                            onClick={() => navigate('/search')}
                        >
                            Find Recipes →
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default FavoritesPage;

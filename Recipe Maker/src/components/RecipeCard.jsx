import React from 'react';
import { useNavigate } from 'react-router-dom';
import './RecipeCard.css';

function RecipeCard({ recipe, onSave, isSaved }) {
    const navigate = useNavigate();

    const handleViewRecipe = () => {
        navigate('/recipe-detail', { state: { recipe } });
    };

    const handleSaveToggle = (e) => {
        e.stopPropagation();
        onSave(recipe);
    };

    return (
        <div className="recipe-card" onClick={handleViewRecipe}>
            {/* Recipe Header */}
            <div className="recipe-card-header">
                <div className="recipe-icon">👨‍🍳</div>
                <button
                    className={`save-btn ${isSaved ? 'saved' : ''}`}
                    onClick={handleSaveToggle}
                >
                    {isSaved ? '❤️' : '🤍'}
                </button>
            </div>

            {/* Recipe Title */}
            <h3 className="recipe-card-title">{recipe.title}</h3>

            {/* Recipe Info */}
            <div className="recipe-card-info">
                <div className="info-item">
                    <span className="info-icon">📋</span>
                    <span>{recipe.ingredients?.length || 0} ingredients</span>
                </div>
                <div className="info-item">
                    <span className="info-icon">⏱️</span>
                    <span>{recipe.steps?.length || 0} steps</span>
                </div>
            </div>

            {/* Missing Items Badge */}
            {recipe.missingItems && recipe.missingItems.length > 0 && (
                <div className="missing-badge">
                    🛒 {recipe.missingItems.length} missing
                </div>
            )}

            {/* View Button */}
            <button className="view-recipe-btn">
                View Recipe →
            </button>
        </div>
    );
}

export default RecipeCard;

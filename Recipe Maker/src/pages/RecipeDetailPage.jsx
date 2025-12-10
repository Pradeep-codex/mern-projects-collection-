import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './RecipeDetailPage.css';

function RecipeDetailPage() {
    const location = useLocation();
    const navigate = useNavigate();
    const { recipe } = location.state || {};
    const [checkedIngredients, setCheckedIngredients] = useState([]);
    const [currentStep, setCurrentStep] = useState(0);

    if (!recipe) {
        return (
            <div className="recipe-detail-page">
                <div className="container">
                    <div className="no-recipe">
                        <h2>No recipe selected</h2>
                        <button className="btn btn-primary" onClick={() => navigate('/search')}>
                            Find Recipes
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const toggleIngredient = (index) => {
        if (checkedIngredients.includes(index)) {
            setCheckedIngredients(checkedIngredients.filter(i => i !== index));
        } else {
            setCheckedIngredients([...checkedIngredients, index]);
        }
    };

    const progress = recipe.steps ? ((currentStep + 1) / recipe.steps.length) * 100 : 0;

    return (
        <div className="recipe-detail-page">
            <div className="container">
                {/* Back Button */}
                <button className="back-btn" onClick={() => navigate(-1)}>
                    ← Back to Results
                </button>

                {/* Recipe Header */}
                <div className="recipe-header">
                    <div className="recipe-icon-large">👨‍🍳</div>
                    <h1 className="recipe-title-large">{recipe.title}</h1>
                </div>

                {/* Recipe Content */}
                <div className="recipe-content">
                    {/* Ingredients Section */}
                    <div className="recipe-section">
                        <h2 className="section-heading">
                            <span className="section-icon">📋</span>
                            Ingredients ({recipe.ingredients?.length || 0})
                        </h2>
                        <div className="ingredients-list">
                            {recipe.ingredients?.map((ingredient, index) => (
                                <div
                                    key={index}
                                    className={`ingredient-item ${checkedIngredients.includes(index) ? 'checked' : ''}`}
                                    onClick={() => toggleIngredient(index)}
                                >
                                    <div className="checkbox">
                                        {checkedIngredients.includes(index) ? '✓' : ''}
                                    </div>
                                    <span>{ingredient}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Cooking Steps Section */}
                    <div className="recipe-section">
                        <h2 className="section-heading">
                            <span className="section-icon">👨‍🍳</span>
                            Cooking Steps
                        </h2>

                        {/* Progress Bar */}
                        <div className="progress-bar-container">
                            <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                        </div>
                        <p className="progress-text">
                            Step {currentStep + 1} of {recipe.steps?.length || 0}
                        </p>

                        {/* Steps List */}
                        <div className="steps-list">
                            {recipe.steps?.map((step, index) => (
                                <div
                                    key={index}
                                    className={`step-item ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
                                    onClick={() => setCurrentStep(index)}
                                >
                                    <div className="step-number">
                                        {index < currentStep ? '✓' : index + 1}
                                    </div>
                                    <div className="step-content">
                                        <p>{step}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Navigation Buttons */}
                        <div className="step-navigation">
                            <button
                                className="btn btn-secondary"
                                onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                                disabled={currentStep === 0}
                            >
                                ← Previous
                            </button>
                            <button
                                className="btn btn-primary"
                                onClick={() => setCurrentStep(Math.min((recipe.steps?.length || 1) - 1, currentStep + 1))}
                                disabled={currentStep === (recipe.steps?.length || 1) - 1}
                            >
                                Next →
                            </button>
                        </div>
                    </div>

                    {/* Missing Items Section */}
                    {recipe.missingItems && recipe.missingItems.length > 0 && (
                        <div className="recipe-section missing-section">
                            <h2 className="section-heading">
                                <span className="section-icon">🛒</span>
                                Missing Ingredients
                            </h2>
                            <div className="missing-items-list">
                                {recipe.missingItems.map((item, index) => (
                                    <div key={index} className="missing-item">
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default RecipeDetailPage;

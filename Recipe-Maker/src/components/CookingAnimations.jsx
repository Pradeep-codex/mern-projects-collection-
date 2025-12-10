import React from 'react';
import './CookingAnimations.css';

function CookingAnimations() {
    return (
        <div className="cooking-animations">
            {/* Floating Ingredients */}
            <div className="floating-ingredient tomato">🍅</div>
            <div className="floating-ingredient onion">🧅</div>
            <div className="floating-ingredient carrot">🥕</div>
            <div className="floating-ingredient pepper">🌶️</div>
            <div className="floating-ingredient garlic">🧄</div>

            {/* Steam Effects */}
            <div className="steam steam-1"></div>
            <div className="steam steam-2"></div>
            <div className="steam steam-3"></div>
        </div>
    );
}

export default CookingAnimations;

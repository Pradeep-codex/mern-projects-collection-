import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner({ variant = 'pot' }) {
    if (variant === 'pot') {
        return (
            <div className="loading-spinner">
                <div className="cooking-pot">
                    <div className="pot-body">🍲</div>
                    <div className="stirring-spoon">🥄</div>
                </div>
                <p className="loading-text">Cooking up recipes...</p>
            </div>
        );
    }

    if (variant === 'knife') {
        return (
            <div className="loading-spinner">
                <div className="chopping-knife">🔪</div>
                <p className="loading-text">Preparing ingredients...</p>
            </div>
        );
    }

    return (
        <div className="loading-spinner">
            <div className="spinner-circle"></div>
            <p className="loading-text">Loading...</p>
        </div>
    );
}

export default LoadingSpinner;

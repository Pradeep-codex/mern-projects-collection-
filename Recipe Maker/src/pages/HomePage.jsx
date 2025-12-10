import React from 'react';
import { useNavigate } from 'react-router-dom';
import CookingAnimations from '../components/CookingAnimations';
import './HomePage.css';

function HomePage() {
    const navigate = useNavigate();

    return (
        <div className="home-page">
            <CookingAnimations />

            {/* Hero Section */}
            <section className="hero-section">
                <div className="container">
                    <div className="hero-content">
                        <h1 className="hero-title">
                            <span className="title-icon">🍳</span>
                            Discover Amazing Recipes
                            <span className="title-accent"> with AI</span>
                        </h1>
                        <p className="hero-subtitle">
                            Transform your available ingredients into delicious meals.
                            Our AI chef creates personalized recipes just for you!
                        </p>
                        <button
                            className="btn btn-primary btn-large"
                            onClick={() => navigate('/search')}
                        >
                            <span>Start Cooking</span>
                            <span className="btn-arrow">→</span>
                        </button>
                    </div>

                    {/* Animated Chef Icon */}
                    <div className="hero-chef">
                        <div className="chef-icon">👨‍🍳</div>
                        <div className="chef-hat">🎩</div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <h2 className="section-title">Why Choose ChefAI?</h2>

                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon">🤖</div>
                            <h3>AI-Powered</h3>
                            <p>Advanced AI generates creative recipes based on your ingredients</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">⚡</div>
                            <h3>Instant Results</h3>
                            <p>Get up to 5 recipe suggestions in seconds</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">🎯</div>
                            <h3>Smart Matching</h3>
                            <p>Maximizes use of your available ingredients</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">📱</div>
                            <h3>Easy to Use</h3>
                            <p>Simple interface, step-by-step instructions</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">❤️</div>
                            <h3>Save Favorites</h3>
                            <p>Bookmark your favorite recipes for later</p>
                        </div>

                        <div className="feature-card">
                            <div className="feature-icon">🌍</div>
                            <h3>Global Cuisine</h3>
                            <p>Discover recipes from around the world</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats-section">
                <div className="container">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <div className="stat-number">10K+</div>
                            <div className="stat-label">Recipes Generated</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">5K+</div>
                            <div className="stat-label">Happy Cooks</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">50+</div>
                            <div className="stat-label">Cuisines</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-number">24/7</div>
                            <div className="stat-label">Available</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section">
                <div className="container">
                    <div className="cta-content">
                        <h2>Ready to Start Cooking?</h2>
                        <p>Enter your ingredients and let AI create magic!</p>
                        <button
                            className="btn btn-primary btn-large"
                            onClick={() => navigate('/search')}
                        >
                            Find Recipes Now →
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default HomePage;

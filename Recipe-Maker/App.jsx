import React, { useState } from 'react';
import heroImage from './src/assets/hero.png'; // Adjust path if needed, but since we are in root, and src is child. Wait, App.jsx is in root.

// =============================================================================
// CONFIGURATION
// =============================================================================
// Replace with your actual API key from Gemini or OpenAI
const API_KEY = "AIzaSyCWUeKUFyg0mT9aTEoB1W5SUbtHEJ8oLdU";

// Choose your AI provider: "gemini" or "openai"
const AI_PROVIDER = "gemini"; // Change to "openai" if using OpenAI

// =============================================================================
// MAIN APP COMPONENT
// =============================================================================
function App() {
    // State management
    const [groceryInput, setGroceryInput] = useState(''); // User input for groceries
    const [recipes, setRecipes] = useState([]); // Array of recipe objects
    const [loading, setLoading] = useState(false); // Loading indicator
    const [error, setError] = useState(''); // Error message

    // =============================================================================
    // API CALL FUNCTION
    // =============================================================================
    const findRecipes = async () => {
        // Validation: Check if user entered groceries
        if (!groceryInput.trim()) {
            setError('Please enter some grocery items');
            return;
        }

        // Reset previous state
        setError('');
        setRecipes([]);
        setLoading(true);

        try {
            let response;

            // =============================================================================
            // GEMINI API CALL
            // =============================================================================
            if (AI_PROVIDER === "gemini") {
                const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

                const prompt = `You are a professional chef. User will give grocery items. 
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
Create simple, quick, and easy recipes using available items.
Keep instructions concise and short.
Return max 3 recipes.

Available grocery items: ${groceryInput}`;

                response = await fetch(GEMINI_API_URL, {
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
                console.log('Gemini API Response:', data); // Debug logging

                // Extract text from Gemini response
                if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
                    const textResponse = data.candidates[0].content.parts[0].text;

                    // Parse JSON from response (remove markdown code blocks if present)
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
                    // Log the actual response for debugging
                    console.error('Unexpected API response structure:', JSON.stringify(data, null, 2));
                    if (data.error) {
                        throw new Error(`Gemini API Error: ${data.error.message || JSON.stringify(data.error)}`);
                    }
                    throw new Error('Invalid response from Gemini API');
                }
            }

            // =============================================================================
            // OPENAI API CALL
            // =============================================================================
            else if (AI_PROVIDER === "openai") {
                const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

                const prompt = `You are a professional chef. User will give grocery items. 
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
Create simple, quick, and easy recipes using available items.
Keep instructions concise and short.
Return max 3 recipes.

Available grocery items: ${groceryInput}`;

                response = await fetch(OPENAI_API_URL, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${API_KEY}`
                    },
                    body: JSON.stringify({
                        model: 'gpt-3.5-turbo',
                        messages: [{
                            role: 'user',
                            content: prompt
                        }],
                        temperature: 0.7
                    })
                });

                const data = await response.json();

                // Extract text from OpenAI response
                if (data.choices && data.choices[0]?.message?.content) {
                    const textResponse = data.choices[0].message.content;

                    // Parse JSON from response (remove markdown code blocks if present)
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
                    throw new Error('Invalid response from OpenAI API');
                }
            }

        } catch (err) {
            console.error('Error fetching recipes:', err);
            setError(`Failed to fetch recipes: ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    // =============================================================================
    // RENDER UI
    // =============================================================================
    return (
        <div className="container">
            <div style={{ maxWidth: '900px', margin: '0 auto', paddingTop: '40px', paddingBottom: '60px' }}>

                {/* Header Section */}
                <div className="text-center mb-5 animate-fade-in">
                    <img
                        src={heroImage}
                        alt="Cooking Ingredients"
                        style={{ maxWidth: '200px', marginBottom: '20px', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))', display: 'block', margin: '0 auto 20px auto' }}
                    />
                    <h1 className="mb-2">Gourmet Recipe Finder</h1>
                    <p style={{ fontSize: '1.2rem', color: 'var(--text-light)' }}>
                        Turn your ingredients into culinary masterpieces.
                    </p>
                </div>

                {/* Input Section */}
                <div className="input-group mb-5 animate-fade-in stagger-1">
                    <input
                        type="text"
                        className="search-input"
                        placeholder="What ingredients do you have? (e.g., chicken, basil, garlic)"
                        value={groceryInput}
                        onChange={(e) => setGroceryInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && findRecipes()}
                    />
                    <button
                        onClick={findRecipes}
                        disabled={loading}
                        className="btn btn-primary"
                        style={{ position: 'absolute', right: '8px', top: '8px', bottom: '8px' }}
                    >
                        {loading ? 'Cooking...' : 'Find Recipes'}
                    </button>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="animate-fade-in" style={{
                        backgroundColor: '#FADBD8',
                        color: '#C0392B',
                        padding: '15px',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: '30px',
                        textAlign: 'center',
                        border: '1px solid #E6B0AA'
                    }}>
                        ⚠️ {error}
                    </div>
                )}

                {/* Loading Indicator */}
                {loading && (
                    <div className="text-center animate-fade-in" style={{ padding: '40px' }}>
                        <div className="spinner" style={{ margin: '0 auto 20px' }}></div>
                        <p style={{ fontSize: '1.1rem', color: 'var(--text-light)' }}>
                            Our chef is curating recipes for you...
                        </p>
                    </div>
                )}

                {/* Recipes Display */}
                {!loading && recipes.length > 0 && (
                    <div className="animate-fade-in stagger-2">
                        <h2 className="text-center mb-4" style={{ fontSize: '2rem' }}>
                            Chef's Recommendations
                        </h2>

                        <div style={{ display: 'grid', gap: '30px' }}>
                            {recipes.map((recipe, index) => (
                                <div key={index} className="recipe-card animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                                    <div className="recipe-header">
                                        <h3 style={{ fontSize: '1.8rem', color: 'var(--primary-dark)' }}>
                                            {recipe.title}
                                        </h3>
                                        <div className="recipe-number">{index + 1}</div>
                                    </div>

                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
                                        {/* Ingredients */}
                                        <div>
                                            <h4 className="mb-2" style={{ color: 'var(--secondary)', borderBottom: '2px solid var(--accent)', display: 'inline-block', paddingBottom: '5px' }}>
                                                Ingredients
                                            </h4>
                                            <ul className="ingredients-list">
                                                {recipe.ingredients.map((ingredient, i) => (
                                                    <li key={i}>{ingredient}</li>
                                                ))}
                                            </ul>

                                            {/* Missing Items */}
                                            {recipe.missingItems && recipe.missingItems.length > 0 && (
                                                <div className="mt-3" style={{ background: '#FEF9E7', padding: '15px', borderRadius: 'var(--radius-sm)', border: '1px solid #F9E79F' }}>
                                                    <h5 style={{ color: '#D68910', marginBottom: '8px' }}>Missing Ingredients:</h5>
                                                    <ul style={{ listStyle: 'none', padding: 0 }}>
                                                        {recipe.missingItems.map((item, i) => (
                                                            <li key={i} style={{ color: '#B9770E', fontSize: '0.9rem' }}>• {item}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>

                                        {/* Steps */}
                                        <div>
                                            <h4 className="mb-2" style={{ color: 'var(--secondary)', borderBottom: '2px solid var(--accent)', display: 'inline-block', paddingBottom: '5px' }}>
                                                Instructions
                                            </h4>
                                            <ol className="steps-list">
                                                {recipe.steps.map((step, i) => (
                                                    <li key={i}>{step}</li>
                                                ))}
                                            </ol>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* No recipes found */}
                {!loading && recipes.length === 0 && groceryInput && !error && (
                    <div className="text-center animate-fade-in" style={{ padding: '40px', color: 'var(--text-light)' }}>
                        <p style={{ fontSize: '1.2rem' }}>No recipes found. Try adding more ingredients!</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default App;


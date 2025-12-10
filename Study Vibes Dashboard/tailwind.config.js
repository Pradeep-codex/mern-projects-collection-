/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                dark: {
                    bg: '#1a1a2e',
                    card: '#16213e',
                    accent: '#0f3460',
                },
                pastel: {
                    pink: '#f472b6',
                    purple: '#a78bfa',
                    blue: '#60a5fa',
                    yellow: '#fbbf24',
                    green: '#34d399',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
        },
    },
    plugins: [],
}

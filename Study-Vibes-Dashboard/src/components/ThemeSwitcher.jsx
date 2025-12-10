import { useTheme } from '../context/ThemeContext';

const ThemeSwitcher = () => {
    const { theme, toggleTheme } = useTheme();

    const themes = [
        { name: 'light', icon: '☀️', label: 'Light' },
        { name: 'dark', icon: '🌙', label: 'Dark' },
        { name: 'pastel', icon: '🌸', label: 'Pastel' },
    ];

    return (
        <div className="fixed top-6 right-6 z-50">
            <div className={`flex gap-2 p-2 rounded-full shadow-lg ${theme === 'dark' ? 'bg-dark-card' : theme === 'pastel' ? 'bg-pastel-pink/20 backdrop-blur-sm' : 'bg-white'
                }`}>
                {themes.map((t) => (
                    <button
                        key={t.name}
                        onClick={() => toggleTheme(t.name)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${theme === t.name
                                ? theme === 'dark'
                                    ? 'bg-pastel-purple text-white shadow-md'
                                    : 'bg-pastel-blue text-gray-800 shadow-md'
                                : theme === 'dark'
                                    ? 'text-gray-300 hover:bg-dark-accent'
                                    : 'text-gray-600 hover:bg-gray-100'
                            }`}
                        title={t.label}
                    >
                        <span className="text-lg">{t.icon}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ThemeSwitcher;

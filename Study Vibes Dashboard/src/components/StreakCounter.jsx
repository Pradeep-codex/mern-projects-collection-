import { useTheme } from '../context/ThemeContext';

const StreakCounter = () => {
    const { theme } = useTheme();
    const streakDays = 5;

    const getCardClass = () => {
        if (theme === 'dark') return 'card card-dark bg-pastel-yellow/10';
        if (theme === 'pastel') return 'card card-pastel bg-pastel-yellow/30';
        return 'card card-light bg-pastel-yellow/20';
    };

    return (
        <div className={getCardClass()}>
            <div className="text-center">
                <div className="text-6xl mb-3">🔥</div>
                <h2 className="text-2xl font-bold mb-2">
                    Day {streakDays}
                </h2>
                <p className="text-lg font-medium">of consistency!</p>
                <p className="text-sm opacity-70 mt-2">Keep up the great work! 🎉</p>
            </div>

            {/* Progress Indicator */}
            <div className="mt-4">
                <div className={`w-full h-2 rounded-full overflow-hidden ${theme === 'dark' ? 'bg-dark-accent' : 'bg-gray-200'
                    }`}>
                    <div
                        className="h-full bg-gradient-to-r from-pastel-yellow to-pastel-peach transition-all duration-500"
                        style={{ width: `${(streakDays / 7) * 100}%` }}
                    />
                </div>
                <p className="text-xs text-center mt-2 opacity-60">
                    {7 - streakDays} days until weekly goal!
                </p>
            </div>
        </div>
    );
};

export default StreakCounter;

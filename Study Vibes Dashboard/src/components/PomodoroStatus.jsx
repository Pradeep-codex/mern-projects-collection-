import { useTheme } from '../context/ThemeContext';

const PomodoroStatus = () => {
    const { theme } = useTheme();

    const getCardClass = () => {
        if (theme === 'dark') return 'card card-dark';
        if (theme === 'pastel') return 'card card-pastel bg-pastel-peach/20';
        return 'card card-light';
    };

    return (
        <div className={getCardClass()}>
            <div className="flex items-center gap-2 mb-6">
                <span className="text-2xl">🍅</span>
                <h2 className="text-xl font-semibold">Pomodoro Timer</h2>
            </div>

            {/* Circular Timer Display */}
            <div className="flex justify-center mb-6">
                <div className={`relative w-40 h-40 rounded-full flex items-center justify-center ${theme === 'dark'
                        ? 'bg-pastel-peach/10 border-4 border-pastel-peach/30'
                        : 'bg-pastel-peach/20 border-4 border-pastel-peach/50'
                    }`}>
                    <div className="text-center">
                        <div className="text-4xl font-bold">25:00</div>
                        <div className="text-xs text-gray-500 mt-1">Focus Time</div>
                    </div>
                </div>
            </div>

            {/* Control Buttons */}
            <div className="flex gap-3 justify-center">
                <button className={`px-6 py-2 rounded-lg font-medium transition-all ${theme === 'dark'
                        ? 'bg-pastel-peach/20 hover:bg-pastel-peach/30 text-pastel-peach'
                        : 'bg-pastel-peach hover:bg-pastel-peach/80 text-gray-800'
                    }`}>
                    ▶️ Start
                </button>
                <button className={`px-6 py-2 rounded-lg font-medium transition-all ${theme === 'dark'
                        ? 'bg-gray-700 hover:bg-gray-600 text-gray-300'
                        : 'bg-gray-200 hover:bg-gray-300 text-gray-700'
                    }`}>
                    ⏸️ Pause
                </button>
            </div>
        </div>
    );
};

export default PomodoroStatus;

import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import api from '../services/api';

const PomodoroPage = () => {
    const { theme } = useTheme();
    const [settings, setSettings] = useState({ focusMinutes: 25, breakMinutes: 5, longBreakMinutes: 15 });
    const [stats, setStats] = useState({ sessionsToday: 0, totalSessions: 0 });
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isRunning, setIsRunning] = useState(false);
    const [mode, setMode] = useState('focus'); // 'focus', 'break', 'longBreak'
    const [showSettings, setShowSettings] = useState(false);

    useEffect(() => {
        fetchSettings();
        fetchStats();
    }, []);

    useEffect(() => {
        let interval;
        if (isRunning && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            handleSessionComplete();
        }
        return () => clearInterval(interval);
    }, [isRunning, timeLeft]);

    const fetchSettings = async () => {
        try {
            const response = await api.get('/pomodoro/settings');
            setSettings(response.data.settings);
            setTimeLeft(response.data.settings.focusMinutes * 60);
        } catch (error) {
            console.error('Error fetching settings:', error);
        }
    };

    const fetchStats = async () => {
        try {
            const response = await api.get('/pomodoro/stats');
            setStats(response.data.stats);
        } catch (error) {
            console.error('Error fetching stats:', error);
        }
    };

    const handleSessionComplete = async () => {
        setIsRunning(false);
        if (mode === 'focus') {
            try {
                await api.post('/pomodoro/session');
                fetchStats();
                alert('Focus session complete! Take a break.');
            } catch (error) {
                console.error('Error logging session:', error);
            }
        }
    };

    const handleSaveSettings = async (e) => {
        e.preventDefault();
        try {
            await api.post('/pomodoro/settings', settings);
            setShowSettings(false);
            setTimeLeft(settings.focusMinutes * 60);
        } catch (error) {
            console.error('Error saving settings:', error);
        }
    };

    const startTimer = () => setIsRunning(true);
    const pauseTimer = () => setIsRunning(false);
    const resetTimer = () => {
        setIsRunning(false);
        setTimeLeft(mode === 'focus' ? settings.focusMinutes * 60 : mode === 'break' ? settings.breakMinutes * 60 : settings.longBreakMinutes * 60);
    };

    const switchMode = (newMode) => {
        setMode(newMode);
        setIsRunning(false);
        setTimeLeft(newMode === 'focus' ? settings.focusMinutes * 60 : newMode === 'break' ? settings.breakMinutes * 60 : settings.longBreakMinutes * 60);
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-4xl mx-auto">
                <div className="mb-6 flex justify-between items-center">
                    <h1 className="text-3xl font-bold">Pomodoro Timer</h1>
                    <button onClick={() => setShowSettings(!showSettings)} className="px-4 py-2 bg-pastel-purple text-white rounded-lg">
                        ⚙️ Settings
                    </button>
                </div>

                {showSettings && (
                    <div className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} rounded-2xl shadow-lg p-6 mb-6`}>
                        <h2 className="text-xl font-semibold mb-4">Timer Settings</h2>
                        <form onSubmit={handleSaveSettings} className="space-y-4">
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm mb-2">Focus (minutes)</label>
                                    <input
                                        type="number"
                                        min="1"
                                        max="60"
                                        value={settings.focusMinutes}
                                        onChange={(e) => setSettings({ ...settings, focusMinutes: parseInt(e.target.value) })}
                                        className={`w-full px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm mb-2">Break (minutes)</label>
                                    <input
                                        type="number"
                                        min="1"
                                        max="30"
                                        value={settings.breakMinutes}
                                        onChange={(e) => setSettings({ ...settings, breakMinutes: parseInt(e.target.value) })}
                                        className={`w-full px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm mb-2">Long Break (minutes)</label>
                                    <input
                                        type="number"
                                        min="1"
                                        max="60"
                                        value={settings.longBreakMinutes}
                                        onChange={(e) => setSettings({ ...settings, longBreakMinutes: parseInt(e.target.value) })}
                                        className={`w-full px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                    />
                                </div>
                            </div>
                            <button type="submit" className="px-6 py-2 bg-pastel-purple text-white rounded-lg">Save Settings</button>
                        </form>
                    </div>
                )}

                <div className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} rounded-2xl shadow-lg p-8 text-center`}>
                    <div className="flex justify-center gap-4 mb-6">
                        <button onClick={() => switchMode('focus')} className={`px-4 py-2 rounded-lg ${mode === 'focus' ? 'bg-pastel-purple text-white' : 'bg-gray-200'}`}>Focus</button>
                        <button onClick={() => switchMode('break')} className={`px-4 py-2 rounded-lg ${mode === 'break' ? 'bg-pastel-blue text-white' : 'bg-gray-200'}`}>Break</button>
                        <button onClick={() => switchMode('longBreak')} className={`px-4 py-2 rounded-lg ${mode === 'longBreak' ? 'bg-pastel-green text-white' : 'bg-gray-200'}`}>Long Break</button>
                    </div>

                    <div className={`w-64 h-64 mx-auto rounded-full flex items-center justify-center mb-6 ${mode === 'focus' ? 'bg-pastel-peach/20' : 'bg-pastel-blue/20'}`}>
                        <div className="text-6xl font-bold">{formatTime(timeLeft)}</div>
                    </div>

                    <div className="flex justify-center gap-4 mb-6">
                        {!isRunning ? (
                            <button onClick={startTimer} className="px-8 py-3 bg-gradient-to-r from-pastel-purple to-pastel-blue text-white rounded-lg text-lg font-semibold">
                                ▶️ Start
                            </button>
                        ) : (
                            <button onClick={pauseTimer} className="px-8 py-3 bg-gray-400 text-white rounded-lg text-lg font-semibold">
                                ⏸️ Pause
                            </button>
                        )}
                        <button onClick={resetTimer} className="px-8 py-3 bg-gray-300 rounded-lg text-lg font-semibold">
                            🔄 Reset
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                        <div className="p-4 bg-pastel-yellow/20 rounded-lg">
                            <div className="text-2xl font-bold">{stats.sessionsToday}</div>
                            <div className="text-sm">Sessions Today</div>
                        </div>
                        <div className="p-4 bg-pastel-purple/20 rounded-lg">
                            <div className="text-2xl font-bold">{stats.totalSessions}</div>
                            <div className="text-sm">Total Sessions</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PomodoroPage;

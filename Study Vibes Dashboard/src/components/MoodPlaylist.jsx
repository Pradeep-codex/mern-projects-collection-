import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const MoodPlaylist = () => {
    const { theme } = useTheme();
    const [selectedMood, setSelectedMood] = useState('focus');

    const moods = {
        focus: { icon: '🎯', playlist: 'Lo-Fi Focus Beats', color: 'pastel-blue' },
        chill: { icon: '😌', playlist: 'Chill Vibes Mix', color: 'pastel-purple' },
        energy: { icon: '⚡', playlist: 'High Energy Workout', color: 'pastel-yellow' },
        calm: { icon: '🧘', playlist: 'Peaceful Meditation', color: 'pastel-green' },
    };

    const getCardClass = () => {
        if (theme === 'dark') return 'card card-dark';
        if (theme === 'pastel') return 'card card-pastel bg-pastel-lavender/20';
        return 'card card-light';
    };

    return (
        <div className={getCardClass()}>
            <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🎵</span>
                <h2 className="text-xl font-semibold">Mood → Playlist</h2>
            </div>

            {/* Mood Selector */}
            <div className="mb-4">
                <label className="block text-sm font-medium mb-2 opacity-70">
                    How are you feeling?
                </label>
                <select
                    value={selectedMood}
                    onChange={(e) => setSelectedMood(e.target.value)}
                    className={`w-full p-3 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-pastel-purple transition-all ${theme === 'dark'
                            ? 'bg-dark-accent text-gray-200'
                            : 'bg-gray-50 text-gray-800'
                        }`}
                >
                    {Object.entries(moods).map(([key, value]) => (
                        <option key={key} value={key}>
                            {value.icon} {key.charAt(0).toUpperCase() + key.slice(1)}
                        </option>
                    ))}
                </select>
            </div>

            {/* Playlist Suggestion */}
            <div className={`p-4 rounded-lg ${theme === 'dark'
                    ? 'bg-pastel-purple/10 border border-pastel-purple/30'
                    : 'bg-pastel-lavender/30'
                }`}>
                <div className="flex items-center gap-3">
                    <span className="text-3xl">{moods[selectedMood].icon}</span>
                    <div>
                        <p className="text-sm opacity-70">Suggested Playlist</p>
                        <p className="font-semibold">{moods[selectedMood].playlist}</p>
                    </div>
                </div>
                <button className={`mt-3 w-full py-2 rounded-lg text-sm font-medium transition-all ${theme === 'dark'
                        ? 'bg-pastel-purple/20 hover:bg-pastel-purple/30 text-pastel-purple'
                        : 'bg-pastel-purple/30 hover:bg-pastel-purple/50 text-gray-800'
                    }`}>
                    🎧 Play Now
                </button>
            </div>
        </div>
    );
};

export default MoodPlaylist;

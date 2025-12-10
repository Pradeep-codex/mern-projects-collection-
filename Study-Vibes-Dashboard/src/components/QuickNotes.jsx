import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const QuickNotes = () => {
    const { theme } = useTheme();

    // Dummy notes data
    const [notes] = useState([
        { id: 1, text: 'Remember to review calculus formulas', time: '2 hours ago' },
        { id: 2, text: 'Check assignment deadline for Physics', time: '5 hours ago' },
    ]);

    const getCardClass = () => {
        if (theme === 'dark') return 'card card-dark';
        if (theme === 'pastel') return 'card card-pastel bg-pastel-mint/20';
        return 'card card-light';
    };

    return (
        <div className={getCardClass()}>
            <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">📝</span>
                <h2 className="text-xl font-semibold">Quick Notes</h2>
            </div>

            {/* Note Input */}
            <textarea
                placeholder="Write a quick note…"
                className={`w-full p-3 rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-pastel-mint transition-all ${theme === 'dark'
                        ? 'bg-dark-accent text-gray-200 placeholder-gray-500'
                        : 'bg-gray-50 text-gray-800 placeholder-gray-400'
                    }`}
                rows="3"
            />

            {/* Recent Notes */}
            <div className="mt-4 space-y-3">
                <h3 className="text-sm font-medium opacity-70">Recent Notes</h3>
                {notes.map((note) => (
                    <div
                        key={note.id}
                        className={`p-3 rounded-lg text-sm ${theme === 'dark' ? 'bg-dark-accent/50' : 'bg-gray-50'
                            }`}
                    >
                        <p className="mb-1">{note.text}</p>
                        <span className="text-xs opacity-60">{note.time}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default QuickNotes;

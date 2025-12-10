import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';

const TodaysTasks = () => {
    const { theme } = useTheme();

    // Dummy tasks data
    const [tasks] = useState([
        { id: 1, text: 'Complete React assignment', completed: false },
        { id: 2, text: 'Study for Math exam', completed: true },
        { id: 3, text: 'Review Chemistry notes', completed: false },
        { id: 4, text: 'Practice coding problems', completed: false },
    ]);

    const getCardClass = () => {
        if (theme === 'dark') return 'card card-dark';
        if (theme === 'pastel') return 'card card-pastel bg-pastel-blue/20';
        return 'card card-light';
    };

    return (
        <div className={getCardClass()}>
            <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">✅</span>
                <h2 className="text-xl font-semibold">Today's Tasks</h2>
            </div>

            <div className="space-y-3">
                {tasks.map((task) => (
                    <div key={task.id} className="flex items-center gap-3 group">
                        <input
                            type="checkbox"
                            checked={task.completed}
                            readOnly
                            className="w-5 h-5 rounded border-2 border-gray-300 cursor-pointer accent-pastel-purple"
                        />
                        <span className={`text-sm ${task.completed ? 'line-through opacity-60' : ''} group-hover:text-pastel-purple transition-colors`}>
                            {task.text}
                        </span>
                    </div>
                ))}
            </div>

            <button className={`mt-4 w-full py-2 rounded-lg text-sm font-medium transition-all ${theme === 'dark'
                    ? 'bg-pastel-purple/20 hover:bg-pastel-purple/30 text-pastel-purple'
                    : 'bg-pastel-blue/30 hover:bg-pastel-blue/50 text-gray-700'
                }`}>
                + Add Task
            </button>
        </div>
    );
};

export default TodaysTasks;

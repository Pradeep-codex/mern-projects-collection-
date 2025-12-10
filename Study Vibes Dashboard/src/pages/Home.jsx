import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Home = () => {
    const { theme } = useTheme();
    const { user } = useAuth();
    const [tasks, setTasks] = useState([]);
    const [notes, setNotes] = useState([]);
    const [pomodoroStats, setPomodoroStats] = useState({ sessionsToday: 0 });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [tasksRes, notesRes, pomodoroRes] = await Promise.all([
                api.get('/tasks/today'),
                api.get('/notes'),
                api.get('/pomodoro/stats'),
            ]);

            setTasks(tasksRes.data.tasks.slice(0, 4));
            setNotes(notesRes.data.notes.slice(0, 2));
            setPomodoroStats(pomodoroRes.data.stats);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleTaskComplete = async (task) => {
        try {
            await api.put(`/tasks/${task._id}`, { completed: !task.completed });
            fetchDashboardData();
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const getCardClass = () => {
        if (theme === 'dark') return 'bg-dark-card text-gray-100';
        if (theme === 'pastel') return 'bg-white border-2 border-pastel-pink/30';
        return 'bg-white text-gray-800';
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pastel-purple mx-auto mb-4"></div>
                    <p>Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen p-6">
            {/* Header */}
            <div className="max-w-7xl mx-auto mb-8">
                <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-pastel-purple to-pastel-blue bg-clip-text text-transparent">
                    Welcome back, {user?.name}! 👋
                </h1>
                <p className={`text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                    Here's your study overview for today
                </p>
            </div>

            {/* Dashboard Grid */}
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Today's Tasks */}
                <div className={`${getCardClass()} card`}>
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <span className="text-2xl">✅</span>
                            <h2 className="text-xl font-semibold">Today's Tasks</h2>
                        </div>
                        <Link to="/tasks" className="text-sm text-pastel-purple hover:underline">View all</Link>
                    </div>
                    {tasks.length === 0 ? (
                        <p className="text-gray-500 text-sm">No tasks for today</p>
                    ) : (
                        <div className="space-y-3">
                            {tasks.map((task) => (
                                <div key={task._id} className="flex items-center gap-3">
                                    <input
                                        type="checkbox"
                                        checked={task.completed}
                                        onChange={() => toggleTaskComplete(task)}
                                        className="w-5 h-5 rounded accent-pastel-purple"
                                    />
                                    <span className={`text-sm ${task.completed ? 'line-through opacity-60' : ''}`}>
                                        {task.title}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Pomodoro Stats */}
                <div className={`${getCardClass()} card bg-pastel-peach/20`}>
                    <div className="flex items-center gap-2 mb-4">
                        <span className="text-2xl">🍅</span>
                        <h2 className="text-xl font-semibold">Pomodoro Today</h2>
                    </div>
                    <div className="text-center py-4">
                        <div className="text-5xl font-bold text-pastel-purple">{pomodoroStats.sessionsToday}</div>
                        <p className="text-sm mt-2">Sessions Completed</p>
                        <Link to="/pomodoro" className="mt-4 inline-block px-4 py-2 bg-pastel-peach text-gray-800 rounded-lg text-sm">
                            Start Session
                        </Link>
                    </div>
                </div>

                {/* Streak Counter */}
                <div className={`${getCardClass()} card bg-pastel-yellow/20`}>
                    <div className="text-center">
                        <div className="text-6xl mb-3">🔥</div>
                        <h2 className="text-2xl font-bold mb-2">Day {user?.streakCount || 0}</h2>
                        <p className="text-lg font-medium">of consistency!</p>
                        <p className="text-sm opacity-70 mt-2">Keep up the great work! 🎉</p>
                    </div>
                </div>

                {/* Quick Notes */}
                <div className={`${getCardClass()} card lg:col-span-2`}>
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                            <span className="text-2xl">📝</span>
                            <h2 className="text-xl font-semibold">Recent Notes</h2>
                        </div>
                        <Link to="/notes" className="text-sm text-pastel-purple hover:underline">View all</Link>
                    </div>
                    {notes.length === 0 ? (
                        <p className="text-gray-500 text-sm">No notes yet</p>
                    ) : (
                        <div className="space-y-3">
                            {notes.map((note) => (
                                <div key={note._id} className={`p-3 rounded-lg ${theme === 'dark' ? 'bg-dark-accent/50' : 'bg-gray-50'}`}>
                                    {note.title && <p className="font-semibold mb-1">{note.title}</p>}
                                    <p className="text-sm opacity-70 line-clamp-2">{note.content}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Quick Links */}
                <div className={`${getCardClass()} card`}>
                    <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
                    <div className="space-y-2">
                        <Link to="/tasks" className="block px-4 py-2 bg-pastel-blue/30 rounded-lg hover:bg-pastel-blue/50 transition-colors">
                            ➕ Add Task
                        </Link>
                        <Link to="/notes" className="block px-4 py-2 bg-pastel-purple/30 rounded-lg hover:bg-pastel-purple/50 transition-colors">
                            📝 New Note
                        </Link>
                        <Link to="/playlists" className="block px-4 py-2 bg-pastel-green/30 rounded-lg hover:bg-pastel-green/50 transition-colors">
                            🎵 Browse Music
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;

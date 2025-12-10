import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import api from '../services/api';

const Tasks = () => {
    const { theme } = useTheme();
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [filter, setFilter] = useState('all'); // 'all' or 'today'
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        deadline: '',
        priority: 'medium',
        category: '',
    });
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchTasks();
    }, [filter]);

    const fetchTasks = async () => {
        try {
            const endpoint = filter === 'today' ? '/tasks/today' : '/tasks';
            const response = await api.get(endpoint);
            setTasks(response.data.tasks);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/tasks/${editingId}`, formData);
            } else {
                await api.post('/tasks', formData);
            }
            setFormData({ title: '', description: '', deadline: '', priority: 'medium', category: '' });
            setShowForm(false);
            setEditingId(null);
            fetchTasks();
        } catch (error) {
            console.error('Error saving task:', error);
        }
    };

    const handleEdit = (task) => {
        setFormData({
            title: task.title,
            description: task.description || '',
            deadline: task.deadline ? task.deadline.split('T')[0] : '',
            priority: task.priority,
            category: task.category || '',
        });
        setEditingId(task._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this task?')) {
            try {
                await api.delete(`/tasks/${id}`);
                fetchTasks();
            } catch (error) {
                console.error('Error deleting task:', error);
            }
        }
    };

    const toggleComplete = async (task) => {
        try {
            await api.put(`/tasks/${task._id}`, { completed: !task.completed });
            fetchTasks();
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    const getCardClass = () => {
        if (theme === 'dark') return 'bg-dark-card text-gray-100';
        if (theme === 'pastel') return 'bg-white border-2 border-pastel-pink/30';
        return 'bg-white text-gray-800';
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold mb-2">Tasks</h1>
                    <div className="flex gap-4 items-center">
                        <button
                            onClick={() => setFilter('all')}
                            className={`px-4 py-2 rounded-lg ${filter === 'all' ? 'bg-pastel-purple text-white' : 'bg-gray-200'}`}
                        >
                            All Tasks ({tasks.length})
                        </button>
                        <button
                            onClick={() => setFilter('today')}
                            className={`px-4 py-2 rounded-lg ${filter === 'today' ? 'bg-pastel-blue text-white' : 'bg-gray-200'}`}
                        >
                            Today
                        </button>
                        <button
                            onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ title: '', description: '', deadline: '', priority: 'medium', category: '' }); }}
                            className="ml-auto px-6 py-2 bg-gradient-to-r from-pastel-purple to-pastel-blue text-white rounded-lg"
                        >
                            + New Task
                        </button>
                    </div>
                </div>

                {/* Task Form */}
                {showForm && (
                    <div className={`${getCardClass()} rounded-2xl shadow-lg p-6 mb-6`}>
                        <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit Task' : 'New Task'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Task title"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                required
                                className={`w-full px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                            />
                            <textarea
                                placeholder="Description (optional)"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className={`w-full px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                rows="3"
                            />
                            <div className="grid grid-cols-3 gap-4">
                                <input
                                    type="date"
                                    value={formData.deadline}
                                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                                    className={`px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                />
                                <select
                                    value={formData.priority}
                                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                                    className={`px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                >
                                    <option value="low">Low Priority</option>
                                    <option value="medium">Medium Priority</option>
                                    <option value="high">High Priority</option>
                                </select>
                                <input
                                    type="text"
                                    placeholder="Category"
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    className={`px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                />
                            </div>
                            <div className="flex gap-3">
                                <button type="submit" className="px-6 py-2 bg-pastel-purple text-white rounded-lg">
                                    {editingId ? 'Update' : 'Create'} Task
                                </button>
                                <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className="px-6 py-2 bg-gray-300 rounded-lg">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Tasks List */}
                {loading ? (
                    <div className="text-center py-12">Loading tasks...</div>
                ) : tasks.length === 0 ? (
                    <div className={`${getCardClass()} rounded-2xl shadow-lg p-12 text-center`}>
                        <p className="text-gray-500">No tasks yet. Create your first task!</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {tasks.map((task) => (
                            <div key={task._id} className={`${getCardClass()} rounded-xl shadow p-4 flex items-start gap-4`}>
                                <input
                                    type="checkbox"
                                    checked={task.completed}
                                    onChange={() => toggleComplete(task)}
                                    className="mt-1 w-5 h-5 rounded accent-pastel-purple"
                                />
                                <div className="flex-1">
                                    <h3 className={`font-semibold ${task.completed ? 'line-through opacity-60' : ''}`}>{task.title}</h3>
                                    {task.description && <p className="text-sm opacity-70 mt-1">{task.description}</p>}
                                    <div className="flex gap-3 mt-2 text-xs">
                                        {task.deadline && <span className="px-2 py-1 bg-pastel-blue/20 rounded">📅 {new Date(task.deadline).toLocaleDateString()}</span>}
                                        <span className={`px-2 py-1 rounded ${task.priority === 'high' ? 'bg-red-100' : task.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'}`}>
                                            {task.priority}
                                        </span>
                                        {task.category && <span className="px-2 py-1 bg-pastel-purple/20 rounded">{task.category}</span>}
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => handleEdit(task)} className="px-3 py-1 text-sm bg-pastel-blue/20 rounded hover:bg-pastel-blue/40">Edit</button>
                                    <button onClick={() => handleDelete(task._id)} className="px-3 py-1 text-sm bg-red-100 rounded hover:bg-red-200">Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tasks;

import { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Settings = () => {
    const { theme, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
    });
    const [message, setMessage] = useState('');

    const handleUpdateProfile = async (e) => {
        e.preventDefault();
        try {
            await api.put('/user/update', formData);
            setMessage('Profile updated successfully!');
            setTimeout(() => setMessage(''), 3000);
        } catch (error) {
            setMessage('Error updating profile');
        }
    };

    const handleThemeChange = async (newTheme) => {
        try {
            await api.put('/user/theme', { theme: newTheme });
            toggleTheme(newTheme);
        } catch (error) {
            console.error('Error updating theme:', error);
        }
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Settings</h1>

                {/* Profile Settings */}
                <div className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} rounded-2xl shadow-lg p-6 mb-6`}>
                    <h2 className="text-xl font-semibold mb-4">Profile Information</h2>
                    {message && (
                        <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-lg">
                            {message}
                        </div>
                    )}
                    <form onSubmit={handleUpdateProfile} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium mb-2">Name</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className={`w-full px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-2">Email</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className={`w-full px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                            />
                        </div>
                        <button type="submit" className="px-6 py-2 bg-pastel-purple text-white rounded-lg">
                            Update Profile
                        </button>
                    </form>
                </div>

                {/* Theme Settings */}
                <div className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} rounded-2xl shadow-lg p-6 mb-6`}>
                    <h2 className="text-xl font-semibold mb-4">Theme Preference</h2>
                    <div className="grid grid-cols-3 gap-4">
                        <button
                            onClick={() => handleThemeChange('light')}
                            className={`p-4 rounded-lg border-2 ${theme === 'light' ? 'border-pastel-purple bg-pastel-blue/20' : 'border-gray-300'}`}
                        >
                            <div className="text-3xl mb-2">☀️</div>
                            <div className="font-semibold">Light</div>
                        </button>
                        <button
                            onClick={() => handleThemeChange('dark')}
                            className={`p-4 rounded-lg border-2 ${theme === 'dark' ? 'border-pastel-purple bg-pastel-blue/20' : 'border-gray-300'}`}
                        >
                            <div className="text-3xl mb-2">🌙</div>
                            <div className="font-semibold">Dark</div>
                        </button>
                        <button
                            onClick={() => handleThemeChange('pastel')}
                            className={`p-4 rounded-lg border-2 ${theme === 'pastel' ? 'border-pastel-purple bg-pastel-blue/20' : 'border-gray-300'}`}
                        >
                            <div className="text-3xl mb-2">🌸</div>
                            <div className="font-semibold">Pastel</div>
                        </button>
                    </div>
                </div>

                {/* Account Info */}
                <div className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} rounded-2xl shadow-lg p-6 mb-6`}>
                    <h2 className="text-xl font-semibold mb-4">Account Information</h2>
                    <div className="space-y-3">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Streak:</span>
                            <span className="font-semibold">🔥 {user?.streakCount || 0} days</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Member since:</span>
                            <span className="font-semibold">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
                        </div>
                    </div>
                </div>

                {/* Logout */}
                <div className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
                    <button
                        onClick={logout}
                        className="w-full px-6 py-3 bg-red-500 text-white rounded-lg font-semibold hover:bg-red-600 transition-colors"
                    >
                        Logout
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Settings;

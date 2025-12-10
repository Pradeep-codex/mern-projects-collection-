import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Sidebar = () => {
    const { theme } = useTheme();
    const location = useLocation();

    // Don't show sidebar on login/signup pages
    if (location.pathname === '/login' || location.pathname === '/signup') {
        return null;
    }

    const menuItems = [
        { path: '/', icon: '🏠', label: 'Dashboard' },
        { path: '/tasks', icon: '✅', label: 'Tasks' },
        { path: '/notes', icon: '📝', label: 'Notes' },
        { path: '/pomodoro', icon: '🍅', label: 'Pomodoro' },
        { path: '/playlists', icon: '🎵', label: 'Playlists' },
        { path: '/settings', icon: '⚙️', label: 'Settings' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <aside className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} shadow-lg h-screen sticky top-0 w-64 p-6`}>
            <nav className="space-y-2">
                {menuItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${isActive(item.path)
                                ? 'bg-gradient-to-r from-pastel-purple to-pastel-blue text-white shadow-md'
                                : theme === 'dark'
                                    ? 'text-gray-300 hover:bg-dark-accent'
                                    : 'text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        <span className="text-2xl">{item.icon}</span>
                        <span className="font-medium">{item.label}</span>
                    </Link>
                ))}
            </nav>
        </aside>
    );
};

export default Sidebar;

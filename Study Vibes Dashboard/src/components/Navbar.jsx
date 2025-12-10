import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import ThemeSwitcher from './ThemeSwitcher';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { theme } = useTheme();
    const location = useLocation();

    // Don't show navbar on login/signup pages
    if (location.pathname === '/login' || location.pathname === '/signup') {
        return null;
    }

    return (
        <nav className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} shadow-md sticky top-0 z-40`}>
            <div className="max-w-7xl mx-auto px-6 py-4">
                <div className="flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-pastel-purple to-pastel-blue bg-clip-text text-transparent">
                        Study Vibes
                    </Link>

                    <div className="flex items-center gap-6">
                        <span className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}>
                            Welcome, <span className="font-semibold">{user?.name}</span>!
                        </span>
                        <span className="text-lg">🔥 {user?.streakCount || 0}</span>
                        <ThemeSwitcher />
                        <button
                            onClick={logout}
                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

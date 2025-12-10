import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import api from '../services/api';

const Playlists = () => {
    const { theme } = useTheme();
    const [selectedMood, setSelectedMood] = useState('focus');
    const [currentPlaylist, setCurrentPlaylist] = useState(null);
    const [favorites, setFavorites] = useState([]);

    const moods = [
        { value: 'focus', icon: '🎯', label: 'Focus', color: 'pastel-blue' },
        { value: 'chill', icon: '😌', label: 'Chill', color: 'pastel-purple' },
        { value: 'energy', icon: '⚡', label: 'Energy', color: 'pastel-yellow' },
        { value: 'calm', icon: '🧘', label: 'Calm', color: 'pastel-green' },
    ];

    useEffect(() => {
        fetchPlaylist(selectedMood);
        fetchFavorites();
    }, [selectedMood]);

    const fetchPlaylist = async (mood) => {
        try {
            const response = await api.get(`/playlist/${mood}`);
            setCurrentPlaylist(response.data.playlist);
        } catch (error) {
            console.error('Error fetching playlist:', error);
        }
    };

    const fetchFavorites = async () => {
        try {
            const response = await api.get('/playlist/favorites/all');
            setFavorites(response.data.playlists);
        } catch (error) {
            console.error('Error fetching favorites:', error);
        }
    };

    const saveFavorite = async () => {
        if (!currentPlaylist) return;
        try {
            await api.post('/playlist/save', {
                mood: selectedMood,
                playlistName: currentPlaylist.playlistName,
                url: currentPlaylist.url,
            });
            fetchFavorites();
            alert('Playlist saved to favorites!');
        } catch (error) {
            console.error('Error saving favorite:', error);
            alert(error.response?.data?.message || 'Error saving playlist');
        }
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Music Playlists</h1>

                {/* Mood Selector */}
                <div className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} rounded-2xl shadow-lg p-6 mb-6`}>
                    <h2 className="text-xl font-semibold mb-4">Select Your Mood</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {moods.map((mood) => (
                            <button
                                key={mood.value}
                                onClick={() => setSelectedMood(mood.value)}
                                className={`p-6 rounded-xl text-center transition-all ${selectedMood === mood.value
                                    ? `bg-${mood.color} shadow-lg scale-105`
                                    : 'bg-gray-100 hover:bg-gray-200'
                                    }`}
                            >
                                <div className="text-4xl mb-2">{mood.icon}</div>
                                <div className="font-semibold">{mood.label}</div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Current Playlist */}
                {currentPlaylist && (
                    <div className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} rounded-2xl shadow-lg p-8 mb-6`}>
                        <div className="text-center mb-6">
                            <div className="text-6xl mb-4">{moods.find(m => m.value === selectedMood)?.icon}</div>
                            <h2 className="text-2xl font-bold mb-2">{currentPlaylist.playlistName}</h2>
                            <p className={`mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{currentPlaylist.description}</p>

                            {/* YouTube Embed Player */}
                            {currentPlaylist.embedUrl && (
                                <div className="max-w-3xl mx-auto mb-6">
                                    <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
                                        <iframe
                                            width="100%"
                                            height="100%"
                                            src={currentPlaylist.embedUrl}
                                            title={currentPlaylist.playlistName}
                                            frameBorder="0"
                                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                            allowFullScreen
                                            className="w-full h-full"
                                        ></iframe>
                                    </div>
                                </div>
                            )}

                            <div className="flex justify-center gap-4">
                                <button
                                    onClick={saveFavorite}
                                    className="px-6 py-3 bg-gradient-to-r from-pastel-purple to-pastel-blue text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                                >
                                    ⭐ Save to Favorites
                                </button>
                                <a
                                    href={currentPlaylist.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-6 py-3 bg-pastel-green text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                                >
                                    🎧 Open in YouTube
                                </a>
                            </div>
                        </div>
                    </div>
                )}

                {/* Favorites */}
                <div className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} rounded-2xl shadow-lg p-6`}>
                    <h2 className="text-xl font-semibold mb-4">Your Favorites</h2>
                    {favorites.length === 0 ? (
                        <p className="text-gray-500 text-center py-8">No favorites yet. Save some playlists!</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {favorites.map((playlist) => (
                                <div key={playlist._id} className="p-4 bg-gray-50 rounded-lg">
                                    <div className="text-2xl mb-2">{moods.find(m => m.value === playlist.mood)?.icon}</div>
                                    <h3 className="font-semibold">{playlist.playlistName}</h3>
                                    <p className="text-sm text-gray-600 capitalize">{playlist.mood}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Playlists;

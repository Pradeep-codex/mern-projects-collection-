import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import api from '../services/api';

const Notes = () => {
    const { theme } = useTheme();
    const [notes, setNotes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({ title: '', content: '', color: '#fff' });
    const [editingId, setEditingId] = useState(null);

    const colors = ['#fff', '#FFD1DC', '#AEC6CF', '#E0BBE4', '#C1E1C1', '#FDFD96'];

    useEffect(() => {
        fetchNotes();
    }, []);

    const fetchNotes = async () => {
        try {
            const response = await api.get('/notes');
            setNotes(response.data.notes);
        } catch (error) {
            console.error('Error fetching notes:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingId) {
                await api.put(`/notes/${editingId}`, formData);
            } else {
                await api.post('/notes', formData);
            }
            setFormData({ title: '', content: '', color: '#fff' });
            setShowForm(false);
            setEditingId(null);
            fetchNotes();
        } catch (error) {
            console.error('Error saving note:', error);
        }
    };

    const handleEdit = (note) => {
        setFormData({ title: note.title || '', content: note.content, color: note.color });
        setEditingId(note._id);
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this note?')) {
            try {
                await api.delete(`/notes/${id}`);
                fetchNotes();
            } catch (error) {
                console.error('Error deleting note:', error);
            }
        }
    };

    const togglePin = async (note) => {
        try {
            await api.put(`/notes/${note._id}`, { pinned: !note.pinned });
            fetchNotes();
        } catch (error) {
            console.error('Error pinning note:', error);
        }
    };

    return (
        <div className="min-h-screen p-6">
            <div className="max-w-6xl mx-auto">
                <div className="mb-6 flex justify-between items-center">
                    <h1 className="text-3xl font-bold">Notes</h1>
                    <button
                        onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ title: '', content: '', color: '#fff' }); }}
                        className="px-6 py-2 bg-gradient-to-r from-pastel-purple to-pastel-blue text-white rounded-lg"
                    >
                        + New Note
                    </button>
                </div>

                {showForm && (
                    <div className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} rounded-2xl shadow-lg p-6 mb-6`}>
                        <h2 className="text-xl font-semibold mb-4">{editingId ? 'Edit Note' : 'New Note'}</h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Title (optional)"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className={`w-full px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                            />
                            <textarea
                                placeholder="Write your note..."
                                value={formData.content}
                                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                                required
                                className={`w-full px-4 py-2 rounded-lg border-2 ${theme === 'dark' ? 'bg-dark-accent border-gray-600' : 'bg-gray-50 border-gray-200'}`}
                                rows="6"
                            />
                            <div className="flex gap-2 items-center">
                                <span className="text-sm">Color:</span>
                                {colors.map((color) => (
                                    <button
                                        key={color}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, color })}
                                        className={`w-8 h-8 rounded-full border-2 ${formData.color === color ? 'border-pastel-purple' : 'border-gray-300'}`}
                                        style={{ backgroundColor: color }}
                                    />
                                ))}
                            </div>
                            <div className="flex gap-3">
                                <button type="submit" className="px-6 py-2 bg-pastel-purple text-white rounded-lg">
                                    {editingId ? 'Update' : 'Create'} Note
                                </button>
                                <button type="button" onClick={() => { setShowForm(false); setEditingId(null); }} className="px-6 py-2 bg-gray-300 rounded-lg">
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {loading ? (
                    <div className="text-center py-12">Loading notes...</div>
                ) : notes.length === 0 ? (
                    <div className={`${theme === 'dark' ? 'bg-dark-card' : 'bg-white'} rounded-2xl shadow-lg p-12 text-center`}>
                        <p className="text-gray-500">No notes yet. Create your first note!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {notes.map((note) => (
                            <div
                                key={note._id}
                                className="rounded-xl shadow-lg p-4 relative"
                                style={{ backgroundColor: note.color }}
                            >
                                <button
                                    onClick={() => togglePin(note)}
                                    className="absolute top-2 right-2 text-2xl"
                                >
                                    {note.pinned ? '📌' : '📍'}
                                </button>
                                {note.title && <h3 className="font-semibold mb-2 pr-8">{note.title}</h3>}
                                <p className="text-sm whitespace-pre-wrap mb-4">{note.content}</p>
                                <div className="flex gap-2 text-xs">
                                    <button onClick={() => handleEdit(note)} className="px-3 py-1 bg-white/50 rounded hover:bg-white/80">Edit</button>
                                    <button onClick={() => handleDelete(note._id)} className="px-3 py-1 bg-red-100 rounded hover:bg-red-200">Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Notes;

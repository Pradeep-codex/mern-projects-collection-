import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { Upload, Save, FileText, Image as ImageIcon, MapPin, Briefcase, User, Loader2, CheckCircle, X } from 'lucide-react';

const Dashboard = () => {
    const { user, updateUser } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        skills: '',
        experience: 0,
        location: '',
        bio: '',
        resumeUrl: '',
        certificates: [], // Array of URLs
        profileImage: ''
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState('');

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name || '',
                skills: user.skills ? user.skills.join(', ') : '',
                experience: user.experience || 0,
                location: user.location || '',
                bio: user.bio || '',
                resumeUrl: user.resumeUrl || '',
                certificates: user.certificates || [],
                profileImage: user.profileImage || ''
            });
        }
    }, [user]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e, field) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;

                if (field === 'certificates') {
                    setFormData(prev => ({
                        ...prev,
                        certificates: [...prev.certificates, base64String]
                    }));
                } else {
                    setFormData(prev => ({ ...prev, [field]: base64String }));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const removeCertificate = (index) => {
        setFormData(prev => ({
            ...prev,
            certificates: prev.certificates.filter((_, i) => i !== index)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setSuccess('');

        try {
            const updatedData = {
                ...user,
                ...formData,
                skills: formData.skills.split(',').map(s => s.trim()).filter(s => s)
            };

            await axios.put(`http://localhost:3000/users/${user.id}`, updatedData);
            updateUser(updatedData);
            setSuccess('Profile updated successfully!');
            setTimeout(() => setSuccess(''), 3000);
        } catch (error) {
            console.error("Error updating profile:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 pt-20 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                    <p className="mt-1 text-slate-500">Manage your profile and portfolio settings.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Edit Form */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                                <h2 className="text-lg font-semibold text-slate-900 flex items-center">
                                    <User className="w-5 h-5 mr-2 text-indigo-600" />
                                    Personal Information
                                </h2>
                            </div>

                            <div className="p-6 space-y-6">
                                {success && (
                                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center animate-fade-in">
                                        <CheckCircle className="w-5 h-5 mr-2" />
                                        {success}
                                    </div>
                                )}

                                <form id="profile-form" onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 gap-6">
                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleChange}
                                                className="block w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm py-2.5 px-3 border transition-colors"
                                            />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-1">Bio</label>
                                            <textarea
                                                name="bio"
                                                rows={4}
                                                value={formData.bio}
                                                onChange={handleChange}
                                                className="block w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm py-2.5 px-3 border transition-colors"
                                                placeholder="Tell us about yourself..."
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-1">Experience (Years)</label>
                                                <div className="relative rounded-md shadow-sm">
                                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                        <Briefcase className="h-4 w-4 text-slate-400" />
                                                    </div>
                                                    <input
                                                        type="number"
                                                        name="experience"
                                                        value={formData.experience}
                                                        onChange={handleChange}
                                                        className="block w-full pl-10 rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm py-2.5 border transition-colors"
                                                    />
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                                                <div className="relative rounded-md shadow-sm">
                                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                        <MapPin className="h-4 w-4 text-slate-400" />
                                                    </div>
                                                    <input
                                                        type="text"
                                                        name="location"
                                                        value={formData.location}
                                                        onChange={handleChange}
                                                        className="block w-full pl-10 rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm py-2.5 border transition-colors"
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-slate-700 mb-1">Skills</label>
                                            <input
                                                type="text"
                                                name="skills"
                                                value={formData.skills}
                                                onChange={handleChange}
                                                placeholder="React, Node.js, Python (comma separated)"
                                                className="block w-full rounded-lg border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm py-2.5 px-3 border transition-colors"
                                            />
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                            <div className="p-6 border-b border-slate-100 bg-slate-50/50">
                                <h2 className="text-lg font-semibold text-slate-900 flex items-center">
                                    <Upload className="w-5 h-5 mr-2 text-indigo-600" />
                                    Portfolio Assets
                                </h2>
                            </div>

                            <div className="p-6 space-y-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Profile Image</label>
                                    <div className="flex items-center space-x-6">
                                        <img
                                            src={formData.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name || 'User')}&background=random`}
                                            alt="Profile"
                                            className="h-20 w-20 rounded-full object-cover border-2 border-slate-100 shadow-sm"
                                        />
                                        <label className="cursor-pointer bg-white py-2 px-4 border border-slate-300 rounded-lg shadow-sm text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all">
                                            <span>Change Photo</span>
                                            <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'profileImage')} accept="image/*" />
                                        </label>
                                    </div>
                                </div>

                                <div className="border-t border-slate-100 pt-6">
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Resume</label>
                                    <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 border-dashed rounded-lg hover:border-indigo-400 transition-colors bg-slate-50/50">
                                        <div className="space-y-1 text-center">
                                            <FileText className="mx-auto h-12 w-12 text-slate-400" />
                                            <div className="flex text-sm text-slate-600 justify-center">
                                                <label className="relative cursor-pointer bg-white rounded-md font-medium text-indigo-600 hover:text-indigo-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-indigo-500">
                                                    <span>Upload a file</span>
                                                    <input type="file" className="sr-only" onChange={(e) => handleFileChange(e, 'resumeUrl')} accept=".pdf" />
                                                </label>
                                                <p className="pl-1">or drag and drop</p>
                                            </div>
                                            <p className="text-xs text-slate-500">PDF up to 10MB</p>
                                            {formData.resumeUrl && (
                                                <p className="text-sm text-green-600 font-medium mt-2 flex items-center justify-center">
                                                    <CheckCircle className="w-4 h-4 mr-1" /> Resume Uploaded
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="border-t border-slate-100 pt-6">
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Certificates</label>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-4">
                                        {formData.certificates.map((cert, index) => (
                                            <div key={index} className="relative group aspect-w-4 aspect-h-3 rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
                                                <img src={cert} alt={`Cert ${index + 1}`} className="object-cover w-full h-full" />
                                                <button
                                                    type="button"
                                                    onClick={() => removeCertificate(index)}
                                                    className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <X className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                        <label className="cursor-pointer border-2 border-dashed border-slate-300 rounded-lg p-4 flex flex-col items-center justify-center text-slate-400 hover:border-indigo-400 hover:text-indigo-500 transition-colors bg-slate-50/50 h-32">
                                            <Upload className="w-8 h-8 mb-2" />
                                            <span className="text-xs font-medium">Add Certificate</span>
                                            <input type="file" className="hidden" onChange={(e) => handleFileChange(e, 'certificates')} accept="image/*" />
                                        </label>
                                    </div>
                                </div>
                            </div>

                            <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                                <button
                                    type="submit"
                                    form="profile-form"
                                    disabled={loading}
                                    className="inline-flex items-center px-6 py-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all transform hover:-translate-y-0.5"
                                >
                                    {loading ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <Save className="w-4 h-4 mr-2" />
                                            Save Changes
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Preview Section */}
                    <div className="lg:col-span-5">
                        <div className="sticky top-24">
                            <h2 className="text-lg font-semibold text-slate-900 mb-4">Live Preview</h2>
                            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
                                <div className="h-32 bg-gradient-to-r from-indigo-500 to-violet-600"></div>
                                <div className="px-6 pb-6">
                                    <div className="relative flex justify-between items-end -mt-12 mb-6">
                                        <img
                                            src={formData.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(formData.name || 'User')}&background=random`}
                                            alt="Profile"
                                            className="h-24 w-24 rounded-full object-cover border-4 border-white shadow-md"
                                        />
                                        {formData.resumeUrl && (
                                            <a
                                                href={formData.resumeUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="mb-2 inline-flex items-center px-4 py-2 border border-slate-200 shadow-sm text-sm font-medium rounded-lg text-slate-700 bg-white hover:bg-slate-50 transition-colors"
                                            >
                                                <FileText className="w-4 h-4 mr-2 text-indigo-600" />
                                                Resume
                                            </a>
                                        )}
                                    </div>

                                    <div className="mb-6">
                                        <h3 className="text-2xl font-bold text-slate-900">{formData.name || 'Your Name'}</h3>
                                        <div className="flex items-center text-slate-500 mt-1 space-x-4 text-sm">
                                            <span className="flex items-center">
                                                <MapPin className="w-4 h-4 mr-1" />
                                                {formData.location || 'Location'}
                                            </span>
                                            <span className="flex items-center">
                                                <Briefcase className="w-4 h-4 mr-1" />
                                                {formData.experience} years exp
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mb-6">
                                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">About</h4>
                                        <p className="text-slate-600 text-sm leading-relaxed">
                                            {formData.bio || 'Your bio will appear here. Tell the world about your passion and expertise.'}
                                        </p>
                                    </div>

                                    <div className="mb-6">
                                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Skills</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {formData.skills.split(',').map((skill, index) => (
                                                skill.trim() && (
                                                    <span key={index} className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                                                        {skill.trim()}
                                                    </span>
                                                )
                                            ))}
                                            {!formData.skills && <span className="text-slate-400 italic text-sm">No skills added</span>}
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Certificates</h4>
                                        {formData.certificates.length > 0 ? (
                                            <div className="grid grid-cols-3 gap-2">
                                                {formData.certificates.map((cert, index) => (
                                                    <a key={index} href={cert} target="_blank" rel="noopener noreferrer" className="block aspect-w-1 aspect-h-1 rounded-lg overflow-hidden hover:opacity-90 transition-opacity">
                                                        <img src={cert} alt={`Cert ${index + 1}`} className="w-full h-full object-cover" />
                                                    </a>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                                                <p className="text-slate-400 text-sm italic">No certificates uploaded</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

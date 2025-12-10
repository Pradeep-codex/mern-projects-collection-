import { X, MapPin, Briefcase, FileText, Award, ExternalLink, Mail } from 'lucide-react';

const UserDetailsModal = ({ user, onClose }) => {
    if (!user) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/50 backdrop-blur-lg transition-opacity animate-fade-in"
                onClick={onClose}
            ></div>

            {/* Modal Container - Large but not overwhelming */}
            <div className="relative w-full h-full max-w-7xl max-h-[92vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-scale-in">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-5 right-5 p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-full transition-all hover:scale-105 active:scale-95 z-20 shadow-sm"
                >
                    <X className="w-5 h-5" />
                </button>

                <div className="px-10 py-8 overflow-y-auto custom-scrollbar flex-1">
                    {/* Profile Header Section */}
                    <div className="relative flex flex-col md:flex-row items-start md:items-center gap-6 pb-8 border-b border-slate-200">
                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-full opacity-75 blur group-hover:opacity-100 transition duration-200"></div>
                            <img
                                src={user.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`}
                                alt={user.name}
                                className="relative h-28 w-28 rounded-full object-cover border-4 border-white shadow-xl bg-white"
                            />
                            <div className="absolute bottom-1 right-1 h-4 w-4 bg-emerald-500 border-2 border-white rounded-full shadow-sm" title="Available"></div>
                        </div>

                        <div className="flex-1">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{user.name}</h2>
                                    <p className="text-lg text-indigo-600 font-medium mt-1">{user.role || 'Full Stack Developer'}</p>
                                </div>

                                {user.resumeUrl && (
                                    <a
                                        href={user.resumeUrl}
                                        onClick={(e) => {
                                            if (user.resumeUrl && user.resumeUrl.startsWith('data:')) {
                                                e.preventDefault();
                                                const base64Parts = user.resumeUrl.split(',');
                                                const contentType = base64Parts[0].split(':')[1].split(';')[0];
                                                const base64Data = base64Parts[1];

                                                const byteCharacters = atob(base64Data);
                                                const byteNumbers = new Array(byteCharacters.length);
                                                for (let i = 0; i < byteCharacters.length; i++) {
                                                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                                                }
                                                const byteArray = new Uint8Array(byteNumbers);
                                                const blob = new Blob([byteArray], { type: contentType });
                                                const blobUrl = URL.createObjectURL(blob);
                                                window.open(blobUrl, '_blank');
                                            }
                                        }}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center px-5 py-2.5 bg-slate-900 text-white text-sm rounded-xl hover:bg-slate-800 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 font-semibold whitespace-nowrap"
                                    >
                                        <FileText className="w-4 h-4 mr-2" />
                                        Download Resume
                                    </a>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-3 mt-4 text-slate-600 text-sm">
                                <span className="flex items-center px-3 py-1.5 bg-slate-50 rounded-full border border-slate-200">
                                    <MapPin className="w-3.5 h-3.5 mr-1.5 text-indigo-500" />
                                    {user.location || 'Remote'}
                                </span>
                                <span className="flex items-center px-3 py-1.5 bg-slate-50 rounded-full border border-slate-200">
                                    <Briefcase className="w-3.5 h-3.5 mr-1.5 text-indigo-500" />
                                    {user.experience} years exp.
                                </span>
                                <span className="flex items-center px-3 py-1.5 bg-slate-50 rounded-full border border-slate-200">
                                    <Mail className="w-3.5 h-3.5 mr-1.5 text-indigo-500" />
                                    {user.email}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                        {/* Left Column: Bio & Skills */}
                        <div className="lg:col-span-2 space-y-6">
                            {/* About Section */}
                            <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                                <h3 className="text-xl font-bold text-slate-900 mb-3 flex items-center">
                                    <div className="p-2 bg-indigo-100 rounded-lg mr-3">
                                        <Briefcase className="w-4 h-4 text-indigo-600" />
                                    </div>
                                    About
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    {user.bio || 'No bio available for this user.'}
                                </p>
                            </section>

                            {/* Skills Section */}
                            <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200">
                                <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center">
                                    <div className="p-2 bg-violet-100 rounded-lg mr-3">
                                        <Award className="w-4 h-4 text-violet-600" />
                                    </div>
                                    Skills & Expertise
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {user.skills && user.skills.length > 0 ? (
                                        user.skills.map((skill, index) => (
                                            <span
                                                key={index}
                                                className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-white text-slate-700 border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                                            >
                                                {skill}
                                            </span>
                                        ))
                                    ) : (
                                        <span className="text-slate-400 italic">No skills listed</span>
                                    )}
                                </div>
                            </section>
                        </div>

                        {/* Right Column: Certificates */}
                        <div className="lg:col-span-1">
                            <section className="bg-slate-50 p-6 rounded-2xl border border-slate-200 sticky top-0">
                                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center">
                                    <Award className="w-4 h-4 text-amber-500 mr-2" />
                                    Certifications
                                </h3>
                                <div className="space-y-3">
                                    {user.certificates && user.certificates.length > 0 ? (
                                        user.certificates.map((cert, index) => (
                                            <a
                                                key={index}
                                                href={cert}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="block group relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-lg transition-all transform hover:-translate-y-1 bg-white"
                                            >
                                                <img
                                                    src={cert}
                                                    alt={`Certificate ${index + 1}`}
                                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                />
                                                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors flex items-center justify-center">
                                                    <div className="bg-white/90 backdrop-blur-sm p-2.5 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                                                        <ExternalLink className="w-4 h-4 text-slate-900" />
                                                    </div>
                                                </div>
                                            </a>
                                        ))
                                    ) : (
                                        <div className="p-8 bg-white rounded-xl border border-dashed border-slate-300 text-center">
                                            <Award className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                                            <p className="text-slate-400 text-sm">No certificates</p>
                                        </div>
                                    )}
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDetailsModal;

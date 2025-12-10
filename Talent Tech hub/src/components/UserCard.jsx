import { MapPin, Briefcase, FileText, Award, ExternalLink } from 'lucide-react';

const UserCard = ({ user }) => {
    return (
        <div className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                        <div className="relative">
                            <img
                                src={user.profileImage || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`}
                                alt={user.name}
                                className="h-16 w-16 rounded-full object-cover border-2 border-white shadow-md"
                            />
                            <div className="absolute bottom-0 right-0 h-4 w-4 bg-green-500 border-2 border-white rounded-full"></div>
                        </div>
                        <div className="ml-4">
                            <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{user.name}</h3>
                            <p className="text-sm text-slate-500 flex items-center mt-0.5">
                                <MapPin className="w-3.5 h-3.5 mr-1" />
                                {user.location || 'Remote'}
                            </p>
                        </div>
                    </div>
                    {user.experience > 0 && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-100">
                            {user.experience}y exp
                        </span>
                    )}
                </div>

                <div className="mb-5">
                    <p className="text-slate-600 text-sm line-clamp-3 leading-relaxed">
                        {user.bio || 'No bio available.'}
                    </p>
                </div>

                <div className="mb-5">
                    <div className="flex flex-wrap gap-2">
                        {user.skills && user.skills.length > 0 ? (
                            user.skills.slice(0, 4).map((skill, index) => (
                                <span key={index} className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-slate-50 text-slate-600 border border-slate-100">
                                    {skill}
                                </span>
                            ))
                        ) : (
                            <span className="text-xs text-slate-400">No skills listed</span>
                        )}
                        {user.skills && user.skills.length > 4 && (
                            <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-slate-50 text-slate-500">
                                +{user.skills.length - 4}
                            </span>
                        )}
                    </div>
                </div>

                <div className="flex justify-between items-center pt-4 border-t border-slate-50">
                    <div className="flex space-x-3">
                        {user.certificates && user.certificates.length > 0 && (
                            <div className="flex items-center text-xs text-slate-500" title={`${user.certificates.length} Certificates`}>
                                <Award className="w-4 h-4 mr-1 text-amber-500" />
                                <span>{user.certificates.length}</span>
                            </div>
                        )}
                    </div>

                    {user.resumeUrl ? (
                        <a
                            href={user.resumeUrl}
                            onClick={(e) => {
                                e.stopPropagation(); // Prevent opening modal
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
                            className="inline-flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer"
                        >
                            Resume
                            <ExternalLink className="w-3.5 h-3.5 ml-1" />
                        </a>
                    ) : (
                        <span className="text-xs text-slate-400 italic">No Resume</span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserCard;

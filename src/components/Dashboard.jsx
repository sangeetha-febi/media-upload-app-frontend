import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const [media, setMedia] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMedia = async () => {
            try {
                // Ensure this matches your backend route
                const res = await axios.get('https://media-upload-app-backend-2.onrender.com/api/media');
                setMedia(res.data);
            } catch (err) {
                console.error("Error fetching media:", err);
            } finally {
                setLoading(false);
            }
        }
        fetchMedia();
    }, []);
    

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            {/* Header Section */}
            <div className="max-w-6xl mx-auto flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Media Dashboard</h1>
                    <p className="text-gray-500">Manage your uploaded images and videos</p>
                </div>
                <Link 
                    to="/upload" 
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition shadow-lg">
                    + Upload New
                </Link>
            </div>

            {/* Content Section */}
            <div className="max-w-6xl mx-auto">
                {loading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                    </div>
                ) : media.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {media.map((item) => (
    <div key={item._id} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200">
        
        {item.filetype && item.filetype.startsWith('video') ? (
            <video 
                src={item.filepath}
                className="w-full h-48 object-cover"
                controls
                muted
            />
            ) : (
                <img 
                   src={item.filepath}
                    alt="Uploaded content"
                    className="w-full h-48 object-cover"
                />
            )}

            
            <div className="p-4">
            <h3 className="font-semibold text-gray-800 truncate">{item.filename}</h3>
            <span className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-500 uppercase">
            {item.filetype ? item.filetype.split('/')[1] : 'File'}
            </span>
             </div>
            </div>
            ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-white rounded-xl border-2 border-dashed border-gray-300">
                        <p className="text-gray-500 text-lg">No media found. Start by uploading something!</p>
                    </div>
                )}
            </div>
        </div>
    );
}


export default Dashboard;
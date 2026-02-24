import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const UploadMedia = () => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [status, setStatus] = useState('');
    const navigate = useNavigate();

    const onFileChange = (e) => {
        const selectedFile = e.target.files[0];
        setFile(selectedFile);

        // Create a local preview URL
        if (selectedFile) {
            setPreview(URL.createObjectURL(selectedFile));
        }
    };

    const onUpload = async (e) => {
        e.preventDefault();
        if (!file) return setStatus("Please select a file.");

        const formData = new FormData();
        formData.append('media', file);

        try {
            setStatus("Uploading...");
            
            await axios.post('https://media-upload-app-backend-2.onrender.com/api/media/uploads', formData);
            setStatus("Success!");
            setTimeout(() => navigate('/'), 1500);
        } catch (error) {
            setStatus("Upload failed. Check backend console.");
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6  z-[9999]">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Upload Media</h2>
                    <Link to="/" className="text-sm text-blue-600 hover:underline">Back to Dashboard</Link>
                </div>

                <form onSubmit={onUpload} className="space-y-6">
                    {/* Upload Box */}
                    <div className="relative border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-blue-400 transition-colors bg-gray-50 group">
                        <input 
                            type="file" 
                            onChange={onFileChange} 
                            accept="image/*,video/*"
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        
                        <div className="text-center">
                         
                                
                                {preview ? (
                                    file && file.type.startsWith('video/') ? (
                                        <video src={preview} className="mx-auto h-32 w-32 object-cover rounded-lg mb-2" controls />
                                    ) : (
                                        <img src={preview} alt="Preview" className="mx-auto h-32 w-32 object-cover rounded-lg mb-2" />
                                    )
                                ) : (
                                    <svg className="w-12 h-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                   </svg>
                                )}

                            

                            <p className="text-sm text-gray-600">
                                <span className="font-semibold text-blue-600">Click to upload</span> or drag and drop
                            </p>
                            <p className="text-xs text-gray-400 mt-1">PNG, JPG, GIF up to 10MB</p>
                        </div>
                    </div>

                    {file && (
                        <div className="text-sm text-gray-500 bg-blue-50 p-2 rounded truncate text-center">
                            Selected: {file.name}
                        </div>
                    )}

                    <button 
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition shadow-md active:transform active:scale-95"
                    >
                        Upload to Server
                    </button>
                </form>

                {status && (
                    <div className={`mt-4 text-center text-sm font-medium ${status.includes('failed') ? 'text-red-500' : 'text-green-600'}`}>
                        {status}
                    </div>
                )}
            </div>
        </div>
    );
};

export default UploadMedia;
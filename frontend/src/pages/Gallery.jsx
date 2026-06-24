import React from 'react';
import { useSelector } from 'react-redux';
import VideoLibrary from '../components/VideoLibrary';
import { FiGrid } from 'react-icons/fi';

const Gallery = () => {
  const { videos } = useSelector(state => state.videos);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-8">
          <FiGrid size={32} className="text-indigo-600" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Video Gallery</h1>
        </div>

        <div className="mb-6">
          <p className="text-gray-600 dark:text-gray-400">
            Total Videos: <span className="font-bold text-indigo-600">{videos.length}</span>
          </p>
        </div>

        <VideoLibrary />
      </div>
    </div>
  );
};

export default Gallery;

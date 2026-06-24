import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchVideos, deleteVideo } from '../store/videoSlice';
import { FiDownload, FiTrash2, FiPlay } from 'react-icons/fi';
import toast from 'react-hot-toast';

const VideoLibrary = () => {
  const dispatch = useDispatch();
  const { videos, loading, currentPage, perPage, totalVideos } = useSelector(state => state.videos);

  useEffect(() => {
    dispatch(fetchVideos({ page: currentPage, perPage }));
  }, [dispatch, currentPage, perPage]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this video?')) {
      dispatch(deleteVideo(id)).then(() => {
        toast.success('Video deleted successfully');
      }).catch(() => {
        toast.error('Failed to delete video');
      });
    }
  };

  const handleDownload = (id) => {
    toast.promise(
      fetch(`http://localhost:5000/api/videos/${id}/download`).then(res => res.blob()),
      {
        loading: 'Downloading...',
        success: () => {
          const url = window.URL.createObjectURL(new Blob([...arguments]));
          const link = document.createElement('a');
          link.href = url;
          link.download = `video-${id}.mp4`;
          link.click();
          return 'Downloaded successfully!';
        },
        error: 'Failed to download',
      }
    );
  };

  if (loading && videos.length === 0) {
    return <div className="text-center py-8"><div className="loader mx-auto"></div></div>;
  }

  if (videos.length === 0) {
    return (
      <div className="text-center py-12">
        <FiPlay size={48} className="mx-auto text-gray-300 mb-4" />
        <h3 className="text-xl font-semibold text-gray-600 mb-2">No videos yet</h3>
        <p className="text-gray-500">Generate your first video to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Videos</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map(video => (
          <div key={video.id} className="video-card p-4 space-y-3">
            <div className="aspect-video bg-gray-200 rounded flex items-center justify-center">
              <FiPlay size={48} className="text-gray-400" />
            </div>
            <div>
              <h3 className="font-semibold text-lg text-gray-800 truncate">{video.title}</h3>
              <p className="text-sm text-gray-500 line-clamp-2">{video.prompt}</p>
            </div>
            <div className="flex items-center justify-between text-sm text-gray-600">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                video.status === 'completed' ? 'bg-green-100 text-green-800' :
                video.status === 'processing' ? 'bg-blue-100 text-blue-800' :
                video.status === 'failed' ? 'bg-red-100 text-red-800' :
                'bg-gray-100 text-gray-800'
              }`}>
                {video.status}
              </span>
              <span>{video.duration}s</span>
            </div>
            {video.status === 'processing' && (
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full transition-all"
                  style={{ width: `${video.progress}%` }}
                ></div>
              </div>
            )}
            <div className="flex gap-2 pt-2">
              {video.status === 'completed' && (
                <button
                  onClick={() => handleDownload(video.id)}
                  className="flex-1 btn-secondary text-sm flex items-center justify-center gap-1"
                >
                  <FiDownload size={16} />
                  Download
                </button>
              )}
              <button
                onClick={() => handleDelete(video.id)}
                className="flex-1 btn-secondary text-sm flex items-center justify-center gap-1 text-red-600 hover:bg-red-50"
              >
                <FiTrash2 size={16} />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default VideoLibrary;

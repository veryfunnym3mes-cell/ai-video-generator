import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { generateVideo } from '../store/videoSlice';
import toast from 'react-hot-toast';
import { FiPlay, FiSettings } from 'react-icons/fi';

const VideoGenerator = () => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    title: '',
    prompt: '',
    description: '',
    duration: 30,
    style: 'cinematic',
    resolution: '1280x720',
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    if (formData.prompt.length < 10) {
      toast.error('Prompt must be at least 10 characters');
      return;
    }

    setIsLoading(true);
    try {
      const result = await dispatch(generateVideo(formData)).unwrap();
      toast.success('Video generation started!');
      setFormData({
        title: '',
        prompt: '',
        description: '',
        duration: 30,
        style: 'cinematic',
        resolution: '1280x720',
      });
    } catch (error) {
      toast.error(error || 'Failed to generate video');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-600 to-purple-700 text-white p-8 rounded-lg shadow-lg">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 flex items-center gap-2">
          <FiPlay size={32} />
          Generate Your Video
        </h2>
        <p className="text-indigo-100 mb-8">Create amazing videos from text descriptions</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-medium mb-2">Video Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter video title (optional)"
              className="input-field"
            />
          </div>

          {/* Prompt */}
          <div>
            <label className="block text-sm font-medium mb-2">Prompt *</label>
            <textarea
              name="prompt"
              value={formData.prompt}
              onChange={handleChange}
              placeholder="Describe what you want your video to show. Be detailed and creative!"
              rows="5"
              className="input-field resize-none"
            />
            <p className="text-sm text-indigo-200 mt-1">
              {formData.prompt.length}/1000 characters
            </p>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Additional notes or context (optional)"
              rows="2"
              className="input-field resize-none"
            />
          </div>

          {/* Settings */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Duration (seconds)</label>
              <input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                min="10"
                max="120"
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Style</label>
              <select
                name="style"
                value={formData.style}
                onChange={handleChange}
                className="input-field"
              >
                <option value="cinematic">Cinematic</option>
                <option value="cartoon">Cartoon</option>
                <option value="realistic">Realistic</option>
                <option value="abstract">Abstract</option>
                <option value="anime">Anime</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Resolution</label>
              <select
                name="resolution"
                value={formData.resolution}
                onChange={handleChange}
                className="input-field"
              >
                <option value="1280x720">720p</option>
                <option value="1920x1080">1080p</option>
                <option value="2560x1440">1440p</option>
              </select>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-lg py-3"
          >
            {isLoading ? (
              <>
                <div className="loader"></div>
                Generating...
              </>
            ) : (
              <>
                <FiPlay size={20} />
                Generate Video
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default VideoGenerator;

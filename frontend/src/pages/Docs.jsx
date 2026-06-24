import React from 'react';
import { FiCode, FiBookOpen, FiGithub } from 'react-icons/fi';

const Docs = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-8">
          <FiBookOpen size={32} className="text-indigo-600" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Documentation</h1>
        </div>

        <div className="space-y-8">
          {/* Getting Started */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Getting Started</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Welcome to the AI Video Generator! This powerful tool allows you to create stunning videos
              from text descriptions using cutting-edge AI technology.
            </p>
            <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400">
              <li>Enter a detailed text description of the video you want to create</li>
              <li>Customize video parameters (duration, style, resolution)</li>
              <li>Click "Generate Video" and wait for processing</li>
              <li>Download your generated video when complete</li>
            </ol>
          </div>

          {/* Features */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex gap-3">
                <span className="text-2xl">🎬</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Text-to-Video</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Generate videos from text prompts</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">🎨</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Multiple Styles</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Choose from cinematic, cartoon, anime, etc.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">⚡</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Fast Processing</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Real-time progress tracking</p>
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">📱</span>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">Responsive Design</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Works on all devices</p>
                </div>
              </div>
            </div>
          </div>

          {/* Video Styles */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Available Video Styles</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { name: 'Cinematic', desc: 'Professional film-like quality' },
                { name: 'Cartoon', desc: 'Animated cartoon style' },
                { name: 'Realistic', desc: 'Photorealistic rendering' },
                { name: 'Abstract', desc: 'Abstract art style' },
                { name: 'Anime', desc: 'Japanese anime style' },
                { name: '3D', desc: '3D rendered graphics' },
              ].map((style, idx) => (
                <div key={idx} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{style.name}</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{style.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
            <h2 className="text-2xl font-bold text-blue-900 dark:text-blue-100 mb-4">Tips for Better Results</h2>
            <ul className="space-y-2 text-blue-900 dark:text-blue-100">
              <li>✓ Write detailed and descriptive prompts</li>
              <li>✓ Specify the style and mood you want</li>
              <li>✓ Include camera movements and transitions</li>
              <li>✓ Set appropriate duration and resolution</li>
              <li>✓ Use keywords that describe your vision clearly</li>
            </ul>
          </div>

          {/* API Reference */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center gap-2 mb-4">
              <FiCode size={24} />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">API Reference</h2>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              For detailed API documentation and integration guides, visit our GitHub repository.
            </p>
            <a
              href="https://github.com/veryfunnym3mes-cell/ai-video-generator"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
            >
              <FiGithub size={20} />
              View on GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Docs;

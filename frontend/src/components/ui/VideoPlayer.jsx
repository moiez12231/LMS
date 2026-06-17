// src/components/ui/VideoPlayer.jsx
import React, { useState } from 'react';

const VideoPlayer = ({ videoUrl, title, duration }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="bg-black rounded-2xl overflow-hidden shadow-lg">
      <div className="relative aspect-video bg-gray-900 flex items-center justify-center">
        {!isPlaying ? (
          <button
            onClick={() => setIsPlaying(true)}
            className="flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors"
          >
            <span className="text-white text-3xl">▶️</span>
          </button>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-800">
            <div className="text-white text-center">
              <p className="text-2xl mb-4">🎬 Video Player</p>
              <p className="text-gray-400">{title}</p>
              <p className="text-gray-400 text-sm">Duration: {duration}</p>
              <button
                onClick={() => setIsPlaying(false)}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="p-4 bg-white">
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <p className="text-gray-600 text-sm">Duration: {duration}</p>
      </div>
    </div>
  );
};

export default VideoPlayer;

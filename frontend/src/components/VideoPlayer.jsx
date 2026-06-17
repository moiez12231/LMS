// src/components/VideoPlayer.jsx
import React, { useState, useRef } from 'react';

const VideoPlayer = ({ videoUrl, title, onComplete }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef(null);

  const handlePlay = () => {
    videoRef.current?.play();
    setIsPlaying(true);
  };

  const handlePause = () => {
    videoRef.current?.pause();
    setIsPlaying(false);
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
      setProgress(currentProgress);
      
      // Mark as completed when 90% watched
      if (currentProgress >= 90 && onComplete) {
        onComplete();
      }
    }
  };

  return (
    <div style={{ background: '#000', borderRadius: '12px', overflow: 'hidden' }}>
      <video
        ref={videoRef}
 src={videoUrl || 'https://www.w3schools.com/html/mov_bbb.mp4'}
        style={{ width: '100%', height: 'auto' }}
        onTimeUpdate={handleTimeUpdate}
        controls
      />
      
      <div style={{ padding: '15px', background: '#1a202c', color: 'white' }}>
        <h3 style={{ marginBottom: '8px' }}>{title}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ flex: 1, background: '#4a5568', borderRadius: '10px', height: '6px' }}>
            <div style={{ width: `${progress}%`, background: '#667eea', height: '6px', borderRadius: '10px' }} />
          </div>
          <span style={{ fontSize: '12px' }}>{Math.round(progress)}%</span>
        </div>
        <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
          {!isPlaying ? (
            <button onClick={handlePlay} style={{ padding: '8px 16px', background: '#667eea', border: 'none', borderRadius: '6px', color: 'white', cursor: 'pointer' }}>
              ▶ Play
            </button>
          ) : (
            <button onClick={handlePause} style={{ padding: '8px 16px', background: '#e2e8f0', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>
              ⏸ Pause
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
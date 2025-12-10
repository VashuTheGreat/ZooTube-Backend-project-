import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import VideoCard from '../components/cards';
import { videoAPI } from '../utils/api';

const Home = () => {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        // Fetch all videos - no parameters needed
        const response = await videoAPI.getAllVideos();
        setVideos(response.data || []);
      } catch (err) {
        console.error('Error fetching videos:', err);
        setError('Failed to load videos');
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '2rem', fontSize: '1.75rem', fontWeight: '600' }}>
              Home
            </h1>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
                Loading videos...
              </div>
            ) : error ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#e74c3c' }}>
                {error}
              </div>
            ) : videos.length > 0 ? (
              <div className="video-grid">
                {videos.map((video) => (
                  <VideoCard key={video._id} video={video} />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
                No videos available
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

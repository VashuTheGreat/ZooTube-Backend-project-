import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import VideoCard from '../components/cards';
import { likesAPI } from '../utils/api';

const LikedVideos = () => {
  const [likedVideos, setLikedVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLikedVideos = async () => {
      try {
        setLoading(true);
        const response = await likesAPI.getLikedVideos();
        setLikedVideos(response.data || []);
      } catch (err) {
        console.error('Error fetching liked videos:', err);
        setError('Failed to load liked videos');
      } finally {
        setLoading(false);
      }
    };

    fetchLikedVideos();
  }, []);

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '2rem', fontSize: '1.75rem', fontWeight: '600' }}>
              Liked Videos
            </h1>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
                Loading liked videos...
              </div>
            ) : error ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#e74c3c' }}>
                {error}
              </div>
            ) : likedVideos.length > 0 ? (
              <div className="video-grid">
                {likedVideos.map((video) => (
                  <VideoCard key={video._id} video={video} />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
                No liked videos yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LikedVideos;

import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import VideoCard from '../components/cards';
import { userAPI } from '../utils/api';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const response = await userAPI.getWatchHistory();
        setHistory(response.data || []);
      } catch (err) {
        console.error('Error fetching history:', err);
        setError('Failed to load watch history');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '2rem', fontSize: '1.75rem', fontWeight: '600' }}>
              Watch History
            </h1>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
                Loading history...
              </div>
            ) : error ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#e74c3c' }}>
                {error}
              </div>
            ) : history.length > 0 ? (
              <div className="video-grid">
                {history.map((item) => (
                  <VideoCard key={item._id} video={item.video || item} />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
                No watch history yet
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;

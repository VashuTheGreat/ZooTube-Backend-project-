import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import VideoCard from '../components/cards';
import { searchAPI } from '../utils/api';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        setLoading(true);
        const response = await searchAPI.search(query);
        setVideos(response.data || []);
      } catch (err) {
        console.error('Error fetching search results:', err);
        setError('Failed to load search results');
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <div style={{ padding: '2rem', maxWidth: '1400px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '1rem', fontSize: '1.75rem', fontWeight: '600' }}>
              {query ? `Search results for "${query}"` : 'All Videos'}
            </h1>
            {query && (
              <p style={{ color: '#888', marginBottom: '2rem' }}>
                {videos.length} {videos.length === 1 ? 'result' : 'results'} found
              </p>
            )}

            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
                Loading...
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
                No videos found for "{query}"
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;

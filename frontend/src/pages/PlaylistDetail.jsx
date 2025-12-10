import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import VideoCard from '../components/cards';
import { playlistAPI } from '../utils/api';
import '../styles/PlaylistDetail.css';

const PlaylistDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [playlist, setPlaylist] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPlaylistData = async () => {
      try {
        setLoading(true);
        setError(null);

        const playlistResponse = await playlistAPI.getPlaylistById(id);
        setPlaylist(playlistResponse.data);

      } catch (err) {
        console.error('Error fetching playlist:', err);
        setError(err.response?.data?.message || 'Failed to load playlist');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPlaylistData();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Sidebar />
          <div className="content-area">
            <div className="loading-state">Loading playlist...</div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Sidebar />
          <div className="content-area">
            <div className="error-state">
              <p>⚠️ {error}</p>
              <button className="btn btn-primary" onClick={() => navigate(-1)}>
                Go Back
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!playlist) return null;

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <div className="playlist-detail-container">
            {/* Playlist Header */}
            <div className="playlist-header">
              <div className="playlist-icon">
                <span>▶</span>
              </div>
              <div className="playlist-info">
                <h1 className="playlist-title">{playlist.name}</h1>
                <p className="playlist-description">{playlist.description}</p>
                <div className="playlist-meta">
                  <span>{playlist.videos?.length || 0} videos</span>
                  <span>•</span>
                  <span>Created {new Date(playlist.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            {/* Videos List */}
            <div className="playlist-videos">
              <h2 className="section-title">Videos</h2>
              {playlist.videos && playlist.videos.length > 0 ? (
                <div className="video-grid">
                  {playlist.videos.map((video) => (
                    <VideoCard key={video._id} video={video} />
                  ))}
                </div>
              ) : (
                <div className="empty-state">
                  <p>No videos in this playlist yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlaylistDetail;

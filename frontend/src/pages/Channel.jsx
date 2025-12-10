import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import VideoCard from '../components/cards';
import { userAPI, videoAPI, tweetAPI, playlistAPI, subscriptionAPI } from '../utils/api';

const Channel = () => {
  const { username } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [videos, setVideos] = useState([]);
  const [tweets, setTweets] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [activeTab, setActiveTab] = useState('videos');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscribersCount, setSubscribersCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchChannelData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch channel profile
        const userResponse = await userAPI.getUserChannelProfile(username);
        setUser(userResponse.data);
        setIsSubscribed(userResponse.data.isSubscribed || false);
        setSubscribersCount(userResponse.data.subscribersCount || 0);

        // Fetch channel videos by username
        const videosResponse = await videoAPI.getUserVideosByUsername(username);
        setVideos(videosResponse.data || []);

        // Fetch channel tweets by username
        const tweetsResponse = await tweetAPI.getTweetsByUsername(username);
        setTweets(tweetsResponse.data || []);

        // Fetch channel playlists by username
        const playlistsResponse = await playlistAPI.getPlaylistsByUsername(username);
        setPlaylists(playlistsResponse.data || []);

      } catch (err) {
        console.error('Error fetching channel:', err);
        setError('Failed to load channel');
      } finally {
        setLoading(false);
      }
    };

    if (username) {
      fetchChannelData();
    }
  }, [username]);

  const handleSubscribe = async () => {
    try {
      if (isSubscribed) {
        await subscriptionAPI.deleteSubscription(user._id);
        setSubscribersCount(prev => Math.max(0, prev - 1));
        setIsSubscribed(false);
      } else {
        await subscriptionAPI.createSubscription(user._id);
        setSubscribersCount(prev => prev + 1);
        setIsSubscribed(true);
      }
    } catch (error) {
      console.error("Error toggling subscription", error);
    }
  };

  if (loading) {
    return (
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Sidebar />
          <div className="content-area">
            <div style={{ textAlign: 'center', padding: '3rem', color: '#888' }}>
              Loading channel...
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Sidebar />
          <div className="content-area">
            <div style={{ textAlign: 'center', padding: '3rem', color: '#e74c3c' }}>
              {error || 'Channel not found'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'videos':
        return (
          <div className="video-grid">
            {videos.length > 0 ? (
              videos.map((video) => <VideoCard key={video._id} video={video} />)
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>
                No videos yet
              </div>
            )}
          </div>
        );
      case 'tweets':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {tweets.length > 0 ? (
              tweets.map((tweet) => (
                <div key={tweet._id} style={{ padding: '1rem', backgroundColor: '#2a2a2a', borderRadius: '8px' }}>
                  <p>{tweet.content}</p>
                  <small style={{ color: '#888' }}>{new Date(tweet.createdAt).toLocaleDateString()}</small>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>
                No tweets yet
              </div>
            )}
          </div>
        );
      case 'playlists':
        return (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
            {playlists.length > 0 ? (
              playlists.map((playlist) => (
                <div 
                  key={playlist._id}
                  onClick={() => navigate(`/playlist/${playlist._id}`)}
                  style={{ backgroundColor: '#2a2a2a', borderRadius: '12px', overflow: 'hidden', cursor: 'pointer' }}
                >
                  <div style={{ height: '160px', backgroundColor: '#444', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#aaa' }}>
                    <span style={{ fontSize: '3rem' }}>▶</span>
                  </div>
                  <div style={{ padding: '1rem' }}>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{playlist.name}</h3>
                    <p style={{ margin: 0, color: '#aaa', fontSize: '0.9rem' }}>{playlist.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', color: '#888' }}>
                No playlists yet
              </div>
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
            {/* Channel Header */}
            <div className="profile-header">
              <div 
                className="profile-cover"
                style={{
                  backgroundImage: user.coverImage ? `url(${user.coverImage})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  height: '200px',
                  borderRadius: '12px 12px 0 0',
                  position: 'relative'
                }}
              >
                {/* Dark overlay for better text visibility */}
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))',
                  borderRadius: '12px 12px 0 0'
                }}></div>
              </div>
              
              <div className="profile-info-section" style={{ 
                padding: '1.5rem', 
                background: '#1a1a1a', 
                borderRadius: '0 0 12px 12px',
                marginTop: '-60px',
                position: 'relative',
                zIndex: 1
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <img 
                      src={user.avatar || 'https://via.placeholder.com/150'} 
                      alt={user.fullName} 
                      style={{ 
                        width: '100px', 
                        height: '100px', 
                        borderRadius: '50%', 
                        objectFit: 'cover',
                        border: '4px solid #1a1a1a',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
                      }}
                    />
                    <div>
                      <h1 style={{ margin: 0, fontSize: '1.75rem', fontWeight: '600' }}>{user.fullName}</h1>
                      <p style={{ margin: '0.25rem 0 0 0', color: '#aaa', fontSize: '0.95rem' }}>@{user.username}</p>
                      <p style={{ margin: '0.25rem 0 0 0', color: '#888', fontSize: '0.9rem' }}>{subscribersCount} Subscribers</p>
                    </div>
                  </div>
                  
                  <button 
                    className={`btn ${isSubscribed ? 'btn-secondary' : 'btn-primary'}`}
                    onClick={handleSubscribe}
                    style={{
                      padding: '0.75rem 2rem',
                      fontSize: '1rem',
                      fontWeight: '600',
                      borderRadius: '24px'
                    }}
                  >
                    {isSubscribed ? 'Subscribed' : 'Subscribe'}
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', gap: '2rem', padding: '1rem 0', borderBottom: '1px solid #333', marginTop: '2rem' }}>
              {['videos', 'tweets', 'playlists'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    background: 'none',
                    border: 'none',
                    borderBottom: activeTab === tab ? '2px solid #3ea6ff' : '2px solid transparent',
                    color: activeTab === tab ? '#fff' : '#aaa',
                    padding: '0.5rem 0',
                    fontSize: '1rem',
                    cursor: 'pointer',
                    textTransform: 'capitalize'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Content */}
            <div style={{ marginTop: '2rem' }}>
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Channel;

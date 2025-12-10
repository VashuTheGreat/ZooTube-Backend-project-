import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import ProfileHeader from '../components/ProfileHeader';
import VideoCard from '../components/cards';
import { userAPI, videoAPI, tweetAPI, likesAPI, playlistAPI } from '../utils/api';

const Profile = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [videos, setVideos] = useState([]);
  const [tweets, setTweets] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [watchHistory, setWatchHistory] = useState([]);
  const [likedVideos, setLikedVideos] = useState([]);
  const [activeTab, setActiveTab] = useState('videos');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch current user data
        const currentUserResponse = await userAPI.getCurrentUser();
        const currentUser = currentUserResponse.data;
        
        // Fetch detailed channel profile (with subscriber count)
        let userData = currentUser;
        try {
          const channelProfileResponse = await userAPI.getUserChannelProfile(currentUser.username);
          userData = channelProfileResponse.data;
        } catch (err) {
          console.warn('Failed to fetch channel profile details:', err);
        }
        
        console.log('User Data:', userData);
        
        // Fetch user's videos
        const videosData = await videoAPI.getUserVideos();
        console.log('Videos Data:', videosData);

        // Fetch user's tweets
        const tweetsData = await tweetAPI.getUserTweets();
        console.log('Tweets Data:', tweetsData);

        // Fetch watch history
        const watchHistoryData = await userAPI.getWatchHistory();
        console.log('Watch History Data:', watchHistoryData);

        // Fetch user playlists
        const playlistsData = await playlistAPI.getUserPlaylists(userData._id);
        console.log('Playlists Data:', playlistsData);

        // Fetch liked videos
        const likedVideosData = await likesAPI.getLikedVideos();
        console.log('Liked Videos Data:', likedVideosData);

        setUser(userData);
        setVideos(videosData.data || []);
        setTweets(tweetsData.data || []);
        setPlaylists(playlistsData.data || []);
        setWatchHistory(watchHistoryData.data || []);
        setLikedVideos(likedVideosData.data || []);
      } catch (err) {
        console.error('Error fetching profile data:', err);
        setError(err.response?.data?.message || 'Failed to load profile data. Please make sure you are logged in.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, []);

  if (loading) {
    return (
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Sidebar />
          <div className="content-area">
            <div style={{ 
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center', 
              minHeight: '60vh',
              fontSize: '1.2rem',
              color: '#888'
            }}>
              Loading profile...
            </div>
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
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column',
              justifyContent: 'center', 
              alignItems: 'center', 
              minHeight: '60vh',
              fontSize: '1.2rem',
              color: '#e74c3c',
              gap: '1rem'
            }}>
              <p>⚠️ {error}</p>
              <button 
                className="btn btn-primary"
                onClick={() => window.location.reload()}
                style={{ fontSize: '0.9rem' }}
              >
                Retry
              </button>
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
              videos.map((video) => (
                <VideoCard key={video._id} video={video} />
              ))
            ) : (
              <div className="empty-state">No videos uploaded yet</div>
            )}
          </div>
        );
      case 'tweets':
        return (
          <div className="tweets-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {tweets.length > 0 ? (
              tweets.map((tweet) => (
                <div key={tweet._id} style={{ 
                  padding: '1rem', 
                  backgroundColor: '#2a2a2a', 
                  borderRadius: '8px',
                  border: '1px solid #333'
                }}>
                  <p style={{ margin: '0 0 0.75rem 0' }}>{tweet.content}</p>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <small style={{ color: '#888' }}>{new Date(tweet.createdAt).toLocaleDateString()}</small>
                    <button 
                      onClick={async () => {
                        try {
                          await likesAPI.toggleTweetLike(tweet._id);
                        } catch (error) {
                          console.error('Error liking tweet:', error);
                        }
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#aaa',
                        cursor: 'pointer',
                        fontSize: '0.875rem',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '4px',
                        transition: 'all 0.2s'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = '#3a3a3a';
                        e.target.style.color = '#fff';
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'none';
                        e.target.style.color = '#aaa';
                      }}
                    >
                      👍 Like
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">No tweets yet</div>
            )}
          </div>
        );
      case 'playlists':
        return (
          <div className="playlists-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '2rem' }}>
            {playlists.length > 0 ? (
              playlists.map((playlist) => (
                <div 
                  key={playlist._id} 
                  onClick={() => navigate(`/playlist/${playlist._id}`)}
                  style={{ 
                  backgroundColor: '#2a2a2a', 
                  borderRadius: '12px', 
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'transform 0.2s'
                }}>
                  <div style={{ 
                    height: '160px', 
                    backgroundColor: '#444', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: '#aaa'
                  }}>
                    {/* Placeholder for playlist thumbnail */}
                    <span style={{ fontSize: '3rem' }}>▶</span>
                  </div>
                  <div style={{ padding: '1rem' }}>
                    <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{playlist.name}</h3>
                    <p style={{ margin: 0, color: '#aaa', fontSize: '0.9rem' }}>{playlist.description}</p>
                    <p style={{ margin: '0.5rem 0 0 0', color: '#666', fontSize: '0.8rem' }}>{playlist.videos?.length || 0} videos</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">No playlists created</div>
            )}
          </div>
        );
      case 'watchHistory':
        return (
          <div className="video-grid">
            {watchHistory.length > 0 ? (
              watchHistory.map((item) => (
                <VideoCard key={item._id} video={item.video || item} />
              ))
            ) : (
              <div className="empty-state">No watch history</div>
            )}
          </div>
        );
      case 'likedVideos':
        return (
          <div className="video-grid">
            {likedVideos.length > 0 ? (
              likedVideos.map((item) => (
                <VideoCard key={item._id} video={item.video || item} />
              ))
            ) : (
              <div className="empty-state">No liked videos</div>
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
          <ProfileHeader user={user} isOwnProfile={true} />
          
          {/* Tabs Navigation */}
          <div style={{ 
            display: 'flex', 
            gap: '2rem', 
            padding: '1rem 2rem', 
            borderBottom: '1px solid #333',
            marginBottom: '2rem'
          }}>
            {['videos', 'tweets', 'playlists', 'watchHistory', 'likedVideos'].map((tab) => (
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
                {tab.replace(/([A-Z])/g, ' $1').trim()}
              </button>
            ))}
          </div>

          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Profile;

import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { videoAPI, tweetAPI, playlistAPI, userAPI } from '../utils/api';
import '../styles/Studio.css';

const Studio = () => {
  const [activeTab, setActiveTab] = useState('videos');
  const [videos, setVideos] = useState([]);
  const [tweets, setTweets] = useState([]);
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({});
  
  // Upload/Create forms
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    videoFile: null,
    thumbnail: null
  });
  const [showTweetForm, setShowTweetForm] = useState(false);
  const [tweetContent, setTweetContent] = useState('');
  const [showPlaylistForm, setShowPlaylistForm] = useState(false);
  const [playlistForm, setPlaylistForm] = useState({ name: '', description: '' });
  const [showAddVideoForm, setShowAddVideoForm] = useState(null);
  const [selectedVideoId, setSelectedVideoId] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      const currentUserResponse = await userAPI.getCurrentUser();
      const userId = currentUserResponse.data._id;
      
      const [videosRes, tweetsRes, playlistsRes] = await Promise.all([
        videoAPI.getUserVideos(),
        tweetAPI.getUserTweets(),
        playlistAPI.getUserPlaylists(userId)
      ]);
      setVideos(videosRes.data || []);
      setTweets(tweetsRes.data || []);
      setPlaylists(playlistsRes.data || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUploadVideo = async (e) => {
    e.preventDefault();
    if (!uploadForm.videoFile || !uploadForm.thumbnail) {
      alert('Please select both video and thumbnail files');
      return;
    }

    try {
      const formData = new FormData();
      formData.append('title', uploadForm.title);
      formData.append('description', uploadForm.description);
      formData.append('Video', uploadForm.videoFile);  // Backend expects 'Video'
      formData.append('Thumbnail', uploadForm.thumbnail);  // Backend expects 'Thumbnail'

      await videoAPI.registerVideo(formData);
      setShowUploadForm(false);
      setUploadForm({ title: '', description: '', videoFile: null, thumbnail: null });
      fetchData();
      alert('Video uploaded successfully!');
    } catch (error) {
      console.error('Error uploading video:', error);
      alert('Failed to upload video');
    }
  };

  const handleCreateTweet = async (e) => {
    e.preventDefault();
    if (!tweetContent.trim()) return;

    try {
      await tweetAPI.createTweet(tweetContent);
      setShowTweetForm(false);
      setTweetContent('');
      fetchData();
    } catch (error) {
      console.error('Error creating tweet:', error);
      alert('Failed to create tweet');
    }
  };

  const handleCreatePlaylist = async (e) => {
    e.preventDefault();
    if (!playlistForm.name.trim()) return;

    try {
      await playlistAPI.createPlaylist(playlistForm);
      setShowPlaylistForm(false);
      setPlaylistForm({ name: '', description: '' });
      fetchData();
    } catch (error) {
      console.error('Error creating playlist:', error);
      alert('Failed to create playlist');
    }
  };

  const handleAddVideoToPlaylist = async (playlistId) => {
    if (!selectedVideoId) {
      alert('Please select a video');
      return;
    }

    try {
      await playlistAPI.addVideoToPlaylist(playlistId, selectedVideoId);
      setShowAddVideoForm(null);
      setSelectedVideoId('');
      alert('Video added to playlist!');
    } catch (error) {
      console.error('Error adding video:', error);
      alert('Failed to add video to playlist');
    }
  };

  const handleDeleteVideo = async (videoId) => {
    if (!window.confirm('Are you sure you want to delete this video?')) return;
    try {
      await videoAPI.deleteVideo(videoId);
      setVideos(videos.filter(v => v._id !== videoId));
    } catch (error) {
      console.error('Error deleting video:', error);
      alert('Failed to delete video');
    }
  };

  const handleTogglePublic = async (videoId) => {
    try {
      await videoAPI.toggleIsPublic(videoId);
      setVideos(videos.map(v => 
        v._id === videoId ? { ...v, isPublished: !v.isPublished } : v
      ));
    } catch (error) {
      console.error('Error toggling video:', error);
    }
  };

  const handleEditVideo = (video) => {
    setEditingItem({ type: 'video', id: video._id });
    setEditForm({ title: video.title, description: video.description });
  };

  const handleSaveVideo = async () => {
    try {
      await videoAPI.updateVideo(editingItem.id, editForm);
      setVideos(videos.map(v => 
        v._id === editingItem.id ? { ...v, ...editForm } : v
      ));
      setEditingItem(null);
      setEditForm({});
    } catch (error) {
      console.error('Error updating video:', error);
      alert('Failed to update video');
    }
  };

  const handleDeleteTweet = async (tweetId) => {
    if (!window.confirm('Are you sure you want to delete this tweet?')) return;
    try {
      await tweetAPI.deleteTweet(tweetId);
      setTweets(tweets.filter(t => t._id !== tweetId));
    } catch (error) {
      console.error('Error deleting tweet:', error);
      alert('Failed to delete tweet');
    }
  };

  const handleEditTweet = (tweet) => {
    setEditingItem({ type: 'tweet', id: tweet._id });
    setEditForm({ content: tweet.content });
  };

  const handleSaveTweet = async () => {
    try {
      await tweetAPI.updateTweet(editingItem.id, editForm.content);
      setTweets(tweets.map(t => 
        t._id === editingItem.id ? { ...t, content: editForm.content } : t
      ));
      setEditingItem(null);
      setEditForm({});
    } catch (error) {
      console.error('Error updating tweet:', error);
      alert('Failed to update tweet');
    }
  };

  const handleDeletePlaylist = async (playlistId) => {
    if (!window.confirm('Are you sure you want to delete this playlist?')) return;
    try {
      await playlistAPI.deletePlaylist(playlistId);
      setPlaylists(playlists.filter(p => p._id !== playlistId));
    } catch (error) {
      console.error('Error deleting playlist:', error);
      alert('Failed to delete playlist');
    }
  };

  const renderVideos = () => (
    <div className="studio-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Your Videos ({videos.length})</h2>
        <button onClick={() => setShowUploadForm(true)} className="btn-create">+ Upload Video</button>
      </div>

      {showUploadForm && (
        <div className="upload-form-modal">
          <div className="upload-form">
            <h3>Upload Video</h3>
            <form onSubmit={handleUploadVideo}>
              <input
                type="text"
                placeholder="Title"
                value={uploadForm.title}
                onChange={(e) => setUploadForm({ ...uploadForm, title: e.target.value })}
                required
                className="edit-input"
              />
              <textarea
                placeholder="Description"
                value={uploadForm.description}
                onChange={(e) => setUploadForm({ ...uploadForm, description: e.target.value })}
                required
                className="edit-textarea"
                rows="3"
              />
              <div>
                <label>Video File:</label>
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setUploadForm({ ...uploadForm, videoFile: e.target.files[0] })}
                  required
                />
              </div>
              <div>
                <label>Thumbnail:</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setUploadForm({ ...uploadForm, thumbnail: e.target.files[0] })}
                  required
                />
              </div>
              <div className="edit-actions">
                <button type="submit" className="btn-save">Upload</button>
                <button type="button" onClick={() => setShowUploadForm(false)} className="btn-cancel-edit">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="studio-table">
        {videos.map((video) => (
          <div key={video._id} className="studio-item">
            {editingItem?.type === 'video' && editingItem?.id === video._id ? (
              <div className="edit-form">
                <input
                  type="text"
                  value={editForm.title}
                  onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                  placeholder="Title"
                  className="edit-input"
                />
                <textarea
                  value={editForm.description}
                  onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                  placeholder="Description"
                  className="edit-textarea"
                  rows="3"
                />
                <div className="edit-actions">
                  <button onClick={handleSaveVideo} className="btn-save">Save</button>
                  <button onClick={() => setEditingItem(null)} className="btn-cancel-edit">Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <img src={video.thumbnail} alt={video.title} className="studio-thumbnail" />
                <div className="studio-info">
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                  <small>{video.isPublished ? '🟢 Public' : '🔴 Private'} · {new Date(video.createdAt).toLocaleDateString()}</small>
                </div>
                <div className="studio-actions">
                  <button onClick={() => handleEditVideo(video)} className="btn-edit">Edit</button>
                  <button onClick={() => handleTogglePublic(video._id)} className="btn-toggle">
                    {video.isPublished ? 'Make Private' : 'Make Public'}
                  </button>
                  <button onClick={() => handleDeleteVideo(video._id)} className="btn-delete">Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
        {videos.length === 0 && <p className="empty-message">No videos yet</p>}
      </div>
    </div>
  );

  const renderTweets = () => (
    <div className="studio-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Your Tweets ({tweets.length})</h2>
        <button onClick={() => setShowTweetForm(true)} className="btn-create">+ Create Tweet</button>
      </div>

      {showTweetForm && (
        <div className="upload-form-modal">
          <div className="upload-form">
            <h3>Create Tweet</h3>
            <form onSubmit={handleCreateTweet}>
              <textarea
                placeholder="What's happening?"
                value={tweetContent}
                onChange={(e) => setTweetContent(e.target.value)}
                required
                className="edit-textarea"
                rows="4"
              />
              <div className="edit-actions">
                <button type="submit" className="btn-save">Tweet</button>
                <button type="button" onClick={() => setShowTweetForm(false)} className="btn-cancel-edit">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="studio-table">
        {tweets.map((tweet) => (
          <div key={tweet._id} className="studio-item">
            {editingItem?.type === 'tweet' && editingItem?.id === tweet._id ? (
              <div className="edit-form">
                <textarea
                  value={editForm.content}
                  onChange={(e) => setEditForm({ ...editForm, content: e.target.value })}
                  placeholder="Tweet content"
                  className="edit-textarea"
                  rows="3"
                />
                <div className="edit-actions">
                  <button onClick={handleSaveTweet} className="btn-save">Save</button>
                  <button onClick={() => setEditingItem(null)} className="btn-cancel-edit">Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <div className="studio-info">
                  <p>{tweet.content}</p>
                  <small>{new Date(tweet.createdAt).toLocaleDateString()}</small>
                </div>
                <div className="studio-actions">
                  <button onClick={() => handleEditTweet(tweet)} className="btn-edit">Edit</button>
                  <button onClick={() => handleDeleteTweet(tweet._id)} className="btn-delete">Delete</button>
                </div>
              </>
            )}
          </div>
        ))}
        {tweets.length === 0 && <p className="empty-message">No tweets yet</p>}
      </div>
    </div>
  );

  const renderPlaylists = () => (
    <div className="studio-content">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Your Playlists ({playlists.length})</h2>
        <button onClick={() => setShowPlaylistForm(true)} className="btn-create">+ Create Playlist</button>
      </div>

      {showPlaylistForm && (
        <div className="upload-form-modal">
          <div className="upload-form">
            <h3>Create Playlist</h3>
            <form onSubmit={handleCreatePlaylist}>
              <input
                type="text"
                placeholder="Playlist name"
                value={playlistForm.name}
                onChange={(e) => setPlaylistForm({ ...playlistForm, name: e.target.value })}
                required
                className="edit-input"
              />
              <textarea
                placeholder="Description"
                value={playlistForm.description}
                onChange={(e) => setPlaylistForm({ ...playlistForm, description: e.target.value })}
                className="edit-textarea"
                rows="3"
              />
              <div className="edit-actions">
                <button type="submit" className="btn-save">Create</button>
                <button type="button" onClick={() => setShowPlaylistForm(false)} className="btn-cancel-edit">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="studio-table">
        {playlists.map((playlist) => (
          <div key={playlist._id} className="studio-item">
            <div className="studio-info">
              <h3>{playlist.name}</h3>
              <p>{playlist.description}</p>
              <small>{playlist.videos?.length || 0} videos · {new Date(playlist.createdAt).toLocaleDateString()}</small>
            </div>
            <div className="studio-actions">
              <button onClick={() => setShowAddVideoForm(playlist._id)} className="btn-edit">Add Video</button>
              <button onClick={() => handleDeletePlaylist(playlist._id)} className="btn-delete">Delete</button>
            </div>

            {showAddVideoForm === playlist._id && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: '#2a2a2a', borderRadius: '8px' }}>
                <select
                  value={selectedVideoId}
                  onChange={(e) => setSelectedVideoId(e.target.value)}
                  style={{ width: '100%', padding: '0.5rem', marginBottom: '0.5rem', background: '#1a1a1a', color: '#fff', border: '1px solid #444', borderRadius: '4px' }}
                >
                  <option value="">Select a video</option>
                  {videos.map(video => (
                    <option key={video._id} value={video._id}>{video.title}</option>
                  ))}
                </select>
                <div className="edit-actions">
                  <button onClick={() => handleAddVideoToPlaylist(playlist._id)} className="btn-save">Add</button>
                  <button onClick={() => setShowAddVideoForm(null)} className="btn-cancel-edit">Cancel</button>
                </div>
              </div>
            )}
          </div>
        ))}
        {playlists.length === 0 && <p className="empty-message">No playlists yet</p>}
      </div>
    </div>
  );

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <div className="studio-container">
            <h1 className="studio-title">Studio</h1>
            
            <div className="studio-tabs">
              {['videos', 'tweets', 'playlists'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`studio-tab ${activeTab === tab ? 'active' : ''}`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="studio-loading">Loading...</div>
            ) : (
              <>
                {activeTab === 'videos' && renderVideos()}
                {activeTab === 'tweets' && renderTweets()}
                {activeTab === 'playlists' && renderPlaylists()}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Studio;

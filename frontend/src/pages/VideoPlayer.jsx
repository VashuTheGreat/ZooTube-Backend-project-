import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { videoAPI, likesAPI, userAPI, commentAPI } from '../utils/api';
import '../styles/VideoPlayer.css';

const VideoPlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [video, setVideo] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVideoData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch video details
        const videoResponse = await videoAPI.getVideoById(id);
        setVideo(videoResponse.data);

        // Fetch comments
        try {
          const commentsResponse = await commentAPI.getVideoComments(id);
          setComments(commentsResponse.data || []);
        } catch (err) {
          console.warn('Failed to fetch comments:', err);
        }

        // Add to watch history
        try {
          await userAPI.addWatchHistory(id);
        } catch (err) {
          console.warn('Failed to add to watch history:', err);
        }

      } catch (err) {
        console.error('Error fetching video:', err);
        setError(err.response?.data?.message || 'Failed to load video');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchVideoData();
    }
  }, [id]);

  const handleLike = async () => {
    try {
      await likesAPI.toggleVideoLike(id);
      setIsLiked(!isLiked);
    } catch (error) {
      console.error('Error toggling like:', error);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      const response = await commentAPI.addComment(id, newComment);
      setComments([response.data, ...comments]);
      setNewComment('');
    } catch (error) {
      console.error('Error posting comment:', error);
    }
  };

  const handleCommentLike = async (commentId) => {
    try {
      await likesAPI.toggleCommentLike(commentId);
      // Optionally update UI to show liked state
    } catch (error) {
      console.error('Error liking comment:', error);
    }
  };

  const handleChannelClick = (username) => {
    navigate(`/channel/${username}`);
  };

  if (loading) {
    return (
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Sidebar />
          <div className="content-area">
            <div className="loading-state">Loading video...</div>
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

  if (!video) return null;

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Sidebar />
        <div className="content-area">
          <div className="video-player-container">
            {/* Video Player */}
            <div className="video-wrapper">
              <video
                className="video-element"
                controls
                autoPlay
                src={video.videoFile}
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Video Info */}
            <div className="video-info-section">
              <h1 className="video-title">{video.title}</h1>
              
              <div className="video-meta-row">
                <div 
                  className="channel-info" 
                  onClick={() => video.owner && handleChannelClick(video.owner.username)}
                  style={{ cursor: 'pointer' }}
                >
                  {video.owner && (
                    <>
                      <img
                        src={video.owner.avatar || 'https://via.placeholder.com/40'}
                        alt={video.owner.fullName}
                        className="channel-avatar"
                      />
                      <div className="channel-details">
                        <h3 className="channel-name">{video.owner.fullName}</h3>
                        <p className="channel-username">@{video.owner.username}</p>
                      </div>
                    </>
                  )}
                </div>

                <div className="video-actions">
                  <button
                    className={`action-btn ${isLiked ? 'liked' : ''}`}
                    onClick={handleLike}
                  >
                    <span className="icon">{isLiked ? '👍' : '👍🏻'}</span>
                    <span>{isLiked ? 'Liked' : 'Like'}</span>
                  </button>
                  
                  <button className="action-btn">
                    <span className="icon">↗️</span>
                    <span>Share</span>
                  </button>
                </div>
              </div>

              {/* Description */}
              <div className="video-description">
                <div className="description-header">
                  <span className="view-count">{video.views || 0} views</span>
                  <span className="upload-date">
                    {new Date(video.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <p className="description-text">{video.description}</p>
              </div>

              {/* Comments Section */}
              <div className="comments-section">
                <h2 className="comments-title">{comments.length} Comments</h2>

                {/* Comment Input */}
                <form onSubmit={handleCommentSubmit} className="comment-form">
                  <textarea
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder="Add a comment..."
                    className="comment-input"
                    rows="2"
                  />
                  <div className="comment-actions">
                    <button 
                      type="button" 
                      onClick={() => setNewComment('')}
                      className="btn-cancel"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="btn-comment"
                      disabled={!newComment.trim()}
                    >
                      Comment
                    </button>
                  </div>
                </form>

                {/* Comments List */}
                <div className="comments-list">
                  {comments.map((comment) => (
                    <div key={comment._id} className="comment-item">
                      <img
                        src={comment.owner?.avatar || 'https://via.placeholder.com/40'}
                        alt={comment.owner?.fullName}
                        className="comment-avatar"
                        onClick={() => comment.owner && handleChannelClick(comment.owner.username)}
                        style={{ cursor: 'pointer' }}
                      />
                      <div className="comment-content">
                        <div className="comment-header">
                          <span 
                            className="comment-author"
                            onClick={() => comment.owner && handleChannelClick(comment.owner.username)}
                            style={{ cursor: 'pointer' }}
                          >
                            {comment.owner?.fullName || 'Unknown User'}
                          </span>
                          <span className="comment-date">
                            {new Date(comment.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                        <p className="comment-text">{comment.content}</p>
                        <div className="comment-actions-row">
                          <button 
                            className="comment-like-btn"
                            onClick={() => handleCommentLike(comment._id)}
                          >
                            👍 Like
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;

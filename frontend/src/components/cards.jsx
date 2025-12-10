import React from 'react';
import { useNavigate } from 'react-router-dom';

const VideoCard = ({ video }) => {
  const navigate = useNavigate();

  const handleVideoClick = () => {
    navigate(`/video/${video._id}`);
  };

  const handleChannelClick = (e) => {
    e.stopPropagation();
    if (video.owner && video.owner.username) {
      navigate(`/channel/${video.owner.username}`);
    }
  };

  return (
    <div className="video-card" onClick={handleVideoClick} style={{ cursor: 'pointer' }}>
      <img 
        src={video.thumbnail} 
        alt={video.title} 
        className="video-thumbnail"
      />
      <div className="video-info">
        <h3>{video.title}</h3>
        <div className="video-meta">
          {video.owner && (
            <div 
              onClick={handleChannelClick}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', marginBottom: '0.25rem' }}
            >
              <img 
                src={video.owner.avatar || 'https://via.placeholder.com/24'} 
                alt={video.owner.fullName}
                style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <p style={{ margin: 0 }}>{video.owner.fullName || video.owner.username}</p>
            </div>
          )}
          <p>{video.views || 0} views · {new Date(video.createdAt).toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;

import React, { useState, useEffect } from 'react';
import { subscriptionAPI, userAPI } from '../utils/api';
import { Edit2 } from 'lucide-react';

const ProfileHeader = ({ user, isOwnProfile = false, onUpdate }) => {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [subscribersCount, setSubscribersCount] = useState(0);
  const [showAvatarUpload, setShowAvatarUpload] = useState(false);
  const [showCoverUpload, setShowCoverUpload] = useState(false);

  useEffect(() => {
    if (user) {
      setIsSubscribed(user.isSubscribed);
      setSubscribersCount(user.subscribersCount || 0);
    }
  }, [user]);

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

  const handleAvatarUpdate = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append('avatar', file);
      await userAPI.updateUserAvatar(formData);
      alert('Avatar updated successfully!');
      if (onUpdate) onUpdate();
      window.location.reload(); // Refresh to show new avatar
    } catch (error) {
      console.error('Error updating avatar:', error);
      alert('Failed to update avatar');
    }
  };

  const handleCoverUpdate = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const formData = new FormData();
      formData.append('coverImage', file);
      await userAPI.updateUserCoverImage(formData);
      alert('Cover image updated successfully!');
      if (onUpdate) onUpdate();
      window.location.reload(); // Refresh to show new cover
    } catch (error) {
      console.error('Error updating cover:', error);
      alert('Failed to update cover image');
    }
  };

  if (!user) return null;

  return (
    <div className="profile-header">
      {/* Cover Image */}
      <div 
        className="profile-cover"
        style={{
          backgroundImage: user.coverImage ? `url(${user.coverImage})` : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          position: 'relative'
        }}
      >
        {isOwnProfile && (
          <button
            onClick={() => document.getElementById('cover-upload').click()}
            style={{
              position: 'absolute',
              bottom: '1rem',
              right: '1rem',
              background: 'rgba(0, 0, 0, 0.6)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#fff',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.8)'}
            onMouseLeave={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.6)'}
          >
            <Edit2 size={20} />
          </button>
        )}
        <input
          id="cover-upload"
          type="file"
          accept="image/*"
          onChange={handleCoverUpdate}
          style={{ display: 'none' }}
        />
      </div>
      
      <div className="profile-info-section">
        <div className="profile-details">
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <img 
              src={user.avatar || 'https://via.placeholder.com/150'} 
              alt={user.fullName} 
              className="profile-avatar"
            />
            {isOwnProfile && (
              <button
                onClick={() => document.getElementById('avatar-upload').click()}
                style={{
                  position: 'absolute',
                  bottom: '0',
                  right: '0',
                  background: 'rgba(0, 0, 0, 0.6)',
                  border: 'none',
                  borderRadius: '50%',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#fff',
                  transition: 'all 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.8)'}
                onMouseLeave={(e) => e.target.style.background = 'rgba(0, 0, 0, 0.6)'}
              >
                <Edit2 size={18} />
              </button>
            )}
            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              onChange={handleAvatarUpdate}
              style={{ display: 'none' }}
            />
          </div>
          <div className="profile-text">
            <h1>{user.fullName}</h1>
            <p className="username">@{user.username}</p>
            <p className="subscribers">{subscribersCount} Subscribers</p>
          </div>
        </div>
        
        {!isOwnProfile && (
          <button 
            className={`btn ${isSubscribed ? 'btn-secondary' : 'btn-primary'}`}
            onClick={handleSubscribe}
          >
            {isSubscribed ? 'Subscribed' : 'Subscribe'}
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileHeader;

import axios from 'axios';

// Create axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:8000/api/v1',
  withCredentials: true, // Important: Send cookies with requests for JWT authentication
  headers: {
    'Content-Type': 'application/json',
  },
});

// User API endpoints
export const userAPI = {
  // Get current logged-in user
  getCurrentUser: async () => {
    const response = await api.get('/users/getUser');
    return response.data;
  },

  // Get user channel profile (with subscriber count)
  getUserChannelProfile: async (username) => {
    const response = await api.get('/users/getuserchannelprofile', {
      params: { username }
    });
    return response.data;
  },

  // Get watch history
  getWatchHistory: async () => {
    const response = await api.get('/users/getwatchhistory');
    return response.data;
  },

  // Login user
  login: async (credentials) => {
    const response = await api.post('/users/login', credentials);
    return response.data;
  },

  // Logout user
  logout: async () => {
    const response = await api.get('/users/logout');
    return response.data;
  },

  // Register user
  register: async (userData) => {
    // userData should be FormData if it contains files
    const response = await api.post('/users/register', userData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Change password
  changePassword: async (passwords) => {
    const response = await api.post('/users/changepassword', passwords);
    return response.data;
  },

  // Update account details
  updateAccountDetails: async (details) => {
    const response = await api.post('/users/updateaccount', details);
    return response.data;
  },

  // Update user avatar
  updateUserAvatar: async (avatarData) => {
    const response = await api.post('/users/updateavatar', avatarData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update user cover image
  updateUserCoverImage: async (coverImageData) => {
    const response = await api.post('/users/updatecoverimage', coverImageData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Add to watch history
  addWatchHistory: async (videoId) => {
    const response = await api.post('/users/addwatchhistory', { videoId });
    return response.data;
  },

  // Refresh access token
  refreshAccessToken: async () => {
    const response = await api.get('/users/refreshaccesstoken');
    return response.data;
  },
};

// Video API endpoints
export const videoAPI = {
  // Get user's videos
 getUserVideos: async () => {
  const response = await api.get('/videos/getvideo', {
    params: {
      from: 0,
      to: 5
    }
  });

  return response.data;
},

  // Get user videos by username (for viewing other users' channels)
  getUserVideosByUsername: async (username) => {
    const response = await api.get('/videos/getvideobyusername', {
      params: { username }
    });
    return response.data;
  },

  // Get all videos (public)
  getAllVideos: async () => {
const response = await api.get('/videos/getallvideos', {
  params: {
    from: 0,
    to: 3
  }
});    return response.data;
  },

  // Get video by ID
  getVideoById: async (videoId) => {
    const response = await api.get('/videos/getvideoById', {
      params: { videoId }
    });
    return response.data;
  },

  // Register/Upload video
  registerVideo: async (videoData) => {
    const response = await api.post('/videos/register', videoData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Update video details
  updateVideo: async (videoId, updateData) => {
    const response = await api.put('/videos/updateVideo', updateData, {
      params: { videoId }
    });
    return response.data;
  },

  // Delete video
  deleteVideo: async (videoId) => {
    const response = await api.delete('/videos/deleteVideo', {
      params: { videoId }
    });
    return response.data;
  },

  // Toggle isPublic status
  toggleIsPublic: async (videoId) => {
    const response = await api.put('/videos/toggleispublic', {}, {
      params: { videoId }
    });
    return response.data;
  },

  // Update video thumbnail
  updateVideoThumbnail: async (videoId, thumbnailData) => {
    const response = await api.put('/videos/updateVideoThumbnail', thumbnailData, {
      params: { videoId },
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
};

// Tweet API endpoints
export const tweetAPI = {
  // Get user tweets
  getUserTweets: async () => {
    const response = await api.get('/tweets/gettweets', {
      params: {
        from: 0,
        to: 10
      }
    });
    return response.data;
  },

  // Get tweets by username (for viewing other users' channels)
  getTweetsByUsername: async (username) => {
    const response = await api.get('/tweets/gettweetsbyusername', {
      params: { username }
    });
    return response.data;
  },

  // Get all tweets
  getAllTweets: async () => {
    const response = await api.get('/tweets/getalltweets');
    return response.data;
  },

  // Get tweet by ID
  getTweetById: async (tweetId) => {
    const response = await api.get('/tweets/gettweetbyid', {
      params: { tweetId }
    });
    return response.data;
  },

  // Create tweet
  createTweet: async (content) => {
    const response = await api.post('/tweets/createtweet', { content });
    return response.data;
  },

  // Update tweet
  updateTweet: async (tweetId, content) => {
    const response = await api.put('/tweets/updatetweet', { content }, {
      params: { tweetId }
    });
    return response.data;
  },

  // Delete tweet
  deleteTweet: async (tweetId) => {
    const response = await api.delete('/tweets/deletetweet', {
      params: { tweetId }
    });
    return response.data;
  },
};

// Comment API endpoints
export const commentAPI = {
  // Add comment
  addComment: async (videoId, content) => {
    const response = await api.post('/comments/addcomment', { video_id: videoId, content });
    return response.data;
  },

  // Update comment
  updateComment: async (commentId, content) => {
    const response = await api.put('/comments/updatecomment', { comment_id: commentId, content });
    return response.data;
  },

  // Delete comment
  deleteComment: async (commentId) => {
    const response = await api.delete('/comments/deletecomment', {
      params: { commentId }
    });
    return response.data;
  },

  // Get video comments
  getVideoComments: async (videoId) => {
    const response = await api.get('/comments/getcomments', {
      params: { videoId }
    });
    return response.data;
  }
};

// Playlist API endpoints
export const playlistAPI = {
  // Get user playlists
  getUserPlaylists: async (userId) => {
    const response = await api.get('/playlists/getuserplaylists', {
        params: { userId }
    });
    return response.data;
  },

  // Get playlists by username (for viewing other users' channels)
  getPlaylistsByUsername: async (username) => {
    const response = await api.get('/playlists/getplaylistsbyusername', {
      params: { username }
    });
    return response.data;
  },

  // Get playlist by ID
  getPlaylistById: async (playlistId) => {
    const response = await api.get('/playlists/getplaylistbyid', {
      params: { playlistId }
    });
    return response.data;
  },

  // Create playlist
  createPlaylist: async (data) => {
    const response = await api.post('/playlists/createplaylist', data);
    return response.data;
  },

  // Add video to playlist
  addVideoToPlaylist: async (playlistId, videoId) => {
    const response = await api.post('/playlists/addvideoplaylist', { playlistId, videoId });
    return response.data;
  },

  // Remove video from playlist
  removeVideoFromPlaylist: async (playlistId, videoId) => {
    const response = await api.post('/playlists/removevideoplaylist', { playlistId, videoId });
    return response.data;
  },

  // Delete playlist
  deletePlaylist: async (playlistId) => {
    const response = await api.delete('/playlists/deleteplaylist', {
      data: { playlistId } // Controller uses req.body.playlistId
    });
    return response.data;
  },

  // Update playlist
  updatePlaylist: async (playlistId, name, description) => {
    const response = await api.post('/playlists/updateplaylist', { playlistId, name, description });
    return response.data;
  },
};

// Subscription API endpoints
export const subscriptionAPI = {
  // Subscribe to channel
  createSubscription: async (channelId) => {
    const response = await api.post('/subscriptions/createsubscription', {
      channel: channelId // Controller uses req.body.channel
    });
    return response.data;
  },

  // Unsubscribe from channel
  deleteSubscription: async (subscriptionId) => {
    const response = await api.delete('/subscriptions/deletesubscription', {
      params: { subscriptionId } // Controller uses req.query.subscriptionId
    });
    return response.data;
  },
};

// Likes API endpoints
export const likesAPI = {
  // Toggle video like
  toggleVideoLike: async (videoId) => {
    const response = await api.post('/likes/togglevideolike', {}, { 
        params: { videoId } // Controller uses req.query.videoId
    });
    return response.data;
  },

  // Toggle tweet like
  toggleTweetLike: async (tweetId) => {
    const response = await api.post('/likes/toggletweetlike', {}, { 
        params: { tweetId } // Controller uses req.query.tweetId
    });
    return response.data;
  },

  // Get liked videos
  getLikedVideos: async () => {
    const response = await api.get('/likes/getlikedvideos');
    return response.data;
  },

  // Toggle comment like
  toggleCommentLike: async (commentId) => {
    const response = await api.post('/likes/togglecommentlike', {}, { 
        params: { commentId } // Controller uses req.query.commentId
    });
    return response.data;
  },
};

// Search API endpoints
export const searchAPI = {
  // Search videos
  search: async (query) => {
    const response = await api.get('/search/search', {
      params: { query }
    });
    return response.data;
  },
};

export default api;

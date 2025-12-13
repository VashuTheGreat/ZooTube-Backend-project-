import Playlist from "../models/playlists.model.js";
import User from "../models/user.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

const createPlaylist = asyncHandler(async (req, res) => {
    const { name, description } = req.body;
    const owner_id = req.user?._id;
    
    if (!name || typeof name !== 'string' || name.trim() === '') {
        throw new ApiError(400, "Playlist name is required");
    }
    
    if (!owner_id) {
        throw new ApiError(400, "User not authenticated");
    }

    const playlist = await Playlist.create({
        name: name.trim(),
        description: typeof description === 'string' ? description.trim() : "",
        owner: owner_id
    });

    return res.status(201).json(new ApiResponse(201, playlist, "Playlist created successfully"));
});

const getUserPlaylists = asyncHandler(async (req, res) => {
    const { userId } = req.query;
    if (!userId) throw new ApiError(400, "userId is required");

    const playlists = await Playlist.find({ owner: userId }).populate("videos"); // whever the video model is fill actual video instead of just video id
    return res.status(200).json(new ApiResponse(200, playlists, "user playlists"));
});

const getPlaylistById = asyncHandler(async (req, res) => {
    const { playlistId } = req.query;
    if (!playlistId) throw new ApiError(400, "playlistId is required");

    const playlist = await Playlist.findById(playlistId).populate("videos");
    if (!playlist) throw new ApiError(404, "playlist not found");
    return res.status(200).json(new ApiResponse(200, playlist, "playlist by id"));
});

const addVideoToPlaylist = asyncHandler(async (req, res) => {
    const { playlistId, videoId } = req.body;
    const playlist = await Playlist.findByIdAndUpdate(
        playlistId,
        { $addToSet: { videos: videoId } }, // append
        { new: true }
    ).populate("videos"); // return populated model
    if (!playlist) throw new ApiError(404, "playlist not found");
    return res.status(200).json(new ApiResponse(200, playlist, "playlist video added"));
});

const removeVideoFromPlaylist = asyncHandler(async (req, res) => {
    const { playlistId, videoId } = req.body;
    const playlist = await Playlist.findByIdAndUpdate(
        playlistId,
        { $pull: { videos: videoId } }, // pull means pop out this
        { new: true }
    ).populate("videos");
    if (!playlist) throw new ApiError(404, "playlist not found");
    return res.status(200).json(new ApiResponse(200, playlist, "playlist video removed"));
});

const deletePlaylist = asyncHandler(async (req, res) => {
    const { playlistId } = req.body;
    const playlist = await Playlist.findByIdAndDelete(playlistId);
    if (!playlist) throw new ApiError(404, "playlist not found");
    return res.status(200).json(new ApiResponse(200, playlist, "playlist deleted"));
});

const updatePlaylist = asyncHandler(async (req, res) => {
    const { playlistId, name, description } = req.body;
    const playlist = await Playlist.findByIdAndUpdate(
        playlistId,
        { $set: { name, description } },
        { new: true }
    );
    if (!playlist) throw new ApiError(404, "playlist not found");
    return res.status(200).json(new ApiResponse(200, playlist, "playlist updated"));
});

const getPlaylistsByUsername = asyncHandler(async (req, res) => {
    const { username } = req.query;
    
    if (!username) throw new ApiError(400, "username is required");

    const user = await User.findOne({ username: username.toLowerCase() });
    if (!user) throw new ApiError(404, "User not found");

    const playlists = await Playlist.find({ owner: user._id }).populate("videos");
    return res.status(200).json(new ApiResponse(200, playlists, "User playlists fetched"));
});

export {
    createPlaylist,
    getUserPlaylists,
    getPlaylistsByUsername,
    getPlaylistById,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    deletePlaylist,
    updatePlaylist
};

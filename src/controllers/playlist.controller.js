import Playlist from "../models/playlists.model.js";
import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";

const createPlaylist = asyncHandler(async (req, res) => {
    const { name, description } = req.body;
    if (!name?.trim() || !description?.trim()) throw new ApiError(400, "name and description are required");

    const playlist = await Playlist.create({
        name,
        description,
        owner: req.user?._id
    });

    return res.status(200).json(new ApiResponse(200, playlist, "playlist created"));
});

const getUserPlaylists = asyncHandler(async (req, res) => {
    const { userId } = req.query;
    if (!userId) throw new ApiError(400, "userId is required");

    const playlists = await Playlist.find({ owner: userId }).populate("videos");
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
        { $addToSet: { videos: videoId } },
        { new: true }
    ).populate("videos");
    if (!playlist) throw new ApiError(404, "playlist not found");
    return res.status(200).json(new ApiResponse(200, playlist, "playlist video added"));
});

const removeVideoFromPlaylist = asyncHandler(async (req, res) => {
    const { playlistId, videoId } = req.body;
    const playlist = await Playlist.findByIdAndUpdate(
        playlistId,
        { $pull: { videos: videoId } },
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
    const { playlistId } = req.body;
    const { name, description } = req.body;
    const playlist = await Playlist.findByIdAndUpdate(
        playlistId,
        { $set: { name, description } },
        { new: true }
    );
    if (!playlist) throw new ApiError(404, "playlist not found");
    return res.status(200).json(new ApiResponse(200, playlist, "playlist updated"));
});

export {
    createPlaylist,
    getUserPlaylists,
    getPlaylistById,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    deletePlaylist,
    updatePlaylist
};

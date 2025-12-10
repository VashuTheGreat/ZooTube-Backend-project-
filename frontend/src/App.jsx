import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/profile";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import VideoPlayer from "./pages/VideoPlayer";
import PlaylistDetail from "./pages/PlaylistDetail";
import History from "./pages/History";
import LikedVideos from "./pages/LikedVideos";
import Channel from "./pages/Channel";
import Studio from "./pages/Studio";
import Search from "./pages/Search";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/video/:id" element={<VideoPlayer />} />
        <Route path="/playlist/:id" element={<PlaylistDetail />} />
        <Route path="/history" element={<History />} />
        <Route path="/liked-videos" element={<LikedVideos />} />
        <Route path="/channel/:username" element={<Channel />} />
        <Route path="/studio" element={<Studio />} />
        <Route path="/search" element={<Search />} />

        {/* Catch all route */}
        <Route path="*" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;

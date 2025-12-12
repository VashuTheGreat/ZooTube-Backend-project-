import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import VideoCard from '../components/cards';
import { searchAPI } from '../utils/api';

const Search = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [videos, setVideos] = useState([]);
  const [recommendedIds, setRecommendedIds] = useState([]);
  const [videoDetails, setVideoDetails] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // 🔥 SAFE YouTube oEmbed fetch with fallback thumbnail
  async function fetchYouTubeDetails(videoId) {
    try {
      const res = await fetch(
        `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
      );

      if (!res.ok) throw new Error("oEmbed failed");

      const data = await res.json();

      return {
        id: videoId,
        title: data.title,
        thumbnail: data.thumbnail_url,
      };
    } catch (err) {
      console.error(`oEmbed error for ${videoId}:`, err);

      // Fallback thumbnail (always works)
      return {
        id: videoId,
        title: "YouTube Video",
        thumbnail: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
      };
    }
  }

  // 🔥 Fetch YouTube video metadata when recommendedIds change
  useEffect(() => {
    async function loadDetails() {
      if (recommendedIds.length === 0) {
        setVideoDetails([]);
        return;
      }

      try {
        const results = await Promise.all(
          recommendedIds.map(id => fetchYouTubeDetails(id))
        );
        setVideoDetails(results);
      } catch (e) {
        console.error('Failed to fetch recommended video details:', e);
      }
    }

    loadDetails();
  }, [recommendedIds]);

  // 🔥 Fetch search results from backend
  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await searchAPI.search(query);
        let resData = response.data;

        console.log("RAW:", resData);

        // If backend returns a JSON string
        if (typeof resData === "string") {
          try {
            resData = JSON.parse(resData);
          } catch (e) {}
        }

        // CASE 1: Array of YouTube video IDs (strings)
        if (Array.isArray(resData) && typeof resData[0] === "string") {
          setRecommendedIds(resData);
          setVideos([]);
          return;
        }

        // CASE 2: Array of video objects
        if (Array.isArray(resData) && typeof resData[0] === "object") {
          setVideos(resData);
          setRecommendedIds([]);
          return;
        }

        // DEFAULT fallback
        setVideos([]);
        setRecommendedIds([]);
      } catch (err) {
        console.error(err);
        setError("Failed to load search results");
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-content">
        <Sidebar />

        <div className="content-area">
          <div style={{ padding: "2rem", maxWidth: "1400px", margin: "0 auto" }}>
            <h1 style={{ marginBottom: "1rem", fontSize: "1.75rem", fontWeight: "600" }}>
              {query ? `Search results for "${query}"` : "All Videos"}
            </h1>

            {query && (
              <p style={{ color: "#888", marginBottom: "2rem" }}>
                {videos.length} {videos.length === 1 ? "result" : "results"} found
              </p>
            )}

            {/* 🔥 Recommended YouTube Videos */}
            {videoDetails.length > 0 && (
              <div style={{ marginBottom: "2rem" }}>
                <h2 style={{ margin: 0, marginBottom: "0.8rem", fontSize: "1.3rem" }}>
                  Recommended Videos
                </h2>

                <div
                  style={{
                    display: "flex",
                    gap: "1rem",
                    flexWrap: "wrap",
                  }}
                >
                  {videoDetails.map((v) => (
                    <a
                      key={v.id}
                      href={`https://www.youtube.com/watch?v=${v.id}`}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        width: 230,
                        textDecoration: "none",
                        color: "#111",
                        background: "#fafafa",
                        borderRadius: 8,
                        padding: "0.6rem",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                      }}
                    >
                      <img
                        src={v.thumbnail}
                        alt={v.title}
                        style={{ width: "100%", borderRadius: 6 }}
                      />
                      <p
                        style={{
                          marginTop: "0.5rem",
                          fontSize: "0.9rem",
                          fontWeight: 500,
                        }}
                      >
                        {v.title}
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* 🔥 Normal Search Results */}
            {loading ? (
              <div style={{ textAlign: "center", padding: "3rem", color: "#888" }}>
                Loading...
              </div>
            ) : error ? (
              <div style={{ textAlign: "center", padding: "3rem", color: "#e74c3c" }}>
                {error}
              </div>
            ) : videos.length > 0 ? (
              <div className="video-grid">
                {videos.map((video) => (
                  <VideoCard key={video._id} video={video} />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: "center", padding: "3rem", color: "#888" }}>
                No videos found for "{query}"
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Search;

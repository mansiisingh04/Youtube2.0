import React, { useEffect, useState } from "react";
import SearchFeed from "./components/SearchFeed.jsx";
import Navbar from "./components/Navbar";
import Shimmer from "./components/Shimmer";
// import Feed from "./components/Feed.jsx";
import VideoCard from "./components/VideoCard";
// import WatchPage from "./components/WatchPage.jsx";

export default function App(){
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    async function fetchVideos() {
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&regionCode=US&maxResults=12&key=${import.meta.env.VITE_RAPID_API_KEY}`
        );

        const data = await response.json();
        const formattedVideos = data.items.map((video) => ({
          id: video.id,
          title: video.snippet.title,
          channel: video.snippet.channelTitle,
          thumbnail: video.snippet.thumbnails.high.url,
        }));

        setVideos(formattedVideos);
        console.log(formattedVideos)
      } catch (error) {
        console.error("API Error:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchVideos();
  }, []);

  if (loading) return <h2>Loading...</h2>;

  return(
    <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {loading
        ? Array(8)
            .fill(0)
            .map((_, i) => <Shimmer key={i} />)
        : videos.map((v) => <VideoCard key={v.id} video={v} />)}
    </div>
  );
}
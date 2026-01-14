import { useState } from "react";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import "./App.css";

function App() {
  const defaultVideo = {
    id: "RJ2oN17VoeU",
    title: "OLATS-RIVERMAYA",
    channel: "LOURD CHRISTIAN",
    views: "7M views",
    time: "8 months ago",
    thumbnail: "https://img.youtube.com/vi/RJ2oN17VoeU/hqdefault.jpg",
  };

  const [currentVideo, setCurrentVideo] = useState(defaultVideo);
  const [loading, setLoading] = useState(false);

  const handleResetVideo = () => {
    setLoading(true);
    setTimeout(() => {
      setCurrentVideo(defaultVideo);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header handleResetVideo={handleResetVideo} />

      {loading && (
        <div className="absolute inset-0 flex justify-center items-center bg-black bg-opacity-50 z-50">
          <div className="text-white text-lg font-semibold">Loading...</div>
        </div>
      )}

      <MainContent currentVideo={currentVideo} setCurrentVideo={setCurrentVideo} />
    </div>
  );
}

export default App;

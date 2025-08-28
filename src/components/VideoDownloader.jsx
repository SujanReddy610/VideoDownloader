// src/components/VideoDownloader.jsx
import React, { useState } from "react";
import { fetchVideoDownloadLink } from "../api";
import "./VideoDownloader.css";

function VideoDownloader() {
  const [videoId, setVideoId] = useState("");
  const [downloadLink, setDownloadLink] = useState("");
  const [loading, setLoading] = useState(false);

  const handleFetch = async () => {
    if (!videoId) return alert("Please enter a YouTube URL or Video ID!");
    setLoading(true);

    try {
      // Extract videoId if full YouTube URL is given
      const extractedId = videoId.includes("v=")
        ? new URL(videoId).searchParams.get("v")
        : videoId;

      const data = await fetchVideoDownloadLink(extractedId, "low");

      // API usually returns 'link' or 'url'
      const link = data?.link || data?.url || "";
      if (link) {
        setDownloadLink(link);
      } else {
        alert("No valid download link found from API.");
        setDownloadLink("");
      }
    } catch (error) {
      alert("Failed to fetch download link.");
      setDownloadLink("");
    } finally {
      setLoading(false);
    }
  };

//   return (
//     <div className="flex flex-col items-center mt-10">
//       <h1 className="text-2xl font-bold mb-4">🎬 YouTube Downloader</h1>

//       <input
//         type="text"
//         placeholder="Enter YouTube URL or Video ID"
//         value={videoId}
//         onChange={(e) => setVideoId(e.target.value)}
//         className="border px-3 py-2 rounded mb-3 w-96"
//       />

//       <button
//         onClick={handleFetch}
//         disabled={loading}
//         className="bg-blue-600 text-white px-4 py-2 rounded"
//       >
//         {loading ? "Fetching..." : "Get Download Link"}
//       </button>

//       {downloadLink && (
//         <div className="mt-6">
//           <h2 className="text-lg font-semibold">Available Download:</h2>
//           <a
//             href={downloadLink}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="text-blue-500 underline"
//           >
//             Click here to download
//           </a>
//         </div>
//       )}
//     </div>
//   );
return (
  <div className="video-downloader">
    <h1>🎬 YouTube Downloader</h1>

    <input
      type="text"
      placeholder="Enter YouTube URL or Video ID"
      value={videoId}
      onChange={(e) => setVideoId(e.target.value)}
    />

    <button onClick={handleFetch} disabled={loading}>
      {loading ? "Fetching..." : "Get Download Link"}
    </button>

    {downloadLink && (
      <div className="download-section">
        <h2>Available Download:</h2>
        <a href={downloadLink} target="_blank" rel="noopener noreferrer">
          Click here to download
        </a>
      </div>
    )}
  </div>
);

}

export default VideoDownloader;

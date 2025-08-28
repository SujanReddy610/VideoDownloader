// src/api.js
export const fetchVideoDownloadLink = async (videoId, quality = "low") => {
  const url = `https://youtube-mp3-audio-video-downloader.p.rapidapi.com/download-mp3/${videoId}?quality=${quality}`;
const API_HOST = process.env.REACT_APP_API_HOST;
const API_KEY = process.env.REACT_APP_API_KEY;

  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-host": API_HOST,
      "x-rapidapi-key": API_KEY,
    },
  };

  try {
    const response = await fetch(url, options);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    // API returns raw audio → convert to blob
    const blob = await response.blob();

    // create a browser download link
    const downloadUrl = window.URL.createObjectURL(blob);

    // force download with correct .mp3 extension
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = `${videoId}.mp3`; // <-- ensures .mp3 extension
    document.body.appendChild(a);
    a.click();
    a.remove();

    // revoke object URL later
    setTimeout(() => window.URL.revokeObjectURL(downloadUrl), 1000);

    return { link: downloadUrl }; // optional if you want to still return it
  } catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};

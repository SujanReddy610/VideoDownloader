// import axios from "axios";

// const API_HOST = "youtube-mp3-audio-video-downloader.p.rapidapi.com";
// const API_KEY = "b66b413b62msh17b44fe2d24da60p10cd5cjsn9016bbab4684";

// /**
//  * Extracts YouTube video ID from a full URL or returns as-is if already an ID
//  */
// const extractVideoId = (input) => {
//   try {
//     // If it's already just an ID
//     if (/^[a-zA-Z0-9_-]{11}$/.test(input)) {
//       return input;
//     }

//     // If it's a YouTube link
//     const url = new URL(input);
//     if (url.hostname.includes("youtube.com")) {
//       return url.searchParams.get("v");
//     }
//     if (url.hostname.includes("youtu.be")) {
//       return url.pathname.slice(1);
//     }

//     return null;
//   } catch {
//     return null;
//   }
// };

// export const fetchVideoDownloadLink = async (videoInput, quality = "low") => {
//   try {
//     const videoId = extractVideoId(videoInput);

//     if (!videoId) {
//       throw new Error("Invalid YouTube URL or Video ID");
//     }

//     const response = await axios.get(
//       `https://${API_HOST}/download-mp3/${videoId}`,
//       {
//         params: { quality }, // ✅ safer way to append query params
//         headers: {
//           "x-rapidapi-host": API_HOST,
//           "x-rapidapi-key": API_KEY,
//         },
//       }
//     );

//     return response.data; // should contain the download link
//   } catch (error) {
//     console.error("Error fetching video download link:", error);
//     throw error;
//   }
// };

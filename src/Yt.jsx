import React, { useEffect, useState } from "react";

const App = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetch("https://api.freeapi.app/api/v1/public/youtube/videos")
      .then((res) => res.json())
      .then((data) => {
        setVideos(data.data.data);
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          background-color: #f5f5f5;
        }

        .container {
          padding: 20px;
        }

        .title {
          text-align: center;
          margin-bottom: 20px;
        }

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
        }

        .card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
          transition: transform 0.2s ease;
          cursor: pointer;
        }

        .card:hover {
          transform: scale(1.03);
        }

        .thumbnail {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }

        .content {
          padding: 10px;
        }

        .video-title {
          font-size: 16px;
          font-weight: bold;
          margin: 5px 0;
        }

        .channel {
          font-size: 14px;
          color: gray;
        }
      `}</style>

      <div className="container">
        <h1 className="title">YouTube Videos</h1>

        <div className="grid">
          {videos.map((video, index) => (
            <div className="card" key={index}>
              <img
                className="thumbnail"
                src={video.items.snippet.thumbnails.high.url}
                alt="thumbnail"
              />

              <div className="content">
                <div className="video-title">
                  {video.items.snippet.title}
                </div>
                <div className="channel">
                  {video.items.snippet.channelTitle}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default App;
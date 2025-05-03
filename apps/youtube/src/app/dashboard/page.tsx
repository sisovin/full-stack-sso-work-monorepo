import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DashboardPage = () => {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    const loadResources = async () => {
      try {
        const { data } = await axios.get('/youtube/resources');
        setVideos(data);
      } catch (error) {
        console.error('Error loading resources:', error);
      }
    };
    loadResources();
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <ul>
        {videos.map((video, index) => (
          <li key={index}>{video.title}</li>
        ))}
      </ul>
    </div>
  );
};

export default DashboardPage;

// src/components/Feed.jsx

import React, { useState, useEffect } from 'react';
import api from '../api';
import Header from './Header'; 
import Post from './Post'; // We'll create this Post component next
import './Feed.css';

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        // Fetch data from your working backend endpoint!
        const response = await api.get('feed/'); 
        setPosts(response.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching feed:", err);
        setError("Failed to load feed. Check if the user is following anyone.");
        setLoading(false);
      }
    };
    fetchFeed();
  }, []); // Empty dependency array ensures this runs once on mount

  if (loading) return <div className="feed-status">Loading feed...</div>;
  if (error) return <div className="feed-status error">{error}</div>;
  if (posts.length === 0) return <div className="feed-status">Your feed is empty. Follow some users to see posts!</div>;

  return (
    <div className="feed-page">
      <Header />
      {/* Main content area */}
      <div className="feed-container">
        {posts.map(post => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Feed;
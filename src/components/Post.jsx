// src/components/Post.jsx

import React, { useState, useEffect } from 'react';
import api from '../api'; 
import './Post.css';
import CommentList from './CommentList'; // 1. Imported CommentList

const Post = ({ post }) => {
    // 1. Initial State for Like/Count and Comments
    const [likesCount, setLikesCount] = useState(post.likes_count);
    const [isLiked, setIsLiked] = useState(false);
    const [showComments, setShowComments] = useState(false); // 2. State for toggle

    // This is the core function to check if the current user has liked the post
    useEffect(() => {
        // NOTE: Placeholder for proper state initialization logic
        const checkLikeStatus = async () => {
             // ... logic to check if user liked the post (currently commented out)
        };
    }, [post.id]);


    // 2. Handler for liking/unliking the post
    const handleLike = async () => {
        try {
            if (isLiked) {
                // Unlike: DELETE request
                await api.delete(`posts/${post.id}/like/`);
                setLikesCount(prev => prev - 1);
                setIsLiked(false);
            } else {
                // Like: POST request
                await api.post(`posts/${post.id}/like/`);
                setLikesCount(prev => prev + 1);
                setIsLiked(true);
            }
        } catch (error) {
            console.error("Error toggling like:", error.response || error);
            alert("Could not update like status. Are you logged in?");
        }
    };


    // 3. Construct the image URL
    // We use post.image_file directly as the Django serializer provides the full URL.
    const fullImageUrl = post.image_file 
        ? post.image_file 
        : null;


    return (
        <article className="post-card">
            {/* Header */}
            <div className="post-header">
                <img 
                    className="user-avatar" 
                    src="https://dummyimage.com/32x32/000/fff&text=U" 
                    alt="Avatar" 
                />
                <span className="post-username">{post.username}</span>
            </div>

            {/* Media (DYNAMIC IMAGE) */}
            <div className="post-media-container">
                {fullImageUrl ? (
                    <img 
                        className="post-image" 
                        src={fullImageUrl} 
                        alt={post.text_content || `Post by ${post.username}`} 
                    />
                ) : (
                    // Fallback for posts without images
                    <div className="post-media-fallback">
                        <p className="post-media-text-placeholder">No Image Available</p>
                    </div>
                )}
            </div>
            
            {/* Footer / Actions */}
            <div className="post-footer">
                <div className="actions">
                    {/* The Heart button */}
                    <span 
                        onClick={handleLike} 
                        className={`like-button ${isLiked ? 'liked' : ''}`}
                        role="img" 
                        aria-label={isLiked ? "unlike" : "like"}
                    >
                        {isLiked ? '❤️' : '🤍'}
                    </span>
                    {/* Comment button now toggles the comment section */}
                    <span 
                        onClick={() => setShowComments(prev => !prev)} // 3. Click handler added here!
                        role="img" 
                        aria-label="comment"
                        className="comment-icon"
                    >
                        💬
                    </span>
                </div>
                <div className="likes">
                    **{likesCount} likes**
                </div>
                <div className="caption">
                    <span className="post-username">{post.username}</span> {post.text_content}
                </div>
                <div className="post-date">
                    {new Date(post.created_at).toLocaleDateString()}
                </div>
            </div>
            
            {/* Conditionally render the CommentList */}
            {showComments && <CommentList postId={post.id} />}
        </article>
    );
};

export default Post;
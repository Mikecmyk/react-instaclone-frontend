// src/components/CommentList.jsx

import React, { useState, useEffect } from 'react';
import api from '../api';
import './CommentList.css'; 

const CommentList = ({ postId }) => {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Function to fetch comments for the post
    const fetchComments = async () => {
        setIsLoading(true);
        try {
            const response = await api.get(`posts/${postId}/comments/`);
            setComments(response.data);
        } catch (error) {
            console.error("Error fetching comments:", error);
            // Alerting user only if not a 404/401 type error
            if (error.response && error.response.status !== 404 && error.response.status !== 401) {
                alert("Could not load comments.");
            }
        } finally {
            setIsLoading(false);
        }
    };

    // Fetch comments on component mount or postId change
    useEffect(() => {
        if (postId) {
            fetchComments();
        }
    }, [postId]);

    // Handler for submitting a new comment
    const handleSubmitComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return; 

        try {
            const response = await api.post(`posts/${postId}/comments/`, {
                text_content: newComment.trim()
            });
            
            // Add the newly created comment to the list
            setComments(prevComments => [...prevComments, response.data]);
            setNewComment(''); // Clear the input field

        } catch (error) {
            console.error("Error submitting comment:", error.response || error);
            alert("Failed to post comment. Are you logged in?");
        }
    };

    return (
        <div className="comment-section">
            <div className="comment-list">
                {isLoading ? (
                    <p className="loading-text">Loading comments...</p>
                ) : comments.length === 0 ? (
                    <p className="no-comments-text">No comments yet. Be the first!</p>
                ) : (
                    comments.map(comment => (
                        <div key={comment.id} className="comment-item">
                            <span className="comment-username">
                                {comment.username || 'User'}
                            </span>
                            <span className="comment-text">
                                {comment.text_content}
                            </span>
                        </div>
                    ))
                )}
            </div>
            
            <form onSubmit={handleSubmitComment} className="comment-form">
                <input
                    type="text"
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="comment-input"
                    required
                />
                <button type="submit" className="comment-submit-btn">Post</button>
            </form>
        </div>
    );
};

export default CommentList;
import { useState, useEffect } from 'react';
import './FetchFun_cssComments.css'; // Import the CSS file

const commentsURL = "https://jsonplaceholder.typicode.com/comments";

const FetchFun_Comments = () => {
    const [comments, setComments] = useState([]);

    const fetchComments = async () => {
        const response = await fetch(commentsURL);
        const data = await response.json();
        setComments(data);
    };

    useEffect(() => {
        fetchComments();
    }, []);

    return (
        <div className="comments-container">
            {comments.map((comment) => (
                <div className="comment-item" key={comment.id}>
                    <p><strong>Comment Id:</strong> {comment.id}</p>
                    <p><strong>Name:</strong> {comment.name}</p>
                    <p><strong>Email:</strong> {comment.email}</p>
                    <p><strong>Comment:</strong> {comment.body}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default FetchFun_Comments;

import { useState, useEffect } from 'react';
import './FetchFun_cssPost.css'; // Import the CSS file

const userDetails = "https://jsonplaceholder.typicode.com/posts";

const FetchFun_Post = () => {
    const [user, setUser] = useState([]);

    const userHandler = async () => {
        const response = await fetch(userDetails);
        const newData = await response.json();
        setUser(newData);
    };

    useEffect(() => {
        userHandler();
    }, []);

    return (
        <div className="user-container">
            {user.map((item) => (
//                 <div className="user-item" key={item.id}>
                <div className="user-item" >
                    <p><strong>User Id:</strong> {item.userId}</p>
                    <p><strong>Item Id:</strong> {item.id}</p>
                    <p><strong>Title:</strong> {item.title}</p>
                    <p><strong>Body:</strong> {item.body}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default FetchFun_Post;

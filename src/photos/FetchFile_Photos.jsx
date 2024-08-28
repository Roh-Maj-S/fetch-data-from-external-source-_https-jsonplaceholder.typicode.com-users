import { useState, useEffect } from 'react';
import './FetchFun_cssPhotos.css'; // Import the CSS file

const photosURL = "https://jsonplaceholder.typicode.com/photos";

const FetchFun_Photos = () => {
    const [photos, setPhotos] = useState([]);

    const fetchPhotos = async () => {
        const response = await fetch(photosURL);
        const data = await response.json();
        setPhotos(data);
    };

    useEffect(() => {
        fetchPhotos();
    }, []);

    return (
        <div className="photos-container">
            {photos.slice(0, 20).map((photo) => ( // Limiting to first 20 photos for display
                <div className="photo-item" key={photo.id}>
                    <img src={photo.thumbnailUrl} alt={photo.title} />
                    <p><strong>Title:</strong> {photo.title}</p>
                    <p><strong>Photo ID:</strong> {photo.id}</p>
                    <p><strong>Album ID:</strong> {photo.albumId}</p>
                    <a href={photo.url} target="_blank" rel="noopener noreferrer">View Full Image</a>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default FetchFun_Photos;

import { useState, useEffect } from 'react';
import './FetchFun_cssAlbums.css'; // Import the CSS file

const albumsURL = "https://jsonplaceholder.typicode.com/albums";

const FetchFun_Albums = () => {
    const [albums, setAlbums] = useState([]);

    const fetchAlbums = async () => {
        const response = await fetch(albumsURL);
        const data = await response.json();
        setAlbums(data);
    };

    useEffect(() => {
        fetchAlbums();
    }, []);

    return (
        <div className="albums-container">
            {albums.map((album) => (
                <div className="album-item" key={album.id}>
                    <p><strong>Album ID:</strong> {album.id}</p>
                    <p><strong>Title:</strong> {album.title}</p>
                    <p><strong>User ID:</strong> {album.userId}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default FetchFun_Albums;

import { useState, useEffect } from 'react';
import './FetchFun_cssUsers.css'; // Import the CSS file

const userDetails = "https://jsonplaceholder.typicode.com/users";

const FetchFun_Users = () => {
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
                <div className="user-item" key={item.id}>
                    <p><strong>User Id:</strong> {item.id}</p>
                    <p><strong>Name:</strong> {item.name}</p>
                    <p><strong>Email:</strong> {item.email}</p>
                    <p><strong>Address:</strong></p>
                    <ul>
                        <li><strong>Street:</strong> {item.address.street},{item.address.suite}</li>
                        <li><strong>City:</strong> {item.address.city}, {item.address.zipcode}</li>
                        <li>
                             <p><strong>Geography Location:</strong></p>
                            <ul>
                                <li><strong>Latitude:</strong>{item.address.geo.lat}</li>
                                <li><strong>Longitude:</strong>{item.address.geo.lng}</li>
                            </ul>
                        </li>
                    </ul>
                    <p><strong>Phone:</strong> {item.phone}</p>
                    <p><strong>Website:</strong> {item.website}</p>
                    <p><strong>Company:</strong> {item.company.name}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default FetchFun_Users;

import { useState, useEffect } from 'react';
import './FetchFun_cssTodos.css'; // Import the CSS file

const todosURL = "https://jsonplaceholder.typicode.com/todos";

const FetchFun_Todos = () => {
    const [todos, setTodos] = useState([]);

    const fetchTodos = async () => {
        const response = await fetch(todosURL);
        const data = await response.json();
        setTodos(data);
    };

    useEffect(() => {
        fetchTodos();
    }, []);

    return (
        <div className="todos-container">
            {todos.map((todo) => (
                <div className={`todo-item ${todo.completed ? 'completed' : ''}`} key={todo.id}>
                    <p><strong>Todo ID:</strong> {todo.id}</p>
                    <p><strong>Title:</strong> {todo.title}</p>
                    <p><strong>User ID:</strong> {todo.userId}</p>
                    <p><strong>Status:</strong> {todo.completed ? 'Completed' : 'Pending'}</p>
                    <hr />
                </div>
            ))}
        </div>
    );
};

export default FetchFun_Todos;

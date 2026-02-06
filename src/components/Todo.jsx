import axios from 'axios';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

function Todo() {

    const [todos, setTodos] = useState(null);
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/todos")
            .then(res => setTodos(res.data))
            .catch(err => console.log(err))
    }, [])

    return <div className="container mt-5">
        <h2>Todo Page</h2>

        <table className='table table-striped table-bordered'>
            <thead>
                <tr>
                    <th scope='col'>Todo ID</th>
                    <th scope='col'>User ID</th>
                    <th scope='col'>Title</th>
                    <th scope='col'>Actions</th>
                </tr>
            </thead>

            <tbody> 
                {todos ? todos.map(todo => (
                    <tr key={todo.id}>
                        <td>{todo.id}</td>
                        <td>{todo.userId}</td>
                        <td>{todo.title}</td>
                        <td>
                            <button className="btn btn-primary">Edit
                                <FontAwesomeIcon icon={faEdit} className="ms-1" />
                            </button>
                            <button className="btn btn-danger ms-2">Delete
                                <FontAwesomeIcon icon={faTrash} className="ms-1" />
                            </button>
                        </td>
                    </tr>
                )) : <tr><td colSpan="4"><div>Loading...</div></td></tr>}
            </tbody>

        </table>

        {todos && todos.map(todo => (
            <div key={todo.id} className="card mb-3">
                <div className="card-body">
                    <h5 className="card-title">{todo.title}</h5>
                    <p className="card-text">Completed: {todo.completed ? 'Yes' : 'No'}</p>
                </div>
            </div>
        ))}
    </div>
}

export default Todo;
import axios from 'axios';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

function Temp() {
const [temps, setTemps] = useState(null);

useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/comments")
    .then(res => setTemps(res.data))
    .catch(err => console.log(err))
}, [])

return (
    <div className="container mt-5">
    <h2>Comments Page</h2>

    <table className='table table-striped table-bordered'>
        <thead>
        <tr>
            <th scope='col'>Post ID</th>
            <th scope='col'>Comment ID</th>
            <th scope='col'>Name</th>
            <th scope='col'>Actions</th>
        </tr>
        </thead>

        <tbody>
        {temps ? temps.map(temp => (
            <tr key={temp.id}>
            <td>{temp.postId}</td>
            <td>{temp.id}</td>
            <td>{temp.name}</td>
            <td>
                <button className="btn btn-primary">
                Edit <FontAwesomeIcon icon={faEdit} className="ms-1" />
                </button>
                <button className="btn btn-danger ms-2">
                Delete <FontAwesomeIcon icon={faTrash} className="ms-1" />
                </button>
            </td>
            </tr>
        )) : <tr><td colSpan="4">Loading...</td></tr>}
        </tbody>
    </table>

    {temps && temps.map(temp => (
        <div key={temp.id} className="card mb-3">
        <div className="card-body">
            <h5 className="card-title">{temp.name}</h5>
            <p className="card-text">{temp.body}</p>
        </div>
        </div>
    ))}
    </div>
)
}

export default Temp;

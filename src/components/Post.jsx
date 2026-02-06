import axios from 'axios';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';

function Post() {

    const [posts, setPosts] = useState(null);
    useEffect(() => {
        axios.get("https://jsonplaceholder.typicode.com/posts")
            .then(res => setPosts(res.data))
            .catch(err => console.log(err))
    }, [])

    return <div className="container mt-5">
        <h2>Post Page</h2>

        <table className='table table-striped table-bordered'>
            <thead>
                <tr>
                    <th scope='col'>Post ID</th>
                    <th scope='col'>User ID</th>
                    <th scope='col'>Title</th>
                    <th scope='col'>Actions</th>
                </tr>
            </thead>

            <tbody> 
                {posts ? posts.map(post => (
                    <tr key={post.id}>
                        <td>{post.id}</td>
                        <td>{post.userId}</td>
                        <td>{post.title}</td>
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

        {posts && posts.map(post => (
            <div key={post.id} className="card mb-3">
                <div className="card-body">
                    <h5 className="card-title">{post.title}</h5>
                    <p className="card-text">{post.body}</p>
                </div>
            </div>
        ))}
    </div>
}

export default Post;
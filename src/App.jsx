import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "bootstrap-icons/font/bootstrap-icons.css";
import { Routes, Route, Link } from "react-router-dom";
import Post from "./components/Post.jsx";
import Todo from "./components/Todo.jsx";
import Temp from "./components/Temp.jsx";

function App() {
  return (
    <>
      <nav className="navbar navbar-expand-md navbar-dark bg-dark fixed-top">
        <div className="container">
          <Link className="navbar-brand" to="/">Navbar</Link>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarsExampleDefault">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarsExampleDefault">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/posts">Posts</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/todos">Todos</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/temps">Comments</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main className="container" style={{ marginTop: "100px" }}>

      <div className="starter-template">
  <Link to="/posts" className="btn btn-outline-success btn-lg me-4">Posts</Link>
  <Link to="/todos" className="btn btn-outline-primary btn-lg me-4">Todos</Link>
  <Link to="/temps" className="btn btn-outline-info btn-lg me-4">Comments</Link>
</div>

        <Routes>
          <Route path="/posts" element={<Post />} />
          <Route path="/todos" element={<Todo />} />
          <Route path="/temps" element={<Temp />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
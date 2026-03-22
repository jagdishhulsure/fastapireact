import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="container nav-content">
        <Link to="/" className="logo">
          <span className="logo-icon">*</span> FastAPIBlog
        </Link>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/create" className="btn btn-primary btn-sm">
            + New Post
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getPost, deletePost } from "../api";

function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPost(id)
      .then((res) => setPost(res.data))
      .catch(() => navigate("/"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      await deletePost(id);
      navigate("/");
    }
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) return <div className="loading">Loading...</div>;
  if (!post) return <div className="loading">Post not found</div>;

  return (
    <article className="post-detail">
      <header className="post-header">
        <Link to="/" className="back-link">← Back to all posts</Link>
        <h1>{post.title}</h1>
        <div className="post-meta">
          <span className="author">By {post.author}</span>
          <span className="separator">·</span>
          <time>{formatDate(post.created_at)}</time>
        </div>
      </header>

      <div className="post-content">
        {post.content.split("\n").map((paragraph, i) =>
          paragraph.trim() ? <p key={i}>{paragraph}</p> : <br key={i} />
        )}
      </div>

      <footer className="post-actions">
        <Link to={`/edit/${post.id}`} className="btn btn-secondary">
          Edit Post
        </Link>
        <button onClick={handleDelete} className="btn btn-danger">
          Delete
        </button>
      </footer>
    </article>
  );
}

export default PostDetail;
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getPosts } from "../api";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts()
      .then((res) => setPosts(res.data))
      .catch((err) => console.error("Failed to fetch posts:", err))
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) return <div className="loading">Loading posts...</div>;

  return (
    <>
      <section className="hero">
        <h1>Welcome to FastBlog</h1>
        <p>A modern blog built with FastAPI &amp; React</p>
      </section>

      {posts.length > 0 ? (
        <section className="posts-grid">
          {posts.map((post) => (
            <article className="card" key={post.id}>
              <div className="card-body">
                <div className="card-meta">
                  <span className="author">{post.author}</span>
                  <span className="date">{formatDate(post.created_at)}</span>
                </div>
                <h2 className="card-title">
                  <Link to={`/post/${post.id}`}>{post.title}</Link>
                </h2>
                <p className="card-summary">
                  {post.summary || post.content.substring(0, 150) + "..."}
                </p>
                <Link to={`/post/${post.id}`} className="read-more">
                  Read more →
                </Link>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className="empty-state">
          <h2>No posts yet</h2>
          <p>Be the first to write something!</p>
          <Link to="/create" className="btn btn-primary">
            Create your first post
          </Link>
        </section>
      )}
    </>
  );
}

export default Home;
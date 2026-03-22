import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getPosts } from "../api";

function Home() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchAuthor, setSearchAuthor] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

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

  const authors = [...new Set(posts.map((p) => p.author))];

  const filteredPosts = posts.filter((post) => {
    const matchesTitle = post.title.toLowerCase().includes(searchTitle.toLowerCase());
    const matchesAuthor = searchAuthor === "" || post.author === searchAuthor;
    const postDate = new Date(post.created_at).toISOString().split("T")[0];
    const matchesFrom = dateFrom === "" || postDate >= dateFrom;
    const matchesTo = dateTo === "" || postDate <= dateTo;
    return matchesTitle && matchesAuthor && matchesFrom && matchesTo;
  });

  const clearFilters = () => {
    setSearchTitle("");
    setSearchAuthor("");
    setDateFrom("");
    setDateTo("");
    setCurrentPage(1);
  };

  const hasFilters = searchTitle || searchAuthor || dateFrom || dateTo;

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + postsPerPage);

  if (loading) return <div className="loading">Loading posts...</div>;

  return (
    <>
      <section className="hero">
        <h1>Welcome to FastBlog</h1>
        <p>A modern blog built with FastAPI &amp; React</p>
      </section>

      {posts.length > 0 && (
        <section className="filters">
          <div className="filters-row">
            <input
              type="text"
              placeholder="Search by title..."
              value={searchTitle}
              onChange={(e) => { setSearchTitle(e.target.value); setCurrentPage(1); }}
              className="filter-input"
            />
            <select
              value={searchAuthor}
              onChange={(e) => { setSearchAuthor(e.target.value); setCurrentPage(1); }}
              className="filter-select"
            >
              <option value="">All Authors</option>
              {authors.map((author) => (
                <option key={author} value={author}>
                  {author}
                </option>
              ))}
            </select>
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => { setDateFrom(e.target.value); setCurrentPage(1); }}
              className="filter-input"
              title="From date"
            />
            <input
              type="date"
              value={dateTo}
              onChange={(e) => { setDateTo(e.target.value); setCurrentPage(1); }}
              className="filter-input"
              title="To date"
            />
            {hasFilters && (
              <button onClick={clearFilters} className="btn btn-secondary btn-sm">
                Clear
              </button>
            )}
          </div>
        </section>
      )}

      {paginatedPosts.length > 0 ? (
        <section className="posts-grid">
          {paginatedPosts.map((post) => (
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
          {hasFilters ? (
            <>
              <h2>No matching posts</h2>
              <p>Try adjusting your filters.</p>
              <button onClick={clearFilters} className="btn btn-primary">
                Clear filters
              </button>
            </>
          ) : (
            <>
              <h2>No posts yet</h2>
              <p>Be the first to write something!</p>
              <Link to="/create" className="btn btn-primary">
                Create your first post
              </Link>
            </>
          )}
        </section>
      )}

      {totalPages > 1 && (
        <section className="pagination">
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setCurrentPage((p) => p - 1)}
            disabled={currentPage === 1}
          >
            ← Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`btn btn-sm ${page === currentPage ? "btn-primary" : "btn-secondary"}`}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled={currentPage === totalPages}
          >
            Next →
          </button>
        </section>
      )}
    </>
  );
}

export default Home;
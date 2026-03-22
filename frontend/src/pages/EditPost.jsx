import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getPost, updatePost } from "../api";

function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    author: "",
    summary: "",
    content: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getPost(id)
      .then((res) => {
        const { title, author, summary, content } = res.data;
        setForm({ title, author, summary, content });
      })
      .catch(() => navigate("/"))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await updatePost(id, form);
      navigate(`/post/${id}`);
    } catch (err) {
      alert("Failed to update post. Please try again.");
      setSubmitting(false);
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <section className="form-page">
      <h1>Edit Post</h1>
      <form onSubmit={handleSubmit} className="post-form">
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text" id="title" name="title" required
            value={form.title} onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            type="text" id="author" name="author"
            value={form.author} onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="summary">
            Summary <span className="optional">(optional)</span>
          </label>
          <input
            type="text" id="summary" name="summary"
            value={form.summary} onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content" name="content" rows="14" required
            value={form.content} onChange={handleChange}
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Saving..." : "Save Changes"}
          </button>
          <Link to={`/post/${id}`} className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </section>
  );
}

export default EditPost;
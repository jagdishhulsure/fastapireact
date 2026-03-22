import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createPost } from "../api";

function CreatePost() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: "",
    author: "",
    summary: "",
    content: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await createPost(form);
      navigate(`/post/${res.data.id}`);
    } catch (err) {
      alert("Failed to create post. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <section className="form-page">
      <h1>Create New Post</h1>
      <form onSubmit={handleSubmit} className="post-form">
        <div className="form-group">
          <label htmlFor="title">Title</label>
          <input
            type="text" id="title" name="title" required
            placeholder="Your post title..."
            value={form.title} onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            type="text" id="author" name="author"
            placeholder="Your name (optional)"
            value={form.author} onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="summary">
            Summary <span className="optional">(optional)</span>
          </label>
          <input
            type="text" id="summary" name="summary"
            placeholder="A brief summary for the post card..."
            value={form.summary} onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content" name="content" rows="14" required
            placeholder="Write your post content here..."
            value={form.content} onChange={handleChange}
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? "Publishing..." : "Publish Post"}
          </button>
          <Link to="/" className="btn btn-secondary">Cancel</Link>
        </div>
      </form>
    </section>
  );
}

export default CreatePost;
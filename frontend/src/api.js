import axios from 'axios';

const api = axios.create({
    baseURL: 'http://127.0.0.1:8000/api',
    headers: {"Content-Type": "application/json"},
});

export const getPosts = () => api.get("/posts/");
export const getPost = (id) => api.get(`/posts/${id}/`);
export const createPost = (data) => api.post("/posts/",  data);
export const updatePost = (id, data) => api.put(`/posts/${id}/`, data);
export const deletePost = (id) => api.delete(`/posts/${id}/`);

export default api;
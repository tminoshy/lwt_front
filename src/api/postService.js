import { api } from './api.js'

export const getPosts = () => api.get('/posts/')
export const getPost = (slug) => api.get(`/posts/${slug}`)
export const createPost = (body) => api.post('/posts/', body)
export const updatePost = (slug, body) => api.put(`/posts/${slug}`, body)
export const deletePost = (slug) => api.delete(`/posts/${slug}`)

export const getComments = (postSlug) => api.get(`/posts/${postSlug}/comments`)
export const addComment = (postSlug, body) => api.post(`/posts/${postSlug}/comments`, body)
export const deleteComment = (postSlug, slug) => api.delete(`/posts/${postSlug}/comments/${slug}`)
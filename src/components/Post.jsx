import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getPost, getComments, addComment, deleteComment } from '../api/postService.js'

export function Post() {
    const { slug } = useParams()
    const [post, setPost] = useState(null)
    const [comments, setComments] = useState([])
    const [commentSlug, setCommentSlug] = useState('')
    const [commentContent, setCommentContent] = useState('')

    useEffect(() => {
        getPost(slug).then(setPost)
        getComments(slug).then(setComments)
    }, [slug])

    async function handleAddComment(e) {
        e.preventDefault()
        await addComment(slug, { slug: commentSlug, content: commentContent })
        setCommentSlug('')
        setCommentContent('')
        getComments(slug).then(setComments)
    }

    async function handleDeleteComment(cSlug) {
        await deleteComment(slug, cSlug)
        getComments(slug).then(setComments)
    }

    if (!post) return <p>Loading...</p>

    return (
        <div>
            <h2>{post.slug}</h2>
            <p>{post.content}</p>

            <h3>Comments</h3>
            {comments.length === 0 && <p>No comments yet.</p>}
            <ul>
                {comments.map(c => (
                    <li key={c.slug}>
                        <strong>{c.slug}</strong>: {c.content}
                        {' '}
                        <button onClick={() => handleDeleteComment(c.slug)}>Delete</button>
                    </li>
                ))}
            </ul>

            <h4>Add Comment</h4>
            <form onSubmit={handleAddComment}>
                <input
                    placeholder="Slug"
                    value={commentSlug}
                    onChange={e => setCommentSlug(e.target.value)}
                    required
                />
                <br />
                <input
                    placeholder="Content"
                    value={commentContent}
                    onChange={e => setCommentContent(e.target.value)}
                    required
                />
                <button type="submit">Submit</button>
            </form>
        </div>
    )
}
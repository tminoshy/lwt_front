import {createPost, getPosts} from "../api/postService.js";
import {useState} from "react";

export function NewPostPage(setPosts) {
    const [slug, setSlug] = useState('')
    const [content, setContent] = useState('')
    async function handleCreate(e) {
        e.preventDefault()
        await createPost({ slug, content })
        setSlug('')
        setContent('')
        getPosts().then(setPosts)
    }
    return <>
        <h3>New Post</h3>
        <form onSubmit={handleCreate}>
            <input
                placeholder="Slug"
                value={slug}
                onChange={e => setSlug(e.target.value)}
                required
            />
            <input
                placeholder="Content"
                value={content}
                onChange={e => setContent(e.target.value)}
                required
            />
            <button type="submit">Create</button>
        </form></>
}
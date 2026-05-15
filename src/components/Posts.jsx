import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {getPosts} from "../api/postService.js";

export function Posts({ posts, setPosts }) {


    useEffect(() => {
        getPosts().then(setPosts)
    }, [])



    return (
        <div>
            <h2>Posts</h2>
            {posts.length === 0 && <p>No posts yet.</p>}
            <ul>
                {posts.map(post => (
                    <li key={post.slug}>
                        <Link to={`/posts/${post.slug}`}>{post.slug}</Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
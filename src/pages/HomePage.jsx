import { Posts } from '../components/Posts.jsx'

export function HomePage({ posts, setPosts }) {
    return <Posts posts={posts} setPosts={setPosts} />
}
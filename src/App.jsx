import './App.css'
import {BrowserRouter, Link, Routes, Route, Navigate} from 'react-router-dom'
import {HomePage} from "./pages/HomePage.jsx";
import {PostPage} from "./pages/PostPage.jsx";
import {LoginPage} from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import {useEffect, useState} from "react";
import {DashBoardPage} from "./pages/DashBoardPage.jsx";
import {Layout} from "./components/Layout.jsx";
import {ProtectedRoute} from "./components/ProtectedRoute.jsx";
import {Posts} from "./components/Posts.jsx";

function App() {
    // const navigate = useNavigate();
    const [user, setUser] = useState(() => {
        return localStorage.getItem('accessToken') ? true : null;
    });
    const [username, setUsername] = useState(() => {
        return localStorage.getItem('username') || null;
    });

    const [posts, setPosts] = useState([])



    useEffect(() => {

    }, []);

  return (
    <>
        <BrowserRouter>
            <Routes>
                <Route path='/login' element={<LoginPage setUser={setUser} setUsername={setUsername}/>} />
                <Route path='/register' element={<RegisterPage setUser={setUser} setUsername={setUsername} /> } />
                <Route element={<ProtectedRoute user={user} setUser={setUser}/>}>
                    <Route element={<Layout user={user} username={username} setUser={setUser} />}>
                        <Route path='/home' element={<HomePage posts={posts} setPosts={setPosts} />} />
                        <Route path='/post' element={<PostPage />} />
                        <Route path='/posts/:slug' element={<Posts posts={posts} setPosts={setPosts} />} />
                    </Route>
                </Route>
                <Route path="*" element={<Navigate to="/home" replace />}/>
            </Routes>

        </BrowserRouter>
    </>
  )
}

export default App

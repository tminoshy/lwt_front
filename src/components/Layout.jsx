import {Link, Outlet, useNavigate} from "react-router-dom";

export function Layout({user, username, setUser}) {
    const navigate = useNavigate();
    function logOut() {
        setUser(null);
        localStorage.clear();
        navigate("/login");
    }
    return <>
        <nav>
            <Link to="/home">Home</Link> | {""}
            <Link to='/post'>Post</Link> | {""}
            {user !== null ? <button onClick={logOut}>Log out</button> : "" }
            {user === null ? "" : <span>{username}</span>}
        </nav>
        <Outlet />
    </>
}
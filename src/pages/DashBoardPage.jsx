import {Link} from "react-router-dom";

export function DashBoardPage({user, username, logOut}) {
    return <>
        <nav>
            <Link to="/home">Home</Link> | {""}
            <Link to='/post'>Post</Link> | {""}
            {user !== null ? <button onClick={logOut}>Log out</button> : "" }
            {user === null ? "" : <span>{username}</span>}
        </nav>
    </>
}
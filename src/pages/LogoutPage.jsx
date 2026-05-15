import {useNavigate} from "react-router-dom";

export function LogoutPage({ setUser }) {
    const navigate = useNavigate();

    return <button
        onClick={() => {
            setUser(false);
            localStorage.clear();
            navigate('/home');
        }}>Logout</button>
}
import {useNavigate} from "react-router-dom";
import {register} from "../api/authService.js";

function RegisterPage({setUser, setUsername}) {
    const navigate = useNavigate();
    async function handleSubmit(formData) {
        const username = formData.get('username');
        const password = formData.get('password');
        const userData = {
            username,
            password
        }
        try {
            const data = await register(userData);
            setUser(true);
            localStorage.setItem('username', data.username);
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('refreshToken', data.refreshToken);
            setUsername(data.username);
            navigate('/home');
        } catch (err) {
            console.log(err);
            window.alert("Something went wrong, try again");
        }
    }
    return <form
            action={handleSubmit}
        >
        <p>username</p>
        <input type='text' name='username'/>
        <p>password</p>
        <input type='password' name='password'/>
        <br />
        <button type="submit">Register</button>
    </form>
}

export default RegisterPage;
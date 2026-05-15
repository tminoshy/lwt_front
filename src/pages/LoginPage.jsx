import {useNavigate} from 'react-router-dom'
import RegisterPage from "./RegisterPage.jsx";
import {Link} from 'react-router-dom'
import {login} from "../api/authService.js";

export function LoginPage({ setUser, setUsername }) {
    const navigate = useNavigate();

    async function handleSubmit(formData) {
        const username = formData.get('username');
        const password = formData.get('password');
        const userData = ({
            username,
            password
        });
        try {
            const data = await login(userData);
            window.alert('Success');
            setUser(true);
            localStorage.setItem('username', data.username);
            localStorage.setItem('accessToken', data.accessToken);
            localStorage.setItem('refreshToken', data.refreshToken);
            setUsername(data.username);
            navigate('/home')
        } catch (err) {
            console.log(err);
            window.alert('Please try again');
        }
    }

    return <>
    <form action={handleSubmit}>
        <p>username</p>
        <input type="text" name="username"/>
        <p>password</p>
        <input type="password" name="password"/>
        <br />
        <button type="submit">Submit</button>
    </form>
        <p>Do not have account ?</p>
        <Link to='/register'>Sign up now</Link>
        </>
}


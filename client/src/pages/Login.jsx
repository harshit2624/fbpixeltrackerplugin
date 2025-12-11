import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/api';

const Login = () => {
    const [formData, setFormData] = useState({
        login: '',
        password: '',
    });

    const { login: loginField, password } = formData;
    const navigate = useNavigate();

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const res = await login({ login: loginField, password });
            const token = res.data.token;
            localStorage.setItem('token', token);

            const payload = JSON.parse(atob(token.split('.')[1]));
            const userRole = payload.user.role;
            localStorage.setItem('role', userRole);

            navigate('/');
        } catch (err) {
            if (err.response && err.response.data) {
                console.error('Login failed:', err.response.data);
            } else {
                console.error('An error occurred during login:', err.message);
            }
        }
    };

    return (
        <div>
            <h1>Login</h1>
            <form onSubmit={onSubmit}>
                <input
                    type="text"
                    name="login"
                    value={loginField}
                    onChange={onChange}
                    placeholder="Username or Email"
                    required
                />
                <input
                    type="password"
                    name="password"
                    value={password}
                    onChange={onChange}
                    placeholder="Password"
                    required
                />
                <button type="submit">Login</button>
            </form>
        </div>
    );
};

export default Login;

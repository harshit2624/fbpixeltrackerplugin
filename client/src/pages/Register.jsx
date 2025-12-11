import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../services/api';

const Register = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        storeUrl: '',
    });

    const { email, password, storeUrl } = formData;
    const navigate = useNavigate();

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        try {
            const res = await register({ email, password, storeUrl });
            localStorage.setItem('token', res.data.token);
            navigate('/');
        } catch (err) {
            if (err.response && err.response.data) {
                console.error('Registration failed:', err.response.data);
            } else {
                console.error('An error occurred during registration:', err.message);
            }
        }
    };

    return (
        <div>
            <h1>Register</h1>
            <form onSubmit={onSubmit}>
                <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={onChange}
                    placeholder="Email"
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
                <input
                    type="text"
                    name="storeUrl"
                    value={storeUrl}
                    onChange={onChange}
                    placeholder="Store URL"
                    required
                />
                <button type="submit">Register</button>
            </form>
        </div>
    );
};

export default Register;

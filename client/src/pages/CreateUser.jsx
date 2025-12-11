import { useState } from 'react';
import { createUserByAdmin } from '../services/api';

const CreateUser = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        storeUrl: '',
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const { email, password, storeUrl } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setMessage('');
        setError('');
        try {
            const res = await createUserByAdmin(formData);
            setMessage(res.data.msg);
            setFormData({ email: '', password: '', storeUrl: '' });
        } catch (err) {
            if (err.response && err.response.data) {
                setError(err.response.data.msg);
            } else {
                setError('An error occurred during user creation.');
            }
        }
    };

    return (
        <div>
            <h1>Create User</h1>
            {message && <p style={{ color: 'green' }}>{message}</p>}
            {error && <p style={{ color: 'red' }}>{error}</p>}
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
                <button type="submit">Create User</button>
            </form>
        </div>
    );
};

export default CreateUser;

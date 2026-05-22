import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { login } from '../services/authApi';

import toast from 'react-hot-toast';

export default function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const data = await login({
                email,
                password,
            });

            if (data.error) {
                toast.error(data.error);

                return;
            }

            localStorage.setItem(
                'token',

                data.access_token,
            );

            localStorage.setItem(
                'username',

                data.username,
            );
            toast.success('Login Success');

            navigate('/');
        } catch {
            toast.error('Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h2>Welcome Back</h2>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button disabled={loading}>
                    {loading ? <div className="loader"></div> : 'Login'}
                </button>
            </form>
        </div>
    );
}

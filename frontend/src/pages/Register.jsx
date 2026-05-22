import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import { register } from '../services/authApi';

import toast from 'react-hot-toast';

function Register() {
    const navigate = useNavigate();

    const [username, setUsername] = useState('');

    const [email, setEmail] = useState('');

    const [password, setPassword] = useState('');

    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const data = await register({
                username,
                email,
                password,
            });

            if (data.error) {
                toast.error(data.error);

                return;
            }

            toast.success('Registered Successfully');

            navigate('/login');
        } catch {
            toast.error('Registration Failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={handleSubmit}>
                <h2>Create Account</h2>

                <input
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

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
                    {loading ? <div className="loader"></div> : 'Register'}
                </button>
            </form>
        </div>
    );
}

export default Register;

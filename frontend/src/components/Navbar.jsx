import { useNavigate } from 'react-router-dom';

function Navbar() {
    const navigate = useNavigate();

    const username = localStorage.getItem('username');

    const logout = () => {
        localStorage.removeItem('token');

        localStorage.removeItem('username');

        navigate('/login');
    };

    return (
        <div className="navbar">
            <div className="nav-left">API Tester</div>

            <div className="nav-right">
                <span>{username}</span>

                <button onClick={logout}>Logout</button>
            </div>
        </div>
    );
}

export default Navbar;

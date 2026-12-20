import { useState } from 'react';
import './login.css';
import { loginUser } from './login';

import { useNavigate } from 'react-router-dom';
function App() {
    const [username, setUserName] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();
    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const result = await loginUser(username, password);

            console.log('Login response:', result);
            sessionStorage.setItem('token', result.token);

            // Navigate to Dashboard
            navigate('/app/dashboard');

        } catch (error) {
            console.error(error.message);
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">

                <h2>Welcome Back!</h2>
                <p className="subtitle">Please sign in to your account</p>

                <form onSubmit={handleLogin}>

                    <div className="form-group">
                        <label>Username</label>
                        <input
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUserName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Password</label>
                        <div className="password-field">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />

                            <button
                                type="button"
                                className="show-password"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>
                    </div>

                    <div className="login-options">
                        <label className="remember-label">
                            <input type="checkbox" />
                            Remember Me
                        </label>

                        <a href="#">Forgot Password?</a>
                    </div>

                    <button type="submit" className="login-button">
                        Sign In
                    </button>

                </form>

                <p className="signup-text">
                    Don't have an account? <a href="#">Create Account</a>
                </p>

            </div>
        </div>
    );
}

export default App;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import "./Login.css";

export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            await loginUser(email, password);

            navigate("/dashboard");

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Invalid email or password"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        window.location.href =
            "http://localhost:8080/oauth2/authorization/google";
    };

    return (
        <div className="login-page">

            <div className="login-card">

                <div className="login-icon">
                    <span>✦</span>
                </div>

                <h1>Welcome Back!</h1>

                <p className="login-subtitle">
                    We're happy to see you again.
                    <br />
                    Please login to your account.
                </p>

                <form onSubmit={handleLogin}>

                    {/* Email */}
                    <div className="input-group">
                        <label>Email Address</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    {/* Password */}
                    <div className="input-group">
                        <label>Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Login"}
                    </button>

                    {/* Error Message */}
                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                                        {/* OR Divider */}
                    <div className="or-divider">
                        <span>OR</span>
                    </div>

                    {/* Google Login Button */}
                    <button
                        type="button"
                        onClick={handleGoogleLogin}
                        className="google-btn"
                    >
                        <img
                            src="https://www.google.com/favicon.ico"
                            alt="Google"
                            width="20"
                        />
                        Sign in with Google
                    </button>

                </form>

                {/* Signup Link */}
                <p className="signup-text">
                    Don't have an account?
                    <a href="/signup"> Sign up</a>
                </p>

            </div>

            <p className="footer-text">
                © 2026 Login Authentication System
            </p>

        </div>
    );
}

import React from "react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./LogInPage.css";
import { API_BASE_URL } from '../config/apiConfig';

export default function LogIn() {
    const [userName, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        if (!(new Date(localStorage.getItem('login-info-expires') || '2000-01-01T00:00:00Z') < new Date())) {
            navigate("/admin");
        }
    }, []);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        try {
            const response = await fetch(`${API_BASE_URL}/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userName, password })
            });

            if (response.ok) {
                const data = await response.json();

                localStorage.setItem('login-info-expires', data.expires);
                localStorage.setItem('login-info-token', data.token);
                navigate('/admin');
            } else {
                setError('Invalid credentials!');
            }
        } catch (error) {
            setError('Login failed. Please tryagain.');
            console.error('Login error: ', error);
        }
    };


    return (
        <div className="login-element">
            <div className="login-container">
                <div className="login-card">
                    <div className="login-header">
                        <div className="material-logo">
                            <div className="logo-layers">
                                <div className="layer layer-1"></div>
                                <div className="layer layer-2"></div>
                                <div className="layer layer-3"></div>
                            </div>
                        </div>
                        <h2>Sign in</h2>
                        <p>Enter your credentials to access your account</p>
                    </div>
                    <form className="login-form" id="loginForm" onSubmit={handleLogin}>

                        <div className="form-group">
                            <div className="input-wrapper">
                                <label htmlFor="user-name">User name</label>
                                <input
                                    type="text"
                                    id="user-name"
                                    name="user-name"
                                    value={userName}
                                    onChange={(e) => setUserName(e.target.value)}
                                    required
                                ></input>

                                <div className="input-line"></div>


                            </div>
                            <span className="error-message" id="emailError"></span>
                        </div>

                        <div className="form-group">
                            <div className="input-wrapper password-wrapper">
                                <label htmlFor="password">Password</label>
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    required
                                    autoComplete="current-password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                >
                                </input>

                                <div className="input-line"></div>

                            </div>
                            <span className="error-message" id="passwordError"></span>
                        </div>

                        {error && <div style={{ color: 'red' }}></div>}

                        <div className="submit-container">
                            <button type="submit" className="login-btn material-btn">
                                <div className="btn-ripple"></div>
                                <span className="btn-text">SIGN IN</span>
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    )
}
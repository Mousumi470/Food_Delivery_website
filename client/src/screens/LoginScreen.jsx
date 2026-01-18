import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Message from '../components/Message';
import Loader from '../components/Loader';

const LoginScreen = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();
    const location = useLocation();
    const { login, userInfo, loading, error } = useAuth();

    const redirect = location.search ? location.search.split('=')[1] : '/';

    useEffect(() => {
        if (userInfo) {
            navigate(redirect);
        }
    }, [navigate, userInfo, redirect]);

    const submitHandler = (e) => {
        e.preventDefault();
        login(email, password);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-dark/90 px-4">
            <div className="bg-dark border border-gray-800 p-8 rounded-2xl w-full max-w-md shadow-2xl">
                <h1 className="text-3xl font-bold mb-6 text-center">Sign In</h1>

                {error && <Message variant="danger">{error}</Message>}
                {loading && <Loader />}

                <form onSubmit={submitHandler} className="space-y-4">
                    <div>
                        <label className="block text-gray-400 mb-1">Email Utils</label>
                        <input
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-400 mb-1">Password</label>
                        <input
                            type="password"
                            placeholder="Enter password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black/50 border border-gray-700 rounded-lg p-3 text-white focus:outline-none focus:border-primary"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-primary hover:bg-red-600 text-white font-bold py-3 rounded-lg transition-colors mt-4"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-6 text-center text-gray-400 text-sm">
                    New Customer? <Link to={redirect ? `/register?redirect=${redirect}` : '/register'} className="text-primary hover:underline">Register</Link>
                </div>
            </div>
        </div>
    );
};

export default LoginScreen;

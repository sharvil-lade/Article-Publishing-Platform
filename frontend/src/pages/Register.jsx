import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const { register, handleSubmit } = useForm();
    const { register: registerUser } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const onSubmit = async (data) => {
        try {
            await registerUser(data.username, data.email, data.password);
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.detail || 'Registration failed');
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white border rounded shadow-sm">
            <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                    <label className="block mb-1 font-medium">Username</label>
                    <input {...register("username", { required: true })} className="border w-full p-2 rounded" />
                </div>
                <div>
                    <label className="block mb-1 font-medium">Email</label>
                    <input {...register("email", { required: true })} type="email" className="border w-full p-2 rounded" />
                </div>
                <div>
                    <label className="block mb-1 font-medium">Password</label>
                    <input {...register("password", { required: true })} type="password" className="border w-full p-2 rounded" />
                </div>
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Sign up</button>
            </form>
            <p className="mt-4 text-center text-sm">
                Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Login</Link>
            </p>
        </div>
    );
};

export default Register;

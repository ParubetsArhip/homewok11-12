import { type FormEvent, useState } from "react";
import useFetch from "../hooks/useFetch";
import { cn } from "../../helpers/cn";

type Mode = 'register' | 'login';

export const MyForm: React.FC<{ mode: Mode }> = ({ mode }) => {
    const isRegister = mode === 'register';
    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const { data, error, isLoading, request } = useFetch<{ id: number }>();

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // Simple validation
        if (isRegister && !username.trim()) return alert('Username is required');
        if (!email.trim()) return alert('Email is required');
        if (!/^\S+@\S+\.\S+$/.test(email)) return alert('Invalid email format');
        if (!password.trim()) return alert('Password is required');
        if (password.length < 6) return alert('Password must be at least 6 characters');
        if (isRegister && password !== confirmPassword) return alert('Passwords do not match');

        try {
            await request('https://jsonplaceholder.typicode.com/posts', 'POST', {
                mode,
                username,
                email,
                password,
            });
            setUsername('');
            setEmail('');
            setPassword('');
            setConfirmPassword('');
        } catch (e) {
            console.error(e);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-2xl p-6 space-y-4">
            <h2 className="text-xl font-semibold text-center">
                {isRegister ? 'Register' : 'Login'}
            </h2>

            {isRegister && (
                <div className="space-y-1">
                    <input
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className={cn("w-full border rounded px-3 py-2", !username.trim() && "border-red-500")}
                    />
                </div>
            )}

            <div className="space-y-1">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={cn("w-full border rounded px-3 py-2", !email.trim() && "border-red-500")}
                />
            </div>

            <div className="space-y-1">
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={cn("w-full border rounded px-3 py-2", (!password.trim() || password.length < 6) && "border-red-500")}
                />
            </div>

            {isRegister && (
                <div className="space-y-1">
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className={cn("w-full border rounded px-3 py-2", password !== confirmPassword && "border-red-500")}
                    />
                </div>
            )}

            <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-2 rounded hover:opacity-90 disabled:opacity-50"
            >
                {isLoading ? 'Sending...' : isRegister ? 'Register' : 'Login'}
            </button>

            {data && (
                <div className="mt-2 p-3 rounded bg-green-100 text-green-800 text-sm">
                    {isRegister ? 'Registration successful' : 'Login successful'} (id: {data.id})
                </div>
            )}
            {error && (
                <div className="mt-2 p-3 rounded bg-red-100 text-red-800 text-sm">
                    Request error: {error.message}
                </div>
            )}
        </form>
    );
};

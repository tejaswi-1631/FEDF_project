import React, { useState } from 'react';
import { login } from '../../services/authService';
import { User } from '../../types';
import { LogInIcon } from '../icons/Icons';

interface LoginProps {
  onAuthSuccess: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onAuthSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      const user = login(email, password);
      onAuthSuccess(user);
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && <p className="bg-red-100 text-red-700 p-3 rounded-md text-sm">{error}</p>}
      <div>
        <label htmlFor="email-login" className="block text-sm font-medium text-gray-700">
          Email address
        </label>
        <div className="mt-1">
          <input
            id="email-login"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
          />
        </div>
      </div>

      <div>
        <label htmlFor="password-login" className="block text-sm font-medium text-gray-700">
          Password
        </label>
        <div className="mt-1">
          <input
            id="password-login"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-200"
          />
        </div>
      </div>

      <div>
        <button
          type="submit"
          className="w-full flex items-center justify-center bg-emerald-500 text-white font-bold py-3 px-4 rounded-md hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 transition duration-200"
        >
          <LogInIcon className="h-5 w-5 mr-2"/>
          Sign In
        </button>
      </div>
    </form>
  );
};

export default Login;

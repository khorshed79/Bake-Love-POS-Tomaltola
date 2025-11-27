import React, { useState } from 'react';
import { Page, Toast } from '../types';

interface LoginPageProps {
  onLogin: (username: string, password: string) => Promise<boolean>;
  onNavigateToSignup: () => void;
  onDemoLogin: () => void;
  addToast: (message: string, type?: Toast['type']) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin, onNavigateToSignup, onDemoLogin, addToast }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      addToast('Please enter both username and password.', 'error');
      return;
    }
    setIsLoading(true);
    const success = await onLogin(username, password);
    setIsLoading(false);
    if (success) {
      // Clear fields on successful login
      setUsername('');
      setPassword('');
    }
  };

  const handleDemoLoginClick = () => {
    onDemoLogin();
    setUsername('');
    setPassword('');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 w-full max-w-md mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 w-full space-y-6 border border-pink-200 dark:border-gray-700">
        <h2 className="text-3xl font-bold text-center text-pink-600 dark:text-pink-400">Bake Love POS Login</h2>
        <p className="text-center text-gray-600 dark:text-gray-300 text-sm">Welcome back! Please sign in to continue.</p>

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Username</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              autoComplete="username"
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 bg-white text-gray-900 dark:bg-gray-700 dark:text-white focus:ring-pink-500 focus:border-pink-500"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 bg-white text-gray-900 dark:bg-gray-700 dark:text-white focus:ring-pink-500 focus:border-pink-500"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-pink-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-pink-700 transition-colors shadow-md disabled:bg-pink-300 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Logging In...' : 'Log In'}
          </button>
        </form>

        <div className="text-center text-sm text-gray-600 dark:text-gray-300">
          Don't have an account?{' '}
          <button onClick={onNavigateToSignup} className="text-pink-600 dark:text-pink-400 hover:underline font-medium">
            Sign Up
          </button>
        </div>
        <div className="flex items-center justify-between mt-4">
            <hr className="flex-grow border-t border-gray-300 dark:border-gray-600" />
            <span className="px-3 text-gray-500 dark:text-gray-400 text-sm">OR</span>
            <hr className="flex-grow border-t border-gray-300 dark:border-gray-600" />
        </div>
        <button
          onClick={handleDemoLoginClick}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-blue-700 transition-colors shadow-md"
        >
          Demo Login (No registration required)
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
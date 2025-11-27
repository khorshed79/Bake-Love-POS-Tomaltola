import React, { useState } from 'react';
import { Toast } from '../types';

interface SignupPageProps {
  onSignup: (username: string, password: string) => Promise<boolean>;
  onNavigateToLogin: () => void;
  addToast: (message: string, type?: Toast['type']) => void;
}

const SignupPage: React.FC<SignupPageProps> = ({ onSignup, onNavigateToLogin, addToast }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password || !confirmPassword) {
      addToast('Please fill in all fields.', 'error');
      return;
    }
    if (password !== confirmPassword) {
      addToast('Passwords do not match.', 'error');
      return;
    }
    if (password.length < 6) {
      addToast('Password must be at least 6 characters long.', 'error');
      return;
    }

    setIsLoading(true);
    const success = await onSignup(username, password);
    setIsLoading(false);
    if (success) {
      // Clear fields on successful signup
      setUsername('');
      setPassword('');
      setConfirmPassword('');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 w-full max-w-md mx-auto">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8 w-full space-y-6 border border-pink-200 dark:border-gray-700">
        <h2 className="text-3xl font-bold text-center text-pink-600 dark:text-pink-400">Sign Up for Bake Love POS</h2>
        <p className="text-center text-gray-600 dark:text-gray-300 text-sm">Create your account to get started.</p>

        <form onSubmit={handleSignupSubmit} className="space-y-4">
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
              autoComplete="new-password"
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 bg-white text-gray-900 dark:bg-gray-700 dark:text-white focus:ring-pink-500 focus:border-pink-500"
            />
          </div>
          <div>
            <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Confirm Password</label>
            <input
              type="password"
              id="confirm-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              autoComplete="new-password"
              className="mt-1 block w-full border border-gray-300 dark:border-gray-600 rounded-md shadow-sm py-2 px-3 bg-white text-gray-900 dark:bg-gray-700 dark:text-white focus:ring-pink-500 focus:border-pink-500"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-pink-600 text-white py-2 px-4 rounded-md font-semibold hover:bg-pink-700 transition-colors shadow-md disabled:bg-pink-300 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Signing Up...' : 'Sign Up'}
          </button>
        </form>

        <div className="text-center text-sm text-gray-600 dark:text-gray-300">
          Already have an account?{' '}
          <button onClick={onNavigateToLogin} className="text-pink-600 dark:text-pink-400 hover:underline font-medium">
            Log In
          </button>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
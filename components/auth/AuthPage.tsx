import React, { useState } from 'react';
import Login from './Login';
import Register from './Register';
import { User } from '../../types';

interface AuthPageProps {
  onAuthSuccess: (user: User) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess }) => {
  const [isLoginView, setIsLoginView] = useState(true);

  return (
    <div className="max-w-md mx-auto mt-8">
      <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            {isLoginView ? 'Welcome Back!' : 'Create an Account'}
          </h2>
          <p className="mt-2 text-gray-600">
            {isLoginView ? 'Sign in to continue to FoodBuddy.' : 'Get started with your personal nutritionist.'}
          </p>
        </div>
        
        {isLoginView ? (
          <Login onAuthSuccess={onAuthSuccess} />
        ) : (
          <Register onAuthSuccess={onAuthSuccess} />
        )}

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLoginView(!isLoginView)}
            className="text-sm font-medium text-emerald-600 hover:text-emerald-500"
          >
            {isLoginView ? "Don't have an account? Sign Up" : 'Already have an account? Sign In'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;

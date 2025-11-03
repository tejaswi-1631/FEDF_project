
import React, { useState, useEffect } from 'react';
import UserView from './components/UserView';
import AdminView from './components/AdminView';
import AuthPage from './components/auth/AuthPage';
import { LeafIcon, ShieldCheckIcon, UsersIcon, LogOutIcon } from './components/icons/Icons';
// FIX: Import `User` type from `types.ts` instead of `authService.ts`
import { getCurrentUser, logout } from './services/authService';
import { User } from './types';

type Role = 'user' | 'admin';

const App: React.FC = () => {
  const [role, setRole] = useState<Role>('user');
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for a logged-in user on initial load
    const user = getCurrentUser();
    if (user) {
      setCurrentUser(user);
    }
  }, []);

  const handleLogout = () => {
    logout();
    setCurrentUser(null);
    setRole('user'); // Reset role on logout
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
  };

  return (
    <div className="min-h-screen bg-emerald-50/50">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <LeafIcon className="h-8 w-8 text-emerald-500" />
              <h1 className="text-2xl font-bold text-gray-800 tracking-tight">FoodBuddy</h1>
            </div>
            {currentUser ? (
               <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">Welcome, {currentUser.email}</span>
                <nav className="flex items-center space-x-2 bg-gray-100 p-1 rounded-full">
                  <button
                    onClick={() => setRole('user')}
                    className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                      role === 'user' ? 'bg-emerald-500 text-white shadow' : 'text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <UsersIcon className="h-5 w-5" />
                    <span>User</span>
                  </button>
                  <button
                    onClick={() => setRole('admin')}
                    className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                      role === 'admin' ? 'bg-emerald-500 text-white shadow' : 'text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    <ShieldCheckIcon className="h-5 w-5" />
                    <span>Admin</span>
                  </button>
                </nav>
                 <button
                   onClick={handleLogout}
                   className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-md transition-colors duration-200"
                 >
                   <LogOutIcon className="h-5 w-5" />
                   <span>Logout</span>
                 </button>
               </div>
            ) : (
                <div className="text-sm font-medium text-gray-600">Your Personal Nutritionist</div>
            )}
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {!currentUser ? (
          <AuthPage onAuthSuccess={handleLogin} />
        ) : (
          role === 'user' ? <UserView /> : <AdminView />
        )}
      </main>
      
      <footer className="text-center py-4 text-gray-500 text-sm">
        <p>FoodBuddy - Your Daily Nutrition Guide. Recommendations are for informational purposes only.</p>
      </footer>
    </div>
  );
};

export default App;
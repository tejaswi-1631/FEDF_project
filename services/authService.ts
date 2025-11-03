import { User } from '../types';

const USERS_KEY = 'foodbuddy_users';
const CURRENT_USER_KEY = 'foodbuddy_current_user';

// Helper to get users from localStorage
const getUsers = (): Record<string, string> => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : {};
};

// Helper to save users to localStorage
const saveUsers = (users: Record<string, string>) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

/**
 * Registers a new user.
 * @param email The user's email.
 * @param password The user's password.
 * @returns The new user object if registration is successful.
 * @throws An error if the user already exists.
 */
export const register = (email: string, password: string): User => {
  const users = getUsers();
  if (users[email]) {
    throw new Error('User already exists');
  }
  users[email] = password; // In a real app, hash the password!
  saveUsers(users);
  
  const newUser = { email };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
  return newUser;
};

/**
 * Logs in a user.
 * @param email The user's email.
 * @param password The user's password.
 * @returns The user object if login is successful.
 * @throws An error if credentials are invalid.
 */
export const login = (email: string, password: string): User => {
  const users = getUsers();
  if (!users[email] || users[email] !== password) {
    throw new Error('Invalid email or password');
  }
  const user = { email };
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  return user;
};

/**
 * Logs out the current user.
 */
export const logout = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

/**
 * Gets the currently logged-in user from the session.
 * @returns The user object if logged in, otherwise null.
 */
export const getCurrentUser = (): User | null => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  return user ? JSON.parse(user) : null;
};

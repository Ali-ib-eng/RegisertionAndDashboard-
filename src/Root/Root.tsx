import { createBrowserRouter, redirect } from 'react-router-dom';
import AuthPage from '../pages/AuthPage';
import LogIn from '../pages/LogIn';
import SignUp from '../pages/SignUp';
import DashboardPage from '../pages/DashboardPage';
import { getToken } from '../Utils/authStorage';
const requireAuth = () => (getToken() ? null : redirect('/login'));
const guestOnly = () => (getToken() ? redirect('/dashboard') : null);

export const router = createBrowserRouter([
  { path: '/', loader: () => redirect(getToken() ? '/dashboard' : '/login') },
  {
    element: <AuthPage />,
    loader: guestOnly,
    children: [
      { path: '/login', element: <LogIn /> },
      { path: '/register', element: <SignUp /> },
    ],
  },
  { path: '/dashboard', element: <DashboardPage />, loader: requireAuth },
]);
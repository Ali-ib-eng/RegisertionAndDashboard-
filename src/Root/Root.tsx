import { createBrowserRouter, redirect } from 'react-router-dom';
import AuthPage from '../pages/AuthPage';
import LogIn from '../pages/LogIn';
import SignUp from '../pages/SignUp';
import DashboardLayout from '../pages/DashboardLayout';
import ProductsPage from '../pages/ProductsPage';
import AddProductPage from '../pages/AddProductPage';
import ProductDetailsPage from '../pages/ProductDetailsPage';
import EditProductPage from '../pages/EditProductPage';
import { getToken } from '../Utils/authStorage';


const requireAuth = () => (getToken() ? null : redirect('/login'));
const guestOnly = () => (getToken() ? redirect('/products') : null);

export const router = createBrowserRouter([
  { path: '/', loader: () => redirect(getToken() ? '/products' : '/login') },
  {
    element: <AuthPage />,
    loader: guestOnly,
    children: [
      { path: '/login', element: <LogIn /> },
      { path: '/register', element: <SignUp /> },
    ],
  },
  {
    element: <DashboardLayout />,
    loader: requireAuth,
    children: [
      { path: '/products', element: <ProductsPage /> },
      { path: '/products/add', element: <AddProductPage /> },
      { path: '/products/:id', element: <ProductDetailsPage /> },
      { path: '/products/:id/edit', element: <EditProductPage /> },
    ],
  },
]);
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from '../components/AuthHeader';
import AuthFooter from '../components/AuthFooter';
import DynamicForm from '../components/DynamicForm';
import { useAuth } from '../hooks/useAuth';
import type { FieldGroup, FormValues } from '../mytypes/form';
import { getErrorMessage } from '../Utils/getErrorMessage';


const loginFields: FieldGroup[] = [
  {
    label: 'Email',
    fields: [{ name: 'email', type: 'email', placeholder: 'Enter your email', required: true }],
  },
  {
    label: 'Password',
    fields: [
      { name: 'password', type: 'password', placeholder: 'Enter your password', required: true },
    ],
  },
];

export default function LogIn() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values: FormValues) => {
    setLoading(true);
    setError('');
    try {
      await login(values.email as string, values.password as string);
      navigate('/dashboard');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthHeader title="SIGN IN" subtitle="Enter your credentials to access your account" />
      <DynamicForm
        className="dynamic-form--login"
        groups={loginFields}
        submitText="Sign in"
        onSubmit={handleSubmit}
        loading={loading}
        error={error}
      />
      <AuthFooter text="Don't have an account?" linkText="Create one" to="/register" />
    </>
  );
}
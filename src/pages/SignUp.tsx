import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from '../components/AuthHeader';
import AuthFooter from '../components/AuthFooter';
import DynamicForm from '../components/DynamicForm';
import type { FieldGroup, FormValues } from '../mytypes/form';
import { getErrorMessage } from '../Utils/getErrorMessage';
import axios from 'axios';
import { BASE_URL } from '../constants/constants';
const signUpFields: FieldGroup[] = [
  {
    label: 'Name',
    fields: [
      { name: 'first_name', type: 'text', placeholder: 'First Name', required: true },
      { name: 'last_name', type: 'text', placeholder: 'Last Name', required: true },
    ],
  },
  {
    label: 'Email',
    fields: [{ name: 'email', type: 'email', placeholder: 'Enter your email', required: true }],
  },
  {
    label: 'Password',
    fields: [
      { name: 'password', type: 'password', placeholder: 'Enter password', required: true, minLength: 8 },
      {
        name: 'password_confirmation',
        type: 'password',
        placeholder: 'Re-enter your password',
        required: true,
        matchWith: 'password',
      },
    ],
  },
  {
    label: 'Profile Image',
    fields: [{ name: 'profile_image', type: 'file', required: true }],
  },
];

const buildUserName = (firstName: string, lastName: string) =>
  `${firstName}_${lastName}`.trim().toLowerCase().replace(/\s+/g, '_');

export default function SignUp() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (values: FormValues) => {
    setLoading(true);
    setError('');
    try {
      /*await registerRequest({
        ...values,
        user_name: buildUserName(values.first_name as string, values.last_name as string),
      });*/
      const formData = new FormData();
const payload = {
  ...values,
  user_name: buildUserName(values.first_name as string, values.last_name as string),
};
Object.entries(payload).forEach(([key, value]) => {
  if (value !== null) formData.append(key, value);
});

await axios.post(`${BASE_URL}/register`, formData, {
  headers: { Accept: 'application/json' },
});
      navigate('/login');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <AuthHeader title="SIGN UP" subtitle="Fill in the following fields to create an account." />
      <DynamicForm
        groups={signUpFields}
        submitText="Sign up"
        onSubmit={handleSubmit}
        loading={loading}
        error={error}
      />
      <AuthFooter text="Do you have an account?" linkText="Sign in" to="/login" />
    </>
  );
}
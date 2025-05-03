import React from 'react';
import LoginForm from '../../../components/LoginForm';
import GoogleButton from '../../../components/GoogleButton';

const LoginPage = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-4xl font-bold mb-8">Login</h1>
      <LoginForm />
      <GoogleButton />
    </div>
  );
};

export default LoginPage;

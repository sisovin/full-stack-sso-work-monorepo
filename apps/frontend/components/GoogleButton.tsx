import React from 'react';

const GoogleButton = () => {
  const handleGoogleLogin = () => {
    window.location.href = `${process.env.NEXT_PUBLIC_API_URL}/auth/google`;
  };

  return (
    <button
      onClick={handleGoogleLogin}
      className="bg-red-500 text-white px-4 py-2 rounded-md mt-4"
    >
      Login with Google
    </button>
  );
};

export default GoogleButton;

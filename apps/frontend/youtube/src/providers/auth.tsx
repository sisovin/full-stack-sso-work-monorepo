import React, { useEffect } from 'react';

const checkSSO = () => {
  const iframe = document.createElement('iframe');
  iframe.src = 'https://gmail.com/sso-check';
  iframe.style.display = 'none';
  document.body.appendChild(iframe);
};

const AuthProvider = ({ children }) => {
  useEffect(() => {
    checkSSO();
  }, []);

  return <>{children}</>;
};

export default AuthProvider;

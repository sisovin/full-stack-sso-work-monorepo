import React, { useEffect } from 'react';
import { useRouter } from 'next/router';
import checkSSOSession from '../hooks/useSSO';

const Layout = ({ children }) => {
  const router = useRouter();

  useEffect(() => {
    checkSSOSession().then(authenticated => {
      if (authenticated) {
        router.push('/dashboard');
      }
    });
  }, []);

  return <div>{children}</div>;
};

export default Layout;

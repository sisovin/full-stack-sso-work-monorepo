import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import checkSSOSession from '../hooks/useSSO';

const AuthContext = React.createContext(false);

const Layout = ({ children }) => {
  const router = useRouter();
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    checkSSOSession().then(authenticated => {
      setAuthenticated(authenticated);
      if (authenticated) {
        router.push('/dashboard');
      }
    });
  }, []);

  return (
    <AuthContext.Provider value={authenticated}>
      {authenticated ? children : <SSORedirect />}
    </AuthContext.Provider>
  );
};

export default Layout;

import React, { useEffect } from 'react';
import { getToken, isLoggedIn } from '../../lib/auth';

const Layout = ({ children }) => {
  useEffect(() => {
    if (isLoggedIn()) {
      window.opener?.postMessage(
        { type: 'SSO_TOKEN', token: getToken() },
        'https://youtube.com'
      );
    }
  }, []);

  return <div>{children}</div>;
};

export default Layout;

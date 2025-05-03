import { useEffect } from 'react';
import { useRouter } from 'next/router';
import api from '../../../lib/api';

const OAuth2Callback = () => {
  const router = useRouter();

  useEffect(() => {
    const handleOAuth2Callback = async () => {
      const token = new URLSearchParams(window.location.search).get('token');

      if (token) {
        try {
          // Store the token in localStorage
          localStorage.setItem('sso_token', token);

          // Redirect to the dashboard
          router.push('/dashboard');
        } catch (error) {
          console.error('OAuth2 callback error:', error);
          // Handle error (e.g., show a notification or redirect to an error page)
        }
      }
    };

    handleOAuth2Callback();
  }, [router.query]);

  return <div>Loading...</div>;
};

export default OAuth2Callback;

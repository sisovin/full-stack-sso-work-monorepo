import { useEffect } from 'react';
import { useRouter } from 'next/router';
import api from '../../../lib/api';

const OAuth2Callback = () => {
  const router = useRouter();

  useEffect(() => {
    const handleOAuth2Callback = async () => {
      const { code } = router.query;

      if (code) {
        try {
          const response = await api.post('/auth/google/redirect', { code });
          const { token } = response.data;

          // Store the token in localStorage or cookies
          localStorage.setItem('token', token);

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

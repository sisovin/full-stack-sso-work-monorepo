import axios from 'axios';
import { initSession } from './session';

const verifySSOToken = async (token: string) => {
  try {
    const { data } = await axios.get('/sso/verify', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (data.valid) {
      initSession(data.user);
    } else {
      console.error('Invalid SSO token');
    }
  } catch (error) {
    console.error('Error verifying SSO token:', error);
  }
};

export { verifySSOToken };

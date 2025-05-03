import axios from 'axios';

const SSO_SERVER = process.env.SSO_SERVER;

const checkSSOSession = async () => {
  try {
    const { data } = await axios.get(
      `${SSO_SERVER}/auth/verify-session`,
      { withCredentials: true }
    );
    return data.isAuthenticated;
  } catch (error) {
    return false;
  }
};

export default checkSSOSession;

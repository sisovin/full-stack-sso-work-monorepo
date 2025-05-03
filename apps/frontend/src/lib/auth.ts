import api from './api';

const storeToken = (token: string) => {
  secureLocalStorage.set('gmail_token', token);
};

const refreshToken = async () => {
  const { data } = await api.post('/auth/refresh');
  storeToken(data.token);
};

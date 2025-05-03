const getSSOToken = () => {
  return localStorage.getItem('sso_token');
};

const validateWithSSO = async (token: string) => {
  const response = await fetch(`${SSO_SERVER}/auth/validate-system`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({ system: 'youtube' })
  });
  return response.json();
};

export const syncSession = () => {
  window.addEventListener('storage', (event) => {
    if (event.key === 'sso_token') {
      window.location.reload();
    }
  });
};

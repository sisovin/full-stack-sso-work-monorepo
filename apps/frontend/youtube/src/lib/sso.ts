window.addEventListener('message', (event) => {
  if (event.origin === 'https://gmail.com') {
    verifySSOToken(event.data.token);
  }
});

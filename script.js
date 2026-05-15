const toggleButton = document.querySelector('.toggle-password');
const passwordField = document.querySelector('#password');

if (toggleButton && passwordField) {
  toggleButton.addEventListener('click', () => {
    const isPassword = passwordField.type === 'password';
    passwordField.type = isPassword ? 'text' : 'password';
    toggleButton.textContent = isPassword ? 'Hide' : 'Show';
    toggleButton.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
  });
}

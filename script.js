const form = document.querySelector('.coming-soon__form');
const emailInput = document.querySelector('#email');
const errorMessage = document.querySelector('.coming-soon__error-message');
const successMessage = document.querySelector('.coming-soon__success-message');
const button = document.querySelector('.coming-soon__button');
const errorIcon = document.querySelector('.coming-soon__error-icon');

let debounceTimer;

// E-Mail Validation (Regex)
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  return emailPattern.test(email);
}

// Live-Check (2s debounce)
emailInput.addEventListener('input', () => {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    const value = emailInput.value.trim();

    if (value === '') {
      errorMessage.style.display = 'none';
      errorIcon.style.display = 'none';
      button.classList.remove('error');
      return;
    }

    if (isValidEmail(value)) {
      errorMessage.style.display = 'none';
      errorIcon.style.display = 'none';
      button.classList.remove('error');
    } else {
      errorMessage.style.display = 'block';
      errorIcon.style.display = 'block';
      button.classList.add('error');
    }
  }, 2000);
});

// Submit Check
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const value = emailInput.value.trim();

  if (!isValidEmail(value)) {
    // invalid
    errorMessage.style.display = 'block';
    errorIcon.style.display = 'block';
    button.classList.add('error');
    successMessage.style.display = 'none';
  } else {
    // valid
    errorMessage.style.display = 'none';
    errorIcon.style.display = 'none';
    button.classList.remove('error');
    form.reset();

    // Show success message
    successMessage.style.display = 'block';
    successMessage.classList.add('visible');

    // Hide success message after 3 seconds
    setTimeout(() => {
      successMessage.classList.remove('visible');
      setTimeout(() => (successMessage.style.display = 'none'), 500);
    }, 3000);
  }
});
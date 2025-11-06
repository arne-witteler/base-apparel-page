document.querySelector('.coming-soon__form').addEventListener('submit', (event) => {
  event.preventDefault();
  const emailInput = document.querySelector('#email');
  const errorMessage = document.querySelector('.coming-soon__error-message');

  if (!emailInput.validity.valid) {
    errorMessage.style.display = 'block';
  } else {
    errorMessage.style.display = 'none';
  }
});
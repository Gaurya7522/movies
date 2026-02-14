document.querySelector('.contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const button = event.target.querySelector('button');
  const original = button.textContent;
  button.textContent = 'Request Sent ✓';
  button.disabled = true;

  setTimeout(() => {
    button.textContent = original;
    button.disabled = false;
    event.target.reset();
  }, 1800);
});

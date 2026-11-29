// Standalone preview: no guest data is transmitted or stored.
const form = document.querySelector('#rsvpForm');
if (form) {
 const button = form.querySelector('[type="submit"]');
 if (button) button.disabled = false;
 form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const message = document.querySelector('#formMessage');
  if (message) message.textContent = 'Это демонстрация анкеты. Ответ не отправлен.';
 });
}

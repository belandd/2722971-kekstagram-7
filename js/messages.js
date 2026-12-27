const showMessage = (type) => {
  const message = document.querySelector(`#${type}`).content.firstElementChild.cloneNode(true);
  const button = message.querySelector('button');
  const previousFocus = document.activeElement;

  function closeMessage() {
    document.removeEventListener('keydown', onMessageKeydown, true);
    message.remove();
    previousFocus.focus();
  }

  function onMessageKeydown(evt) {
    if (evt.key === 'Escape') {
      evt.stopPropagation();
      closeMessage();
    }
  }

  message.addEventListener('click', (evt) => {
    if (evt.target === message || evt.target === button) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onMessageKeydown, true);
  document.body.append(message);
  button.focus();
};

const showLoadError = () => {
  const alert = document.createElement('div');
  alert.className = 'data-error';
  alert.setAttribute('role', 'alert');
  alert.textContent = 'Не удалось загрузить фотографии. Обновите страницу, чтобы попробовать ещё раз.';
  document.body.prepend(alert);
};

export {showMessage, showLoadError};

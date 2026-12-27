import {showPreview, clearPreview} from './preview.js';
import {sendPhoto} from './api.js';
import {showMessage} from './messages.js';
import {resetEditor} from './editor.js';
import {createValidation} from './validation.js';

const form = document.querySelector('.img-upload__form');
const input = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const cancel = form.querySelector('.img-upload__cancel');
const submit = form.querySelector('.img-upload__submit');
const pristine = createValidation(form);

function closeForm() {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  form.reset();
  pristine.reset();
}

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape' && !submit.disabled && !evt.target.matches('.text__hashtags, .text__description')) {
    closeForm();
  }
}

const openForm = () => {
  if (!input.files.length) {
    return;
  }
  showPreview(input.files[0]);
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  cancel.focus();
};

input.addEventListener('change', openForm);
cancel.addEventListener('click', closeForm);
form.addEventListener('reset', resetEditor);
form.addEventListener('reset', clearPreview);

const setPending = (pending) => {
  submit.disabled = pending;
  cancel.disabled = pending;
  submit.textContent = pending ? 'Публикую…' : 'Опубликовать';
};

const onFormSubmit = async (evt) => {
  evt.preventDefault();
  if (submit.disabled || !pristine.validate()) {
    return;
  }
  setPending(true);
  try {
    await sendPhoto(new FormData(form));
    closeForm();
    showMessage('success');
  } catch (error) {
    showMessage('error');
  } finally {
    setPending(false);
  }
};

form.addEventListener('submit', onFormSubmit);

import {resetEditor} from './editor.js';
import {createValidation} from './validation.js';

const form = document.querySelector('.img-upload__form');
const input = form.querySelector('.img-upload__input');
const overlay = form.querySelector('.img-upload__overlay');
const cancel = form.querySelector('.img-upload__cancel');
const pristine = createValidation(form);

function closeForm() {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
  form.reset();
  pristine.reset();
}

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape' && !evt.target.matches('.text__hashtags, .text__description')) {
    closeForm();
  }
}

const openForm = () => {
  if (!input.files.length) {
    return;
  }
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  cancel.focus();
};

input.addEventListener('change', openForm);
cancel.addEventListener('click', closeForm);
form.addEventListener('reset', resetEditor);
form.addEventListener('submit', (evt) => {
  if (!pristine.validate()) {
    evt.preventDefault();
  }
});

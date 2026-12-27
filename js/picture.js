const dialog = document.querySelector('.big-picture');
const image = dialog.querySelector('.big-picture__img img');
const list = dialog.querySelector('.social__comments');
const template = list.querySelector('.social__comment');
const counter = dialog.querySelector('.social__comment-count');
const loader = dialog.querySelector('.comments-loader');
const closeButton = dialog.querySelector('.big-picture__cancel');

const renderComments = (comments) => {
  const fragment = document.createDocumentFragment();
  comments.forEach(({avatar, name, message}) => {
    const item = template.cloneNode(true);
    const icon = item.querySelector('.social__picture');
    icon.src = avatar;
    icon.alt = name;
    item.querySelector('.social__text').textContent = message;
    fragment.append(item);
  });
  list.replaceChildren(fragment);
};

function onDocumentKeydown(evt) {
  if (evt.key === 'Escape') {
    closePicture();
  }
}

function closePicture() {
  dialog.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeydown);
}

const openPicture = ({url, description, likes, comments}) => {
  image.src = url;
  image.alt = description;
  dialog.querySelector('.social__caption').textContent = description;
  dialog.querySelector('.likes-count').textContent = likes;
  dialog.querySelector('.comments-count').textContent = comments.length;
  renderComments(comments);
  counter.classList.add('hidden');
  loader.classList.add('hidden');
  dialog.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  closeButton.focus();
};

closeButton.addEventListener('click', closePicture);

export {openPicture};

const COMMENTS_PER_PAGE = 5;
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
  list.append(fragment);
};

let commentsForPhoto = [];

const showNextComments = () => {
  const start = list.childElementCount;
  renderComments(commentsForPhoto.slice(start, start + COMMENTS_PER_PAGE));
  counter.querySelector('.comments-shown').textContent = list.childElementCount;
  loader.classList.toggle('hidden', list.childElementCount >= commentsForPhoto.length);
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
  commentsForPhoto = comments;
  list.replaceChildren();
  showNextComments();
  list.scrollTop = 0;
  dialog.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeydown);
  closeButton.focus();
};

loader.addEventListener('click', showNextComments);
closeButton.addEventListener('click', closePicture);

export {openPicture};

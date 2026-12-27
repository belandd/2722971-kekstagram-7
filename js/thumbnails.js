import {openPicture} from './picture.js';

const container = document.querySelector('.pictures');
const template = document.querySelector('#picture').content.querySelector('.picture');

const renderThumbnails = (photos) => {
  const fragment = document.createDocumentFragment();
  photos.forEach((photo) => {
    const thumbnail = template.cloneNode(true);
    const image = thumbnail.querySelector('.picture__img');
    image.src = photo.url;
    image.alt = photo.description;
    thumbnail.querySelector('.picture__likes').textContent = photo.likes;
    thumbnail.querySelector('.picture__comments').textContent = photo.comments.length;
    thumbnail.addEventListener('click', (evt) => {
      evt.preventDefault();
      openPicture(photo);
    });
    fragment.append(thumbnail);
  });
  container.querySelectorAll('.picture').forEach((thumbnail) => thumbnail.remove());
  container.append(fragment);
};

export {renderThumbnails};

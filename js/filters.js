const RANDOM_COUNT = 10;
const RENDER_DELAY = 500;
const ACTIVE_CLASS = 'img-filters__button--active';

const filters = document.querySelector('.img-filters');
let activeButton = filters.querySelector(`.${ACTIVE_CLASS}`);

const getRandomPhotos = (photos) => {
  const pool = photos.slice();
  const count = Math.min(RANDOM_COUNT, pool.length);
  return Array.from({length: count}, () => {
    const index = Math.floor(Math.random() * pool.length);
    return pool.splice(index, 1)[0];
  });
};

const getFilteredPhotos = (photos, filter) => {
  switch (filter) {
    case 'filter-random':
      return getRandomPhotos(photos);
    case 'filter-discussed':
      return photos.slice().sort((a, b) => b.comments.length - a.comments.length);
    default:
      return photos;
  }
};

const initFilters = (photos, renderPhotos) => {
  let timer;
  filters.addEventListener('click', (evt) => {
    const button = evt.target.closest('.img-filters__button');
    if (!button || button === activeButton) {
      return;
    }
    activeButton.classList.remove(ACTIVE_CLASS);
    activeButton = button;
    activeButton.classList.add(ACTIVE_CLASS);
    clearTimeout(timer);
    timer = setTimeout(() => renderPhotos(getFilteredPhotos(photos, button.id)), RENDER_DELAY);
  });
  filters.classList.remove('img-filters--inactive');
};

export {initFilters};

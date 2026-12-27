import {initFilters} from './filters.js';
import './form.js';
import {getPhotos} from './api.js';
import {showLoadError} from './messages.js';
import {renderThumbnails} from './thumbnails.js';

getPhotos()
  .then((photos) => {
    renderThumbnails(photos);
    initFilters(photos, renderThumbnails);
  })
  .catch(showLoadError);

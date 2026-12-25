import { getData } from './api.js';
import { renderPictures } from './render-pictures.js';
import './form.js';
import './image-editor.js';
import { initFilters } from './filters.js';

const ERROR_SHOW_TIME = 5000;

getData()
  .then((photos) => {
    renderPictures(photos);
    initFilters(photos);

    document
      .querySelector('.img-filters')
      .classList.remove('img-filters--inactive');
  })
  .catch(() => {
    const errorMessage = document.createElement('div');
    errorMessage.classList.add('data-error');
    errorMessage.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

    document.body.append(errorMessage);

    setTimeout(() => {
      errorMessage.remove();
    }, ERROR_SHOW_TIME);
  });

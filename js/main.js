import { getData } from './api.js';
import { renderPictures } from './render-pictures.js';
import './form.js';
import './image-editor.js';

getData()
  .then((photos) => {
    renderPictures(photos);
  })
  .catch(() => {
    const errorMessage = document.createElement('div');
    errorMessage.classList.add('data-error');
    errorMessage.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу.';

    document.body.append(errorMessage);
  });

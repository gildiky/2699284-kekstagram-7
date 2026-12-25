import { openBigPicture } from './big-picture.js';

const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');
const picturesContainer = document.querySelector('.pictures');

const createPictureElement = (photo) => {
  const pictureElement = pictureTemplate.cloneNode(true);
  const imageElement = pictureElement.querySelector('.picture__img');

  imageElement.src = photo.url;
  imageElement.alt = photo.description;
  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return pictureElement;
};

const renderPictures = (photos) => {
  picturesContainer.querySelectorAll('.picture').forEach((picture) => picture.remove());

  const fragment = document.createDocumentFragment();

  for (const photo of photos) {
    fragment.append(createPictureElement(photo));
  }

  picturesContainer.append(fragment);
};

export { renderPictures };

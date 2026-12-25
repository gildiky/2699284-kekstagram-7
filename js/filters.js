import { renderPictures } from './render-pictures.js';
import { debounce } from './util.js';

const filters = document.querySelector('.img-filters');
const defaultFilterButton = filters.querySelector('#filter-default');
const randomFilterButton = filters.querySelector('#filter-random');
const discussedFilterButton = filters.querySelector('#filter-discussed');

const setActiveFilter = (activeButton) => {
  filters.querySelector('.img-filters__button--active')
    .classList.remove('img-filters__button--active');

  activeButton.classList.add('img-filters__button--active');
};

const getRandomPhotos = (photos) => {
  const shuffledPhotos = photos.slice();

  shuffledPhotos.sort(() => Math.random() - 0.5);

  return shuffledPhotos.slice(0, 10);
};

const getDiscussedPhotos = (photos) =>
  photos.slice().sort((photoA, photoB) =>
    photoB.comments.length - photoA.comments.length
  );

const getFilteredPhotos = (photos, filter) => {
  switch (filter) {
    case 'random':
      return getRandomPhotos(photos);
    case 'discussed':
      return getDiscussedPhotos(photos);
    default:
      return photos;
  }
};

const onFilterChange = (photos, filter, button) => {
  setActiveFilter(button);
  renderPictures(getFilteredPhotos(photos, filter));
};

const initFilters = (photos) => {
  const debouncedFilterChange = debounce(onFilterChange);

  defaultFilterButton.addEventListener('click', () => {
    debouncedFilterChange(photos, 'default', defaultFilterButton);
  });

  randomFilterButton.addEventListener('click', () => {
    debouncedFilterChange(photos, 'random', randomFilterButton);
  });

  discussedFilterButton.addEventListener('click', () => {
    debouncedFilterChange(photos, 'discussed', discussedFilterButton);
  });
};

export { initFilters };

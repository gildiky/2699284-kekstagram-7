import { renderPictures } from './render-pictures.js';
import { debounce } from './util.js';

const RERENDER_DELAY = 500;
const RANDOM_PHOTOS_COUNT = 10;

const filters = document.querySelector('.img-filters');
const filterButtons = filters.querySelectorAll('.img-filters__button');
const defaultFilterButton = filters.querySelector('#filter-default');
const randomFilterButton = filters.querySelector('#filter-random');
const discussedFilterButton = filters.querySelector('#filter-discussed');

const setActiveFilter = (activeButton) => {
  filterButtons.forEach((button) => {
    button.classList.remove('img-filters__button--active');
  });
  activeButton.classList.add('img-filters__button--active');
};

const getRandomPhotos = (photos) => {
  const copy = photos.slice();
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, RANDOM_PHOTOS_COUNT);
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


const initFilters = (photos) => {
  const debouncedRender = debounce((filter) => {
    renderPictures(getFilteredPhotos(photos, filter));
  }, RERENDER_DELAY);

  defaultFilterButton.addEventListener('click', () => {
    setActiveFilter(defaultFilterButton);
    debouncedRender('default');
  });

  randomFilterButton.addEventListener('click', () => {
    setActiveFilter(randomFilterButton);
    debouncedRender('random');
  });

  discussedFilterButton.addEventListener('click', () => {
    setActiveFilter(discussedFilterButton);
    debouncedRender('discussed');
  });
};

export { initFilters };

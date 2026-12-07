import { generatePhotos } from './data.js';
import { renderPictures } from './render-pictures.js';
import './form.js';

const photos = generatePhotos();
renderPictures(photos);

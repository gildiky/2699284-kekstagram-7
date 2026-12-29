import { isEscapeKey } from './util.js';

const COMMENTS_PER_PAGE = 5;

const bigPicture = document.querySelector('.big-picture');
const bigPictureImage = bigPicture.querySelector('.big-picture__img img');
const likesCount = bigPicture.querySelector('.likes-count');
const commentsCount = bigPicture.querySelector('.comments-count');
const commentsList = bigPicture.querySelector('.social__comments');
const socialCaption = bigPicture.querySelector('.social__caption');
const commentCountBlock = bigPicture.querySelector('.social__comment-count');
const shownCommentsCount = commentCountBlock.querySelector('.social__comment-shown-count');
const totalCommentsCount = commentCountBlock.querySelector('.social__comment-total-count');
const commentsLoader = bigPicture.querySelector('.comments-loader');
const closeButton = bigPicture.querySelector('.big-picture__cancel');

let currentComments = [];
let renderedCommentsCount = 0;

const createCommentElement = ({ avatar, name, message }) => {
  const commentItem = document.createElement('li');
  commentItem.classList.add('social__comment');

  const avatarImage = document.createElement('img');
  avatarImage.classList.add('social__picture');
  avatarImage.src = avatar;
  avatarImage.alt = name;
  avatarImage.width = 35;
  avatarImage.height = 35;

  const commentText = document.createElement('p');
  commentText.classList.add('social__text');
  commentText.textContent = message;

  commentItem.append(avatarImage, commentText);
  return commentItem;
};

const updateCommentsStatus = () => {
  if (shownCommentsCount && totalCommentsCount) {
    shownCommentsCount.textContent = renderedCommentsCount;
    totalCommentsCount.textContent = currentComments.length;
  } else {
    commentCountBlock.textContent = `${renderedCommentsCount} из ${currentComments.length} комментариев`;
  }

  if (renderedCommentsCount >= currentComments.length) {
    commentsLoader.classList.add('hidden');
  } else {
    commentsLoader.classList.remove('hidden');
  }
};

const renderNextComments = () => {
  const nextComments = currentComments.slice(
    renderedCommentsCount,
    renderedCommentsCount + COMMENTS_PER_PAGE
  );
  const fragment = document.createDocumentFragment();

  for (const comment of nextComments) {
    fragment.append(createCommentElement(comment));
  }

  commentsList.append(fragment);
  renderedCommentsCount += nextComments.length;

  updateCommentsStatus();
};

const onCommentsLoaderClick = () => {
  renderNextComments();
};

// Обработчик нажатия Escape
const onDocumentKeyDown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeBigPicture();
  }
};

const onCloseButtonClick = () => {
  closeBigPicture();
};

function closeBigPicture() {
  bigPicture.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeyDown);
}

const openBigPicture = ({ url, description, likes, comments }) => {
  bigPictureImage.src = url;
  bigPictureImage.alt = description;
  likesCount.textContent = likes;
  commentsCount.textContent = comments.length;
  socialCaption.textContent = description;

  commentCountBlock.classList.remove('hidden');
  commentsLoader.classList.remove('hidden');

  commentsList.innerHTML = '';
  currentComments = comments;
  renderedCommentsCount = 0;

  renderNextComments();

  bigPicture.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeyDown);
};

commentsLoader.addEventListener('click', onCommentsLoaderClick);
closeButton.addEventListener('click', onCloseButtonClick);

export { openBigPicture };

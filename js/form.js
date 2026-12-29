import { resetImageEditor } from './image-editor.js';
import { sendData } from './api.js';
import { isEscapeKey } from './util.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_REGEX = /^#[a-zа-яё0-9]{1,19}$/i;

const uploadForm = document.querySelector('.img-upload__form');
const fileInput = uploadForm.querySelector('.img-upload__input');
const previewImage = uploadForm.querySelector('.img-upload__preview img');
const effectPreviews = uploadForm.querySelectorAll('.effects__preview');
const defaultPreviewSrc = previewImage.src;
let previewUrl = null;
const overlay = uploadForm.querySelector('.img-upload__overlay');
const closeButton = uploadForm.querySelector('.img-upload__cancel');
const submitButton = uploadForm.querySelector('.img-upload__submit');
const blockSubmitButton = () => {
  submitButton.disabled = true;
};

const unblockSubmitButton = () => {
  submitButton.disabled = false;
};
const hashtagsInput = uploadForm.querySelector('.text__hashtags');
const commentInput = uploadForm.querySelector('.text__description');
const successTemplate = document.querySelector('#success');
const errorTemplate = document.querySelector('#error');

const pristine = new Pristine(uploadForm, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error-text',
});

const getHashtags = (value) => value.trim().split(/\s+/).filter(Boolean);

const validateHashtagsFormat = (value) => {
  const trimmed = value.trim();
  if (!trimmed) {
    return true;
  }
  return getHashtags(trimmed).every((tag) => HASHTAG_REGEX.test(tag));
};

const validateHashtagsCount = (value) => {
  const trimmed = value.trim();
  if (!trimmed) {
    return true;
  }
  return getHashtags(trimmed).length <= MAX_HASHTAGS;
};

const validateHashtagsUnique = (value) => {
  const trimmed = value.trim();
  if (!trimmed) {
    return true;
  }
  const normalizedTags = getHashtags(trimmed).map((tag) => tag.toLowerCase());
  return new Set(normalizedTags).size === normalizedTags.length;
};

const validateCommentLength = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  hashtagsInput,
  validateHashtagsFormat,
  'Хэш-тег должен начинаться с #, содержать только буквы и цифры и быть не длиннее 20 символов',
  3,
  true
);

pristine.addValidator(
  hashtagsInput,
  validateHashtagsCount,
  `Нельзя указать больше ${MAX_HASHTAGS} хэш-тегов`,
  2,
  true
);

pristine.addValidator(
  hashtagsInput,
  validateHashtagsUnique,
  'Хэш-теги не должны повторяться',
  1,
  true
);

pristine.addValidator(
  commentInput,
  validateCommentLength,
  `Длина комментария не может превышать ${MAX_COMMENT_LENGTH} символов`
);

const isInputFocused = () =>
  document.activeElement === hashtagsInput || document.activeElement === commentInput;

const onDocumentKeyDown = (evt) => {
  if (
    isEscapeKey(evt) &&
    !isInputFocused() &&
    !document.querySelector('.error')
  ) {
    evt.preventDefault();
    closeUploadForm();
  }
};

const onCloseButtonClick = () => {
  closeUploadForm();
};

function closeUploadForm() {
  overlay.classList.add('hidden');
  document.body.classList.remove('modal-open');
  document.removeEventListener('keydown', onDocumentKeyDown);

  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
    previewUrl = null;
  }

  previewImage.src = defaultPreviewSrc;
  effectPreviews.forEach((effectPreview) => {
    effectPreview.style.removeProperty('background-image');
  });

  fileInput.value = '';
  uploadForm.reset();
  pristine.reset();
  resetImageEditor();
}

const openUploadForm = () => {
  resetImageEditor();
  overlay.classList.remove('hidden');
  document.body.classList.add('modal-open');
  document.addEventListener('keydown', onDocumentKeyDown);
};

const onFileInputChange = () => {
  if (fileInput.files.length > 0) {
    previewUrl = URL.createObjectURL(fileInput.files[0]);
    previewImage.src = previewUrl;
    effectPreviews.forEach((effectPreview) => {
      effectPreview.style.backgroundImage = `url("${previewUrl}")`;
    });
    openUploadForm();
  }
};

const showMessage = (messageTemplate) => {
  const messageElement = messageTemplate.content.cloneNode(true);
  const message = messageElement.querySelector('section');
  const messageButton = message.querySelector('button');

  const onMessageEscKeydown = (evt) => {
    if (isEscapeKey(evt)) {
      evt.preventDefault();
      removeMessage();
    }
  };

  const onOutsideClick = (evt) => {
    if (evt.target === message) {
      removeMessage();
    }
  };

  function removeMessage() {
    message.remove();
    document.removeEventListener('keydown', onMessageEscKeydown);
    message.removeEventListener('click', onOutsideClick);
  }

  messageButton.addEventListener('click', removeMessage);
  message.addEventListener('click', onOutsideClick);
  document.addEventListener('keydown', onMessageEscKeydown);

  document.body.append(messageElement);
};

const sendFormData = () => {
  blockSubmitButton();

  sendData(new FormData(uploadForm))
    .then(() => {
      closeUploadForm();
      showMessage(successTemplate);
    })
    .catch(() => {
      showMessage(errorTemplate);
    })
    .finally(() => {
      unblockSubmitButton();
    });
};


const onFormSubmit = (evt) => {
  evt.preventDefault();

  if (pristine.validate()) {
    sendFormData();
  }
};

fileInput.addEventListener('change', onFileInputChange);
closeButton.addEventListener('click', onCloseButtonClick);
uploadForm.addEventListener('submit', onFormSubmit);

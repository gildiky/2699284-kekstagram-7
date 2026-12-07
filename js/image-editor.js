const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;

const EFFECTS = {
  none: {
    style: 'none',
    unit: '',
    range: { min: 0, max: 1 },
    start: 1,
    step: 0.1,
  },
  chrome: {
    style: 'grayscale',
    unit: '',
    range: { min: 0, max: 1 },
    start: 1,
    step: 0.1,
  },
  sepia: {
    style: 'sepia',
    unit: '',
    range: { min: 0, max: 1 },
    start: 1,
    step: 0.1,
  },
  marvin: {
    style: 'invert',
    unit: '%',
    range: { min: 0, max: 100 },
    start: 100,
    step: 1,
  },
  phobos: {
    style: 'blur',
    unit: 'px',
    range: { min: 0, max: 3 },
    start: 3,
    step: 0.1,
  },
  heat: {
    style: 'brightness',
    unit: '',
    range: { min: 1, max: 3 },
    start: 3,
    step: 0.1,
  },
};

const uploadForm = document.querySelector('.img-upload__form');
const smallerButton = uploadForm.querySelector('.scale__control--smaller');
const biggerButton = uploadForm.querySelector('.scale__control--bigger');
const scaleInput = uploadForm.querySelector('.scale__control--value');
const previewImage = uploadForm.querySelector('.img-upload__preview img');

const effectLevelBox = uploadForm.querySelector('.img-upload__effect-level');
const effectLevelInput = uploadForm.querySelector('.effect-level__value');
const sliderElement = uploadForm.querySelector('.effect-level__slider');
const effectsList = uploadForm.querySelector('.effects__list');
const noneEffectInput = uploadForm.querySelector('#effect-none');

let currentScale = DEFAULT_SCALE;
let currentEffect = 'none';

const setScale = (scale) => {
  currentScale = scale;
  scaleInput.value = `${currentScale}%`;
  previewImage.style.transform = `scale(${currentScale / 100})`;
};

const applyEffect = (rawValue) => {
  const effect = EFFECTS[currentEffect];

  if (currentEffect === 'none' || !effect) {
    previewImage.style.removeProperty('filter');
    effectLevelInput.value = '';
    effectLevelBox.classList.add('hidden');
    return;
  }

  const numericValue = Number(rawValue);
  const formattedValue = String(numericValue);

  effectLevelBox.classList.remove('hidden');
  effectLevelInput.value = formattedValue;
  previewImage.style.filter = `${effect.style}(${formattedValue}${effect.unit})`;
};

noUiSlider.create(sliderElement, {
  range: EFFECTS.chrome.range,
  start: EFFECTS.chrome.start,
  step: EFFECTS.chrome.step,
  connect: 'lower',
});

sliderElement.noUiSlider.on('update', () => {
  applyEffect(sliderElement.noUiSlider.get());
});

const changeEffect = (effectName) => {
  currentEffect = effectName;
  const effect = EFFECTS[currentEffect] || EFFECTS.none;

  if (currentEffect === 'none') {
    applyEffect(null);
    return;
  }

  sliderElement.noUiSlider.updateOptions({
    range: effect.range,
    start: effect.start,
    step: effect.step,
  });
  sliderElement.noUiSlider.set(effect.start);
  applyEffect(effect.start);
};

const onSmallerClick = () => {
  setScale(Math.max(MIN_SCALE, currentScale - SCALE_STEP));
};

const onBiggerClick = () => {
  setScale(Math.min(MAX_SCALE, currentScale + SCALE_STEP));
};

const onEffectsChange = (evt) => {
  const radio = evt.target.closest('.effects__radio');
  if (!radio) {
    return;
  }
  changeEffect(radio.value);
};

const resetImageEditor = () => {
  setScale(DEFAULT_SCALE);
  if (noneEffectInput) {
    noneEffectInput.checked = true;
  }
  changeEffect('none');
};

smallerButton.addEventListener('click', onSmallerClick);
biggerButton.addEventListener('click', onBiggerClick);
effectsList.addEventListener('change', onEffectsChange);

resetImageEditor();

export { resetImageEditor };

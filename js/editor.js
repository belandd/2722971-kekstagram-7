const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const EFFECTS = {
  chrome: {filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: ''},
  sepia: {filter: 'sepia', min: 0, max: 1, step: 0.1, unit: ''},
  marvin: {filter: 'invert', min: 0, max: 100, step: 1, unit: '%'},
  phobos: {filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px'},
  heat: {filter: 'brightness', min: 1, max: 3, step: 0.1, unit: ''}
};

const preview = document.querySelector('.img-upload__preview img');
const scale = document.querySelector('.scale__control--value');
const level = document.querySelector('.effect-level__value');
const container = document.querySelector('.img-upload__effect-level');
const slider = container.querySelector('.effect-level__slider');

const setScale = (value) => {
  const percent = Math.max(MIN_SCALE, Math.min(value, MAX_SCALE));
  scale.value = `${percent}%`;
  preview.style.transform = `scale(${percent / MAX_SCALE})`;
};

const setEffect = (effect) => {
  if (slider.noUiSlider) {
    slider.noUiSlider.destroy();
  }
  container.classList.toggle('hidden', !effect);
  if (!effect) {
    preview.style.filter = '';
    level.value = '';
    return;
  }

  const {min, max, step, filter, unit} = effect;
  noUiSlider.create(slider, {
    range: {min, max},
    start: max,
    step,
    connect: 'lower'
  });
  slider.noUiSlider.on('update', ([value]) => {
    level.value = Number(value);
    preview.style.filter = `${filter}(${level.value}${unit})`;
  });
};

const resetEditor = () => {
  setScale(MAX_SCALE);
  setEffect(null);
};

document.querySelector('.scale__control--smaller').addEventListener('click', () => {
  setScale(parseInt(scale.value, 10) - SCALE_STEP);
});
document.querySelector('.scale__control--bigger').addEventListener('click', () => {
  setScale(parseInt(scale.value, 10) + SCALE_STEP);
});
document.querySelector('.effects').addEventListener('change', (evt) => {
  setEffect(EFFECTS[evt.target.value]);
});

export {resetEditor};

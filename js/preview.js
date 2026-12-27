const image = document.querySelector('.img-upload__preview img');
const defaultSource = image.src;
const samples = document.querySelectorAll('.effects__preview');
let previewUrl;

const showPreview = (file) => {
  previewUrl = URL.createObjectURL(file);
  image.src = previewUrl;
  samples.forEach((sample) => {
    sample.style.backgroundImage = `url("${previewUrl}")`;
  });
};

const clearPreview = () => {
  image.src = defaultSource;
  samples.forEach((sample) => {
    sample.style.backgroundImage = '';
  });
  URL.revokeObjectURL(previewUrl);
};

export {showPreview, clearPreview};

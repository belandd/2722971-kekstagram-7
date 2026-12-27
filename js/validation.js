const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[\p{L}\p{N}]{1,19}$/u;

const getTags = (value) => value.trim().toLowerCase().split(/\s+/).filter(Boolean);

const validateTags = (value) => getTags(value).every((tag) => HASHTAG_PATTERN.test(tag));
const checkTagCount = (value) => getTags(value).length <= MAX_HASHTAGS;
const checkUniqueTags = (value) => {
  const tags = getTags(value);
  return new Set(tags).size === tags.length;
};

const createValidation = (form) => {
  const pristine = new Pristine(form, {
    classTo: 'img-upload__field-wrapper',
    errorTextParent: 'img-upload__field-wrapper',
    errorTextClass: 'img-upload__error',
    errorTextTag: 'div'
  });
  const hashtags = form.querySelector('.text__hashtags');
  const comment = form.querySelector('.text__description');
  pristine.addValidator(hashtags, validateTags, 'После # укажите от 1 до 19 букв или цифр');
  pristine.addValidator(hashtags, checkTagCount, `Допустимо не более ${MAX_HASHTAGS} хэш-тегов`);
  pristine.addValidator(hashtags, checkUniqueTags, 'Хэш-теги не должны повторяться');
  pristine.addValidator(comment, (value) => value.length <= MAX_COMMENT_LENGTH,
    `Комментарий не должен превышать ${MAX_COMMENT_LENGTH} символов`);
  return pristine;
};

export {createValidation};

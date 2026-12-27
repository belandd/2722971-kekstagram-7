const PHOTO_COUNT = 25;
const AVATAR_COUNT = 6;
const MAX_COMMENTS = 30;
const MIN_LIKES = 15;
const MAX_LIKES = 200;
const NAMES = ['Анна', 'Олег', 'Артём', 'Мария', 'Лев', 'Нина'];
const DESCRIPTIONS = ['Выходные с друзьями', 'Мой любимый кадр', 'Лето в объективе', 'Вспоминаю отпуск'];
const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const getRandomInteger = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const getRandomItem = (items) => items[getRandomInteger(0, items.length - 1)];

const createComment = (id) => ({
  id,
  avatar: `img/avatar-${getRandomInteger(1, AVATAR_COUNT)}.svg`,
  message: Array.from({length: getRandomInteger(1, 2)}, () => getRandomItem(MESSAGES)).join(' '),
  name: getRandomItem(NAMES)
});

const createPhotos = () => {
  let commentId = 0;
  return Array.from({length: PHOTO_COUNT}, (_, index) => ({
    id: index + 1,
    url: `photos/${index + 1}.jpg`,
    description: getRandomItem(DESCRIPTIONS),
    likes: getRandomInteger(MIN_LIKES, MAX_LIKES),
    comments: Array.from({length: getRandomInteger(0, MAX_COMMENTS)}, () => createComment(++commentId))
  }));
};

createPhotos();

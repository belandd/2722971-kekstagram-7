const checkLength = (text, maxLength) => text.length <= maxLength;

const isPalindrome = (text) => {
  const phrase = text.toLowerCase().replace(/\s/g, '');
  for (let i = 0; i < phrase.length / 2; i++) {
    if (phrase[i] !== phrase[phrase.length - 1 - i]) {
      return false;
    }
  }
  return true;
};

const extractNumber = (value) => parseInt(String(value).replace(/\D/g, ''), 10);

checkLength('проверяемая строка', 18);
isPalindrome('Лёша на полке клопа нашёл ');
extractNumber('агент 007');

const MINUTES_PER_HOUR = 60;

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

const getMinutes = (time) => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * MINUTES_PER_HOUR + minutes;
};

const isMeetingWithinDay = (dayStart, dayEnd, meetingStart, duration) => {
  const start = getMinutes(meetingStart);
  return start >= getMinutes(dayStart) && start + duration <= getMinutes(dayEnd);
};

isMeetingWithinDay('08:00', '17:30', '14:00', 90);

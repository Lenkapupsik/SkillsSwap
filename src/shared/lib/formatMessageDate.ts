export function formatMessageDate(date: Date): string {
  const today = new Date();
  const targetDate = new Date(date);

  const todayStart = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const targetDateStart = new Date(
    targetDate.getFullYear(),
    targetDate.getMonth(),
    targetDate.getDate()
  );

  const differenceInMs = todayStart.getTime() - targetDateStart.getTime();
  const oneDayInMs = 24 * 60 * 60 * 1000;

  if (differenceInMs === 0) {
    return 'сегодня';
  }

  if (differenceInMs === oneDayInMs) {
    return 'вчера';
  }

  return targetDate.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long'
  });
}

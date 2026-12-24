const TURN = Math.PI * 2;

// How far each hand has turned from 12, in radians. Each hand moves on with the smaller ones.
export const anglesAt = (date, smooth = true) => {
  const seconds = date.getSeconds() + (smooth ? date.getMilliseconds() / 1000 : 0);
  const minutes = date.getMinutes() + seconds / 60;
  const hours = (date.getHours() % 12) + minutes / 60;
  return { hour: (hours / 12) * TURN, minute: (minutes / 60) * TURN, second: (seconds / 60) * TURN };
};

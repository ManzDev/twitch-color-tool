const KEYFRAMES_LIST = {
  fadeIn: [{ opacity: "0" }, { opacity: "1" }],
  zoomIn: [{ scale: "0" }, { scale: "1" }],
  slideFromLeft: [{ translate: "0 -200px" }, { translate: "0 0" }],
  spinIn: [{ scale: "0", rotate: "0" }, { scale: "1", rotate: "360deg" }],
};

const options = {
  duration: 500,
  easing: "ease",
  fill: "forwards"
};

const getRandomNumberFromArray = (array) => Math.floor(Math.random() * array.length);

export const getRandomAnimation = () => {
  const keyList = Object.keys(KEYFRAMES_LIST);
  const n = getRandomNumberFromArray(keyList);
  const keyframes = KEYFRAMES_LIST[keyList[n]];

  return {
    keyframes,
    options
  };
};

export const getAnimation = (name) => {
  const isValidName = name in KEYFRAMES_LIST;

  if (!isValidName) { return null; }

  const keyframes = KEYFRAMES_LIST[name];

  return {
    keyframes,
    options
  };
};

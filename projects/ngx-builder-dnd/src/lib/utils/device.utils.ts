/** Indicates whether the current device supports touch input. */
export const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

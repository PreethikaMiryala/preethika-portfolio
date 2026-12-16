/** Geometry of the room, in scene units (the SVG is 1600 x 900). */
export const UPPER_FLOOR = 505;
export const LOWER_FLOOR = 815;
export const UPPER_LEFT_X = 466;
export const UPPER_RIGHT_X = 904;
export const LOWER_LEFT_X = 466;
export const LOWER_RIGHT_X = 806;

export type Decor = { w: number; h: number; c: string; lean?: number };

export const upperLeftBefore: Decor[] = [
  { w: 24, h: 232, c: "#2b2723" },
  { w: 17, h: 214, c: "#3b2f2a" },
];
export const upperLeftAfter: Decor[] = [
  { w: 20, h: 206, c: "#44504a" },
  { w: 22, h: 226, c: "#5a3a2c" },
  { w: 26, h: 236, c: "#4b4f6b", lean: 11 },
];
export const lowerLeft: Decor[] = [
  { w: 30, h: 255, c: "#5b3a28" }, { w: 22, h: 215, c: "#2c3550" }, { w: 20, h: 222, c: "#3b3a58" },
  { w: 24, h: 208, c: "#2f4a3d" }, { w: 28, h: 240, c: "#6b4129" }, { w: 22, h: 224, c: "#2c3550" },
  { w: 34, h: 262, c: "#5b3a28" }, { w: 20, h: 190, c: "#7a5a3a" }, { w: 26, h: 205, c: "#3f3a33" },
  { w: 38, h: 244, c: "#5a4630", lean: 8 },
];
export const lowerRight: Decor[] = [
  { w: 40, h: 292, c: "#2f4a3d" }, { w: 14, h: 224, c: "#3b3a58" }, { w: 16, h: 238, c: "#2c3550" },
  { w: 34, h: 270, c: "#6b4129" }, { w: 18, h: 190, c: "#3f3a33" }, { w: 24, h: 232, c: "#44504a" },
  { w: 20, h: 214, c: "#5a3a2c" }, { w: 22, h: 226, c: "#3f3a33" }, { w: 26, h: 250, c: "#6b4129" },
  { w: 30, h: 232, c: "#5b3a28", lean: 12 },
];

/** The portion of the room that is shown, depending on the screen shape. */
export function viewBoxFor(aspect: number) {
  return aspect >= 1.3 ? { x: 0, y: 0, w: 1600, h: 900 } : { x: 400, y: 0, w: 800, h: 900 };
}

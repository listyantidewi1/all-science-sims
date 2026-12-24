// Made by the render scripts: places in the ray-traced pictures, as shares of width and height.
import room0 from './room-window.webp';
import mask0 from './mask-window.webp';
import room1 from './room-plant.webp';
import mask1 from './mask-plant.webp';
import room2 from './room-point.webp';
import mask2 from './mask-point.webp';
import room3 from './room-card.webp';
import mask3 from './mask-card.webp';
import room4 from './room-sheet.webp';
import mask4 from './mask-sheet.webp';
export const ROOM = {
  pictures: { window: room0, plant: room1, point: room2, card: room3, sheet: room4 },
  masks: { window: mask0, plant: mask1, point: mask2, card: mask3, sheet: mask4 },
  mirror: [[0.3432, 0.6854], [0.7414, 0.8111], [0.7635, 0.1695], [0.3318, 0.1681]],
  window: [0.0757, 0.0733],
  plant: [0.8482, 0.544],
  arrows: {side: [[0.4144, 0.6036], [0.2854, 0.5707], [0.6344, 0.4765], [0.5286, 0.4595]], up: [[0.4144, 0.6036], [0.4111, 0.3214], [0.6344, 0.4765], [0.6381, 0.2744]], front: [[0.4144, 0.6036], [0.5034, 0.5522], [0.6344, 0.4765], [0.578, 0.5091]]},
};

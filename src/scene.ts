import { TreeNode } from './treenode';

export const POWER_LEVEL_ON: readonly [number, number, number, number] = [1, 31 / 255, 31 / 255, 1];
export const POWER_LEVEL_OFF: readonly [number, number, number, number] = [155 / 255, 53 / 255, 53 / 255, 1];

// Aquí están todos los objetos de la escena
export const root = new TreeNode('root', 'concept', { scale: [0.6, 0.6, 0.6], rotation: [0, 0, 0], translation: [0, 0, 0] });

root.addChild('floor', 'object', {
  color: [0.90, 0.90, 0.90, 1],
  dimensions: [24, 0.2, 48], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, -0.2, 0], position: [0, 0, 0], texture: "snow"
}, "CUBE_TEXTURE");

export const tank = root.addChild('tank', 'concept', { scale: [1, 1, 1], rotation: [0, 0, 0], translation: [-5, 0.355, 2] });
export const tank_body = tank.addChild('tank_body', 'concept', { scale: [1, 1, 1], rotation: [0, 0, 0], translation: [0, 0, 0] });

tank_body.addChild('tank_body_cube', 'object', {
  color: [0.1, 0.1, 0.1, 1],
  dimensions: [1, 0.7, 1], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, 0, 0], position: [0, 0, 0], texture: "cammo"
}, "CUBE_TEXTURE");

export const tank_body_arrow_0 = tank_body.addChild('tank_body_arrow_0', 'object', {
  color: POWER_LEVEL_ON,
  dimensions: [0.5, 0.5, 0.5], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, -0.20, 0.55], position: [0, 0, 0]
}, "ARROW");

export const tank_body_arrow_1 = tank_body.addChild('tank_body_arrow_1', 'object', {
  color: POWER_LEVEL_OFF,
  dimensions: [0.5, 0.5, 0.5], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, -0.02, 0.55], position: [0, 0, 0]
}, "ARROW");

export const tank_body_arrow_2 = tank_body.addChild('tank_body_arrow_2', 'object', {
  color: POWER_LEVEL_OFF,
  dimensions: [0.5, 0.5, 0.5], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, 0.16, 0.55], position: [0, 0, 0]
}, "ARROW");

tank_body.addChild('zacarias_russian_left_track', 'object', {
  color: [0.3, 0.3, 0.3, 1],
  dimensions: [0.2, 0.6, 0.6], rotation: [Math.PI / 2, 0, Math.PI], scale: [1, 1, 1], translation: [-0.65, -0.15, 0], position: [0, 0, 0]
}, "ZACARIAS_RUSSIAN_TANK_TRACK");

tank_body.addChild('zacarias_russian_right_track', 'object', {
  color: [0.3, 0.3, 0.3, 1],
  dimensions: [0.2, 0.6, 0.6], rotation: [Math.PI / 2, 0, Math.PI], scale: [1, 1, 1], translation: [0.65, -0.15, 0], position: [0, 0, 0]
}, "ZACARIAS_RUSSIAN_TANK_TRACK");

const wheel_back_right = tank_body.addChild('wheel_back_right', 'object', {
  color: [50 / 255, 50 / 255, 50 / 255, 1],
  dimensions: [0.21, 0.21, 0.21], rotation: [0, 0, Math.PI / 2], scale: [2, 2, 2], translation: [0.8, -0.1, 0.5], position: [0, 0, 0]
}, "CYLINDER");

wheel_back_right.addChild('wheel_cube', 'object', {
  color: [1, 1, 1, 1],
  dimensions: [0.1, 0.01, 0.025], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0.04, -0.05, 0], position: [0, 0, 0]
}, "CUBE");

const wheel_front_right = tank_body.addChild('wheel_front_right', 'object', {
  color: [50 / 255, 50 / 255, 50 / 255, 1],
  dimensions: [0.18, 0.18, 0.18], rotation: [0, 0, Math.PI / 2], scale: [2, 2, 2], translation: [0.8, -0.18, -0.5], position: [0, 0, 0]
}, "CYLINDER");

wheel_front_right.addChild('wheel_cube', 'object', {
  color: [1, 1, 1, 1],
  dimensions: [0.075, 0.01, 0.025], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0.04, -0.05, 0], position: [0, 0, 0]
}, "CUBE");

const wheel_back_left = tank_body.addChild('wheel_back_left', 'object', {
  color: [50 / 255, 50 / 255, 50 / 255, 1],
  dimensions: [0.21, 0.21, 0.21], rotation: [0, 0, Math.PI / 2], scale: [2, 2, 2], translation: [-0.8, -0.1, 0.5], position: [0, 0, 0]
}, "CYLINDER");

wheel_back_left.addChild('wheel_cube', 'object', {
  color: [1, 1, 1, 1],
  dimensions: [0.1, 0.01, 0.025], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0.04, 0.05, 0], position: [0, 0, 0]
}, "CUBE");

const wheel_front_left = tank_body.addChild('wheel_front_left', 'object', {
  color: [50 / 255, 50 / 255, 50 / 255, 1],
  dimensions: [0.18, 0.18, 0.18], rotation: [0, 0, Math.PI / 2], scale: [2, 2, 2], translation: [-0.8, -0.18, -0.5], position: [0, 0, 0]
}, "CYLINDER");

wheel_front_left.addChild('wheel_cube', 'object', {
  color: [1, 1, 1, 1],
  dimensions: [0.075, 0.01, 0.025], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0.04, 0.05, 0], position: [0, 0, 0]
}, "CUBE");

export const wheels = [wheel_back_right, wheel_front_right, wheel_back_left, wheel_front_left];

export const tank_turret = tank.addChild('tank_turret', 'concept', { scale: [1, 1, 1], rotation: [-Math.PI / 4, 0, 0], translation: [0, 0.40, 0], position: [0, 0, 0] }, "", false);

export const cannon_turret = tank_turret.addChild('cannon_turret', 'object', {
  color: [59 / 255, 66 / 255, 33 / 255, 1],
  dimensions: [0.35, 0.35, 0.35], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, 0, 0], position: [0, 0, 0]
}, "SPHERE", false);

export const cannon = cannon_turret.addChild('cannon', 'object', {
  color: [59 / 255, 66 / 255, 33 / 255, 1],
  dimensions: [0.10, 1, 0.10], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, cannon_turret.data.dimensions[1] * 2, 0], position: [0, 0, 0]
}, "CYLINDER");

export const cannon_ball = cannon.addChild('cannon_ball', 'object', {
  color: [0.15, 0.15, 0.15, 1],
  dimensions: [0.15, 0.15, 0.15], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, cannon.data.dimensions[1] / 2, 0], position: [0, 0, 0]
}, "SPHERE", false);

// --------- ALIENS ------------
export const alien1 = root.addChild('alien1', 'concept', { scale: [0.7, 0.7, 0.7], rotation: [0, 0, 0], translation: [0, 3, -4] }, "", false);
export const head_alien1 = alien1.addChild('head_alien1', 'object', { color: [0, 0.8, 0, 1], dimensions: [0.8, 0.8, 0.8], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, 0, 0], position: [0, 0, 0] }, "SPHERE");
alien1.addChild('left_eye_alien1', 'object', { color: [0, 0, 0, 1], dimensions: [0.2, 0.35, 0.1], rotation: [0, 0, Math.PI / 4], scale: [1, 1, 1], translation: [-0.35, 0.35, 0.8], position: [0, 0, 0] }, "SPHERE");
alien1.addChild('right_eye_alien1', 'object', { color: [0, 0, 0, 1], dimensions: [0.2, 0.35, 0.1], rotation: [0, 0, -Math.PI / 4], scale: [1, 1, 1], translation: [0.35, 0.35, 0.8], position: [0, 0, 0] }, "SPHERE");
alien1.addChild('mouth_alien1', 'object', { color: [0, 0, 0, 1], dimensions: [0.2, 0.1, 0.2], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, -0.2, 0.8], position: [0, 0, 0] }, "SPHERE");

export const alien2 = root.addChild('alien2', 'concept', { scale: [0.7, 0.7, 0.7], rotation: [0, 0, 0], translation: [3, 4, -8] }, "", false);
export const head_alien2 = alien2.addChild('head_alien2', 'object', { color: [0, 0.8, 0, 1], dimensions: [0.8, 0.8, 0.8], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, 0, 0], position: [0, 0, 0] }, "SPHERE");
alien2.addChild('left_eye_alien2', 'object', { color: [0, 0, 0, 1], dimensions: [0.2, 0.35, 0.1], rotation: [0, 0, Math.PI / 4], scale: [1, 1, 1], translation: [-0.35, 0.35, 0.8], position: [0, 0, 0] }, "SPHERE");
alien2.addChild('right_eye_alien2', 'object', { color: [0, 0, 0, 1], dimensions: [0.2, 0.35, 0.1], rotation: [0, 0, -Math.PI / 4], scale: [1, 1, 1], translation: [0.35, 0.35, 0.8], position: [0, 0, 0] }, "SPHERE");
alien2.addChild('mouth_alien2', 'object', { color: [0, 0, 0, 1], dimensions: [0.2, 0.1, 0.2], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, -0.2, 0.8], position: [0, 0, 0] }, "SPHERE");

export const alien3 = root.addChild('alien3', 'concept', { scale: [0.7, 0.7, 0.7], rotation: [0, 0, 0], translation: [-2, 2.5, -3] }, "", false);
export const head_alien3 = alien3.addChild('head_alien3', 'object', { color: [0, 0.8, 0, 1], dimensions: [0.8, 0.8, 0.8], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, 0, 0], position: [0, 0, 0] }, "SPHERE");
alien3.addChild('left_eye_alien3', 'object', { color: [0, 0, 0, 1], dimensions: [0.2, 0.35, 0.1], rotation: [0, 0, Math.PI / 4], scale: [1, 1, 1], translation: [-0.35, 0.35, 0.8], position: [0, 0, 0] }, "SPHERE");
alien3.addChild('right_eye_alien3', 'object', { color: [0, 0, 0, 1], dimensions: [0.2, 0.35, 0.1], rotation: [0, 0, -Math.PI / 4], scale: [1, 1, 1], translation: [0.35, 0.35, 0.8], position: [0, 0, 0] }, "SPHERE");
alien3.addChild('mouth_alien3', 'object', { color: [0, 0, 0, 1], dimensions: [0.2, 0.1, 0.2], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, -0.2, 0.8], position: [0, 0, 0] }, "SPHERE");

// --------- RUSSIAN FLAG ----
const flag = root.addChild('flag', 'concept', { scale: [1, 1, 1], rotation: [0, 0, 0], translation: [-10, 2.5, -12] }, "", false);
flag.addChild('pole', 'object', { color: [70 / 255, 70 / 255, 70 / 255, 1], dimensions: [0.15, 5, 0.15], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [0, 0, 0], position: [0, 0, 0] }, "CYLINDER");
flag.addChild('white_stripe', 'object', { color: [1, 1, 1, 1], dimensions: [2, 0.5, 0.15], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [1.15, 2.25, 0], position: [0, 0, 0] }, "CUBE");
flag.addChild('blue_stripe', 'object', { color: [0, 54 / 255, 167 / 255, 1], dimensions: [2, 0.5, 0.15], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [1.15, 1.75, 0], position: [0, 0, 0] }, "CUBE");
flag.addChild('red_stripe', 'object', { color: [214 / 255, 39 / 255, 24 / 255, 1], dimensions: [2, 0.5, 0.15], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [1.15, 1.25, 0], position: [0, 0, 0] }, "CUBE");

// --------- OBSTACLE BOXES ----
const box = root.addChild('box', 'object', { color: [0.1, 0.1, 0.1, 1], dimensions: [1, 1, 1], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [5, 0.40, 0], position: [0, 0, 0], texture: "wood" }, "CUBE_TEXTURE");
const box1 = root.addChild('box1', 'object', { color: [0.1, 0.1, 0.1, 1], dimensions: [1, 1, 1], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [-4, 0.40, -15], position: [0, 0, 0], texture: "wood" }, "CUBE_TEXTURE");
const box2 = root.addChild('box2', 'object', { color: [0.1, 0.1, 0.1, 1], dimensions: [1, 1, 1], rotation: [0, 0, 0], scale: [1, 1, 1], translation: [4, 0.40, 8], position: [0, 0, 0], texture: "wood" }, "CUBE_TEXTURE");

export const OBSTACLE_BOXES = [box, box1, box2];
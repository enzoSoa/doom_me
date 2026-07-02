import {
  chainLogs,
  enumFromValuesArray,
} from './utils/index.js';

export const CANVAS_ID = 'screen';
export const RENDER = {
  SHOW_2D: true,
  SHOW_3D: true,
  WALL_RED_3D: 0,
  WALL_GREEN_3D: 255,
  WALL_BLUE_3D: 255,
  HEIGHT_OFFSET: 0.3,
};

export const SECOND_IN_MS = 1000;
export const TICKS_BY_SECONDS = 60;
export const MS_FOR_NEW_TICK =  SECOND_IN_MS / TICKS_BY_SECONDS;

export const LOG_PRIORITY = enumFromValuesArray(['log', 'warn', 'muted']);
const LOG_TOPIC = enumFromValuesArray([
  'Collision',
  'Engine',
  'Game',
  'Input',
  'Rendering',
  'Tick',
]);
export const ENGINE_LOG_TOPIC = Object.fromEntries([
  LOG_TOPIC.COLLISION,
  LOG_TOPIC.GAME,
  LOG_TOPIC.INPUT,
  LOG_TOPIC.RENDERING,
  LOG_TOPIC.TICK,
].map((key) => [
  key.toUpperCase(),
  chainLogs(LOG_TOPIC.ENGINE, key),
]));

export const LOGS_PRIORITIES = {
  [ENGINE_LOG_TOPIC.GAME]: LOG_PRIORITY.LOG,
  [ENGINE_LOG_TOPIC.INPUT]: LOG_PRIORITY.MUTED,
  [ENGINE_LOG_TOPIC.RENDERING]: LOG_PRIORITY.MUTED,
  [ENGINE_LOG_TOPIC.TICK]: LOG_PRIORITY.WARN,
}; 

export const CAMERA_SENSIBILITY = 0.03;
export const DIRECTION = enumFromValuesArray([
  'up',
  'down',
  'left',
  'right',
]);
export const MOVEMENT_SPEED = 0.7;
export const CAMERA = {
  INITIAL_X: 100,
  INITIAL_Y: 20,
  INITIAL_ANGLE: 180,
  COLOR: 'red',
  LENGTH: 5,
  WIDTH: 20,
  RAY_COUNT: 100,
  FOV: 60,
  RENDER_DISTANCE: 100,
  SHOW_CURSOR: true,
  SHOW_RAY_CAST: true,
};

export const ANGLE_CHECK_STEP = 1;

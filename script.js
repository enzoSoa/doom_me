import {
  CANVAS_ID,
  ENGINE_LOG_TOPIC,
  LOGS_PRIORITIES,
} from './constants.js';
import {
  CollisionEngine,
  GameEngine,
  InputEngine,
  LogEngine,
  RenderingEngine,
  TickEngine,
} from './engines/index.js';

console.group('Engines init :');

const logEngine = new LogEngine({
  priorities: LOGS_PRIORITIES,
});

const collisionEngine = new CollisionEngine({
  journal: logEngine.getJournal(ENGINE_LOG_TOPIC.COLLISION),
});
const inputEngine = new InputEngine({
  journal: logEngine.getJournal(ENGINE_LOG_TOPIC.INPUT),
  canvasId: CANVAS_ID,
});
const tickEngine = new TickEngine({
  journal: logEngine.getJournal(ENGINE_LOG_TOPIC.TICK),
});
const renderingEngine = new RenderingEngine({
  journal: logEngine.getJournal(ENGINE_LOG_TOPIC.RENDERING),
  canvasId: CANVAS_ID,
});

const gameEngine = new GameEngine({
  collisionEngine,
  inputEngine,
  journal: logEngine.getJournal(ENGINE_LOG_TOPIC.GAME),
  renderingEngine,
  tickEngine,
});

console.groupEnd();

gameEngine.run();


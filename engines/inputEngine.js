import { Engine } from './engine.js';

export class InputEngine extends Engine {
  constructor(params) {
    super(params);

    this.canvas = document.getElementById(params.canvasId);

    if (!this.canvas) {
      const errorMessage = `cannot find canvas with id ${canvasId}`;

      this.journal.error(errorMessage)
      throw new Error(errorMessage);
    }

    // mouse event listeners
    this.xMouseMovement = 0;

    document.addEventListener('click', this.#handleCanvasClick.bind(this));
    document.addEventListener('mousemove', this.#handleMouseMove.bind(this));

    // keyboard event listeners
    this.inputs = {};

    window.addEventListener('keydown', this.#handleKeyDown.bind(this));
    window.addEventListener('keyup', this.#handleKeyUp.bind(this));
  }

  resetMouseMovements() {
    this.journal.log('resetting mouse movement');
    this.xMouseMovement = 0;
  }

  #handleCanvasClick() {
    if (document.pointerLockElement) return;

    this.journal.log('canvas request pointer lock');
    this.canvas.requestPointerLock();
  }

  #handleMouseMove(event) {
    if (!document.pointerLockElement) return;

    this.journal.log(`mouse move ${event.movementX}`);
    this.xMouseMovement += event.movementX;
  }

  #handleKeyDown({ key, repeat }) {
    if (!document.pointerLockElement || repeat) return;

    this.journal.log(`key down ${key}`);
    this.inputs[key] = true;
  }

  #handleKeyUp({ key }) {
    if (!document.pointerLockElement) return;

    this.journal.log(`key up ${key}`);
    this.inputs[key] = false;
  }
}


import { Engine } from './engine.js';
import { MS_FOR_NEW_TICK } from '../constants.js';

export class TickEngine extends Engine {
  constructor(params) {
    super(params);

    this.logEngine = params.logEngine;
    this.shouldLoop = params.shouldLoop ?? true;
  }

  #getTime() {
    return new Date().getTime();
  }

  get #tickPromise() {
    const elapsedTime = this.#getTime() - this.tickStartTime;
    const timeToNextTick = MS_FOR_NEW_TICK - elapsedTime;
    this.journal.log(`tick executed in ${elapsedTime}ms`)

    return new Promise((resolve) => {
      if (timeToNextTick <= 0) {
        this.journal.warn(`tick is late by ${timeToNextTick}ms`);
        resolve();
      } else setTimeout(resolve, timeToNextTick);
    });
  }

  async runTickLoops(tick) {
    while(this.shouldLoop) {
      this.tickStartTime = this.#getTime();

      tick();

      await this.#tickPromise;
    }
  }
}


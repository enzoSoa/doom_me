import { DIRECTION } from '../constants.js';
import { Engine } from './engine.js';
import { Camera, Wall } from '../classes/index.js';

export class GameEngine extends Engine {
  constructor(params) {
    super(params);

    this.collisionEngine = params.collisionEngine;
    this.camera = new Camera({ collisionEngine: this.collisionEngine }),
    this.inputEngine = params.inputEngine;
    this.renderingEngine = params.renderingEngine;
    this.tickEngine = params.tickEngine;
  }

  handleMouseMovements() {
    this.camera.rotate(this.inputEngine.xMouseMovement);
    this.inputEngine.resetMouseMovements();
  }

  handleInputs() {
    const {inputs} = this.inputEngine

    if (inputs.w) this.camera.move(DIRECTION.UP);
    if (inputs.s) this.camera.move(DIRECTION.DOWN);
    if (inputs.a) this.camera.move(DIRECTION.LEFT);
    if (inputs.d) this.camera.move(DIRECTION.RIGHT);
  }

  async run() {
    this.journal.log('game starting')
    try {
      const scene = [
        new Wall(0, 0, 5, 120),
        new Wall(40, 40, 5, 50),
        new Wall(20, 0, 5, 30),
        new Wall(0, 0, 120, 5),
        new Wall(0, 120, 40, 5),
        new Wall(0, 0, 120, 5),
        this.camera,
      ];

      await this.tickEngine.runTickLoops(() => {
        this.collisionEngine.setCollisionProps(scene);

        this.handleMouseMovements();
        this.handleInputs();

        this.renderingEngine.render(scene, this.camera.rayCast);
      });

      this.journal.log('game stopped with no errors')
    } catch (error) {
      this.journal.error(error);
    }
  }
}


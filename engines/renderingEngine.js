import { Engine } from './engine.js';

export class RenderingEngine extends Engine {
  constructor(params) {
    super(params);

    this.canvas = document.getElementById(params.canvasId);

    if (!this.canvas) {
      const errorMessage = `cannot find canvas with id ${canvasId}`;

      this.journal.error(errorMessage)
      throw new Error(errorMessage);
    }

    this.renderingContext = this.canvas.getContext("2d");
  }

  #render2d(scene) {
    this.journal.log(`rendering 2d scene with ${scene.length} props`);
    scene.forEach(
      prop => prop.draw(this.renderingContext)
    );
  }

  render(scene) {
    this.journal.log('clearing canvas');
    this.renderingContext.reset();

    this.#render2d(scene);

    this.journal.log('scene rendered');
  }
}


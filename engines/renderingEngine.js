import { RENDER, CAMERA } from '../constants.js';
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

    this.xResolution = this.canvas.width;
    this.yResolution = this.canvas.height;
    this.renderingContext = this.canvas.getContext("2d");
  }

  #render2d(scene) {
    this.journal.log(`rendering 2d scene with ${scene.length} props`);
    scene.forEach(
      prop => prop.draw(this.renderingContext)
    );
  }

  #render3d(rayCast) {
    this.journal.log(`rendering 3d scene with ${rayCast.length} rays`);
    const rayWidth =  this.xResolution/rayCast.length;

    rayCast.forEach((ray, index) => {
      if(!ray) return;

      const heightFactor = ray.distance / CAMERA.RENDER_DISTANCE;
      const rayHeight = this.yResolution * (1 - heightFactor);

      const x = rayWidth * index;
      const y = this.yResolution/2 - rayHeight/2;

      this.renderingContext.fillStyle = RENDER.WALL_COLOR_3D; 
      this.renderingContext.fillRect(
        x,
        y,
        rayWidth,
        rayHeight,
      );
    });
  }

  render(scene, rayCast) {
    this.journal.log('clearing canvas');
    this.renderingContext.reset();

    if (RENDER.SHOW_3D) this.#render3d(rayCast);
    if (RENDER.SHOW_2D) this.#render2d(scene);

    this.journal.log('scene rendered');
  }
}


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
    const rayWidth =  Math.floor(this.xResolution/rayCast.length);

    rayCast.forEach((ray, index) => {
      if(!ray) return;

      const correctedDistance = ray.distance * Math.cos(ray.angle * (Math.PI / 180));
      const distanceFactor = 1 - correctedDistance / CAMERA.RENDER_DISTANCE;
      const rayHeight = this.yResolution * (RENDER.HEIGHT_OFFSET + distanceFactor);

      const x = rayWidth * index;
      const y = this.yResolution/2 - rayHeight/2;

      const r = RENDER.WALL_RED_3D * distanceFactor;
      const g = RENDER.WALL_GREEN_3D * distanceFactor;
      const b = RENDER.WALL_BLUE_3D * distanceFactor;

      this.renderingContext.fillStyle = `rgb(${r}, ${g}, ${b})`; 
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


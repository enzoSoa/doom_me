import {
  CAMERA_SENSIBILITY,
  DIRECTION,
  MOVEMENT_SPEED,
  CAMERA,
} from '../constants.js';
import { Prop } from './prop.js';
import { angleToVector } from '../utils/index.js';

export class Camera extends Prop {
  constructor(params) {
    super(
      CAMERA.INITIAL_X,
      CAMERA.INITIAL_Y,
      CAMERA.COLOR,
    );

    this.angle = CAMERA.INITIAL_ANGLE;
    this.collisionEngine = params.collisionEngine;
  }

  #getVectorFromDegree(degree, length) {
    const { x, y } = angleToVector(degree, length);
    return [
      this.x + x,
      this.y + y,
    ];
  }

  draw(renderingContext) {
    if(CAMERA.SHOW_CURSOR) this.#drawCursor(renderingContext);
    if(CAMERA.SHOW_RAY_CAST) this.#drawRayCast(renderingContext);
  }

  #drawCursor(renderingContext) {
    super.draw(renderingContext);

    renderingContext.beginPath();
    renderingContext.moveTo(this.x, this.y);
    renderingContext.lineTo(
      ...this.#getVectorFromDegree(
        this.angle + 180 + CAMERA.WIDTH,
        CAMERA.LENGTH,
      ),
    );
    renderingContext.lineTo(
      ...this.#getVectorFromDegree(
        this.angle + 180 - CAMERA.WIDTH,
        CAMERA.LENGTH,
      ),
    );
    renderingContext.fill();
  }

  #drawRayCast(renderingContext) {
    this.rayCast.forEach(ray => {
      if(!ray) return;

      const redLevel = (1 - ray.distance / CAMERA.RENDER_DISTANCE) * 255;
      renderingContext.strokeStyle = `rgb(${redLevel}, 0, 255)`;
      renderingContext.beginPath();
      renderingContext.moveTo(this.x, this.y);
      renderingContext.lineTo(ray.vector.x, ray.vector.y);
      renderingContext.stroke();
    });
  }

  rotate(angle) {
    this.angle = (this.angle + angle * CAMERA_SENSIBILITY) % 360;
  }

  move(direction) {
    let vector;

    switch(direction) {
      case DIRECTION.UP:
        vector = this.#getVectorFromDegree(
          this.angle,
          MOVEMENT_SPEED,
        );
        break;
      case DIRECTION.DOWN:
        vector = this.#getVectorFromDegree(
          this.angle + 180,
          MOVEMENT_SPEED,
        );
        break;
      case DIRECTION.LEFT:
        vector = this.#getVectorFromDegree(
          this.angle + 270,
          MOVEMENT_SPEED,
        );
        break;
      case DIRECTION.RIGHT:
        vector = this.#getVectorFromDegree(
          this.angle + 90,
          MOVEMENT_SPEED,
        );
        break;
    };

    const [x, y] = vector;

    if (this.collisionEngine.isVectorBumping(
      {x, y},
      [this],
    )) return;
    
    this.x = x;
    this.y = y;
  }

  get rayCast() {
    return Array.from({ length: CAMERA.RAY_COUNT }, (_, index) => {
      const angleFactor = CAMERA.RAY_COUNT === 1 ?
        0 :
        -1 + (2 * index) / (CAMERA.RAY_COUNT - 1);

      const rayAngle = CAMERA.FOV / 2 * angleFactor;
      const angleBump = this.collisionEngine.angleBumpingWallVector(
          { x: this.x, y: this.y },
          this.angle + rayAngle,
          CAMERA.RENDER_DISTANCE
      );

      return angleBump ? {
        angle: rayAngle,
        ...angleBump,
      }: null;
    });
  }
}


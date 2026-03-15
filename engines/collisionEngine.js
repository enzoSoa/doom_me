import { Engine } from './engine.js';
import { angleToVector } from '../utils/index.js';
import { ANGLE_CHECK_STEP } from '../constants.js';
import { Wall } from '../classes/index.js';

export class CollisionEngine extends Engine{
  constructor(params) {
    super(params);

    this.collisionProps = [];
  }

  setCollisionProps(collisionProps) {
    this.collisionProps = collisionProps;
  }

  #isVectorBumpingProps(vector, props) {
    return props.some((prop) => {
      const {hitbox} = prop;
      const extremeX = hitbox.x + hitbox.width;
      const extremeY = hitbox.y + hitbox.height;

      return hitbox.x <= vector.x &&
        extremeX >= vector.x &&
        hitbox.y <= vector.y &&
        extremeY >= vector.y;
    });
  }

  isVectorBumping(vector, propsToIgnore = []) {
    const filteredCollisionProps = this.collisionProps.filter(
      prop => !propsToIgnore.includes(prop)
    );

    return this.#isVectorBumpingProps(vector, filteredCollisionProps);
  }

  angleBumpingWallVector(position, angle, maxDistance) {
    const walls = this.collisionProps.filter(
      prop => prop instanceof Wall
    );
    
    for(
      let distance = ANGLE_CHECK_STEP;
      distance < maxDistance;
      distance += ANGLE_CHECK_STEP
    ) {
      const vector = angleToVector(angle, distance);
      const adjustedVector = {
        x: position.x + vector.x,
        y: position.y + vector.y,
      };

      if (this.#isVectorBumpingProps(
        adjustedVector,
        walls,
      )) {
        return {
          distance,
          vector: adjustedVector,
        };
      }
    }
    return null;
  }
}


import { Prop } from './prop.js';

export class Wall extends Prop {
  constructor(x, y, width, height, color = "grey") {
    const hitbox = {
      x,
      y,
      width,
      height,
    };
    super(x, y, color, hitbox);

    this.width = width;
    this.height = height;
  }

  draw(renderingContext) {
    super.draw(renderingContext);

    renderingContext.fillRect(
      this.x,
      this.y,
      this.width,
      this.height,
    );
  }
}


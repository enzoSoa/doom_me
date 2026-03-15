export class Prop {
  constructor(x, y, color, hitbox) {
    this.x = x;
    this.y = y;
    this.color = color;
    this.hitbox = hitbox;
  }

  draw(renderingContext) {
    renderingContext.fillStyle = this.color;
  }
}


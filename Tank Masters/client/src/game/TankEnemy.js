export default class TankEnemy {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.speed = 1.5;
  }

  update() {
    this.y += this.speed;
  }

  draw(ctx) {
    ctx.fillStyle = "red";
    ctx.fillRect(this.x, this.y, 40, 40);
  }
}

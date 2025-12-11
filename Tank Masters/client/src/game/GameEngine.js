export default class GameEngine {
  constructor(canvas, player) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.player = player;
    this.enemies = [];
    this.keys = {};
  }

  update() {
    this.player.update(this.keys);
    this.enemies.forEach(e => e.update());
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.player.draw(this.ctx);
    this.enemies.forEach(e => e.draw(this.ctx));
  }

  loop() {
    this.update();
    this.draw();
    requestAnimationFrame(() => this.loop());
  }
}

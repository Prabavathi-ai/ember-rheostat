export class Rheostat {
  constructor(x, y, label = "A") {
    this.x = x;
    this.y = y;
    this.label = label;
    this.w = 120;
    this.h = 90;
    this.resistance = 5; // ohms (1 to 10)
    this.selected = false;
  }

  contains(px, py) {
    return (
      px >= this.x &&
      px <= this.x + this.w &&
      py >= this.y &&
      py <= this.y + this.h
    );
  }

  adjust(delta) {
    this.resistance = Math.min(10, Math.max(1, this.resistance + delta));
  }

  // conveyor speed: lower resistance = faster
  get speed() {
    return 300 / this.resistance; // pixels per second
  }

  draw(ctx) {
    // body (hearth stone box)
    ctx.fillStyle = this.selected ? "#5a3520" : "#3d2416";
    ctx.strokeStyle = this.selected ? "#ffd24a" : "#ff7a1a";
    ctx.lineWidth = this.selected ? 4 : 2;
    ctx.fillRect(this.x, this.y, this.w, this.h);
    ctx.strokeRect(this.x, this.y, this.w, this.h);

    // coil (zig-zag wire)
    ctx.strokeStyle = "#ffb347";
    ctx.lineWidth = 3;
    ctx.beginPath();
    const coils = 8;
    const startX = this.x + 12;
    const endX = this.x + this.w - 12;
    const midY = this.y + 35;
    for (let i = 0; i <= coils; i++) {
      const cx = startX + ((endX - startX) / coils) * i;
      const cy = midY + (i % 2 === 0 ? -10 : 10);
      if (i === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    }
    ctx.stroke();

    // label
    ctx.fillStyle = "#ffd9a8";
    ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Node " + this.label, this.x + 8, this.y + 18);

    // resistance text
    ctx.fillText(this.resistance.toFixed(1) + " Ω", this.x + 8, this.y + this.h - 10);
  }
}
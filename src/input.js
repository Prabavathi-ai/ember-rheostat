export const Input = {
  keys: {},        // currently held keys
  pressed: {},     // keys pressed this frame
  mouse: { x: 0, y: 0, down: false, clicked: false, wheel: 0 },

  init(canvas) {
    window.addEventListener("keydown", (e) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space", "Tab"].includes(e.code)) {
        e.preventDefault(); // page scroll / focus move aagama irukka
      }
      if (!this.keys[e.code]) this.pressed[e.code] = true;
      this.keys[e.code] = true;
    });

    window.addEventListener("keyup", (e) => {
      this.keys[e.code] = false;
    });

    canvas.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      this.mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
      this.mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
    });

    canvas.addEventListener("mousedown", () => {
      this.mouse.down = true;
      this.mouse.clicked = true;
    });

    canvas.addEventListener("mouseup", () => {
      this.mouse.down = false;
    });

    canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        this.mouse.wheel += Math.sign(e.deltaY);
      },
      { passive: false }
    );
  },

  isDown(code) {
    return !!this.keys[code];
  },

  wasPressed(code) {
    return !!this.pressed[code];
  },

  // each frame-oda end-la call pannanum
  endFrame() {
    this.pressed = {};
    this.mouse.clicked = false;
    this.mouse.wheel = 0;
  },
};
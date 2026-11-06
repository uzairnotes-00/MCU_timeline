class Starfield {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.stars = [];
    this.time = 0;
    this.pointerX = 0;
    this.pointerY = 0;
    this.targetPointerX = 0;
    this.targetPointerY = 0;
    this.reducedMotion = false;
  }

  setReducedMotion(value) {
    this.reducedMotion = value;
  }

  resize(width, height, dpr) {
    const changed = width !== this.width || height !== this.height;
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.dpr = Math.max(1, dpr);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);

    if (changed || this.stars.length === 0) {
      this.buildStars();
    }
  }

  setPointer(normalizedX, normalizedY) {
    this.targetPointerX = AppUtils.clamp(normalizedX, -1, 1);
    this.targetPointerY = AppUtils.clamp(normalizedY, -1, 1);
  }

  buildStars() {
    const count = Math.round(AppUtils.clamp(
      (this.width * this.height) / 1050,
      420,
      2300
    ));
    const tints = [
      "255, 255, 255",
      "247, 244, 238",
      "232, 228, 221",
      "211, 207, 200"
    ];

    this.stars = [];
    for (let index = 0; index < count; index += 1) {
      const bright = Math.random() > 0.94;
      this.stars.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        size: bright ? 1.1 + Math.random() * 1.15 : 0.3 + Math.random() * 0.7,
        alpha: bright ? 0.42 + Math.random() * 0.4 : 0.08 + Math.random() * 0.34,
        depth: 0.15 + Math.random() * 0.85,
        drift: (Math.random() - 0.5) * 2.4,
        twinkle: 0.35 + Math.random() * 1.7,
        phase: Math.random() * Math.PI * 2,
        tint: tints[Math.floor(Math.random() * tints.length)]
      });
    }
  }

  update(deltaTime) {
    if (!this.reducedMotion) {
      this.time += deltaTime;
    }

    const smoothing = 1 - Math.exp(-4.5 * Math.max(0.001, deltaTime));
    this.pointerX += (this.targetPointerX - this.pointerX) * smoothing;
    this.pointerY += (this.targetPointerY - this.pointerY) * smoothing;
  }

  draw() {
    const context = this.context;
    context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    context.clearRect(0, 0, this.width, this.height);

    for (const star of this.stars) {
      const drift = this.reducedMotion ? 0 : this.time * star.drift;
      const offsetX = this.reducedMotion ? 0 : this.pointerX * star.depth * 16;
      const offsetY = this.reducedMotion ? 0 : this.pointerY * star.depth * 11;
      let x = star.x + offsetX + drift;
      let y = star.y + offsetY;
      x = ((x % this.width) + this.width) % this.width;
      y = ((y % this.height) + this.height) % this.height;

      const twinkle = this.reducedMotion
        ? 1
        : 0.58 + 0.42 * Math.sin(this.time * star.twinkle + star.phase);
      const alpha = star.alpha * twinkle;

      if (star.size > 1.1) {
        context.beginPath();
        context.fillStyle = `rgba(${star.tint}, ${alpha * 0.18})`;
        context.arc(x, y, star.size * 4.2, 0, Math.PI * 2);
        context.fill();
        context.beginPath();
        context.fillStyle = `rgba(${star.tint}, ${alpha * 0.5})`;
        context.arc(x, y, star.size * 1.7, 0, Math.PI * 2);
        context.fill();
      }

      context.fillStyle = `rgba(${star.tint}, ${alpha})`;
      context.fillRect(x, y, star.size, star.size);
    }
  }
}

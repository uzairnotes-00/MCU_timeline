class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.zoom = 1;
    this.width = 1;
    this.height = 1;
    this.minZoom = 0.032;
    this.maxZoom = 2.6;
    this.target = null;
  }

  setViewport(width, height) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
  }

  worldToScreen(worldX, worldY) {
    return {
      x: (worldX - this.x) * this.zoom + this.width / 2,
      y: (worldY - this.y) * this.zoom + this.height / 2
    };
  }

  screenToWorld(screenX, screenY) {
    return {
      x: (screenX - this.width / 2) / this.zoom + this.x,
      y: (screenY - this.height / 2) / this.zoom + this.y
    };
  }

  cancelFocus() {
    this.target = null;
  }

  panByScreen(deltaX, deltaY) {
    this.cancelFocus();
    this.x -= deltaX / this.zoom;
    this.y -= deltaY / this.zoom;
  }

  zoomAt(screenX, screenY, factor) {
    const nextZoom = AppUtils.clamp(this.zoom * factor, this.minZoom, this.maxZoom);
    if (Math.abs(nextZoom - this.zoom) < 0.00001) {
      return;
    }

    const world = this.screenToWorld(screenX, screenY);
    this.cancelFocus();
    this.zoom = nextZoom;
    this.x = world.x - (screenX - this.width / 2) / nextZoom;
    this.y = world.y - (screenY - this.height / 2) / nextZoom;
  }

  setZoomAt(screenX, screenY, zoom) {
    const safeZoom = AppUtils.clamp(zoom, this.minZoom, this.maxZoom);
    if (safeZoom <= 0) {
      return;
    }
    this.zoomAt(screenX, screenY, safeZoom / this.zoom);
  }

  focusOn(worldX, worldY, zoom = this.zoom, immediate = false) {
    const safeZoom = AppUtils.clamp(zoom, this.minZoom, this.maxZoom);

    if (immediate) {
      this.x = worldX;
      this.y = worldY;
      this.zoom = safeZoom;
      this.target = null;
      return;
    }

    this.target = {
      x: worldX,
      y: worldY,
      zoom: safeZoom
    };
  }

  fit(bounds, padding = 170, maxZoom = 1, immediate = false, offsetX = 0) {
    const width = Math.max(1, bounds.maxX - bounds.minX);
    const height = Math.max(1, bounds.maxY - bounds.minY);
    const panelGutter = Math.abs(offsetX) * 2;
    const availableWidth = Math.max(220, this.width - padding * 2 - panelGutter);
    const availableHeight = Math.max(220, this.height - padding * 2);
    const computedZoom = Math.min(availableWidth / width, availableHeight / height, maxZoom);
    const zoom = AppUtils.clamp(computedZoom, this.minZoom, this.maxZoom);
    const centerX = bounds.minX + width / 2 + offsetX / zoom;
    const centerY = bounds.minY + height / 2;
    this.focusOn(centerX, centerY, zoom, immediate);
  }

  update(deltaTime) {
    if (!this.target) {
      return;
    }

    const easing = 1 - Math.exp(-9.5 * Math.max(0.001, deltaTime));
    this.x += (this.target.x - this.x) * easing;
    this.y += (this.target.y - this.y) * easing;
    this.zoom += (this.target.zoom - this.zoom) * easing;

    const positionSettled = Math.abs(this.target.x - this.x) < 0.12
      && Math.abs(this.target.y - this.y) < 0.12;
    const zoomSettled = Math.abs(this.target.zoom - this.zoom) < 0.0004;

    if (positionSettled && zoomSettled) {
      this.x = this.target.x;
      this.y = this.target.y;
      this.zoom = this.target.zoom;
      this.target = null;
    }
  }
}

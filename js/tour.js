class TimelineTour {
  constructor(app) {
    this.app = app;
    this.appRoot = document.getElementById("app");
    this.root = document.getElementById("tour");
    this.spotlight = document.getElementById("tour-spotlight");
    this.svg = document.getElementById("tour-arrows");
    this.arrow = document.getElementById("tour-arrow");
    this.arrowShadow = document.getElementById("tour-arrow-shadow");
    this.card = document.getElementById("tour-card");
    this.stepLabel = document.getElementById("tour-step");
    this.eyebrow = document.getElementById("tour-eyebrow");
    this.title = document.getElementById("tour-title");
    this.body = document.getElementById("tour-body");
    this.back = document.getElementById("tour-back");
    this.next = document.getElementById("tour-next");
    this.skip = document.getElementById("tour-skip");

    this.active = false;
    this.index = 0;
    this.steps = [];
    this.saved = null;
    this.frame = 0;
    this.timers = [];

    this.back.addEventListener("click", () => this.go(-1));
    this.next.addEventListener("click", () => this.go(1));
    this.skip.addEventListener("click", () => this.finish(false));
    document.addEventListener("keydown", (event) => this.onKeyDown(event), true);
    window.addEventListener("resize", () => this.scheduleReposition());
    window.addEventListener("scroll", () => this.scheduleReposition(), true);
  }

  start() {
    if (this.active) {
      return;
    }

    this.app.dismissIntro({ immediate: true });
    this.active = true;
    this.index = 0;
    this.saved = {
      camera: {
        x: this.app.camera.x,
        y: this.app.camera.y,
        zoom: this.app.camera.zoom
      }
    };
    this.steps = this.buildSteps();
    this.appRoot.inert = true;
    document.body.classList.add("is-touring");
    this.root.classList.remove("hidden");
    this.root.setAttribute("aria-hidden", "false");
    this.render();
  }

  buildSteps() {
    const app = this.app;

    const firstNodeRect = () => {
      const first = app.model.first(true) || app.model.first(false);
      if (!first) {
        return null;
      }
      const point = app.camera.worldToScreen(first.x, first.y);
      return {
        left: point.x - 120,
        top: point.y - 78,
        width: 240,
        height: 156
      };
    };

    return [
      {
        eyebrow: "01 / The map",
        title: "The timeline map",
        body: "Every film, series, special and One-Shot sits in canonical watch order. Drag to pan, scroll to zoom, and use the arrow keys to travel between titles.",
        target: firstNodeRect,
        placement: "right",
        setup: () => {
          app.closePanel();
          app.closeToolbar();
          app.closeChecklist();
        }
      },
      {
        eyebrow: "02 / Controls",
        title: "Your command deck",
        body: "Reset returns to the first title. Next unwatched jumps ahead. Film overview flattens the map into a film-only grid when you need the big picture.",
        target: () => app.el.dock.getBoundingClientRect(),
        placement: "top",
        setup: () => {
          app.closePanel();
          app.closeToolbar();
          app.closeChecklist();
        }
      },
      {
        eyebrow: "03 / Explore",
        title: "Search and filter",
        body: "Explore opens search and filters for format, saga, universe, priority, hidden titles and watch status. Filters combine, and the visible count updates live.",
        target: () => app.el.toolbar.getBoundingClientRect(),
        placement: "left",
        setup: () => {
          app.closePanel();
          app.closeChecklist();
          app.toggleToolbar(true);
        }
      },
      {
        eyebrow: "04 / Checklist",
        title: "Track what you have watched",
        body: "The checklist mirrors the timeline. Mark a title watched here or on the map, and your progress bar and remaining runtime update instantly.",
        target: () => app.el.checklistPanel.getBoundingClientRect(),
        placement: "right",
        setup: () => {
          app.closePanel();
          app.closeToolbar();
          app.openChecklist();
        }
      },
      {
        eyebrow: "05 / Details",
        title: "Open any title",
        body: "Click a title for its poster, runtime, section, why it matters, and previous or next navigation. Mark it watched without leaving the panel.",
        target: () => app.el.infoPanel.getBoundingClientRect(),
        placement: "left",
        setup: () => {
          app.closeToolbar();
          app.closeChecklist();
          const first = app.model.first(true) || app.model.first(false);
          if (first) {
            app.selectById(first.id, { updateHash: false, immediate: true });
          }
        }
      }
    ];
  }

  render() {
    if (!this.active) {
      return;
    }

    const step = this.steps[this.index];
    if (!step) {
      this.finish(true);
      return;
    }

    if (typeof step.setup === "function") {
      step.setup();
    }

    this.stepLabel.textContent = `${this.index + 1} / ${this.steps.length}`;
    this.eyebrow.textContent = step.eyebrow;
    this.title.textContent = step.title;
    this.body.textContent = step.body;
    this.back.disabled = this.index === 0;
    this.next.textContent = this.index === this.steps.length - 1 ? "Finish" : "Next";

    this.clearTimers();
    this.scheduleReposition();
    this.timers.push(window.setTimeout(() => this.scheduleReposition(), 90));
    this.timers.push(window.setTimeout(() => this.scheduleReposition(), 360));
    this.card.focus({ preventScroll: true });
  }

  go(delta) {
    if (!this.active) {
      return;
    }

    if (delta > 0) {
      if (this.index >= this.steps.length - 1) {
        this.finish(true);
        return;
      }
      this.index += 1;
    } else if (this.index > 0) {
      this.index -= 1;
    } else {
      return;
    }

    this.render();
  }

  finish(completed) {
    if (!this.active) {
      return;
    }

    this.active = false;
    this.clearTimers();
    window.cancelAnimationFrame(this.frame);
    this.root.classList.add("hidden");
    this.root.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-touring");
    this.appRoot.inert = false;
    this.app.closeToolbar();
    this.app.closeChecklist();

    if (!completed) {
      this.app.closePanel();
      if (this.saved && this.saved.camera) {
        const camera = this.saved.camera;
        this.app.camera.focusOn(camera.x, camera.y, camera.zoom, true);
      }
    }

    this.app.markTourSeen();
    this.app.el.canvas.focus({ preventScroll: true });
    this.saved = null;
  }

  onKeyDown(event) {
    if (!this.active) {
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      this.finish(false);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      event.stopPropagation();
      this.go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      event.stopPropagation();
      this.go(-1);
    }
  }

  clearTimers() {
    this.timers.forEach((timer) => window.clearTimeout(timer));
    this.timers = [];
  }

  scheduleReposition() {
    if (!this.active) {
      return;
    }
    window.cancelAnimationFrame(this.frame);
    this.frame = window.requestAnimationFrame(() => this.reposition());
  }

  reposition() {
    if (!this.active) {
      return;
    }

    const step = this.steps[this.index];
    if (!step) {
      return;
    }

    const margin = 14;
    const pad = 10;
    const viewport = {
      width: window.innerWidth,
      height: window.innerHeight
    };
    let target = this.rectFor(typeof step.target === "function" ? step.target() : step.target);
    if (!target || target.width < 2 || target.height < 2) {
      target = {
        left: viewport.width / 2 - 120,
        top: viewport.height / 2 - 78,
        width: 240,
        height: 156
      };
    }

    const gap = viewport.width <= 700 ? 30 : 44;
    this.card.style.visibility = "hidden";
    this.card.style.left = "0px";
    this.card.style.top = "0px";
    const cardWidth = this.card.offsetWidth;
    const cardHeight = this.card.offsetHeight;
    this.card.style.visibility = "";

    if (viewport.width <= 700 && target.height > viewport.height * 0.58) {
      const maxSpotlightBottom = viewport.height - margin - cardHeight - gap - 4;
      const maxTargetHeight = maxSpotlightBottom - target.top - pad;
      target = {
        ...target,
        height: Math.max(120, Math.min(target.height, maxTargetHeight))
      };
    }

    const spotlight = {
      left: AppUtils.clamp(target.left - pad, margin, viewport.width - margin - 20),
      top: AppUtils.clamp(target.top - pad, margin, viewport.height - margin - 20),
      width: Math.max(20, Math.min(target.width + pad * 2, viewport.width - margin * 2)),
      height: Math.max(20, Math.min(target.height + pad * 2, viewport.height - margin * 2))
    };
    spotlight.right = spotlight.left + spotlight.width;
    spotlight.bottom = spotlight.top + spotlight.height;

    this.spotlight.style.left = `${spotlight.left}px`;
    this.spotlight.style.top = `${spotlight.top}px`;
    this.spotlight.style.width = `${spotlight.width}px`;
    this.spotlight.style.height = `${spotlight.height}px`;

    const fits = {
      top: spotlight.top - gap - cardHeight >= margin,
      bottom: spotlight.bottom + gap + cardHeight <= viewport.height - margin,
      left: spotlight.left - gap - cardWidth >= margin,
      right: spotlight.right + gap + cardWidth <= viewport.width - margin
    };
    const order = [step.placement || "right", "right", "left", "bottom", "top"];
    const placement = order.find((candidate) => fits[candidate]) || "bottom";

    let left = 0;
    let top = 0;
    if (placement === "top") {
      left = spotlight.left + spotlight.width / 2 - cardWidth / 2;
      top = spotlight.top - gap - cardHeight;
    } else if (placement === "bottom") {
      left = spotlight.left + spotlight.width / 2 - cardWidth / 2;
      top = spotlight.bottom + gap;
    } else if (placement === "left") {
      left = spotlight.left - gap - cardWidth;
      top = spotlight.top + spotlight.height / 2 - cardHeight / 2;
    } else {
      left = spotlight.right + gap;
      top = spotlight.top + spotlight.height / 2 - cardHeight / 2;
    }

    left = AppUtils.clamp(left, margin, viewport.width - cardWidth - margin);
    top = AppUtils.clamp(top, margin, viewport.height - cardHeight - margin);
    this.card.style.left = `${left}px`;
    this.card.style.top = `${top}px`;
    this.card.dataset.placement = placement;

    const cardRect = {
      left,
      top,
      width: cardWidth,
      height: cardHeight,
      right: left + cardWidth,
      bottom: top + cardHeight
    };
    const spotCenterX = spotlight.left + spotlight.width / 2;
    const spotCenterY = spotlight.top + spotlight.height / 2;
    const cardCenterX = cardRect.left + cardRect.width / 2;
    const cardCenterY = cardRect.top + cardRect.height / 2;
    const start = this.edgePoint(cardRect, spotCenterX, spotCenterY);
    const end = this.edgePoint(spotlight, cardCenterX, cardCenterY);
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const length = Math.hypot(dx, dy);

    this.svg.setAttribute("viewBox", `0 0 ${viewport.width} ${viewport.height}`);
    if (length < 16) {
      this.arrow.setAttribute("d", "");
      this.arrowShadow.setAttribute("d", "");
      return;
    }

    const normalX = -dy / length;
    const normalY = dx / length;
    const curve = Math.min(54, length * 0.16);
    const controlX = (start.x + end.x) / 2 + normalX * curve;
    const controlY = (start.y + end.y) / 2 + normalY * curve;
    const path = `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} Q ${controlX.toFixed(1)} ${controlY.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;

    this.arrow.setAttribute("d", path);
    this.arrowShadow.setAttribute("d", path);
  }

  rectFor(value) {
    if (!value) {
      return null;
    }

    const rect = typeof value.getBoundingClientRect === "function"
      ? value.getBoundingClientRect()
      : value;
    const left = Number(rect.left ?? rect.x ?? 0);
    const top = Number(rect.top ?? rect.y ?? 0);
    const width = Number(rect.width ?? (rect.right - left));
    const height = Number(rect.height ?? (rect.bottom - top));

    if (![left, top, width, height].every(Number.isFinite)) {
      return null;
    }

    return {
      left,
      top,
      width: Math.max(0, width),
      height: Math.max(0, height),
      right: left + Math.max(0, width),
      bottom: top + Math.max(0, height)
    };
  }

  edgePoint(rect, targetX, targetY) {
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = targetX - centerX;
    const dy = targetY - centerY;

    if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) {
      return { x: centerX, y: centerY };
    }

    const scaleX = Math.abs(dx) > 0.001 ? (rect.width / 2) / Math.abs(dx) : Infinity;
    const scaleY = Math.abs(dy) > 0.001 ? (rect.height / 2) / Math.abs(dy) : Infinity;
    const scale = Math.min(scaleX, scaleY);

    return {
      x: centerX + dx * scale,
      y: centerY + dy * scale
    };
  }
}

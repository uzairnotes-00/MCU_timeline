class TimelineModel {
  constructor(items, options = {}) {
    this.allItems = items.map((item) => ({
      ...item,
      index: 0,
      x: 0,
      y: 0,
      width: 236,
      height: 98,
      radius: 44,
      sectionStart: false,
      laneStart: false,
      row: 0,
      col: 0
    }));
    this.allById = new Map(this.allItems.map((item) => [item.id, item]));
    this.showHidden = options.showHidden === true;
    this.items = [];
    this.byId = new Map();
    this.visibleIds = new Set();
    this.sectionBands = [];
    this.laneBands = [];
    this.chainGroups = [];
    this.bridges = [];
    this.bounds = { minX: 0, maxX: 0, minY: 0, maxY: 0 };
    this.overviewKey = "";
    this.overviewBounds = null;
    this.rebuild();
  }

  setShowHidden(value) {
    const next = value === true;
    if (next === this.showHidden) {
      return false;
    }
    this.showHidden = next;
    this.rebuild();
    return true;
  }

  rebuild() {
    this.items = this.allItems.filter((item) => this.showHidden || !item.hidden);
    this.byId = new Map(this.allItems.map((item) => [item.id, item]));
    this.items.forEach((item, index) => {
      item.index = index;
    });
    this.visibleIds = new Set(this.items.map((item) => item.id));
    this.bridges = MCU_BRIDGES
      .map((bridge) => ({
        ...bridge,
        fromItem: this.allById.get(bridge.from),
        toItem: this.allById.get(bridge.to)
      }))
      .filter((bridge) => bridge.fromItem && bridge.toItem);
    this.layout();
  }

  layout() {
    const maxCols = 12;
    const colGap = 268;
    const rowGap = 190;
    const laneGap = 46;
    const sectionGap = 118;
    const sagaHeight = 84;
    let cursorY = 0;
    let globalRow = 0;
    let sectionIndex = 0;

    this.sectionBands = [];
    this.laneBands = [];
    this.chainGroups = [];

    MCU_SECTIONS.forEach((section) => {
      if (section.kind === "saga") {
        this.sectionBands.push({
          ...section,
          sectionIndex: null,
          minX: -330,
          maxX: 0,
          minY: cursorY,
          maxY: cursorY + sagaHeight,
          labelX: -308,
          labelY: cursorY + 14,
          rowCount: 0,
          lanes: []
        });
        cursorY += sagaHeight + 74;
        return;
      }

      if (section.hidden && !this.showHidden) {
        return;
      }

      const sectionItems = this.items.filter((item) => item.section === section.id);
      if (sectionItems.length === 0) {
        return;
      }

      sectionIndex += 1;
      const bandTop = cursorY - 76;
      let laneCursor = cursorY;
      const lanes = [];

      MCU_LANES.forEach((lane) => {
        const laneItems = sectionItems.filter((item) => item.lane === lane.id);
        if (laneItems.length === 0) {
          return;
        }

        const rowCount = Math.ceil(laneItems.length / maxCols);
        laneItems.forEach((item, index) => {
          const rowIndex = Math.floor(index / maxCols);
          const colIndex = index % maxCols;
          const rowItems = laneItems.slice(rowIndex * maxCols, (rowIndex + 1) * maxCols);
          const direction = rowIndex % 2 === 0 ? 1 : -1;
          const rowWidth = Math.max(0, (rowItems.length - 1) * colGap);

          item.x = direction === 1 ? colIndex * colGap : rowWidth - colIndex * colGap;
          item.y = laneCursor + rowIndex * rowGap;
          item.row = globalRow + rowIndex;
          item.col = colIndex;
          item.rowDirection = direction;
          item.sectionStart = index === 0;
          item.laneStart = index === 0;
        });

        const laneBand = {
          id: lane.id,
          type: lane.type,
          label: lane.label,
          section: section.id,
          y: laneCursor,
          labelY: laneCursor,
          minX: -330,
          maxX: Math.max(...laneItems.map((item) => item.x)) + 190,
          rowCount,
          items: laneItems
        };

        lanes.push(laneBand);
        this.laneBands.push(laneBand);
        this.chainGroups.push(laneItems);
        laneCursor += rowCount * rowGap + laneGap;
        globalRow += rowCount;
      });

      const sectionBottom = laneCursor - laneGap + 76;
      this.sectionBands.push({
        ...section,
        sectionIndex,
        minX: -330,
        maxX: Math.max(...sectionItems.map((item) => item.x)) + 190,
        minY: bandTop,
        maxY: sectionBottom,
        labelX: -308,
        labelY: bandTop + 16,
        rowCount: lanes.reduce((total, lane) => total + lane.rowCount, 0),
        lanes
      });

      cursorY = sectionBottom + sectionGap;
    });

    if (this.items.length === 0) {
      this.bounds = { minX: 0, maxX: 0, minY: 0, maxY: 0 };
      return;
    }

    const xs = this.items.map((item) => item.x);
    const ys = this.items.map((item) => item.y);
    this.bounds = {
      minX: -330,
      maxX: Math.max(...xs) + 190,
      minY: Math.min(...ys) - 180,
      maxY: Math.max(...ys) + 140
    };
  }

  get(id) {
    return this.byId.get(id) || null;
  }

  setFilters(filters, watched) {
    const types = filters.types;
    const phaseSet = filters.phases;
    const universeSet = filters.universes;
    const relevanceSet = filters.relevance;
    const unwatchedOnly = filters.unwatchedOnly;

    this.visibleIds = new Set();

    this.items.forEach((item) => {
      if (types.size > 0 && !types.has(item.type)) {
        return;
      }
      if (universeSet.size > 0 && !universeSet.has(item.universe)) {
        return;
      }
      if (phaseSet.size > 0 && !phaseSet.has(item.section)) {
        return;
      }
      if (relevanceSet.size > 0 && !relevanceSet.has(item.relevance)) {
        return;
      }
      if (unwatchedOnly && watched.has(item.id)) {
        return;
      }
      this.visibleIds.add(item.id);
    });

    return this.visibleIds.size;
  }

  applyFilters(filters, watched) {
    return this.setFilters(filters, watched);
  }

  isVisible(item) {
    return this.visibleIds.has(item.id);
  }

  visibleItems() {
    return this.items.filter((item) => this.visibleIds.has(item.id));
  }

  navigationList(visibleOnly = true) {
    return visibleOnly ? this.visibleItems() : this.items;
  }

  first(visibleOnly = false) {
    const list = this.navigationList(visibleOnly);
    return list[0] || null;
  }

  last(visibleOnly = false) {
    const list = this.navigationList(visibleOnly);
    return list[list.length - 1] || null;
  }

  previous(id, visibleOnly = true) {
    const list = this.navigationList(visibleOnly);
    const index = list.findIndex((item) => item.id === id);
    if (index <= 0) {
      return null;
    }
    return list[index - 1];
  }

  next(id, visibleOnly = true) {
    const list = this.navigationList(visibleOnly);
    const index = list.findIndex((item) => item.id === id);
    if (index === -1 || index >= list.length - 1) {
      return null;
    }
    return list[index + 1];
  }

  firstUnwatched(watched) {
    return this.items.find((item) => item.status === "released" && !watched.has(item.id)) || null;
  }

  firstUpcoming() {
    return this.items.find((item) => item.status === "upcoming") || null;
  }

  visibleBounds() {
    const visible = this.visibleItems();
    if (visible.length === 0) {
      return this.bounds;
    }

    const xs = visible.map((item) => item.x);
    const ys = visible.map((item) => item.y);
    return {
      minX: Math.min(...xs) - 270,
      maxX: Math.max(...xs) + 190,
      minY: Math.min(...ys) - 160,
      maxY: Math.max(...ys) + 160
    };
  }

  filmOverviewItems() {
    return this.items.filter((item) => item.type === "movie" && this.visibleIds.has(item.id));
  }

  buildFilmOverview(columns = this.overviewColumns || 8) {
    const visible = this.filmOverviewItems();
    const key = `${columns}|${Array.from(this.visibleIds).join("|")}`;
    if (key === this.overviewKey && this.overviewBounds) {
      return this.overviewBounds;
    }

    this.overviewColumns = columns;
    const colGap = 268;
    const rowGap = 122;
    const padX = 110;
    const padY = 90;

    visible.forEach((item, index) => {
      item.overview = {
        x: (index % columns) * colGap,
        y: Math.floor(index / columns) * rowGap
      };
    });

    this.overviewKey = key;
    if (visible.length === 0) {
      this.overviewBounds = this.visibleBounds();
      return this.overviewBounds;
    }

    const usedColumns = Math.min(columns, visible.length);
    this.overviewBounds = {
      minX: -padX,
      maxX: (usedColumns - 1) * colGap + padX,
      minY: -padY,
      maxY: Math.floor((visible.length - 1) / columns) * rowGap + padY
    };
    return this.overviewBounds;
  }

  filmOverviewBounds(columns = this.overviewColumns || 8) {
    return this.buildFilmOverview(columns);
  }

  hitTest(screenX, screenY, camera, predicate, overview = false) {
    let closest = null;
    let closestDistance = Infinity;

    this.items.forEach((item) => {
      if (!this.visibleIds.has(item.id)) {
        return;
      }
      if (predicate && !predicate(item)) {
        return;
      }

      const position = overview && item.overview ? item.overview : item;
      const point = camera.worldToScreen(position.x, position.y);
      const width = Math.max(15, item.width * camera.zoom);
      const height = Math.max(12, item.height * camera.zoom);
      const dx = Math.abs(screenX - point.x);
      const dy = Math.abs(screenY - point.y);

      if (dx > width / 2 + 7 || dy > height / 2 + 7) {
        return;
      }

      const distance = Math.hypot(dx, dy);
      if (distance < closestDistance) {
        closest = item;
        closestDistance = distance;
      }
    });

    return closest;
  }
}

class TimelineRenderer {
  constructor(canvas, model, camera) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.model = model;
    this.camera = camera;
    this.width = 1;
    this.height = 1;
    this.dpr = 1;
    this.logoEntries = new Map();
    this.loadLogos();
  }

  loadLogos() {
    this.model.allItems.forEach((item) => {
      if (item.logo === false) {
        return;
      }

      const image = new Image();
      const entry = {
        image,
        status: "loading",
        width: 0,
        height: 0
      };

      image.decoding = "async";
      image.onload = () => {
        entry.status = "loaded";
        entry.width = image.naturalWidth || image.width;
        entry.height = image.naturalHeight || image.height;
      };
      image.onerror = () => {
        entry.status = "error";
      };
      image.src = `assets/logos/${item.id}.png`;
      this.logoEntries.set(item.id, entry);
    });
  }

  logoEntry(item) {
    const entry = this.logoEntries.get(item.id);
    if (!entry || entry.status !== "loaded" || entry.width <= 0 || entry.height <= 0) {
      return null;
    }
    return entry;
  }

  measureImageLogo(entry, width, height) {
    const scale = Math.min((width * 0.9) / entry.width, (height * 0.72) / entry.height);
    return {
      width: entry.width * scale,
      height: entry.height * scale
    };
  }


  resize(width, height, dpr) {
    this.width = Math.max(1, width);
    this.height = Math.max(1, height);
    this.dpr = Math.max(1, dpr);
    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);
  }

  draw(state, time) {
    const context = this.context;
    context.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    context.clearRect(0, 0, this.width, this.height);

    Connections.draw(context, this.model, this.camera, state);
    if (state.overviewFilmsOnly) {
      this.drawOverviewHeader(context);
    } else {
      this.drawSectionLabels(context);
      this.drawLaneLabels(context);
    }
    this.drawNodes(context, state, time);
  }

  drawOverviewHeader(context) {
    const count = this.model.filmOverviewItems().length;
    const x = 28;
    const y = this.height - 76;

    context.save();
    context.textAlign = "left";
    context.textBaseline = "top";
    context.fillStyle = "#e62429";
    context.fillRect(x, y - 10, 18, 2);

    context.font = '700 8px "Bahnschrift", "Segoe UI", Arial, sans-serif';
    context.letterSpacing = "1.8px";
    context.fillStyle = "rgba(230, 36, 41, 0.9)";
    context.fillText("FILM OVERVIEW", x, y);

    context.font = '600 12px "Bahnschrift", "Segoe UI", Arial, sans-serif';
    context.letterSpacing = "1.1px";
    context.fillStyle = "rgba(244, 240, 232, 0.9)";
    context.fillText(`${count} FILMS \u00b7 CANONICAL ORDER`, x, y + 16);

    context.font = '500 8px "Segoe UI", Arial, sans-serif';
    context.letterSpacing = "0.6px";
    context.fillStyle = "rgba(244, 240, 232, 0.42)";
    context.fillText("SCROLL TO ZOOM \u00b7 DRAG TO PAN", x, y + 36);
    context.fillText("CLICK A FILM OR PRESS ESC TO RETURN", x, y + 48);
    context.letterSpacing = "0px";
    context.restore();
  }

  drawSectionLabels(context) {
    const zoom = this.camera.zoom;
    if (zoom < 0.3) {
      return;
    }

    const gapPx = 76 * zoom;
    context.save();
    context.textAlign = "left";
    context.textBaseline = "top";

    this.model.sectionBands.forEach((band) => {
      const point = this.camera.worldToScreen(band.labelX, band.labelY);
      if (point.x < -360 || point.x > this.width + 30 || point.y < -120 || point.y > this.height + 120) {
        return;
      }

      const accent = band.accent || "#e62429";
      const isSaga = band.kind === "saga";
      const baseRuleHeight = isSaga ? 62 : 54;
      const ruleHeight = Math.min(baseRuleHeight, gapPx * 0.9);
      const labelScale = AppUtils.clamp(
        (gapPx * 0.86) / (isSaga ? 54 : 44),
        0.4,
        1.1
      );
      const rule = context.createLinearGradient(point.x, point.y, point.x, point.y + ruleHeight);
      rule.addColorStop(0, accent);
      rule.addColorStop(1, "rgba(5, 5, 5, 0)");
      context.fillStyle = rule;
      context.fillRect(point.x, point.y + 1, 2, ruleHeight);

      context.save();
      context.translate(point.x, point.y);
      context.scale(labelScale, labelScale);

      if (isSaga) {
        context.font = '700 8px "Bahnschrift", "Segoe UI", Arial, sans-serif';
        context.letterSpacing = "1.6px";
        context.fillStyle = AppUtils.hexToRGBA(accent, 0.88);
        context.fillText("SAGA", 13, 0);

        context.font = '600 15px "Bahnschrift", "Segoe UI", Arial, sans-serif';
        context.letterSpacing = "1.4px";
        context.fillStyle = "rgba(244, 240, 232, 0.96)";
        context.fillText(band.title.toUpperCase(), 13, 17);

        context.font = '500 8px "Segoe UI", Arial, sans-serif';
        context.letterSpacing = "0.7px";
        context.fillStyle = "rgba(244, 240, 232, 0.44)";
        context.fillText(`${band.years} · ${band.subtitle.toUpperCase()}`, 13, 40);
        context.restore();
        return;
      }

      const eyebrow = band.eyebrow || band.earth || "";
      const title = band.short || band.title;
      const years = band.years || "";

      context.font = '700 8px "Bahnschrift", "Segoe UI", Arial, sans-serif';
      context.letterSpacing = "1.4px";
      context.fillStyle = AppUtils.hexToRGBA(accent, 0.9);
      context.fillText(eyebrow.toUpperCase(), 13, 0);

      context.font = '600 10.5px "Bahnschrift", "Segoe UI", Arial, sans-serif';
      context.letterSpacing = "1.2px";
      context.fillStyle = "rgba(244, 240, 232, 0.94)";
      context.fillText(title.toUpperCase(), 13, 15);

      context.font = '500 7.5px "Segoe UI", Arial, sans-serif';
      context.letterSpacing = "0.7px";
      context.fillStyle = "rgba(244, 240, 232, 0.4)";
      context.fillText(`${years} · ${band.subtitle || ""}`.toUpperCase(), 13, 32);
      context.restore();
    });

    context.letterSpacing = "0px";
    context.restore();
  }

  drawLaneLabels(context) {
    if (this.camera.zoom < 0.3) {
      return;
    }

    context.save();
    context.textAlign = "left";
    context.textBaseline = "bottom";

    this.model.laneBands.forEach((lane) => {
      const point = this.camera.worldToScreen(-308, lane.labelY - 13);
      if (point.x < -220 || point.x > this.width + 30 || point.y < -40 || point.y > this.height + 40) {
        return;
      }

      const section = AppUtils.sectionMeta(lane.section);
      context.font = '700 7px "Bahnschrift", "Segoe UI", Arial, sans-serif';
      context.letterSpacing = "1.5px";
      context.fillStyle = "rgba(244, 240, 232, 0.46)";
      context.fillText(lane.label.toUpperCase(), point.x, point.y);

      context.fillStyle = AppUtils.hexToRGBA(section.accent, 0.8);
      context.fillRect(point.x - 10, point.y - 7, 4, 1);
    });

    context.letterSpacing = "0px";
    context.restore();
  }

  drawNodes(context, state, time) {
    this.model.items.forEach((item) => {
      if (!this.model.visibleIds.has(item.id)) {
        return;
      }
      if (state.overviewFilmsOnly && item.type !== "movie") {
        return;
      }

      const position = state.overviewFilmsOnly && item.overview ? item.overview : item;
      const point = this.camera.worldToScreen(position.x, position.y);
      const width = Math.max(12, item.width * this.camera.zoom);
      const height = Math.max(10, item.height * this.camera.zoom);

      if (point.x < -width || point.x > this.width + width
        || point.y < -height || point.y > this.height + height) {
        return;
      }

      this.drawLogoNode(context, point, item, {
        selected: state.selectedId === item.id,
        hovered: state.hoveredId === item.id,
        searched: state.searchMatches.has(item.id),
        watched: state.watched.has(item.id),
        overview: state.overviewFilmsOnly,
        reducedMotion: state.reducedMotion,
        time
      });
    });
  }

  drawLogoNode(context, point, item, state) {
    const zoom = this.camera.zoom;
    const width = item.width * zoom;
    const height = item.height * zoom;
    const section = AppUtils.sectionMeta(item);
    const accent = section.accent;
    const essential = item.relevance === "essential";
    const active = state.selected || state.hovered;

    context.save();

    if (state.overview) {
      const plateWidth = width + 8;
      const plateHeight = height + 4;
      context.beginPath();
      this.roundRect(
        context,
        point.x - plateWidth / 2,
        point.y - plateHeight / 2,
        plateWidth,
        plateHeight,
        3
      );
      context.fillStyle = "rgba(244, 240, 232, 0.11)";
      context.fill();
      context.strokeStyle = AppUtils.hexToRGBA(accent, 0.22);
      context.lineWidth = 1;
      context.stroke();
    }

    if (active) {
      context.beginPath();
      this.roundRect(
        context,
        point.x - width / 2,
        point.y - height / 2,
        width,
        height,
        2
      );
      context.fillStyle = "rgba(3, 3, 3, 0.74)";
      context.fill();
    }

    const glow = context.createRadialGradient(
      point.x,
      point.y,
      1,
      point.x,
      point.y,
      Math.max(20, width * 0.62)
    );
    const glowAlpha = state.selected ? 0.14 : state.hovered ? 0.09 : 0.026;
    glow.addColorStop(0, AppUtils.hexToRGBA(accent, glowAlpha));
    glow.addColorStop(1, "rgba(0, 0, 0, 0)");
    context.fillStyle = glow;
    context.beginPath();
    context.arc(point.x, point.y, Math.max(20, width * 0.62), 0, Math.PI * 2);
    context.fill();

    const entry = this.logoEntry(item);
    let imageLayout = null;
    let textLogo = null;

    if (entry) {
      imageLayout = this.measureImageLogo(entry, width, height);
      const logoX = point.x - imageLayout.width / 2;
      const logoY = point.y - imageLayout.height / 2;
      context.save();
      context.globalAlpha = state.watched ? 0.38 : 1;
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.shadowColor = state.selected
        ? "rgba(255, 255, 255, 0.45)"
        : state.hovered
          ? "rgba(255, 255, 255, 0.32)"
          : "rgba(255, 255, 255, 0.24)";
      context.shadowBlur = state.selected ? 12 : state.hovered ? 9 : 7;
      context.shadowOffsetX = 0;
      context.shadowOffsetY = 0;
      context.drawImage(entry.image, logoX, logoY, imageLayout.width, imageLayout.height);
      context.restore();
    } else {
      textLogo = this.measureLogo(context, item, zoom);
      const blockHeight = textLogo.totalHeight;
      let cursorY = point.y - blockHeight / 2;
      const textGradient = context.createLinearGradient(
        point.x - width * 0.48,
        point.y,
        point.x + width * 0.48,
        point.y
      );

      if (state.selected || state.hovered) {
        textGradient.addColorStop(0, "#ffffff");
        textGradient.addColorStop(1, "#ffffff");
      } else if (state.watched) {
        textGradient.addColorStop(0, AppUtils.hexToRGBA(accent, 0.28));
        textGradient.addColorStop(1, "rgba(242, 238, 231, 0.34)");
      } else {
        textGradient.addColorStop(0, accent);
        textGradient.addColorStop(0.52, AppUtils.hexToRGBA(accent, 0.92));
        textGradient.addColorStop(1, "rgba(244, 240, 232, 0.96)");
      }

      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = `700 ${textLogo.mainSize}px ${textLogo.family}`;
      context.letterSpacing = `${Math.max(0.2, zoom * 0.8)}px`;
      context.fillStyle = textGradient;

      textLogo.mainLines.forEach((line) => {
        context.fillText(line, point.x, cursorY + textLogo.mainSize * 0.52);
        cursorY += textLogo.mainSize * 1.02;
      });

      if (textLogo.subLines.length > 0) {
        cursorY += textLogo.mainSize * 0.13;
        context.font = `500 ${textLogo.subSize}px ${textLogo.family}`;
        context.letterSpacing = `${Math.max(0.1, zoom * 0.45)}px`;
        context.fillStyle = state.selected || state.hovered
          ? "rgba(255, 255, 255, 0.82)"
          : state.watched
            ? "rgba(242, 238, 231, 0.28)"
            : AppUtils.hexToRGBA(accent, 0.58);
        textLogo.subLines.forEach((line) => {
          context.fillText(line, point.x, cursorY + textLogo.subSize * 0.52);
          cursorY += textLogo.subSize * 1.08;
        });
      }

      context.letterSpacing = "0px";
    }

    const underlineWidth = imageLayout
      ? Math.min(width * 0.72, Math.max(imageLayout.width * 0.9, width * 0.46))
      : Math.min(width * 0.72, textLogo.maxLineWidth);
    const underlineY = imageLayout
      ? point.y + Math.min(height * 0.46, imageLayout.height / 2 + Math.max(4, zoom * 7))
      : point.y + textLogo.totalHeight / 2 + Math.max(3, zoom * 8);
    const underline = context.createLinearGradient(
      point.x - underlineWidth / 2,
      underlineY,
      point.x + underlineWidth / 2,
      underlineY
    );

    if (state.selected) {
      underline.addColorStop(0, AppUtils.hexToRGBA(accent, 0.18));
      underline.addColorStop(0.5, AppUtils.hexToRGBA(accent, 0.98));
      underline.addColorStop(1, AppUtils.hexToRGBA(accent, 0.18));
    } else {
      underline.addColorStop(0, "rgba(0, 0, 0, 0)");
      underline.addColorStop(0.18, AppUtils.hexToRGBA(accent, state.hovered ? 0.95 : 0.6));
      underline.addColorStop(0.82, AppUtils.hexToRGBA(accent, state.hovered ? 0.95 : 0.42));
      underline.addColorStop(1, "rgba(0, 0, 0, 0)");
    }

    context.beginPath();
    context.strokeStyle = underline;
    context.lineWidth = state.selected ? 1.8 : state.hovered ? 1.3 : 1;
    if (!state.selected && item.status === "upcoming") {
      context.setLineDash([3, 4]);
    } else {
      context.setLineDash([]);
    }
    context.moveTo(point.x - underlineWidth / 2, underlineY);
    context.lineTo(point.x + underlineWidth / 2, underlineY);
    context.stroke();
    context.setLineDash([]);

    if (item.relevance === "essential" || item.relevance === "important" || item.relevance === "context") {
      context.fillStyle = item.relevance === "essential"
        ? "#e62429"
        : item.relevance === "important"
          ? "rgba(244, 240, 232, 0.72)"
          : "rgba(244, 240, 232, 0.28)";
      context.fillRect(
        point.x - width / 2 + 2,
        point.y - height / 2 + 8,
        2,
        height - 16
      );
    }

    if (state.watched) {
      const size = Math.max(5, zoom * 8);
      context.strokeStyle = "rgba(255, 255, 255, 0.88)";
      context.lineWidth = Math.max(1, zoom * 1.5);
      context.lineCap = "round";
      context.beginPath();
      context.moveTo(point.x + width / 2 - size * 2.2, point.y - height / 2 + size);
      context.lineTo(point.x + width / 2 - size * 1.5, point.y - height / 2 + size * 1.7);
      context.lineTo(point.x + width / 2 - size * 0.5, point.y - height / 2 + size * 0.5);
      context.stroke();
    }

    if (state.searched && !state.selected) {
      context.strokeStyle = AppUtils.hexToRGBA(accent, 0.78);
      context.lineWidth = 1;
      context.setLineDash([3, 4]);
      this.strokeBracket(context, point, width, height, 6);
      context.setLineDash([]);
    }

    if (state.selected) {
      context.strokeStyle = AppUtils.hexToRGBA(accent, 0.96);
      context.lineWidth = 1.5;
      this.strokeBracket(context, point, width, height, 5);
    } else if (state.hovered) {
      context.strokeStyle = AppUtils.hexToRGBA(accent, 0.82);
      context.lineWidth = 1;
      this.strokeBracket(context, point, width, height, 5);
    }

    context.restore();
  }

  measureLogo(context, item, zoom) {
    const width = item.width * zoom * 0.9;
    const height = item.height * zoom * 0.86;
    const parts = item.title.split(":");
    const main = (parts[0] || item.title).trim().toUpperCase();
    const sub = parts.length > 1 ? parts.slice(1).join(":").trim().toUpperCase() : "";
    const family = this.logoFamily(item);
    const requireFullTitle = zoom >= 0.8 && (main.length + sub.length) <= 28;
    let mainSize = Math.max(6.5, Math.min(39 * zoom, 37));
    let mainLines = [];
    let subLines = [];
    let subSize = 0;
    let maxLineWidth = width;

    for (let attempt = 0; attempt < 22; attempt += 1) {
      context.font = `700 ${mainSize}px ${family}`;
      mainLines = AppUtils.wrapText(context, main, width, 2);
      maxLineWidth = Math.max(0, ...mainLines.map((line) => context.measureText(line).width));

      subSize = Math.max(4.8, mainSize * 0.52);
      context.font = `500 ${subSize}px ${family}`;
      subLines = sub ? AppUtils.wrapText(context, sub, width, 2) : [];
      const subWidth = subLines.length ? Math.max(...subLines.map((line) => context.measureText(line).width)) : 0;
      maxLineWidth = Math.max(maxLineWidth, subWidth);
      const truncated = [...mainLines, ...subLines].some((line) => line.endsWith("\u2026"));

      const totalHeight = mainLines.length * mainSize * 1.02
        + (subLines.length ? mainSize * 0.13 + subLines.length * subSize * 1.08 : 0);

      if (((!requireFullTitle || !truncated) && maxLineWidth <= width && totalHeight <= height)
        || mainSize <= 6.5) {
        return { mainLines, subLines, mainSize, subSize, family, maxLineWidth, totalHeight };
      }

      mainSize -= 0.7;
    }

    return {
      mainLines,
      subLines,
      mainSize,
      subSize,
      family,
      maxLineWidth,
      totalHeight: mainLines.length * mainSize * 1.02
        + (subLines.length ? mainSize * 0.13 + subLines.length * subSize * 1.08 : 0)
    };
  }

  logoFamily(item) {
    if (item.universe === "fox" || item.universe === "ghost-rider") {
      return '"Georgia", "Times New Roman", serif';
    }
    if (item.universe === "blade") {
      return '"Impact", "Bahnschrift Condensed", "Arial Narrow", sans-serif';
    }
    if (item.universe === "sony") {
      return '"Trebuchet MS", "Segoe UI", sans-serif';
    }
    if (item.type === "series" || item.type === "special") {
      return '"Segoe UI", "Helvetica Neue", Arial, sans-serif';
    }
    return '"Bahnschrift", "Segoe UI", "Arial Narrow", sans-serif';
  }

  strokeBracket(context, point, width, height, inset) {
    const left = point.x - width / 2 - inset;
    const right = point.x + width / 2 + inset;
    const top = point.y - height / 2 - inset;
    const bottom = point.y + height / 2 + inset;
    const length = Math.max(5, Math.min(14, width * 0.09));

    context.beginPath();
    context.moveTo(left, top + length);
    context.lineTo(left, top);
    context.lineTo(left + length, top);
    context.moveTo(right - length, top);
    context.lineTo(right, top);
    context.lineTo(right, top + length);
    context.moveTo(right, bottom - length);
    context.lineTo(right, bottom);
    context.lineTo(right - length, bottom);
    context.moveTo(left + length, bottom);
    context.lineTo(left, bottom);
    context.lineTo(left, bottom - length);
    context.stroke();
  }

  roundRect(context, x, y, width, height, radius) {
    const r = Math.min(radius, Math.abs(width) / 2, Math.abs(height) / 2);
    context.moveTo(x + r, y);
    context.lineTo(x + width - r, y);
    context.quadraticCurveTo(x + width, y, x + width, y + r);
    context.lineTo(x + width, y + height - r);
    context.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
    context.lineTo(x + r, y + height);
    context.quadraticCurveTo(x, y + height, x, y + height - r);
    context.lineTo(x, y + r);
    context.quadraticCurveTo(x, y, x + r, y);
    context.closePath();
  }
}






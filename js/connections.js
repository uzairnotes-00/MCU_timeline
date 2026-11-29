const Connections = {
  draw(context, model, camera, state) {
    if (state.overviewFilmsOnly) {
      return;
    }

    context.save();
    context.lineCap = "round";
    context.lineJoin = "round";

    this.drawChain(context, model, camera, state);
    if (state.showBridges !== false) {
      this.drawBridges(context, model, camera, state);
    }

    context.setLineDash([]);
    context.restore();
  },

  drawChain(context, model, camera, state) {
    const zoom = camera.zoom;
    const selectedId = state.selectedId;
    const hoveredId = state.hoveredId;

    for (const group of model.chainGroups) {
      const items = group.filter((item) => model.visibleIds.has(item.id));
      for (let index = 0; index < items.length - 1; index += 1) {
        const current = items[index];
        const following = items[index + 1];

        if (state.overviewFilmsOnly && (current.type !== "movie" || following.type !== "movie")) {
          continue;
        }

      const startCenter = camera.worldToScreen(current.x, current.y);
      const endCenter = camera.worldToScreen(following.x, following.y);
      const halfWidth = (current.width * zoom) / 2;
      const halfHeight = (current.height * zoom) / 2;

      if (
        (startCenter.x < -340 && endCenter.x < -340)
        || (startCenter.x > camera.width + 340 && endCenter.x > camera.width + 340)
        || (startCenter.y < -280 && endCenter.y < -280)
        || (startCenter.y > camera.height + 280 && endCenter.y > camera.height + 280)
      ) {
        continue;
      }

      let start;
      let end;
      let controlOne;
      let controlTwo;

      if (current.row === following.row) {
        const direction = following.x > current.x ? 1 : -1;
        start = {
          x: startCenter.x + halfWidth * direction,
          y: startCenter.y
        };
        end = {
          x: endCenter.x - halfWidth * direction,
          y: endCenter.y
        };
        const middleX = (start.x + end.x) / 2;
        controlOne = { x: middleX, y: start.y };
        controlTwo = { x: middleX, y: end.y };
      } else {
        start = { x: startCenter.x, y: startCenter.y + halfHeight };
        end = { x: endCenter.x, y: endCenter.y - halfHeight };
        const middleY = (start.y + end.y) / 2;
        controlOne = { x: start.x, y: middleY };
        controlTwo = { x: end.x, y: middleY };
      }

      const active = selectedId === current.id || selectedId === following.id;
      const hovered = hoveredId === current.id || hoveredId === following.id;
      const section = AppUtils.sectionMeta(current);
      const baseAlpha = zoom < 0.08 ? 0.05 : zoom < 0.16 ? 0.08 : 0.12;

      context.beginPath();
      context.strokeStyle = active
        ? AppUtils.hexToRGBA(section.accent, 0.72)
        : hovered
          ? "rgba(244, 240, 232, 0.3)"
          : `rgba(244, 240, 232, ${baseAlpha})`;
      context.lineWidth = active ? 1.7 : hovered ? 1.2 : 1;
      if (current.status === "upcoming" || following.status === "upcoming") {
        context.setLineDash([3, 5]);
      } else {
        context.setLineDash([]);
      }
      context.moveTo(start.x, start.y);
      context.bezierCurveTo(
        controlOne.x,
        controlOne.y,
        controlTwo.x,
        controlTwo.y,
        end.x,
        end.y
      );
        context.stroke();
      }
    }

    context.setLineDash([]);
  },

  drawBridges(context, model, camera, state) {
    const zoom = camera.zoom;
    const selectedId = state.selectedId;
    const hoveredId = state.hoveredId;

    model.bridges.forEach((bridge) => {
      if (!model.visibleIds.has(bridge.from) || !model.visibleIds.has(bridge.to)) {
        return;
      }
      if (state.overviewFilmsOnly && (bridge.fromItem.type !== "movie" || bridge.toItem.type !== "movie")) {
        return;
      }

      const start = camera.worldToScreen(bridge.fromItem.x, bridge.fromItem.y);
      const end = camera.worldToScreen(bridge.toItem.x, bridge.toItem.y);

      if (
        (start.x < -420 && end.x < -420)
        || (start.x > camera.width + 420 && end.x > camera.width + 420)
        || (start.y < -360 && end.y < -360)
        || (start.y > camera.height + 360 && end.y > camera.height + 360)
      ) {
        return;
      }

      const active = selectedId === bridge.from
        || selectedId === bridge.to
        || hoveredId === bridge.from
        || hoveredId === bridge.to;
      const distance = Math.abs(end.y - start.y);
      const lift = Math.min(190, 54 + distance * 0.12);
      const controlOne = {
        x: start.x + (end.x - start.x) * 0.18,
        y: start.y - lift
      };
      const controlTwo = {
        x: end.x - (end.x - start.x) * 0.18,
        y: end.y - lift
      };
      const baseAlpha = zoom < 0.06 ? 0.05 : zoom < 0.12 ? 0.09 : 0.14;

      context.beginPath();
      context.strokeStyle = active
        ? "rgba(230, 36, 41, 0.72)"
        : `rgba(230, 36, 41, ${baseAlpha})`;
      context.lineWidth = active ? 1.5 : 1;
      context.setLineDash(active ? [5, 5] : [3, 8]);
      context.moveTo(start.x, start.y);
      context.bezierCurveTo(
        controlOne.x,
        controlOne.y,
        controlTwo.x,
        controlTwo.y,
        end.x,
        end.y
      );
      context.stroke();

      if (active) {
        this.drawArrow(context, controlTwo, end);
        if (zoom > 0.18) {
          this.drawBridgeLabel(context, bridge, controlOne, controlTwo);
        }
      }

      context.setLineDash([]);
    });
  },

  drawArrow(context, control, end) {
    const angle = Math.atan2(end.y - control.y, end.x - control.x);
    const size = 6;

    context.beginPath();
    context.strokeStyle = "rgba(230, 36, 41, 0.85)";
    context.lineWidth = 1.4;
    context.moveTo(
      end.x - Math.cos(angle - 0.55) * size,
      end.y - Math.sin(angle - 0.55) * size
    );
    context.lineTo(end.x, end.y);
    context.lineTo(
      end.x - Math.cos(angle + 0.55) * size,
      end.y - Math.sin(angle + 0.55) * size
    );
    context.stroke();
  },

  drawBridgeLabel(context, bridge, controlOne, controlTwo) {
    const x = (controlOne.x + controlTwo.x) / 2;
    const y = (controlOne.y + controlTwo.y) / 2;
    const text = bridge.label.toUpperCase();

    context.save();
    context.font = '600 7px "Bahnschrift", "Segoe UI", Arial, sans-serif';
    context.letterSpacing = "1px";
    context.textAlign = "center";
    context.textBaseline = "middle";
    const width = context.measureText(text).width + 12;
    context.fillStyle = "rgba(5, 5, 5, 0.9)";
    context.fillRect(x - width / 2, y - 7, width, 14);
    context.strokeStyle = "rgba(230, 36, 41, 0.3)";
    context.lineWidth = 1;
    context.strokeRect(x - width / 2, y - 7, width, 14);
    context.fillStyle = "rgba(244, 240, 232, 0.78)";
    context.fillText(text, x, y + 0.5);
    context.letterSpacing = "0px";
    context.restore();
  }
};

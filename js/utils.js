const AppUtils = {
  clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  },

  escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, (character) => {
      const replacements = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };
      return replacements[character];
    });
  },

  typeLabel(type) {
    return MCU_TYPE_LABELS[type] || type;
  },

  typeColor(type) {
    const colors = {
      movie: "#e62429",
      series: "#f2eee7",
      special: "#aaa49a",
      "one-shot": "#746f67"
    };
    return colors[type] || "#f2eee7";
  },

  phaseMeta(name) {
    return MCU_PHASES.find((phase) => phase.name === name) || null;
  },

  phaseIndex(name) {
    return MCU_PHASES.findIndex((phase) => phase.name === name);
  },

  phaseGradient(name, angle = "90deg") {
    const phase = AppUtils.phaseMeta(name);
    const accent = phase ? phase.accent : "#e62429";
    const deep = phase ? phase.deep : "#8e0f13";
    return `linear-gradient(${angle}, ${accent}, ${deep})`;
  },

  phaseClass(name) {
    const suffixes = ["one", "two", "three", "four", "five", "six"];
    const index = AppUtils.phaseIndex(name);
    return index === -1 ? "" : `phase-${suffixes[index]}`;
  },

  applyPhaseClass(element, name) {
    ["one", "two", "three", "four", "five", "six"].forEach((suffix) => {
      element.classList.remove(`phase-${suffix}`);
    });
    if (AppUtils.phaseIndex(name) !== -1) {
      element.classList.add(AppUtils.phaseClass(name));
    }
  },

  sectionMeta(value) {
    const id = typeof value === "string" ? value : value && value.section;
    return MCU_SECTIONS.find((section) => section.id === id) || {
      id: "unknown",
      title: "Marvel Timeline",
      short: "Timeline",
      eyebrow: "Earth-616",
      earth: "Earth-616",
      earthLabel: "Earth-616",
      accent: "#e62429",
      deep: "#8e0f13",
      years: "",
      subtitle: "",
      saga: ""
    };
  },

  laneMeta(value) {
    const id = typeof value === "string" ? value : value && value.lane;
    return MCU_LANES.find((lane) => lane.id === id) || MCU_LANES[0];
  },

  applySectionTheme(element, value) {
    const section = AppUtils.sectionMeta(value);
    Array.from(element.classList)
      .filter((name) => name.startsWith("section-"))
      .forEach((name) => element.classList.remove(name));
    element.classList.add(`section-${section.id}`);
    return section;
  },

  relevanceMeta(value) {
    return MCU_RELEVANCE[value] || MCU_RELEVANCE.optional;
  },

  universeMeta(value) {
    return MCU_UNIVERSES[value] || MCU_UNIVERSES.mcu;
  },

  typeColorRGBA(type, alpha) {
    return AppUtils.hexToRGBA(AppUtils.typeColor(type), alpha);
  },

  hexToRGBA(hex, alpha) {
    const normalized = hex.replace("#", "");
    const value = normalized.length === 3
      ? normalized.split("").map((character) => character + character).join("")
      : normalized;
    const number = Number.parseInt(value, 16);
    const red = (number >> 16) & 255;
    const green = (number >> 8) & 255;
    const blue = number & 255;
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
  },

  padIndex(index) {
    return String(index + 1).padStart(2, "0");
  },

  formatYear(year) {
    return String(year);
  },

  formatDuration(minutes) {
    const total = Math.round(Number(minutes));
    if (!Number.isFinite(total) || total <= 0) {
      return "";
    }
    const hours = Math.floor(total / 60);
    const remainder = total % 60;
    if (hours === 0) {
      return `${remainder}m`;
    }
    if (remainder === 0) {
      return `${hours}h`;
    }
    return `${hours}h ${remainder}m`;
  },

  runtimeLabel(item) {
    if (!item || !item.runtime) {
      return "";
    }
    const duration = AppUtils.formatDuration(item.runtime);
    if (item.type === "series" && item.episodeCount) {
      return `${item.episodeCount} ${AppUtils.pluralize(item.episodeCount, "episode", "episodes")} &middot; ${duration}`;
    }
    return duration;
  },

  pluralize(count, singular, plural) {
    return count === 1 ? singular : plural;
  },

  wrapText(context, text, maxWidth, maxLines) {
    const words = String(text).split(/\s+/).filter(Boolean);
    const lines = [];
    let current = "";

    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (context.measureText(candidate).width <= maxWidth || !current) {
        current = candidate;
      } else {
        lines.push(current);
        current = word;
      }
    }

    if (current) {
      lines.push(current);
    }

    if (lines.length <= maxLines) {
      return lines;
    }

    const visible = lines.slice(0, maxLines);
    let last = visible[maxLines - 1];
    while (last.length > 1 && context.measureText(`${last}…`).width > maxWidth) {
      last = last.slice(0, -1).trimEnd();
    }
    visible[maxLines - 1] = `${last}…`;
    return visible;
  },

  storageGet(key, fallback) {
    try {
      const value = window.localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  },

  storageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (error) {
      return false;
    }
    return true;
  },

  sessionGet(key, fallback) {
    try {
      const value = window.sessionStorage.getItem(key);
      return value === null ? fallback : value;
    } catch (error) {
      return fallback;
    }
  },

  sessionSet(key, value) {
    try {
      window.sessionStorage.setItem(key, value);
    } catch (error) {
      return false;
    }
    return true;
  },

  isTyping(target) {
    return target instanceof HTMLElement && target.matches(
      'input, textarea, select, [contenteditable="true"]'
    );
  },

  debounce(callback, delay) {
    let timer = 0;
    return (...args) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => callback(...args), delay);
    };
  }
};

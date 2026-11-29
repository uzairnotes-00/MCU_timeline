const WATCHED_KEY = "mcu-watched-v2";
const INTRO_KEY = "mcu-intro-v2";
const NORMAL_MIN_ZOOM = 0.4;
const OVERVIEW_MIN_ZOOM = 0.18;

class TimelineApp {
  constructor() {
    this.model = new TimelineModel(MCU_TIMELINE, { showHidden: false });
    this.camera = new Camera();
    this.el = {
      canvas: document.getElementById("timeline"),
      starfield: document.getElementById("starfield"),
      progressCount: document.getElementById("progress-count"),
      progressTrack: document.getElementById("progress-track"),
      progressPercent: document.getElementById("progress-percent"),
      progressTime: document.getElementById("progress-time"),
      dock: document.getElementById("dock"),
      btnReset: document.getElementById("btn-reset"),
      btnOverview: document.getElementById("btn-overview"),
      btnNext: document.getElementById("btn-next"),
      btnExplore: document.getElementById("btn-explore"),
      btnChecklist: document.getElementById("btn-checklist"),
      toolbar: document.getElementById("toolbar"),
      toolbarClose: document.getElementById("toolbar-close"),
      searchInput: document.getElementById("search-input"),
      searchClear: document.getElementById("search-clear"),
      searchResults: document.getElementById("search-results"),
      typeChips: document.getElementById("type-chips"),
      phaseChips: document.getElementById("phase-chips"),
      universeChips: document.getElementById("universe-chips"),
      relevanceChips: document.getElementById("relevance-chips"),
      filterBridges: document.getElementById("filter-bridges"),
      filterUnwatched: document.getElementById("filter-unwatched"),
      filterHidden: document.getElementById("filter-hidden"),
      filterClear: document.getElementById("filter-clear"),
      visibleCount: document.getElementById("visible-count"),
      phaseKey: document.getElementById("phase-key"),
      infoPanel: document.getElementById("info-panel"),
      panelBody: document.getElementById("panel-body"),
      panelClose: document.getElementById("panel-close"),
      checklistPanel: document.getElementById("checklist-panel"),
      checklistClose: document.getElementById("checklist-close"),
      checklistList: document.getElementById("checklist-list"),
      checklistCount: document.getElementById("checklist-count"),
      checklistTrack: document.getElementById("checklist-track"),
      hoverCard: document.getElementById("hover-card"),
      hoverCardBody: document.getElementById("hover-card-body"),
      toast: document.getElementById("toast"),
      hints: document.getElementById("hints"),
      intro: document.getElementById("intro"),
      introTour: document.getElementById("intro-tour"),
      introStart: document.getElementById("intro-start"),
      introOverview: document.getElementById("intro-overview"),
      tourReplay: document.getElementById("tour-replay"),
      introOpenCheck: document.getElementById("intro-open-check"),
      introCount: document.getElementById("intro-count"),
      introMovies: document.getElementById("intro-movies"),
      introSeries: document.getElementById("intro-series"),
      introExtras: document.getElementById("intro-extras"),
      introPhases: document.getElementById("intro-phases")
    };

    this.starfield = new Starfield(this.el.starfield);
    this.renderer = new TimelineRenderer(this.el.canvas, this.model, this.camera);
    this.camera.minZoom = NORMAL_MIN_ZOOM;
    this.tour = new TimelineTour(this);
    this.watched = new Set();
    this.filters = {
      types: new Set(),
      phases: new Set(),
      universes: new Set(),
      relevance: new Set(),
      unwatchedOnly: false
    };
    this.showBridges = true;
    this.showHidden = false;
    this.overviewFilmsOnly = false;
    this.preOverviewCamera = null;
    this.searchMatches = new Set();
    this.selectedId = null;
    this.hoveredId = null;
    this.hoverPreviewId = null;
    this.pointers = new Map();
    this.gesture = null;
    this.lastFrame = 0;
    this.animationFrame = 0;
    this.toastTimer = 0;
    this.hoverTimer = 0;
    this.introDismissed = false;
    this.fitHintShown = false;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  init() {
    this.loadWatched();
    this.buildPhaseControls();
    this.starfield.setReducedMotion(this.reducedMotion);
    this.bindEvents();
    this.resize();
    this.buildChecklist();
    this.updateProgress();
    this.initIntroStats();
    this.applyFilters({ silent: true });
    this.setupIntro();
    this.watchReducedMotion();

    const first = this.model.first(false);
    if (first) {
      this.camera.focusOn(first.x, first.y, 1.02, true);
    }

    this.startLoop();

    const hashId = decodeURIComponent(window.location.hash.replace(/^#/, ""));
    if (hashId && this.model.get(hashId)) {
      this.dismissIntro({ immediate: true });
      this.selectById(hashId, { immediate: true });
    }
  }

  loadWatched() {
    const raw = AppUtils.storageGet(WATCHED_KEY, "[]");
    try {
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return;
      }
      this.watched = new Set(parsed.filter((id) => (
        typeof id === "string"
        && this.model.get(id)
        && this.model.get(id).status === "released"
      )));
    } catch (error) {
      this.watched = new Set();
    }
  }

  saveWatched() {
    AppUtils.storageSet(WATCHED_KEY, JSON.stringify(Array.from(this.watched)));
  }

  setShowHidden(value) {
    const changed = this.model.setShowHidden(value);
    this.showHidden = this.model.showHidden;
    this.el.filterHidden.checked = this.showHidden;

    if (!changed) {
      return;
    }

    if (this.selectedId && !this.model.visibleIds.has(this.selectedId)) {
      this.closePanel();
    }

    this.buildPhaseControls();
    this.buildChecklist();
    this.exitOverview({ fitView: false });
    this.applyFilters({ fitView: true, silent: true });
    this.updateProgress();
    this.showToast(this.showHidden
      ? "Hidden titles are now visible."
      : "Hidden titles are tucked away.");
  }

  toggleFilterValue(selection, value, allValue) {
    if (value === allValue) {
      selection.clear();
      return;
    }
    if (selection.has(value)) {
      selection.delete(value);
    } else {
      selection.add(value);
    }
  }

  watchReducedMotion() {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = (event) => {
      this.reducedMotion = event.matches;
      this.starfield.setReducedMotion(event.matches);
    };

    if (typeof query.addEventListener === "function") {
      query.addEventListener("change", handleChange);
    } else if (typeof query.addListener === "function") {
      query.addListener(handleChange);
    }
  }

  buildPhaseControls() {
    const sections = MCU_SECTIONS.filter((section) => (
      section.kind !== "saga" && (this.showHidden || !section.hidden)
    ));
    const sectionButtons = [
      `<button type="button" class="chip phase-chip" data-phase="all" aria-pressed="true">All sections</button>`,
      ...sections.map((section) => (
        `<button type="button" class="chip phase-chip section-${AppUtils.escapeHTML(section.id)}" data-phase="${AppUtils.escapeHTML(section.id)}" aria-pressed="false"><i class="phase-swatch"></i>${AppUtils.escapeHTML(section.short)}</button>`
      ))
    ];
    this.el.phaseChips.innerHTML = sectionButtons.join("");

    this.el.phaseKey.innerHTML = MCU_PHASES.map((phase) => (
      `<span class="phase-key-item ${AppUtils.phaseClass(phase.name)}"><i class="phase-key-bar"></i>${AppUtils.escapeHTML(phase.name)}</span>`
    )).join("");

    this.el.introPhases.innerHTML = MCU_PHASES.map((phase) => (
      `<span class="intro-phase ${AppUtils.phaseClass(phase.name)}"><i></i><strong>${AppUtils.escapeHTML(phase.name)}</strong><small>${AppUtils.escapeHTML(phase.years)}</small></span>`
    )).join("");
  }

  bindEvents() {
    window.addEventListener("resize", () => this.resize());
    window.addEventListener("keydown", (event) => this.onKeyDown(event));
    window.addEventListener("pointermove", (event) => {
      this.starfield.setPointer(
        (event.clientX / window.innerWidth) * 2 - 1,
        (event.clientY / window.innerHeight) * 2 - 1
      );
    }, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) {
        this.lastFrame = 0;
      }
    });
    window.addEventListener("hashchange", () => {
      const id = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (id && this.model.get(id)) {
        this.selectById(id, { updateHash: false });
      }
    });

    const canvas = this.el.canvas;
    canvas.addEventListener("pointerdown", (event) => this.onPointerDown(event));
    canvas.addEventListener("pointermove", (event) => this.onPointerMove(event));
    canvas.addEventListener("pointerup", (event) => this.onPointerUp(event));
    canvas.addEventListener("pointercancel", (event) => this.onPointerCancel(event));
    canvas.addEventListener("pointerleave", (event) => this.onPointerLeave(event));
    canvas.addEventListener("wheel", (event) => this.onWheel(event), { passive: false });

    this.el.btnReset.addEventListener("click", () => this.resetView());
    this.el.btnOverview.addEventListener("click", () => this.toggleOverview());
    this.el.btnNext.addEventListener("click", () => this.nextUnwatched());
    this.el.btnExplore.addEventListener("click", () => this.toggleToolbar());
    this.el.btnChecklist.addEventListener("click", () => this.toggleChecklist());
    this.el.toolbarClose.addEventListener("click", () => this.closeToolbar());
    this.el.panelClose.addEventListener("click", () => this.closePanel());
    this.el.checklistClose.addEventListener("click", () => this.closeChecklist());

    this.el.searchInput.addEventListener("input", () => this.runSearch());
    this.el.searchInput.addEventListener("keydown", (event) => this.onSearchKeyDown(event));
    this.el.searchClear.addEventListener("click", () => this.clearSearch());
    this.el.searchResults.addEventListener("click", (event) => {
      const result = event.target.closest(".search-result");
      if (!result) {
        return;
      }
      this.hideSearchResults();
      this.selectById(result.dataset.id);
    });

    this.el.typeChips.addEventListener("click", (event) => {
      const chip = event.target.closest(".chip");
      if (!chip) {
        return;
      }
      const type = chip.dataset.type;
      if (this.filters.types.has(type)) {
        this.filters.types.delete(type);
      } else {
        this.filters.types.add(type);
      }
      this.applyFilters({ fitView: true });
    });

    this.el.phaseChips.addEventListener("click", (event) => {
      const chip = event.target.closest(".phase-chip");
      if (!chip) {
        return;
      }
      this.toggleFilterValue(this.filters.phases, chip.dataset.phase, "all");
      this.applyFilters({ fitView: true });
    });

    this.el.universeChips.addEventListener("click", (event) => {
      const chip = event.target.closest(".chip");
      if (!chip) {
        return;
      }
      this.toggleFilterValue(this.filters.universes, chip.dataset.universe, "all");
      this.applyFilters({ fitView: true });
    });

    this.el.relevanceChips.addEventListener("click", (event) => {
      const chip = event.target.closest(".chip");
      if (!chip) {
        return;
      }
      this.toggleFilterValue(this.filters.relevance, chip.dataset.relevance, "all");
      this.applyFilters({ fitView: true });
    });

    this.el.filterBridges.addEventListener("change", () => {
      this.showBridges = this.el.filterBridges.checked;
    });

    this.el.filterUnwatched.addEventListener("change", () => {
      this.filters.unwatchedOnly = this.el.filterUnwatched.checked;
      this.exitOverview({ fitView: false });
      this.applyFilters({ fitView: true });
    });

    this.el.filterHidden.addEventListener("change", () => {
      this.setShowHidden(this.el.filterHidden.checked);
    });

    this.el.filterClear.addEventListener("click", () => {
      this.resetFilters(false);
      this.applyFilters({ fitView: true });
    });

    this.el.panelBody.addEventListener("click", (event) => {
      const watchButton = event.target.closest('[data-action="watch"]');
      if (watchButton && this.selectedId) {
        this.toggleWatched(this.selectedId);
        return;
      }

      const navButton = event.target.closest("[data-nav]");
      if (navButton && navButton.dataset.target) {
        this.selectById(navButton.dataset.target);
      }
    });

    this.el.checklistList.addEventListener("click", (event) => {
      const watchButton = event.target.closest(".check-watch");
      if (watchButton) {
        const item = event.target.closest(".checklist-item");
        if (item && !watchButton.disabled) {
          this.toggleWatched(item.dataset.id);
        }
        return;
      }

      const openButton = event.target.closest(".check-open");
      if (openButton) {
        const item = event.target.closest(".checklist-item");
        if (item) {
          this.selectById(item.dataset.id);
        }
      }
    });

    const markMissingImage = (event) => {
      if (event.target instanceof HTMLImageElement) {
        event.target.classList.add("is-missing");
      }
    };
    this.el.checklistList.addEventListener("error", markMissingImage, true);
    this.el.searchResults.addEventListener("error", markMissingImage, true);
    this.el.panelBody.addEventListener("error", markMissingImage, true);
    this.el.hoverCardBody.addEventListener("error", markMissingImage, true);

    this.el.introTour.addEventListener("click", () => {
      this.dismissIntro({ immediate: true });
      this.tour.start();
    });

    this.el.introStart.addEventListener("click", () => {
      this.dismissIntro();
      const target = this.model.firstUnwatched(this.watched) || this.model.first(false);
      if (target) {
        this.ensureVisible(target.id);
        this.selectById(target.id);
      }
    });

    this.el.introOverview.addEventListener("click", () => {
      this.dismissIntro();
      this.overview();
    });

    this.el.introOpenCheck.addEventListener("click", () => {
      this.dismissIntro();
      this.openChecklist();
    });

    this.el.intro.addEventListener("click", (event) => {
      if (event.target === this.el.intro) {
        this.dismissIntro();
      }
    });

    if (this.el.tourReplay) {
      this.el.tourReplay.addEventListener("click", () => {
        this.dismissIntro({ immediate: true });
        this.tour.start();
      });
    }
  }

  resize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.camera.setViewport(width, height);
    this.starfield.resize(width, height, dpr);
    this.renderer.resize(width, height, dpr);

    this.camera.minZoom = this.overviewFilmsOnly ? OVERVIEW_MIN_ZOOM : NORMAL_MIN_ZOOM;
    if (this.overviewFilmsOnly) {
      this.model.buildFilmOverview(this.overviewColumns());
      this.fitVisible(true);
    }
  }

  startLoop() {
    const loop = (timestamp) => {
      const delta = this.lastFrame
        ? Math.min(0.05, (timestamp - this.lastFrame) / 1000)
        : 0;
      this.lastFrame = timestamp;

      this.camera.update(delta);
      this.starfield.update(delta);

      if (!document.hidden) {
        this.starfield.draw();
        this.renderer.draw({
          selectedId: this.selectedId,
          hoveredId: this.hoveredId,
          searchMatches: this.searchMatches,
          watched: this.watched,
          reducedMotion: this.reducedMotion,
          overviewFilmsOnly: this.overviewFilmsOnly,
          showBridges: this.showBridges
        }, timestamp / 1000);
      }

      this.animationFrame = window.requestAnimationFrame(loop);
    };

    this.animationFrame = window.requestAnimationFrame(loop);
  }

  initIntroStats() {
    const movies = this.model.items.filter((item) => item.type === "movie").length;
    const series = this.model.items.filter((item) => item.type === "series").length;
    const extras = this.model.items.filter((item) => (
      item.type === "special" || item.type === "one-shot"
    )).length;

    this.el.introCount.textContent = String(this.model.items.length);
    this.el.introMovies.textContent = String(movies);
    this.el.introSeries.textContent = String(series);
    this.el.introExtras.textContent = String(extras);

    this.el.introStart.textContent = this.watched.size > 0
      ? "Continue to timeline"
      : "Skip to timeline";
  }

  setupIntro() {
    if (AppUtils.sessionGet(INTRO_KEY, "") === "1") {
      this.dismissIntro({ immediate: true, remember: false });
      return;
    }

    window.requestAnimationFrame(() => {
      if (document.body.contains(this.el.intro)) {
        this.el.introStart.focus({ preventScroll: true });
      }
    });
  }

  dismissIntro(options = {}) {
    const immediate = options.immediate === true;
    const remember = options.remember !== false;

    if (!document.body.contains(this.el.intro) || this.introDismissed) {
      return;
    }

    this.introDismissed = true;
    if (remember) {
      AppUtils.sessionSet(INTRO_KEY, "1");
    }

    this.el.intro.classList.add("is-leaving");

    const remove = () => {
      if (document.body.contains(this.el.intro)) {
        this.el.intro.remove();
      }
      this.el.canvas.focus({ preventScroll: true });
    };

    if (immediate || this.reducedMotion) {
      remove();
    } else {
      window.setTimeout(remove, 320);
    }
  }

  startTour() {
    this.dismissIntro({ immediate: true });
    this.tour.start();
  }

  markTourSeen() {
    AppUtils.sessionSet(INTRO_KEY, "1");
  }

  buildChecklist() {
    const fragment = document.createDocumentFragment();

    this.model.items.forEach((item) => {
      const listItem = document.createElement("li");
      const section = AppUtils.sectionMeta(item);
      listItem.className = `checklist-item section-${section.id}`;
      listItem.dataset.id = item.id;

      const upcoming = item.status === "upcoming";
      const disabled = upcoming ? " disabled" : "";
      const priority = AppUtils.relevanceMeta(item.relevance).label;
      const release = upcoming && item.releaseNote ? item.releaseNote : item.year;
      const meta = `${AppUtils.escapeHTML(String(release))} &middot; ${AppUtils.typeLabel(item.type)} &middot; ${AppUtils.escapeHTML(priority)}`;

      listItem.innerHTML = `
        <button class="check-open" type="button">
          <span class="check-number">${AppUtils.padIndex(item.index)}</span>
          <span class="check-thumb">
            <img src="${AppUtils.escapeHTML(item.poster)}" alt="" loading="lazy">
          </span>
          <span class="check-text">
            <strong>${AppUtils.escapeHTML(item.title)}</strong>
            <small><i class="check-phase"></i>${AppUtils.escapeHTML(section.short)} &middot; ${meta}</small>
          </span>
        </button>
        <button class="check-watch" type="button" data-watch="${AppUtils.escapeHTML(item.id)}" aria-pressed="false" aria-label="Mark ${AppUtils.escapeHTML(item.title)} as watched"${disabled}></button>
      `;

      fragment.appendChild(listItem);
    });

    this.el.checklistList.innerHTML = "";
    this.el.checklistList.appendChild(fragment);
    this.updateChecklistState();
  }

  updateChecklistState() {
    const rows = this.el.checklistList.querySelectorAll(".checklist-item");

    rows.forEach((row) => {
      const id = row.dataset.id;
      const watched = this.watched.has(id);
      const selected = id === this.selectedId;
      const watchButton = row.querySelector(".check-watch");
      const item = this.model.get(id);

      row.classList.toggle("is-watched", watched);
      row.classList.toggle("is-selected", selected);

      if (!watchButton) {
        return;
      }

      watchButton.classList.toggle("is-watched", watched);
      watchButton.textContent = watched ? "\u2713" : "";
      watchButton.setAttribute("aria-pressed", String(watched));

      if (item) {
        watchButton.setAttribute(
          "aria-label",
          watched
            ? `Mark ${item.title} as unwatched`
            : `Mark ${item.title} as watched`
        );
      }
    });
  }

  runtimeMinutes(ids) {
    let total = 0;
    ids.forEach((id) => {
      const item = this.model.get(id);
      if (item && item.status === "released" && item.runtime) {
        total += item.runtime;
      }
    });
    return total;
  }

  updateProgress() {
    const visible = this.model.visibleItems();
    const total = visible.length;
    const watchedVisible = visible.filter((item) => this.watched.has(item.id));
    const count = watchedVisible.length;
    const percent = total > 0 ? Math.round((count / total) * 100) : 0;
    const released = visible.filter((item) => item.status === "released");
    const releasedRuntime = this.runtimeMinutes(released.map((item) => item.id));
    const watchedRuntime = this.runtimeMinutes(watchedVisible.map((item) => item.id));
    const remainingRuntime = Math.max(0, releasedRuntime - watchedRuntime);

    this.el.progressCount.textContent = `${count} / ${total}`;
    this.el.progressPercent.textContent = `${percent}% complete`;
    this.el.progressTime.textContent = total === 0
      ? "No titles visible"
      : remainingRuntime > 0
        ? `${AppUtils.formatDuration(remainingRuntime)} left`
        : "All watched";
    this.el.progressTrack.max = Math.max(1, total);
    this.el.progressTrack.value = count;

    this.el.checklistCount.textContent = `${count} of ${total} watched`;
    this.el.checklistTrack.max = Math.max(1, total);
    this.el.checklistTrack.value = count;
  }

  applyFilters(options = {}) {
    this.exitOverview({ fitView: false, silent: true });
    const total = this.model.items.length;
    const count = this.model.applyFilters(this.filters, this.watched);
    const visibleRuntime = this.runtimeMinutes(this.model.visibleIds);
    const runtimeSuffix = visibleRuntime > 0
      ? ` \u00b7 ${AppUtils.formatDuration(visibleRuntime)}`
      : "";

    this.el.visibleCount.textContent = count === total
      ? `${total} titles${runtimeSuffix}`
      : `${count} of ${total} titles${runtimeSuffix}`;

    this.updateFilterControls();

    if (this.selectedId && !this.model.visibleIds.has(this.selectedId)) {
      this.closePanel();
    }

    if (this.hoveredId && !this.model.visibleIds.has(this.hoveredId)) {
      this.clearHover();
    }

    if (options.fitView) {
      this.fitVisible();
    }

    this.updateProgress();

    if (count === 0 && !options.silent) {
      this.showToast("No titles match these filters.");
    }

    return count;
  }

  updateFilterControls() {
    const typeChips = this.el.typeChips.querySelectorAll(".chip");
    typeChips.forEach((chip) => {
      chip.setAttribute("aria-pressed", String(this.filters.types.has(chip.dataset.type)));
    });

    const phaseChips = this.el.phaseChips.querySelectorAll(".phase-chip");
    phaseChips.forEach((chip) => {
      const phase = chip.dataset.phase;
      const pressed = phase === "all"
        ? this.filters.phases.size === 0
        : this.filters.phases.has(phase);
      chip.setAttribute("aria-pressed", String(pressed));
    });

    const universeChips = this.el.universeChips.querySelectorAll(".chip");
    universeChips.forEach((chip) => {
      const universe = chip.dataset.universe;
      const pressed = universe === "all"
        ? this.filters.universes.size === 0
        : this.filters.universes.has(universe);
      chip.setAttribute("aria-pressed", String(pressed));
    });

    const relevanceChips = this.el.relevanceChips.querySelectorAll(".chip");
    relevanceChips.forEach((chip) => {
      const relevance = chip.dataset.relevance;
      const pressed = relevance === "all"
        ? this.filters.relevance.size === 0
        : this.filters.relevance.has(relevance);
      chip.setAttribute("aria-pressed", String(pressed));
    });

    this.el.filterBridges.checked = this.showBridges;
    this.el.filterUnwatched.checked = this.filters.unwatchedOnly;
    this.el.filterHidden.checked = this.showHidden;
  }

  resetFilters(applyNow = true) {
    this.filters.types.clear();
    this.filters.phases.clear();
    this.filters.universes.clear();
    this.filters.relevance.clear();
    this.filters.unwatchedOnly = false;
    this.updateFilterControls();
    if (applyNow) {
      this.applyFilters({ fitView: true });
    }
  }

  toggleToolbar(force) {
    const currentlyHidden = this.el.toolbar.classList.contains("hidden");
    const show = typeof force === "boolean" ? force : currentlyHidden;

    if (show) {
      this.exitOverview({ fitView: false, silent: true });
      this.closePanel();
      this.closeChecklist();
      this.hideHoverCard();
      this.el.toolbar.classList.remove("hidden");
      this.el.toolbar.setAttribute("aria-hidden", "false");
      this.el.btnExplore.setAttribute("aria-expanded", "true");
      if (this.el.searchInput.value.trim()) {
        this.runSearch();
      }
      this.el.searchInput.focus({ preventScroll: true });
    } else {
      this.closeToolbar();
    }
  }

  closeToolbar() {
    const wasOpen = !this.el.toolbar.classList.contains("hidden");
    this.el.toolbar.classList.add("hidden");
    this.el.toolbar.setAttribute("aria-hidden", "true");
    this.el.btnExplore.setAttribute("aria-expanded", "false");

    if (wasOpen && this.el.toolbar.contains(document.activeElement)) {
      this.el.canvas.focus({ preventScroll: true });
    }
  }

  toggleChecklist(force) {
    const currentlyHidden = this.el.checklistPanel.classList.contains("hidden");
    const show = typeof force === "boolean" ? force : currentlyHidden;

    if (show) {
      this.openChecklist();
    } else {
      this.closeChecklist();
    }
  }

  openChecklist() {
    this.exitOverview({ fitView: false, silent: true });
    this.closeToolbar();
    if (window.innerWidth <= 980) {
      this.closePanel();
    }
    this.hideHoverCard();
    this.el.checklistPanel.classList.remove("hidden");
    this.el.checklistPanel.setAttribute("aria-hidden", "false");
    this.el.btnChecklist.setAttribute("aria-expanded", "true");
    this.updateChecklistState();
    window.requestAnimationFrame(() => this.scrollChecklistTo(this.selectedId));
  }

  closeChecklist() {
    const wasOpen = !this.el.checklistPanel.classList.contains("hidden");
    this.el.checklistPanel.classList.add("hidden");
    this.el.checklistPanel.setAttribute("aria-hidden", "true");
    this.el.btnChecklist.setAttribute("aria-expanded", "false");

    if (wasOpen && this.el.checklistPanel.contains(document.activeElement)) {
      this.el.canvas.focus({ preventScroll: true });
    }
  }

  scrollChecklistTo(id) {
    if (!id || this.el.checklistPanel.classList.contains("hidden")) {
      return;
    }

    const row = this.el.checklistList.querySelector(`[data-id="${id}"]`);
    if (row) {
      row.scrollIntoView({ block: "center" });
    }
  }

  runSearch() {
    const raw = this.el.searchInput.value;
    const query = raw.trim().toLowerCase();
    this.el.searchClear.classList.toggle("hidden", raw.length === 0);
    this.searchMatches.clear();

    if (!query) {
      this.hideSearchResults();
      return;
    }

    const matches = this.model.items.filter((item) => {
      const universe = AppUtils.universeMeta(item.universe);
      const relevance = AppUtils.relevanceMeta(item.relevance);
      const section = AppUtils.sectionMeta(item);
      return item.title.toLowerCase().includes(query)
        || String(item.year).includes(query)
        || item.era.toLowerCase().includes(query)
        || item.saga.toLowerCase().includes(query)
        || item.setting.toLowerCase().includes(query)
        || (item.phase || "").toLowerCase().includes(query)
        || section.title.toLowerCase().includes(query)
        || section.short.toLowerCase().includes(query)
        || section.eyebrow.toLowerCase().includes(query)
        || universe.label.toLowerCase().includes(query)
        || universe.short.toLowerCase().includes(query)
        || relevance.label.toLowerCase().includes(query)
        || AppUtils.typeLabel(item.type).toLowerCase().includes(query)
        || (item.tag && item.tag.toLowerCase().includes(query))
        || item.description.toLowerCase().includes(query);
    });

    matches.forEach((item) => this.searchMatches.add(item.id));
    this.renderSearchResults(matches, raw.trim());
  }

  renderSearchResults(matches, query) {
    const visibleMatches = matches.slice(0, 8);
    let html = "";

    if (visibleMatches.length === 0) {
      html = `<p class="search-empty">No titles match &ldquo;${AppUtils.escapeHTML(query)}&rdquo;.</p>`;
    } else {
      visibleMatches.forEach((item) => {
        const universe = AppUtils.universeMeta(item.universe);
        const section = AppUtils.sectionMeta(item);
        html += `
          <button class="search-result section-${section.id}" type="button" data-id="${AppUtils.escapeHTML(item.id)}">
            <span class="result-thumb"><img src="${AppUtils.escapeHTML(item.poster)}" alt="" loading="lazy"></span>
            <span class="result-copy">
              <strong>${AppUtils.escapeHTML(item.title)}</strong>
              <small>${AppUtils.escapeHTML(section.short)} &middot; ${item.year} &middot; ${AppUtils.escapeHTML(universe.short)}</small>
            </span>
          </button>
        `;
      });

      if (matches.length > visibleMatches.length) {
        html += `<p class="search-more">+${matches.length - visibleMatches.length} more. Refine your search.</p>`;
      }
    }

    this.el.searchResults.innerHTML = html;
    this.el.searchResults.classList.remove("hidden");
  }

  hideSearchResults() {
    this.el.searchResults.classList.add("hidden");
  }

  clearSearch() {
    this.el.searchInput.value = "";
    this.el.searchClear.classList.add("hidden");
    this.searchMatches.clear();
    this.hideSearchResults();
    this.el.searchInput.focus({ preventScroll: true });
  }

  onSearchKeyDown(event) {
    if (event.key === "Enter") {
      const firstResult = this.el.searchResults.querySelector(".search-result");
      if (firstResult) {
        event.preventDefault();
        firstResult.click();
      }
    } else if (event.key === "ArrowDown") {
      const firstResult = this.el.searchResults.querySelector(".search-result");
      if (firstResult) {
        event.preventDefault();
        firstResult.focus();
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      if (!this.el.searchResults.classList.contains("hidden")) {
        this.hideSearchResults();
      } else {
        this.closeToolbar();
      }
    }
  }

  selectById(id, options = {}) {
    const item = this.model.get(id);
    if (!item) {
      return;
    }

    if (item.hidden && !this.showHidden) {
      this.el.filterHidden.checked = true;
      this.setShowHidden(true);
    }

    if (!this.model.visibleIds.has(id)) {
      this.resetFilters(false);
      this.applyFilters({ silent: true });
    }

    this.exitOverview({ fitView: false, silent: true });
    this.selectedId = id;
    this.clearHover();
    this.closeToolbar();
    if (window.innerWidth <= 980) {
      this.closeChecklist();
    }

    this.el.infoPanel.classList.remove("hidden");
    this.el.infoPanel.setAttribute("aria-hidden", "false");
    AppUtils.applySectionTheme(this.el.infoPanel, item);
    this.renderInfo(item);
    this.el.infoPanel.scrollTop = 0;
    this.updateChecklistState();
    this.scrollChecklistTo(id);

    if (options.updateHash !== false) {
      try {
        window.history.replaceState(null, "", `#${encodeURIComponent(id)}`);
      } catch (error) {
        window.location.hash = encodeURIComponent(id);
      }
    }

    const zoom = Math.min(
      this.camera.maxZoom,
      Math.max(this.camera.zoom, options.zoom || 1.02)
    );
    const offset = this.panelOffset();
    const targetX = item.x + offset.x / zoom;
    const targetY = item.y + offset.y / zoom;
    const immediate = options.immediate === true || this.reducedMotion;

    this.camera.focusOn(targetX, targetY, zoom, immediate);
  }

  renderInfo(item) {
    const watched = this.watched.has(item.id);
    const upcoming = item.status === "upcoming";
    const previous = this.model.previous(item.id, true);
    const next = this.model.next(item.id, true);
    const section = AppUtils.sectionMeta(item);
    const relevance = AppUtils.relevanceMeta(item.relevance);
    const universe = AppUtils.universeMeta(item.universe);
    const posterSource = item.posterSource && item.posterSource.kind === "wiki"
      ? "Wikipedia"
      : item.posterSource && item.posterSource.kind === "tvmaze"
        ? "TVmaze"
        : item.posterSource && item.posterSource.kind === "custom"
          ? "Marvel.com"
          : "Marvel Database";
    const release = upcoming && item.releaseNote ? item.releaseNote : item.year;
    const runtime = upcoming ? "TBA" : AppUtils.runtimeLabel(item) || "TBA";
    const watchText = upcoming
      ? "Not released yet"
      : watched
        ? "\u2713 Watched"
        : "Mark as watched";
    const watchDisabled = upcoming ? " disabled" : "";
    const previousDisabled = previous ? "" : " disabled";
    const nextDisabled = next ? "" : " disabled";
    const previousTitle = previous ? AppUtils.escapeHTML(previous.title) : "";
    const nextTitle = next ? AppUtils.escapeHTML(next.title) : "";
    const type = AppUtils.typeLabel(item.type);

    this.el.panelBody.innerHTML = `
      <p class="eyebrow">${AppUtils.padIndex(item.index)} / ${this.model.items.length} &middot; ${AppUtils.escapeHTML(section.short)}</p>
      <h2>${AppUtils.escapeHTML(item.title)}</h2>
      <div class="tag-row">
        <span class="tag tag-${item.type}">${type}</span>
        <span class="tag tag-relevance tag-${item.relevance}">${AppUtils.escapeHTML(relevance.label)}</span>
        <span class="tag">${AppUtils.escapeHTML(universe.short)}</span>
        ${item.animated ? '<span class="tag">Animated</span>' : ""}
        ${upcoming ? '<span class="tag tag-upcoming">Upcoming</span>' : ""}
      </div>
      <div class="panel-poster-grid">
        <div class="poster-frame">
          <div class="poster-fallback">Poster unavailable</div>
          <img src="${AppUtils.escapeHTML(item.poster)}" alt="Poster for ${AppUtils.escapeHTML(item.title)}" loading="eager">
        </div>
        <div class="panel-facts">
          <div class="fact-phase">
            <span>Section</span>
            <strong>${AppUtils.escapeHTML(section.short)}</strong>
            <small>${AppUtils.escapeHTML(section.saga || section.universe)} &middot; ${AppUtils.escapeHTML(section.years)}</small>
          </div>
          <dl class="fact-list">
            <div><dt>Universe</dt><dd>${AppUtils.escapeHTML(universe.label)}</dd></div>
            <div><dt>Released</dt><dd>${AppUtils.escapeHTML(String(release))}</dd></div>
            <div><dt>Runtime</dt><dd>${runtime}</dd></div>
            <div><dt>Set in</dt><dd>${AppUtils.escapeHTML(item.setting)}</dd></div>
            <div><dt>Status</dt><dd>${upcoming ? "Upcoming" : "Released"}</dd></div>
          </dl>
        </div>
      </div>
      <div class="relevance-box">
        <span>Why it matters</span>
        <p>${AppUtils.escapeHTML(item.relevanceNote || relevance.description)}</p>
      </div>
      <p class="panel-desc">${AppUtils.escapeHTML(item.description)}</p>
      <button type="button" class="watch-button ${watched ? "is-watched" : ""}" data-action="watch" aria-pressed="${watched}"${watchDisabled}>${watchText}</button>
      <div class="panel-nav">
        <button type="button" data-nav="prev" data-target="${previous ? AppUtils.escapeHTML(previous.id) : ""}" title="${previousTitle}"${previousDisabled}>&larr; Previous</button>
        <button type="button" data-nav="next" data-target="${next ? AppUtils.escapeHTML(next.id) : ""}" title="${nextTitle}"${nextDisabled}>Next &rarr;</button>
      </div>
      <dl class="meta-grid">
        <div><dt>Saga</dt><dd>${AppUtils.escapeHTML(item.saga)}</dd></div>
        <div><dt>Era</dt><dd>${AppUtils.escapeHTML(item.era)}</dd></div>
        <div><dt>Priority</dt><dd>${AppUtils.escapeHTML(relevance.label)}</dd></div>
        <div><dt>Format</dt><dd>${type}</dd></div>
      </dl>
      <p class="panel-credit">Poster via ${posterSource}.</p>
    `;

    const frame = this.el.panelBody.querySelector(".poster-frame");
    const image = frame ? frame.querySelector("img") : null;

    if (frame && image) {
      const markMissing = () => frame.classList.add("is-missing");
      image.addEventListener("error", markMissing);
      if (image.complete && image.naturalWidth === 0) {
        markMissing();
      }
    }
  }

  panelOffset() {
    const rect = this.el.infoPanel.getBoundingClientRect();
    if (window.innerWidth > 980) {
      return {
        x: (rect.width + 24) / 2,
        y: 0
      };
    }

    const desiredTop = Math.max(84, rect.top - 72);
    const offset = window.innerHeight / 2 - desiredTop;

    return {
      x: 0,
      y: Math.max(0, Math.min(window.innerHeight * 0.42, offset))
    };
  }

  closePanel() {
    const wasOpen = !this.el.infoPanel.classList.contains("hidden");
    this.selectedId = null;
    this.el.infoPanel.classList.add("hidden");
    this.el.infoPanel.setAttribute("aria-hidden", "true");
    this.updateChecklistState();

    if (wasOpen && this.el.infoPanel.contains(document.activeElement)) {
      this.el.canvas.focus({ preventScroll: true });
    }
  }

  toggleWatched(id) {
    const item = this.model.get(id);
    if (!item) {
      return;
    }

    if (item.status === "upcoming") {
      this.showToast(`${item.title} has not been released yet.`);
      return;
    }

    const wasWatched = this.watched.has(id);
    if (wasWatched) {
      this.watched.delete(id);
    } else {
      this.watched.add(id);
    }

    this.saveWatched();
    this.updateProgress();
    this.updateChecklistState();

    if (this.filters.unwatchedOnly) {
      this.applyFilters();
    }

    if (this.selectedId === id) {
      this.updatePanelWatchButton(item);
    }

    this.showToast(
      wasWatched
        ? `${item.title} removed from your watched list.`
        : `${item.title} marked as watched.`
    );
  }

  updatePanelWatchButton(item) {
    const button = this.el.panelBody.querySelector('[data-action="watch"]');
    if (!button || item.status === "upcoming") {
      return;
    }

    const watched = this.watched.has(item.id);
    button.classList.toggle("is-watched", watched);
    button.textContent = watched ? "\u2713 Watched" : "Mark as watched";
    button.setAttribute("aria-pressed", String(watched));
  }

  resetView() {
    this.exitOverview({ fitView: false });
    this.closePanel();
    this.closeToolbar();
    this.closeChecklist();
    this.clearHover();

    const first = this.model.first(true) || this.model.first(false);
    if (!first) {
      return;
    }

    this.camera.focusOn(first.x, first.y, 1.02, this.reducedMotion);
    this.el.canvas.focus({ preventScroll: true });
  }

  overviewColumns() {
    const width = window.innerWidth;
    if (width <= 560) {
      return 4;
    }
    if (width <= 900) {
      return 5;
    }
    if (width <= 1100) {
      return 6;
    }
    return 8;
  }

  overviewPadding() {
    const width = window.innerWidth;
    if (width <= 560) {
      return 48;
    }
    if (width <= 900) {
      return 72;
    }
    if (width <= 1100) {
      return 96;
    }
    return 190;
  }

  overview() {
    if (this.overviewFilmsOnly) {
      return;
    }

    if (this.model.filmOverviewItems().length === 0) {
      this.showToast("No films match these filters.");
      return;
    }

    this.preOverviewCamera = {
      x: this.camera.x,
      y: this.camera.y,
      zoom: this.camera.zoom
    };
    this.overviewFilmsOnly = true;
    this.camera.minZoom = OVERVIEW_MIN_ZOOM;
    document.body.classList.add("is-overview");
    this.el.btnOverview.setAttribute("aria-pressed", "true");
    this.closePanel();
    this.closeToolbar();
    this.closeChecklist();
    this.clearHover();

    const bounds = this.model.filmOverviewBounds(this.overviewColumns());
    this.camera.fit(bounds, this.overviewPadding(), 1, this.reducedMotion);
    this.el.canvas.focus({ preventScroll: true });
  }

  toggleOverview() {
    if (this.overviewFilmsOnly) {
      this.exitOverview({ restoreCamera: true });
    } else {
      this.overview();
    }
  }

  exitOverview(options = {}) {
    if (!this.overviewFilmsOnly) {
      return;
    }

    this.overviewFilmsOnly = false;
    this.camera.minZoom = NORMAL_MIN_ZOOM;
    document.body.classList.remove("is-overview");
    this.el.btnOverview.setAttribute("aria-pressed", "false");

    const saved = this.preOverviewCamera;
    this.preOverviewCamera = null;

    if (options.restoreCamera && saved) {
      this.camera.focusOn(saved.x, saved.y, saved.zoom, this.reducedMotion);
    } else if (options.fitView !== false && !options.silent) {
      this.fitVisible();
    }
  }

  fitVisible(immediate = this.reducedMotion) {
    const bounds = this.overviewFilmsOnly
      ? this.model.filmOverviewBounds(this.overviewColumns())
      : this.model.visibleBounds();
    const padding = this.overviewFilmsOnly ? this.overviewPadding() : 190;
    const offset = this.rightPanelOffset();

    if (!this.overviewFilmsOnly) {
      const width = Math.max(1, bounds.maxX - bounds.minX);
      const height = Math.max(1, bounds.maxY - bounds.minY);
      const panelGutter = Math.abs(offset) * 2;
      const availableWidth = Math.max(220, this.camera.width - padding * 2 - panelGutter);
      const availableHeight = Math.max(220, this.camera.height - padding * 2);
      const fitZoom = Math.min(availableWidth / width, availableHeight / height, 1);

      if (fitZoom < this.camera.minZoom) {
        const first = this.model.first(true) || this.model.first(false);
        if (first) {
          const zoom = 1.02;
          this.camera.focusOn(first.x + offset / zoom, first.y, zoom, immediate);
          if (!this.fitHintShown) {
            this.fitHintShown = true;
            this.showToast("Too many titles to fit. Showing the first title \u2014 use Film overview for all films.");
          }
          return;
        }
      }
    }

    this.camera.fit(bounds, padding, 1, immediate, offset);
  }

  rightPanelOffset() {
    if (window.innerWidth <= 980) {
      return 0;
    }

    const panel = !this.el.toolbar.classList.contains("hidden")
      ? this.el.toolbar
      : !this.el.infoPanel.classList.contains("hidden")
        ? this.el.infoPanel
        : null;

    if (!panel) {
      return 0;
    }

    const rect = panel.getBoundingClientRect();
    return rect.width > 0 ? (rect.width + 24) / 2 : 0;
  }

  nextUnwatched() {
    const target = this.model.firstUnwatched(this.watched);
    if (!target) {
      const upcoming = this.model.firstUpcoming();
      if (upcoming) {
        this.showToast(`You are caught up. ${upcoming.title} arrives ${upcoming.releaseNote}.`);
      } else {
        this.showToast("Everything is watched. Time for a rewatch.");
      }
      return;
    }

    this.ensureVisible(target.id);
    this.selectById(target.id);
  }

  ensureVisible(id) {
    if (!this.model.visibleIds.has(id)) {
      this.resetFilters(false);
      this.applyFilters({ silent: true });
    }
  }

  travel(direction) {
    const visible = this.model.visibleItems();
    if (visible.length === 0) {
      this.showToast("No titles match these filters.");
      return;
    }

    let target = null;

    if (!this.selectedId) {
      target = direction > 0 ? visible[0] : visible[visible.length - 1];
    } else {
      const index = visible.findIndex((item) => item.id === this.selectedId);
      if (index === -1) {
        target = visible[0];
      } else {
        target = visible[index + direction] || null;
      }
    }

    if (!target) {
      this.showToast(direction > 0
        ? "You are at the end of this timeline."
        : "You are at the beginning of this timeline.");
      return;
    }

    this.selectById(target.id);
  }

  onKeyDown(event) {
    if (event.key === "Escape") {
      if (document.body.contains(this.el.intro) && !this.introDismissed) {
        event.preventDefault();
        this.dismissIntro();
        return;
      }
      if (!this.el.searchResults.classList.contains("hidden")) {
        event.preventDefault();
        this.hideSearchResults();
        return;
      }
      if (!this.el.infoPanel.classList.contains("hidden")) {
        event.preventDefault();
        this.closePanel();
        this.el.canvas.focus({ preventScroll: true });
        return;
      }
      if (!this.el.toolbar.classList.contains("hidden")) {
        event.preventDefault();
        this.closeToolbar();
        this.el.canvas.focus({ preventScroll: true });
        return;
      }
      if (!this.el.checklistPanel.classList.contains("hidden")) {
        event.preventDefault();
        this.closeChecklist();
        this.el.canvas.focus({ preventScroll: true });
        return;
      }
      if (!this.el.hoverCard.classList.contains("hidden")) {
        event.preventDefault();
        this.clearHover();
        return;
      }
      if (this.overviewFilmsOnly) {
        event.preventDefault();
        this.exitOverview({ restoreCamera: true });
        return;
      }
      return;
    }

    const interactive = event.target instanceof HTMLElement
      && event.target.closest("button, a, input, select, textarea, [contenteditable='true']");
    if (interactive) {
      return;
    }

    if (document.body.contains(this.el.intro) && !this.introDismissed) {
      return;
    }

    const key = event.key.toLowerCase();

    if (event.key === "ArrowRight") {
      event.preventDefault();
      this.travel(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      this.travel(-1);
    } else if (event.key === "Home") {
      event.preventDefault();
      const first = this.model.first(true);
      if (first) {
        this.selectById(first.id);
      }
    } else if (event.key === "End") {
      event.preventDefault();
      const last = this.model.last(true);
      if (last) {
        this.selectById(last.id);
      }
    } else if (event.key === " " && this.selectedId) {
      event.preventDefault();
      this.toggleWatched(this.selectedId);
    } else if (key === "f") {
      event.preventDefault();
      this.toggleToolbar(true);
    } else if (key === "o") {
      event.preventDefault();
      this.toggleOverview();
    } else if (key === "r") {
      event.preventDefault();
      this.resetView();
    } else if (key === "n") {
      event.preventDefault();
      this.nextUnwatched();
    } else if (key === "c") {
      event.preventDefault();
      this.toggleChecklist(true);
    } else if (key === "b") {
      event.preventDefault();
      this.showBridges = !this.showBridges;
      this.el.filterBridges.checked = this.showBridges;
      this.showToast(this.showBridges ? "Universe bridges visible." : "Universe bridges hidden.");
    } else if (key === "t") {
      event.preventDefault();
      this.startTour();
    }
  }

  onPointerDown(event) {
    if (event.pointerType === "mouse" && event.button !== 0) {
      return;
    }

    event.preventDefault();
    const overviewItem = this.overviewFilmsOnly
      ? this.model.hitTest(
        event.clientX,
        event.clientY,
        this.camera,
        (candidate) => candidate.type === "movie",
        true
      )
      : null;
    this.el.canvas.focus({ preventScroll: true });
    this.clearHover();

    try {
      this.el.canvas.setPointerCapture(event.pointerId);
    } catch (error) {
      this.pointers.delete(event.pointerId);
    }

    this.pointers.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY
    });

    if (this.pointers.size === 1) {
      const item = this.overviewFilmsOnly
        ? overviewItem
        : this.model.hitTest(event.clientX, event.clientY, this.camera);
      this.gesture = {
        mode: "press",
        startX: event.clientX,
        startY: event.clientY,
        lastX: event.clientX,
        lastY: event.clientY,
        pending: item,
        moved: false
      };
    } else if (this.pointers.size === 2) {
      const points = Array.from(this.pointers.values());
      const first = points[0];
      const second = points[1];
      const midpointX = (first.x + second.x) / 2;
      const midpointY = (first.y + second.y) / 2;

      this.gesture = {
        mode: "pinch",
        startDistance: Math.max(1, Math.hypot(first.x - second.x, first.y - second.y)),
        startZoom: this.camera.zoom,
        world: this.camera.screenToWorld(midpointX, midpointY)
      };

      this.camera.cancelFocus();
      this.el.canvas.classList.add("is-dragging");
    }
  }

  onPointerMove(event) {
    if (this.pointers.has(event.pointerId)) {
      this.pointers.set(event.pointerId, {
        x: event.clientX,
        y: event.clientY
      });
    }

    if (!this.gesture) {
      this.updateHover(event);
      return;
    }

    if (this.gesture.mode === "pinch") {
      if (this.pointers.size < 2) {
        return;
      }

      const points = Array.from(this.pointers.values());
      const first = points[0];
      const second = points[1];
      const midpointX = (first.x + second.x) / 2;
      const midpointY = (first.y + second.y) / 2;
      const distance = Math.max(1, Math.hypot(first.x - second.x, first.y - second.y));
      const zoom = AppUtils.clamp(
        this.gesture.startZoom * (distance / this.gesture.startDistance),
        this.camera.minZoom,
        this.camera.maxZoom
      );

      this.camera.zoom = zoom;
      this.camera.x = this.gesture.world.x - (midpointX - this.camera.width / 2) / zoom;
      this.camera.y = this.gesture.world.y - (midpointY - this.camera.height / 2) / zoom;
      this.camera.cancelFocus();
      return;
    }

    if (this.gesture.mode === "press") {
      const deltaX = event.clientX - this.gesture.startX;
      const deltaY = event.clientY - this.gesture.startY;

      if (Math.hypot(deltaX, deltaY) > 4) {
        this.gesture.mode = "pan";
        this.gesture.moved = true;
        this.gesture.pending = null;
        this.el.canvas.classList.add("is-dragging");
        this.clearHover();
        this.camera.cancelFocus();
      }
    }

    if (this.gesture.mode === "pan") {
      const panX = event.clientX - this.gesture.lastX;
      const panY = event.clientY - this.gesture.lastY;
      this.camera.panByScreen(panX, panY);
      this.gesture.lastX = event.clientX;
      this.gesture.lastY = event.clientY;
    }
  }

  onPointerUp(event) {
    const gesture = this.gesture;
    this.pointers.delete(event.pointerId);

    try {
      this.el.canvas.releasePointerCapture(event.pointerId);
    } catch (error) {
      this.pointers.delete(event.pointerId);
    }

    if (this.pointers.size === 0) {
      this.gesture = null;
      this.el.canvas.classList.remove("is-dragging");

      if (gesture && gesture.mode === "press" && !gesture.moved) {
        if (gesture.pending) {
          this.selectById(gesture.pending.id);
        } else if (this.overviewFilmsOnly) {
          this.exitOverview({ restoreCamera: true });
        } else if (event.pointerType === "mouse") {
          this.updateHover(event);
        }
      } else if (event.pointerType === "mouse") {
        this.updateHover(event);
      }
    } else if (this.pointers.size === 1 && gesture && gesture.mode === "pinch") {
      const remaining = this.pointers.values().next().value;
      this.gesture = {
        mode: "pan",
        startX: remaining.x,
        startY: remaining.y,
        lastX: remaining.x,
        lastY: remaining.y,
        pending: null,
        moved: true
      };
    }
  }

  onPointerCancel(event) {
    this.pointers.delete(event.pointerId);
    if (this.pointers.size === 0) {
      this.gesture = null;
      this.el.canvas.classList.remove("is-dragging");
    }
  }

  onPointerLeave() {
    if (this.gesture) {
      return;
    }
    this.clearHover();
  }

  onWheel(event) {
    event.preventDefault();
    const delta = event.deltaMode === 1
      ? event.deltaY * 16
      : event.deltaMode === 2
        ? event.deltaY * this.camera.height
        : event.deltaY;
    const factor = Math.exp(-delta * 0.0014);
    if (!this.overviewFilmsOnly) {
      this.exitOverview({ fitView: false, silent: true, restoreCamera: true });
    }
    this.camera.zoomAt(event.clientX, event.clientY, factor);
    this.clearHover();
  }

  updateHover(event) {
    if (event.pointerType && event.pointerType !== "mouse") {
      return;
    }

    const predicate = this.overviewFilmsOnly
      ? (candidate) => candidate.type === "movie"
      : null;
    const item = this.model.hitTest(
      event.clientX,
      event.clientY,
      this.camera,
      predicate,
      this.overviewFilmsOnly
    );

    if (!item) {
      this.clearHover();
      return;
    }

    this.hoveredId = item.id;
    this.el.canvas.classList.add("is-hovering");
    this.showHoverCard(item);
  }

  showHoverCard(item) {
    if (window.innerWidth <= 980) {
      return;
    }

    if (this.hoverPreviewId === item.id) {
      return;
    }

    const relevance = AppUtils.relevanceMeta(item.relevance);
    const universe = AppUtils.universeMeta(item.universe);
    const section = AppUtils.sectionMeta(item);
    const runtime = AppUtils.runtimeLabel(item);
    const posterSource = item.posterSource && item.posterSource.kind === "wiki"
      ? "Wikipedia"
      : "TVmaze";

    this.el.hoverCardBody.innerHTML = `
      <div class="hover-poster">
        <img src="${AppUtils.escapeHTML(item.poster)}" alt="" loading="eager">
      </div>
      <div class="hover-copy">
        <span class="hover-phase">${AppUtils.escapeHTML(section.short)}</span>
        <strong>${AppUtils.escapeHTML(item.title)}</strong>
        <span>${item.year} &middot; ${AppUtils.escapeHTML(AppUtils.typeLabel(item.type))}</span>
        ${runtime ? `<span>${runtime}</span>` : ""}
        <span>${AppUtils.escapeHTML(universe.short)} &middot; ${AppUtils.escapeHTML(relevance.label)}</span>
      </div>
      <span class="hover-source">Poster via ${posterSource}</span>
    `;

    AppUtils.applySectionTheme(this.el.hoverCard, item);
    this.el.hoverCard.classList.toggle("is-left", !this.el.infoPanel.classList.contains("hidden"));
    this.el.hoverCard.classList.remove("hidden");
    this.hoverPreviewId = item.id;
  }

  hideHoverCard() {
    this.el.hoverCard.classList.add("hidden");
    this.hoverPreviewId = null;
  }

  clearHover() {
    window.clearTimeout(this.hoverTimer);
    this.hoveredId = null;
    this.el.canvas.classList.remove("is-hovering");
    this.hideHoverCard();
  }

  showToast(message) {
    window.clearTimeout(this.toastTimer);
    this.el.toast.textContent = message;
    this.el.toast.classList.remove("hidden");
    this.toastTimer = window.setTimeout(() => {
      this.el.toast.classList.add("hidden");
    }, 2800);
  }
}

const app = new TimelineApp();
app.init();
window.mcuTimeline = app;

import { ATRIUM_DATA, COURSE_META, getAllExhibits, ROOMS_DATA } from '../data/courseData.js';

const MOOD_ORDER = ['day', 'golden', 'night'];

/**
 * Contrôleur de l'interface éditoriale du musée virtuel 3D :
 *  - Couverture curatoriale (Najwa Ghorab — Master 1 DIPEA) avec accès direct aux 5 salles
 *  - Synchronisation automatique du thème UI avec Jour / Vernissage / Nocturne
 *  - Visite guidée étape par étape (Hall central + 5 séances)
 *  - Mini-plan SVG temps réel (5 salles + cimaises de Constantine + points consultés)
 *  - Fiches magazine complètes avec mode lecture agrandie, onglets par rubrique,
 *    galerie photo cliquable et lightbox plein écran navigable
 *  - Modale Plan & Recherche instantanée (⌘K / M)
 */
export class MuseumUI {
  constructor({
    museum,
    navigator,
    soundscape,
    onQualityChange,
    onToggleReflection,
    onToggleParticles,
    onToggleVolumetric,
    onToggleVarnish,
  }) {
    this.museum = museum;
    this.navigator = navigator;
    this.soundscape = soundscape;
    this.onQualityChange = onQualityChange || (() => {});
    this.onToggleReflection = onToggleReflection || (() => {});
    this.onToggleParticles = onToggleParticles || (() => {});
    this.onToggleVolumetric = onToggleVolumetric || (() => {});
    this.onToggleVarnish = onToggleVarnish || (() => {});
    this.reflectionEnabled = true;
    this.particlesEnabled = true;
    this.volumetricEnabled = true;
    this.varnishEnabled = true;
    this._lastMinimapPose = { x: NaN, z: NaN, yaw: NaN };

    this.allExhibits = getAllExhibits();
    this.visitedIds = new Set();
    this.activeExhibitId = null;
    this.activeRoomId = 'atrium';
    this.currentMood = 'day';
    this.arrivalTimer = null;

    // État Lightbox galerie photo
    this.lightboxItems = [];
    this.lightboxIndex = 0;

    // Étapes de la visite guidée (Hall central + 5 salles)
    this.tourStops = [
      {
        roomId: 'atrium',
        exhibitId: ATRIUM_DATA.centerpiece.id,
        title: 'Hall central — À propos de moi',
      },
      ...ROOMS_DATA.map((r) => ({
        roomId: r.id,
        exhibitId: r.centerpiece.id,
        title: `Salle ${r.number} — ${r.title}`,
      })),
    ];
    this.tourActive = false;
    this.tourIndex = 0;

    this._cacheDom();
    this._hydrateStaticCopy();
    this._buildWelcomeChapters();
    this._buildRoomDock();
    this._buildMinimapSvg();
    this._buildDirectoryModal('');
    this._bindEvents();
    this._updateProgress();
    this.setCurrentRoom('atrium', { silent: true });
  }

  _cacheDom() {
    this.el = {
      welcomeOverlay: document.getElementById('welcome-overlay'),
      welcomeCode: document.getElementById('welcome-code'),
      welcomeTitle: document.getElementById('welcome-title'),
      welcomeSubtitle: document.getElementById('welcome-subtitle'),
      welcomeAuthor: document.getElementById('welcome-author'),
      welcomeLead: document.getElementById('welcome-lead'),
      welcomeNote: document.getElementById('welcome-note'),
      welcomeChapters: document.getElementById('welcome-chapters'),
      btnEnter: document.getElementById('btn-enter-museum'),
      btnStartTourWelcome: document.getElementById('btn-start-tour-welcome'),
      btnWelcomeMap: document.getElementById('btn-welcome-map'),

      hudTop: document.getElementById('hud-top'),
      hudCourseTitle: document.getElementById('hud-course-title'),
      btnHomeAtrium: document.getElementById('btn-home-atrium'),
      hudRoomDot: document.getElementById('hud-room-dot'),
      hudRoomNum: document.getElementById('hud-room-num'),
      hudRoomName: document.getElementById('hud-room-name'),
      hudProgressLabel: document.getElementById('hud-progress-label'),
      hudProgressBar: document.getElementById('hud-progress-bar'),
      btnGuidedTour: document.getElementById('btn-guided-tour'),
      btnTourLabel: document.getElementById('btn-tour-label'),
      btnOpenDirectory: document.getElementById('btn-open-directory'),
      btnSound: document.getElementById('btn-sound'),
      iconSoundOff: document.getElementById('icon-sound-off'),
      iconSoundOn: document.getElementById('icon-sound-on'),
      btnImmersion: document.getElementById('btn-immersion'),
      btnHelp: document.getElementById('btn-help'),
      reticle: document.getElementById('immersion-reticle'),

      arrivalBanner: document.getElementById('room-arrival-banner'),
      arrivalEyebrow: document.getElementById('arrival-eyebrow'),
      arrivalTitle: document.getElementById('arrival-title'),
      arrivalSubtitle: document.getElementById('arrival-subtitle'),

      hoverTooltip: document.getElementById('hover-tooltip'),
      hoverDot: document.getElementById('hover-dot'),
      hoverLabel: document.getElementById('hover-label'),
      hoverSublabel: document.getElementById('hover-sublabel'),

      tourBar: document.getElementById('tour-bar'),
      tourStepBadge: document.getElementById('tour-step-badge'),
      tourStepTitle: document.getElementById('tour-step-title'),
      btnTourPrev: document.getElementById('btn-tour-prev'),
      btnTourOpenCard: document.getElementById('btn-tour-open-card'),
      btnTourNext: document.getElementById('btn-tour-next'),
      btnTourExit: document.getElementById('btn-tour-exit'),

      roomDock: document.getElementById('room-dock'),

      minimapWidget: document.getElementById('minimap-widget'),
      minimapSvg: document.getElementById('minimap-svg'),
      btnToggleMinimap: document.getElementById('btn-toggle-minimap'),

      helpPopover: document.getElementById('help-popover'),
      btnCloseHelp: document.getElementById('btn-close-help'),
      btnToggleReflection: document.getElementById('btn-toggle-reflection'),
      btnToggleParticles: document.getElementById('btn-toggle-particles'),
      btnToggleVolumetric: document.getElementById('btn-toggle-volumetric'),
      btnToggleVarnish: document.getElementById('btn-toggle-varnish'),
      chipReflection: document.getElementById('chip-reflection'),
      chipParticles: document.getElementById('chip-particles'),
      chipVolumetric: document.getElementById('chip-volumetric'),
      chipVarnish: document.getElementById('chip-varnish'),

      drawer: document.getElementById('exhibit-drawer'),
      drawerAccentBar: document.getElementById('drawer-accent-bar'),
      drawerRoomDot: document.getElementById('drawer-room-dot'),
      drawerRoomLabel: document.getElementById('drawer-room-label'),
      drawerRoomTabs: document.getElementById('drawer-room-tabs'),
      drawerContent: document.getElementById('drawer-content'),
      btnExpandDrawer: document.getElementById('btn-expand-drawer'),
      expandDrawerLabel: document.getElementById('expand-drawer-label'),
      btnCopyLink: document.getElementById('btn-copy-link'),
      copyLinkLabel: document.getElementById('copy-link-label'),
      btnCloseDrawer: document.getElementById('btn-close-drawer'),
      btnPrevExhibit: document.getElementById('btn-prev-exhibit'),
      btnNextExhibit: document.getElementById('btn-next-exhibit'),
      drawerCounter: document.getElementById('drawer-counter'),

      directoryModal: document.getElementById('directory-modal'),
      directoryBackdrop: document.getElementById('directory-backdrop'),
      directoryCourseTitle: document.getElementById('directory-course-title'),
      directorySearch: document.getElementById('directory-search'),
      directoryProgressSummary: document.getElementById('directory-progress-summary'),
      directoryGrid: document.getElementById('directory-grid'),
      btnCloseDirectory: document.getElementById('btn-close-directory'),

      lightbox: document.getElementById('image-lightbox'),
      lightboxImg: document.getElementById('lightbox-img'),
      lightboxTitle: document.getElementById('lightbox-title'),
      lightboxDesc: document.getElementById('lightbox-desc'),
      btnLightboxPrev: document.getElementById('btn-lightbox-prev'),
      btnLightboxNext: document.getElementById('btn-lightbox-next'),
      btnCloseLightbox: document.getElementById('btn-close-lightbox'),
    };
  }

  _hydrateStaticCopy() {
    document.title = `${COURSE_META.title} — Portfolio 3D · Najwa Ghorab`;
    this.el.welcomeCode.textContent = COURSE_META.courseCode;
    this.el.welcomeTitle.textContent = COURSE_META.title;
    this.el.welcomeSubtitle.textContent = COURSE_META.subtitle;
    if (this.el.welcomeAuthor) {
      this.el.welcomeAuthor.textContent = `${COURSE_META.author} — ${COURSE_META.institution}`;
    }
    this.el.welcomeLead.textContent = COURSE_META.welcomeLead;
    this.el.welcomeNote.textContent = COURSE_META.visitNote;
    this.el.hudCourseTitle.textContent = 'Najwa Ghorab · SI 2.7';
    this.el.directoryCourseTitle.textContent = 'Plan des salles & Catalogue (5 séances + Salle finale)';
  }

  _buildWelcomeChapters() {
    this.el.welcomeChapters.innerHTML = '';
    ROOMS_DATA.forEach((room) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'welcome-chapter-chip';
      btn.innerHTML = `
        <span class="dock-dot" style="background:${room.accentColor}"></span>
        <strong>${room.number}</strong>
        <span>${room.shortTitle}</span>
      `;
      btn.addEventListener('click', () => {
        this.enterMuseum();
        setTimeout(() => this.navigator.navigateToRoom(room.id), 120);
      });
      this.el.welcomeChapters.appendChild(btn);
    });
  }

  _buildRoomDock() {
    const items = [
      {
        id: 'atrium',
        number: ATRIUM_DATA.number,
        shortTitle: ATRIUM_DATA.shortTitle,
        accentColor: ATRIUM_DATA.accentColor,
      },
      ...ROOMS_DATA.map((r) => ({
        id: r.id,
        number: r.number,
        shortTitle: r.shortTitle,
        accentColor: r.accentColor,
      })),
    ];

    this.dockButtons = new Map();
    this.el.roomDock.innerHTML = '';

    items.forEach((item) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dock-btn';
      btn.dataset.roomId = item.id;
      btn.innerHTML = `
        <span class="dock-dot" style="background:${item.accentColor}"></span>
        <span class="dock-num">${item.number}</span>
        <span>${item.shortTitle}</span>
      `;
      btn.addEventListener('click', () => {
        this.stopGuidedTour();
        this.closeDrawer();
        this.navigator.navigateToRoom(item.id);
      });
      this.el.roomDock.appendChild(btn);
      this.dockButtons.set(item.id, btn);
    });
  }

  _buildMinimapSvg() {
    const svgNS = 'http://www.w3.org/2000/svg';
    const svg = this.el.minimapSvg;
    svg.innerHTML = '';

    this.mapRoomRects = new Map();
    this.mapExhibitDots = new Map();

    const orderedIds = ['atrium', ...ROOMS_DATA.map((r) => r.id)];
    orderedIds.forEach((roomId) => {
      const meta = this.museum.roomsMeta.get(roomId);
      if (!meta) return;
      const b = meta.bounds;

      const rect = document.createElementNS(svgNS, 'rect');
      rect.setAttribute('x', b.minX);
      rect.setAttribute('y', b.minZ);
      rect.setAttribute('width', b.maxX - b.minX);
      rect.setAttribute('height', b.maxZ - b.minZ);
      rect.setAttribute('rx', '0.75');
      rect.setAttribute('fill', meta.accentColor);
      rect.setAttribute('fill-opacity', roomId === 'atrium' ? '0.16' : '0.2');
      rect.setAttribute('stroke', meta.accentColor);
      rect.setAttribute('stroke-width', '0.42');
      rect.classList.add('map-room');

      const titleTag = document.createElementNS(svgNS, 'title');
      titleTag.textContent = `${meta.number} · ${meta.title}`;
      rect.appendChild(titleTag);

      rect.addEventListener('click', () => {
        this.stopGuidedTour();
        this.closeDrawer();
        this.navigator.navigateToRoom(roomId);
      });

      svg.appendChild(rect);
      this.mapRoomRects.set(roomId, rect);

      const label = document.createElementNS(svgNS, 'text');
      label.setAttribute('x', (b.minX + b.maxX) / 2);
      label.setAttribute('y', (b.minZ + b.maxZ) / 2 - (roomId === 'atrium' ? 2.8 : 0));
      label.classList.add('map-room-label');
      label.textContent = roomId === 'atrium' ? 'HALL' : meta.number;
      svg.appendChild(label);
    });

    // Ponts des 6 portails ouverts (5 séances + Salle finale)
    const doors = [
      [-6.1, -7.85, 3.2, 0.9],
      [2.9, -7.85, 3.2, 0.9],
      [-6.1, 6.95, 3.2, 0.9],
      [2.9, 6.95, 3.2, 0.9],
      [8.95, -1.7, 0.9, 3.4],
      [-9.85, -1.7, 0.9, 3.4],
    ];
    doors.forEach(([x, y, w, h]) => {
      const bridge = document.createElementNS(svgNS, 'rect');
      bridge.setAttribute('x', x);
      bridge.setAttribute('y', y);
      bridge.setAttribute('width', w);
      bridge.setAttribute('height', h);
      bridge.setAttribute('fill', 'var(--bg-stone)');
      bridge.setAttribute('pointer-events', 'none');
      svg.appendChild(bridge);
    });

    // Points individuels pour chaque fiche/photo du musée
    for (const [id, entry] of this.museum.exhibitMap.entries()) {
      const p = entry.worldPos;
      if (!p) continue;
      const dot = document.createElementNS(svgNS, 'circle');
      dot.setAttribute('cx', p.x.toFixed(2));
      dot.setAttribute('cy', p.z.toFixed(2));
      dot.setAttribute('r', entry.data.kind === 'centerpiece' ? '0.62' : '0.45');
      dot.setAttribute('fill', '#8A8378');
      dot.setAttribute('fill-opacity', '0.55');
      dot.setAttribute('pointer-events', 'none');
      svg.appendChild(dot);
      this.mapExhibitDots.set(id, dot);
    }

    // Pointeur visiteur temps réel
    const playerGroup = document.createElementNS(svgNS, 'g');
    playerGroup.setAttribute('pointer-events', 'none');

    const cone = document.createElementNS(svgNS, 'path');
    cone.setAttribute('d', 'M 0 0 L -2.4 -4.8 A 5.4 5.4 0 0 1 2.4 -4.8 Z');
    cone.setAttribute('fill', 'var(--ink-primary)');
    cone.setAttribute('fill-opacity', '0.22');
    playerGroup.appendChild(cone);

    const dot = document.createElementNS(svgNS, 'circle');
    dot.setAttribute('cx', '0');
    dot.setAttribute('cy', '0');
    dot.setAttribute('r', '1.15');
    dot.setAttribute('fill', 'var(--ink-primary)');
    dot.setAttribute('stroke', 'var(--bg-stone)');
    dot.setAttribute('stroke-width', '0.45');
    playerGroup.appendChild(dot);

    svg.appendChild(playerGroup);
    this.minimapPlayerGroup = playerGroup;
  }

  _buildDirectoryModal(filterText = '') {
    const query = filterText.trim().toLowerCase();
    const grid = this.el.directoryGrid;
    grid.innerHTML = '';

    const entries = [
      {
        id: 'atrium',
        number: ATRIUM_DATA.number,
        title: ATRIUM_DATA.title,
        subtitle: ATRIUM_DATA.subtitle,
        accentColor: ATRIUM_DATA.accentColor,
        exhibits: [ATRIUM_DATA.centerpiece, ...(ATRIUM_DATA.exhibits || [])],
      },
      ...ROOMS_DATA.map((r) => ({
        id: r.id,
        number: r.number,
        title: r.title,
        subtitle: r.subtitle,
        accentColor: r.accentColor,
        exhibits: [
          r.centerpiece,
          ...r.exhibits,
          ...(r.wallPhotos || []).map((p) => ({
            id: p.id,
            number: p.number,
            title: p.title,
            subtitle: p.subtitle,
            category: p.category,
            summary: p.caption,
            tags: ['Le Préau', 'Photo'],
          })),
        ],
      })),
    ];

    let renderedCount = 0;

    entries.forEach((room) => {
      const roomMatches =
        !query ||
        room.title.toLowerCase().includes(query) ||
        room.subtitle.toLowerCase().includes(query) ||
        room.number.includes(query);

      const matchedExhibits = room.exhibits.filter((ex) => {
        if (!query || roomMatches) return true;
        const secText = (ex.sections || [])
          .map((s) => `${s.heading || ''} ${(s.paragraphs || []).join(' ')} ${s.text || ''}`)
          .join(' ');
        const hay = [
          ex.number,
          ex.title,
          ex.subtitle,
          ex.category,
          ex.summary,
          ex.pedagogyLink || '',
          ex.selfEvaluation || '',
          secText,
          ...(ex.tags || []),
        ]
          .join(' ')
          .toLowerCase();
        return hay.includes(query);
      });

      if (!roomMatches && matchedExhibits.length === 0) return;
      renderedCount++;

      const visitedInRoom = room.exhibits.filter((e) => this.visitedIds.has(e.id)).length;

      const card = document.createElement('div');
      card.className = 'dir-room-card';
      card.style.borderTop = `3px solid ${room.accentColor}`;

      const exhibitsHtml = matchedExhibits
        .map((ex) => {
          const isVisited = this.visitedIds.has(ex.id);
          const displayTitle = ex.title || ex.category || 'Photographie';
          return `
            <button type="button" class="dir-exhibit-btn" data-exhibit-id="${ex.id}">
              <span><strong>${ex.number}</strong> · ${displayTitle}</span>
              <span class="dir-visited-check">${isVisited ? '✓' : '→'}</span>
            </button>
          `;
        })
        .join('');

      card.innerHTML = `
        <div class="dir-room-head">
          <span class="dir-room-num" style="color:${room.accentColor}">${room.number}</span>
          <span class="dir-room-completion">${visitedInRoom}/${room.exhibits.length} vu${visitedInRoom > 1 ? 's' : ''}</span>
          <button type="button" class="dir-go-btn" data-go-room="${room.id}">Entrer →</button>
        </div>
        <h3 class="dir-room-title">${room.title}</h3>
        <p class="dir-room-sub">${room.subtitle}</p>
        <div class="dir-exhibit-list">${exhibitsHtml}</div>
      `;

      card.querySelector('[data-go-room]').addEventListener('click', () => {
        this.enterMuseumIfNeeded();
        this.stopGuidedTour();
        this.closeDirectory();
        this.closeDrawer();
        this.navigator.navigateToRoom(room.id);
      });

      card.querySelectorAll('[data-exhibit-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.exhibitId;
          this.enterMuseumIfNeeded();
          this.stopGuidedTour();
          this.closeDirectory();
          this.navigator.focusExhibit(id);
          this.openExhibit(id);
        });
      });

      grid.appendChild(card);
    });

    if (renderedCount === 0) {
      grid.innerHTML = `<div class="dir-empty">Aucune salle ni fiche ne correspond à « ${filterText} ».</div>`;
    }
  }

  _bindEvents() {
    this.el.btnEnter.addEventListener('click', () => this.enterMuseum());
    this.el.btnStartTourWelcome.addEventListener('click', () => {
      this.enterMuseum();
      this.startGuidedTour(0);
    });
    this.el.btnWelcomeMap.addEventListener('click', () => this.openDirectory());

    this.el.btnHomeAtrium.addEventListener('click', () => {
      this.stopGuidedTour();
      this.closeDrawer();
      this.navigator.navigateToRoom('atrium');
    });

    document.querySelectorAll('[data-mood]').forEach((btn) => {
      btn.addEventListener('click', () => this.setLightingMood(btn.dataset.mood));
    });

    this.el.btnGuidedTour.addEventListener('click', () => {
      if (this.tourActive) this.stopGuidedTour();
      else this.startGuidedTour(0);
    });
    this.el.btnTourPrev.addEventListener('click', () => this.stepGuidedTour(-1));
    this.el.btnTourNext.addEventListener('click', () => this.stepGuidedTour(1));
    this.el.btnTourExit.addEventListener('click', () => this.stopGuidedTour());
    this.el.btnTourOpenCard.addEventListener('click', () => {
      const stop = this.tourStops[this.tourIndex];
      if (!stop) return;
      this.navigator.focusExhibit(stop.exhibitId);
      this.openExhibit(stop.exhibitId);
    });

    this.el.btnOpenDirectory.addEventListener('click', () => this.openDirectory());
    this.el.btnCloseDirectory.addEventListener('click', () => this.closeDirectory());
    this.el.directoryBackdrop.addEventListener('click', () => this.closeDirectory());
    this.el.directorySearch.addEventListener('input', (e) => {
      this._buildDirectoryModal(e.target.value);
    });

    this.el.btnSound.addEventListener('click', () => {
      const on = this.soundscape.toggle();
      this.el.btnSound.classList.toggle('active', on);
      this.el.iconSoundOff.classList.toggle('hidden', on);
      this.el.iconSoundOn.classList.toggle('hidden', !on);
    });

    this.el.btnImmersion.addEventListener('click', () => {
      this.stopGuidedTour();
      this.closeDrawer();
      this.navigator.toggleImmersionMode();
    });

    this.el.btnHelp.addEventListener('click', () => {
      this.el.helpPopover.classList.toggle('hidden');
    });
    this.el.btnCloseHelp.addEventListener('click', () => {
      this.el.helpPopover.classList.add('hidden');
    });

    document.querySelectorAll('[data-quality]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.quality;
        document.querySelectorAll('[data-quality]').forEach((b) => {
          b.classList.toggle('active', b.dataset.quality === mode);
        });
        this.onQualityChange(mode);
      });
    });

    if (this.el.btnToggleReflection) {
      this.el.btnToggleReflection.addEventListener('click', () => {
        this.reflectionEnabled = !this.reflectionEnabled;
        this.el.btnToggleReflection.classList.toggle('active', this.reflectionEnabled);
        this.el.btnToggleReflection.setAttribute('aria-pressed', String(this.reflectionEnabled));
        this.el.chipReflection?.classList.toggle('off', !this.reflectionEnabled);
        this.onToggleReflection(this.reflectionEnabled);
      });
    }

    if (this.el.btnToggleParticles) {
      this.el.btnToggleParticles.addEventListener('click', () => {
        this.particlesEnabled = !this.particlesEnabled;
        this.el.btnToggleParticles.classList.toggle('active', this.particlesEnabled);
        this.el.btnToggleParticles.setAttribute('aria-pressed', String(this.particlesEnabled));
        this.el.chipParticles?.classList.toggle('off', !this.particlesEnabled);
        this.onToggleParticles(this.particlesEnabled);
      });
    }

    if (this.el.btnToggleVolumetric) {
      this.el.btnToggleVolumetric.addEventListener('click', () => {
        this.volumetricEnabled = !this.volumetricEnabled;
        this.el.btnToggleVolumetric.classList.toggle('active', this.volumetricEnabled);
        this.el.btnToggleVolumetric.setAttribute('aria-pressed', String(this.volumetricEnabled));
        this.el.chipVolumetric?.classList.toggle('off', !this.volumetricEnabled);
        this.onToggleVolumetric(this.volumetricEnabled);
      });
    }

    if (this.el.btnToggleVarnish) {
      this.el.btnToggleVarnish.addEventListener('click', () => {
        this.varnishEnabled = !this.varnishEnabled;
        this.el.btnToggleVarnish.classList.toggle('active', this.varnishEnabled);
        this.el.btnToggleVarnish.setAttribute('aria-pressed', String(this.varnishEnabled));
        this.el.chipVarnish?.classList.toggle('off', !this.varnishEnabled);
        this.onToggleVarnish(this.varnishEnabled);
      });
    }

    this.el.btnToggleMinimap.addEventListener('click', () => {
      const collapsed = this.el.minimapWidget.classList.toggle('collapsed');
      this.el.btnToggleMinimap.textContent = collapsed ? '+' : '−';
    });

    this.el.btnCloseDrawer.addEventListener('click', () => this.closeDrawer());
    this.el.btnPrevExhibit.addEventListener('click', () => this._stepRoomExhibit(-1));
    this.el.btnNextExhibit.addEventListener('click', () => this._stepRoomExhibit(1));
    this.el.btnCopyLink.addEventListener('click', () => this._copyActiveExhibitLink());
    this.el.btnExpandDrawer.addEventListener('click', () => {
      const exp = this.el.drawer.classList.toggle('expanded');
      this.el.expandDrawerLabel.textContent = exp ? 'Réduire' : 'Agrandir';
    });

    // Lightbox photo plein écran
    this.el.btnCloseLightbox.addEventListener('click', () => this._closeLightbox());
    this.el.btnLightboxPrev.addEventListener('click', () => this._stepLightbox(-1));
    this.el.btnLightboxNext.addEventListener('click', () => this._stepLightbox(1));
    this.el.lightbox.addEventListener('click', (e) => {
      if (e.target === this.el.lightbox) this._closeLightbox();
    });

    window.addEventListener('keydown', (e) => {
      const inInput = e.target && ['INPUT', 'TEXTAREA'].includes(e.target.tagName);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        this.openDirectory(true);
        return;
      }

      if (!this.el.lightbox.classList.contains('hidden')) {
        if (e.key === 'Escape') this._closeLightbox();
        else if (e.key === 'ArrowRight') this._stepLightbox(1);
        else if (e.key === 'ArrowLeft') this._stepLightbox(-1);
        return;
      }

      if (e.key === 'Escape') {
        if (!this.el.directoryModal.classList.contains('hidden')) {
          this.closeDirectory();
        } else if (!this.el.drawer.classList.contains('hidden')) {
          this.closeDrawer();
        } else if (!this.el.helpPopover.classList.contains('hidden')) {
          this.el.helpPopover.classList.add('hidden');
        } else if (this.tourActive) {
          this.stopGuidedTour();
        }
        return;
      }

      if (inInput || !this.navigator.enabled) return;

      if (this.activeExhibitId) {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          this._stepRoomExhibit(1);
          return;
        }
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          this._stepRoomExhibit(-1);
          return;
        }
      }

      const key = e.key.toLowerCase();
      if (key === 'm') {
        if (this.el.directoryModal.classList.contains('hidden')) this.openDirectory();
        else this.closeDirectory();
      } else if (key === 'l') {
        const nextIdx = (MOOD_ORDER.indexOf(this.currentMood) + 1) % MOOD_ORDER.length;
        this.setLightingMood(MOOD_ORDER[nextIdx]);
      } else if (key === 'g') {
        if (this.tourActive) this.stopGuidedTour();
        else this.startGuidedTour(0);
      } else if (key >= '0' && key <= '6') {
        const idx = parseInt(key, 10);
        const targetId = idx === 0 ? 'atrium' : `salle-0${idx}`;
        this.stopGuidedTour();
        this.closeDrawer();
        this.navigator.navigateToRoom(targetId);
      }
    });
  }

  _openLightbox(items, startIndex = 0) {
    if (!items || items.length === 0) return;
    this.lightboxItems = items;
    this.lightboxIndex = ((startIndex % items.length) + items.length) % items.length;
    this._renderLightboxItem();
    this.el.lightbox.classList.remove('hidden');
  }

  _renderLightboxItem() {
    const item = this.lightboxItems[this.lightboxIndex];
    if (!item) return;
    const rawTitle = (item.title || '').trim();
    const rawDesc = (item.caption || item.subtitle || '').trim();
    this.el.lightboxImg.src = item.url;
    this.el.lightboxImg.alt = rawTitle || 'Photographie';

    const captionBox = this.el.lightboxTitle.parentElement;
    if (!rawTitle && !rawDesc) {
      this.el.lightboxTitle.textContent = '';
      this.el.lightboxDesc.textContent = '';
      captionBox?.classList.add('hidden');
    } else {
      captionBox?.classList.remove('hidden');
      const counter =
        this.lightboxItems.length > 1
          ? ` (${this.lightboxIndex + 1} / ${this.lightboxItems.length})`
          : '';
      this.el.lightboxTitle.textContent = rawTitle ? `${rawTitle}${counter}` : '';
      this.el.lightboxDesc.textContent = rawDesc;
    }

    const showNav = this.lightboxItems.length > 1;
    this.el.btnLightboxPrev.classList.toggle('hidden', !showNav);
    this.el.btnLightboxNext.classList.toggle('hidden', !showNav);
  }

  _stepLightbox(delta) {
    if (this.lightboxItems.length <= 1) return;
    this.lightboxIndex =
      (this.lightboxIndex + delta + this.lightboxItems.length) % this.lightboxItems.length;
    this._renderLightboxItem();
  }

  _closeLightbox() {
    this.el.lightbox.classList.add('hidden');
  }

  setLightingMood(moodKey) {
    const mood = this.museum.setLightingMood(moodKey);
    if (!mood) return;
    this.currentMood = mood.id;
    document.documentElement.setAttribute('data-theme', mood.uiTheme);

    document.querySelectorAll('[data-mood]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mood === mood.id);
    });

    this.soundscape.playMoodSwitch();
  }

  enterMuseum() {
    this.el.welcomeOverlay.classList.add('fade-out');
    setTimeout(() => {
      this.el.welcomeOverlay.classList.add('hidden');
    }, 480);

    this.el.hudTop.classList.remove('hidden');
    this.el.roomDock.classList.remove('hidden');
    this.el.minimapWidget.classList.remove('hidden');
    this.navigator.setEnabled(true);
  }

  enterMuseumIfNeeded() {
    if (!this.navigator.enabled) {
      this.enterMuseum();
    }
  }

  startGuidedTour(index = 0) {
    this.tourActive = true;
    this.tourIndex = ((index % this.tourStops.length) + this.tourStops.length) % this.tourStops.length;
    this.el.btnGuidedTour.classList.add('active');
    this.el.btnTourLabel.textContent = 'En visite';
    this.el.tourBar.classList.remove('hidden');
    this._goToCurrentTourStop();
  }

  stepGuidedTour(delta) {
    if (!this.tourActive) return;
    this.tourIndex = (this.tourIndex + delta + this.tourStops.length) % this.tourStops.length;
    this._goToCurrentTourStop();
  }

  _goToCurrentTourStop() {
    const stop = this.tourStops[this.tourIndex];
    if (!stop) return;
    this.closeDrawer();
    this.el.tourStepBadge.textContent = `VISITE GUIDÉE · ÉTAPE ${this.tourIndex + 1} / ${this.tourStops.length}`;
    this.el.tourStepTitle.textContent = stop.title;
    this.navigator.navigateToRoom(stop.roomId);
  }

  stopGuidedTour() {
    if (!this.tourActive) return;
    this.tourActive = false;
    this.el.btnGuidedTour.classList.remove('active');
    this.el.btnTourLabel.textContent = 'Visite guidée';
    this.el.tourBar.classList.add('hidden');
  }

  openDirectory(focusSearch = false) {
    this.el.directorySearch.value = '';
    this._buildDirectoryModal('');
    this.el.directoryModal.classList.remove('hidden');
    if (focusSearch) {
      setTimeout(() => this.el.directorySearch.focus(), 60);
    }
  }

  closeDirectory() {
    this.el.directoryModal.classList.add('hidden');
  }

  setPointerLockState(locked) {
    this.el.reticle.classList.toggle('hidden', !locked);
    this.el.btnImmersion.classList.toggle('active', locked);
  }

  setHoverTooltip(info) {
    if (!info || !this.el.drawer.classList.contains('hidden')) {
      this.el.hoverTooltip.classList.add('hidden');
      return;
    }
    this.el.hoverDot.style.background = info.accentColor || 'var(--room-accent)';
    this.el.hoverLabel.textContent = info.label;
    this.el.hoverSublabel.textContent = info.sublabel || '';
    this.el.hoverTooltip.classList.remove('hidden');
  }

  setCurrentRoom(roomId, { silent = false } = {}) {
    const changed = roomId !== this.activeRoomId;
    this.activeRoomId = roomId;
    const meta = this.museum.roomsMeta.get(roomId);
    if (!meta) return;

    document.documentElement.style.setProperty('--room-accent', meta.accentColor);
    this.el.hudRoomDot.style.background = meta.accentColor;
    this.el.hudRoomNum.textContent = meta.number;
    this.el.hudRoomName.textContent = meta.shortTitle;

    for (const [id, btn] of this.dockButtons.entries()) {
      btn.classList.toggle('active', id === roomId);
    }

    for (const [id, rect] of this.mapRoomRects.entries()) {
      const isAct = id === roomId;
      rect.setAttribute('fill-opacity', isAct ? '0.44' : id === 'atrium' ? '0.14' : '0.18');
      rect.setAttribute('stroke-width', isAct ? '0.78' : '0.38');
    }

    if (!silent && changed && this.navigator.enabled) {
      this.soundscape.playRoomEnter();
      this._showArrivalBanner(meta);
    }
  }

  _showArrivalBanner(meta) {
    if (!this.el.drawer.classList.contains('hidden')) return;
    if (this.arrivalTimer) clearTimeout(this.arrivalTimer);

    this.el.arrivalEyebrow.textContent =
      meta.id === 'atrium' ? 'HALL CENTRAL' : `SALLE ${meta.number}`;
    this.el.arrivalTitle.textContent = meta.title;
    this.el.arrivalSubtitle.textContent = meta.subtitle || '';

    this.el.arrivalBanner.classList.remove('hidden');
    requestAnimationFrame(() => {
      this.el.arrivalBanner.classList.add('visible');
    });

    this.arrivalTimer = setTimeout(() => {
      this.el.arrivalBanner.classList.remove('visible');
      setTimeout(() => {
        if (!this.el.arrivalBanner.classList.contains('visible')) {
          this.el.arrivalBanner.classList.add('hidden');
        }
      }, 450);
    }, 2600);
  }

  updateMinimapPose({ x, z, yaw }) {
    if (!this.minimapPlayerGroup) return;
    const prev = this._lastMinimapPose;
    if (
      Math.abs(x - prev.x) < 0.02 &&
      Math.abs(z - prev.z) < 0.02 &&
      Math.abs(yaw - prev.yaw) < 0.015
    ) {
      return;
    }
    prev.x = x;
    prev.z = z;
    prev.yaw = yaw;
    const deg = (-yaw * 180) / Math.PI;
    this.minimapPlayerGroup.setAttribute(
      'transform',
      `translate(${x.toFixed(2)}, ${z.toFixed(2)}) rotate(${deg.toFixed(1)})`
    );
  }

  _estimateReadTime(d) {
    const text = [
      d.summary || '',
      d.pedagogyLink || '',
      d.selfEvaluation || '',
      ...(d.sections || []).map(
        (s) =>
          `${s.text || ''} ${(s.paragraphs || []).join(' ')} ${(s.bullets || []).join(' ')}`
      ),
      ...(d.keyTakeaways || []),
    ].join(' ');
    const words = text.trim().split(/\s+/).filter(Boolean).length;
    const mins = Math.max(1, Math.round(words / 185));
    return `~${mins} min de lecture`;
  }

  _buildDrawerRoomTabs(roomId, activeId) {
    const roomMeta = this.museum.roomsMeta.get(roomId);
    const siblings = roomMeta?.exhibitIds || [];
    const container = this.el.drawerRoomTabs;
    container.innerHTML = '';

    if (siblings.length <= 1) {
      container.classList.add('hidden');
      return;
    }
    container.classList.remove('hidden');

    siblings.forEach((sibId) => {
      const item = this.museum.exhibitMap.get(sibId);
      if (!item) return;
      const d = item.data;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `drawer-tab-btn ${sibId === activeId ? 'active' : ''}`;
      // Libellé concis pour repérer immédiatement Déroulé / Synthèse / Mon regard / Photos
      const shortLbl =
        d.kind === 'photo'
          ? d.number
          : d.title.length > 24
            ? `${d.number} · ${d.title.slice(0, 22)}…`
            : `${d.number} · ${d.title}`;
      btn.textContent = shortLbl;
      btn.title = d.title ? `${d.number} · ${d.title}` : `${d.number} · ${d.category}`;
      btn.addEventListener('click', () => {
        if (sibId === this.activeExhibitId) return;
        this.navigator.focusExhibit(sibId);
        this.openExhibit(sibId);
      });
      container.appendChild(btn);
    });
  }

  openExhibit(exhibitId) {
    const entry = this.museum.exhibitMap.get(exhibitId);
    if (!entry) return;

    const d = entry.data;
    this.activeExhibitId = exhibitId;
    this.visitedIds.add(exhibitId);
    this._updateProgress();
    this.setHoverTooltip(null);
    this.el.arrivalBanner.classList.add('hidden');
    this.el.arrivalBanner.classList.remove('visible');
    this.navigator.setInspecting(true);
    this.soundscape.playExhibitOpen();

    try {
      window.history.replaceState(null, '', `#exhibit=${exhibitId}`);
    } catch {}

    const mapDot = this.mapExhibitDots.get(exhibitId);
    if (mapDot) {
      mapDot.setAttribute('fill', '#5C9966');
      mapDot.setAttribute('fill-opacity', '1');
      mapDot.setAttribute('r', d.kind === 'centerpiece' ? '0.78' : '0.62');
    }

    this.el.drawerAccentBar.style.background = d.accentColor;
    this.el.drawerRoomDot.style.background = d.accentColor;
    this.el.drawerRoomLabel.textContent =
      d.roomId === 'atrium'
        ? `${d.roomNumber} · Hall central`
        : `Salle ${d.roomNumber} · ${d.roomTitle}`;
    this.el.copyLinkLabel.textContent = 'Lien';

    this._buildDrawerRoomTabs(d.roomId, exhibitId);

    const isCustomImg = Boolean(d.imageUrl);
    const isPurePhoto =
      d.kind === 'photo' && !d.title && !d.summary && (!d.sections || d.sections.length === 0);

    const parts = [];
    if (isCustomImg) {
      parts.push(`
        <div class="drawer-hero-visual zoomable${isPurePhoto ? ' photo-only' : ''}" id="drawer-hero-box">
          <img src="${d.imageUrl}" alt="${d.title || 'Photographie'}" />
          <span class="drawer-hero-badge">Agrandir la photo ↗</span>
        </div>
      `);
    }
    parts.push(`
      <div class="drawer-meta-row">
        <span class="drawer-num" style="color:${d.accentColor}">${d.number}</span>
        <span class="drawer-cat-pill">${d.category}</span>
        ${isPurePhoto ? '' : `<span class="drawer-readtime">${this._estimateReadTime(d)}</span>`}
      </div>
      ${d.title ? `<h2 class="drawer-title">${d.title}</h2>` : ''}
      ${d.subtitle ? `<p class="drawer-subtitle">${d.subtitle}</p>` : ''}
    `);

    if (d.summary) {
      parts.push(
        `<div class="drawer-summary" style="border-left-color:${d.accentColor}">${d.summary}</div>`
      );
    }

    // Galerie photos interactive (Préau, Musée Cirta, Palais Ahmed Bey…)
    if (Array.isArray(d.gallery) && d.gallery.length > 0) {
      const galHeading = d.galleryTitle || 'Photographies de l’exposition au Préau';
      parts.push(`
        <div class="drawer-photo-gallery">
          <h3>${galHeading} (${d.gallery.length} photos — cliquer pour agrandir)</h3>
          <div class="photo-thumb-grid">
            ${d.gallery
              .map(
                (p, idx) => `
                <button type="button" class="photo-thumb-btn" data-gallery-idx="${idx}" title="${p.title || 'Agrandir la photo'}">
                  <img src="${p.url}" alt="${p.title || 'Photographie'}" loading="lazy" />
                  ${p.title ? `<span class="photo-thumb-title">${p.title}</span>` : ''}
                </button>
              `
              )
              .join('')}
          </div>
        </div>
      `);
    }

    // Sections complètes (avec badge de rubrique SI 2.7 lorsqu'applicable)
    if (Array.isArray(d.sections)) {
      d.sections.forEach((sec) => {
        const paragraphsHtml = Array.isArray(sec.paragraphs)
          ? sec.paragraphs.map((p) => `<p>${p}</p>`).join('')
          : sec.text
            ? `<p>${sec.text}</p>`
            : '';

        const bulletsHtml =
          Array.isArray(sec.bullets) && sec.bullets.length > 0
            ? `<ul class="drawer-bullets">${sec.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>`
            : '';

        parts.push(`
          <section class="drawer-section">
            ${sec.rubric ? `<span class="drawer-rubric-pill">${sec.rubric}</span>` : ''}
            ${sec.heading ? `<h3>${sec.heading}</h3>` : ''}
            ${paragraphsHtml}
            ${bulletsHtml}
          </section>
        `);
      });
    }

    // Rubrique 4 : Lien avec l'ingénierie pédagogique (ou Projection en Salle finale)
    if (d.pedagogyLink) {
      const pedTitle =
        d.roomId === 'salle-06'
          ? 'Projection · Ce que je dois encore apprendre'
          : '4 · Lien avec l’ingénierie pédagogique';
      parts.push(`
        <div class="drawer-callout drawer-callout-pedagogy">
          <div class="drawer-callout-head">
            <span>${pedTitle}</span>
          </div>
          <p>${d.pedagogyLink}</p>
        </div>
      `);
    }

    // Rubrique 5 : Mon auto-évaluation (ou Bilan en Salle finale)
    if (d.selfEvaluation) {
      const evalTitle =
        d.roomId === 'salle-06' ? 'Bilan & Auto-évaluation' : '5 · Mon auto-évaluation';
      parts.push(`
        <div class="drawer-callout drawer-callout-eval">
          <div class="drawer-callout-head">
            <span>${evalTitle}</span>
          </div>
          <p>${d.selfEvaluation}</p>
        </div>
      `);
    }

    if (d.note) {
      parts.push(`<div class="drawer-note">${d.note}</div>`);
    }

    if (Array.isArray(d.keyTakeaways) && d.keyTakeaways.length > 0) {
      parts.push(`
        <div class="drawer-takeaways">
          <h4 style="color:${d.accentColor}">Points clés à retenir</h4>
          <ul>${d.keyTakeaways.map((k) => `<li>${k}</li>`).join('')}</ul>
        </div>
      `);
    }

    if (d.quote && d.quote.text) {
      parts.push(`
        <blockquote class="drawer-quote">
          <p>${d.quote.text}</p>
          ${d.quote.author ? `<cite>— ${d.quote.author}</cite>` : ''}
        </blockquote>
      `);
    }

    if (Array.isArray(d.tags) && d.tags.length > 0) {
      parts.push(`
        <div class="drawer-tags">
          ${d.tags.map((t) => `<span class="tag-chip"># ${t}</span>`).join('')}
        </div>
      `);
    }

    this.el.drawerContent.innerHTML = parts.join('');
    this.el.drawerContent.scrollTop = 0;

    // Clic sur l'image hero -> ouvre la lightbox plein écran
    if (isCustomImg) {
      const heroBox = document.getElementById('drawer-hero-box');
      heroBox?.addEventListener('click', () => {
        if (Array.isArray(d.gallery) && d.gallery.length > 0) {
          const foundIdx = Math.max(
            0,
            d.gallery.findIndex((p) => p.url === d.imageUrl)
          );
          this._openLightbox(d.gallery, foundIdx);
        } else {
          this._openLightbox([{ url: d.imageUrl, title: d.title, caption: d.summary || '' }], 0);
        }
      });
    }

    // Clic sur les vignettes de la galerie photo -> ouvre la lightbox navigable
    if (Array.isArray(d.gallery) && d.gallery.length > 0) {
      this.el.drawerContent.querySelectorAll('[data-gallery-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.dataset.galleryIdx, 10) || 0;
          this._openLightbox(d.gallery, idx);
        });
      });
    }

    const roomMeta = this.museum.roomsMeta.get(d.roomId);
    const siblings = roomMeta?.exhibitIds || [exhibitId];
    const idx = siblings.indexOf(exhibitId);
    this.el.drawerCounter.textContent = `${idx + 1} / ${siblings.length} dans cet espace`;
    this.el.btnPrevExhibit.disabled = siblings.length <= 1;
    this.el.btnNextExhibit.disabled = siblings.length <= 1;

    this.el.drawer.classList.remove('hidden');
    document.body.classList.add('drawer-open');
  }

  _copyActiveExhibitLink() {
    if (!this.activeExhibitId) return;
    const url = `${window.location.origin}${window.location.pathname}#exhibit=${this.activeExhibitId}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    this.el.copyLinkLabel.textContent = 'Copié ✓';
    setTimeout(() => {
      this.el.copyLinkLabel.textContent = 'Lien';
    }, 1800);
  }

  _stepRoomExhibit(delta) {
    if (!this.activeExhibitId) return;
    const entry = this.museum.exhibitMap.get(this.activeExhibitId);
    if (!entry) return;
    const siblings = this.museum.roomsMeta.get(entry.roomId)?.exhibitIds || [];
    if (siblings.length <= 1) return;

    const currentIdx = siblings.indexOf(this.activeExhibitId);
    const nextIdx = (currentIdx + delta + siblings.length) % siblings.length;
    const nextId = siblings[nextIdx];

    this.navigator.focusExhibit(nextId);
    this.openExhibit(nextId);
  }

  closeDrawer() {
    this.activeExhibitId = null;
    this.el.drawer.classList.add('hidden');
    document.body.classList.remove('drawer-open');
    this.navigator.setInspecting(false);
    try {
      if (window.location.hash.startsWith('#exhibit=')) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    } catch {}
  }

  _updateProgress() {
    const total = this.allExhibits.length;
    const done = this.visitedIds.size;
    this.el.hudProgressLabel.textContent = `${done} / ${total}`;
    this.el.directoryProgressSummary.textContent = `${done} / ${total} fiches explorées`;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    this.el.hudProgressBar.style.width = `${pct}%`;
  }

  handleInitialHash() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#exhibit=')) {
      const id = hash.replace('#exhibit=', '').trim();
      if (this.museum.exhibitMap.has(id)) {
        this.enterMuseum();
        setTimeout(() => {
          this.navigator.focusExhibit(id);
          this.openExhibit(id);
        }, 180);
      }
    } else if (hash.startsWith('#room=')) {
      const roomId = hash.replace('#room=', '').trim();
      if (this.museum.roomsMeta.has(roomId)) {
        this.enterMuseum();
        setTimeout(() => this.navigator.navigateToRoom(roomId), 180);
      }
    }
  }
}

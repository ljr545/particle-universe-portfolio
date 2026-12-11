import type { ModuleId, PortfolioConfig } from '../data/portfolio';
import type { GenesisState } from '../scene/genesis';
import type { PolaroidCardItem, ProjectedPlanet } from '../scene/particleUniverse';

export interface UniverseHudCallbacks {
  onSelectModule: (id: ModuleId) => void;
  onToggleDisperse: () => void;
  onUploadFiles: (files: FileList) => void;
  onToggleGesture: () => void;
  onToggleAudio: () => void;
  onReplayGenesis: () => void;
  onSkipGenesis: () => void;
  onClickCoreHint: () => void;
  onOpenWorkDetail: (moduleId: ModuleId, workId: string) => void;
  onClosePreview: () => void;
}

export class UniverseHud {
  private readonly root: HTMLElement;
  private readonly callbacks: UniverseHudCallbacks;

  private readonly codePanel: HTMLElement;
  private readonly skipBtn: HTMLButtonElement;
  private readonly codeProgressEl: HTMLElement;
  private readonly codeCurrentLineEl: HTMLElement;
  private readonly genesisLines: string[];
  private readonly heroTitleEl: HTMLElement;

  private readonly planetTagEls = new Map<ModuleId, HTMLButtonElement>();
  private readonly coreHintBtn: HTMLButtonElement;

  private readonly gestureHudEl: HTMLElement;
  private readonly gestureModeEl: HTMLElement;
  private readonly gestureStatusEl: HTMLElement;
  private readonly gestureVideoEl: HTMLVideoElement;
  private readonly gestureCanvasEl: HTMLCanvasElement;

  private readonly disperseBtn: HTMLButtonElement;
  private readonly modulePopoverEl: HTMLElement;
  private readonly gestureBtn: HTMLButtonElement;
  private readonly audioBtn: HTMLButtonElement;
  private readonly uploadInput: HTMLInputElement;

  private readonly previewBackdrop: HTMLElement;
  private readonly previewImg: HTMLImageElement;
  private readonly previewBadge: HTMLElement;
  private readonly previewTitle: HTMLElement;
  private readonly previewSummary: HTMLElement;
  private readonly previewActions: HTMLElement;

  private currentPreview: PolaroidCardItem | null = null;

  constructor(root: HTMLElement, config: PortfolioConfig, callbacks: UniverseHudCallbacks) {
    this.root = root;
    this.callbacks = callbacks;
    this.root.className = 'universe-hud';
    this.root.innerHTML = '';

    // 1. Top bar
    const topbar = document.createElement('header');
    topbar.className = 'hud-topbar';

    const brandGroup = document.createElement('div');
    brandGroup.className = 'hud-brand-group';

    const brand = document.createElement('div');
    brand.className = 'hud-brand';
    const dot = document.createElement('span');
    dot.className = 'hud-brand-dot';
    const brandText = document.createElement('span');
    brandText.textContent = config.ownerName;
    brand.append(dot, brandText);
    brandGroup.appendChild(brand);

    const pills = document.createElement('nav');
    pills.className = 'hud-module-pills';
    pills.setAttribute('aria-label', '作品模块导航');
    for (const mod of config.modules) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hud-pill';
      btn.style.setProperty('--pill-accent', mod.accentColor);
      btn.textContent = mod.name;
      btn.addEventListener('click', () => this.callbacks.onSelectModule(mod.id));
      pills.appendChild(btn);
    }
    brandGroup.appendChild(pills);
    topbar.appendChild(brandGroup);

    const contacts = document.createElement('div');
    contacts.className = 'hud-contacts';
    for (const link of config.contactLinks) {
      const a = document.createElement('a');
      a.className = 'hud-contact-link';
      a.href = link.href;
      a.textContent = link.label;
      if (link.href.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      contacts.appendChild(a);
    }
    topbar.appendChild(contacts);
    this.root.appendChild(topbar);

    // 2. Slim bottom-most universe.js live code ticker (zero center obstruction)
    this.genesisLines = config.genesisCodeLines;
    this.codePanel = document.createElement('aside');
    this.codePanel.className = 'genesis-code-bar';

    const codeFileTag = document.createElement('span');
    codeFileTag.className = 'genesis-file-tag';
    codeFileTag.textContent = 'universe.js';

    this.codeProgressEl = document.createElement('span');
    this.codeProgressEl.className = 'genesis-line-no';
    this.codeProgressEl.textContent = `01/${String(config.genesisCodeLines.length).padStart(2, '0')}`;

    this.codeCurrentLineEl = document.createElement('code');
    this.codeCurrentLineEl.className = 'genesis-current-code';
    this.codeCurrentLineEl.textContent = config.genesisCodeLines[0] ?? '';

    this.skipBtn = document.createElement('button');
    this.skipBtn.type = 'button';
    this.skipBtn.className = 'genesis-skip-btn';
    this.skipBtn.textContent = '跳过';
    this.skipBtn.addEventListener('click', () => this.callbacks.onSkipGenesis());

    this.codePanel.append(codeFileTag, this.codeProgressEl, this.codeCurrentLineEl, this.skipBtn);
    this.root.appendChild(this.codePanel);

    // 3. Lower-left cosmic hero title
    this.heroTitleEl = document.createElement('div');
    this.heroTitleEl.className = 'universe-hero-title';
    const h1 = document.createElement('h1');
    h1.textContent = config.universeTitle;
    const tagP = document.createElement('p');
    tagP.textContent = config.tagline;
    this.heroTitleEl.append(h1, tagP);
    this.root.appendChild(this.heroTitleEl);

    // 4. 3D-Projected planet labels & core star easter egg hint
    const planetLayer = document.createElement('div');
    planetLayer.className = 'planet-labels-layer';

    for (const mod of config.modules) {
      const tag = document.createElement('button');
      tag.type = 'button';
      tag.className = 'planet-tag';
      tag.style.setProperty('--planet-color', mod.accentColor);
      tag.style.display = 'none';

      const pDot = document.createElement('span');
      pDot.className = 'planet-tag-dot';
      const pName = document.createElement('span');
      pName.className = 'planet-tag-name';
      pName.textContent = mod.name;
      const pSub = document.createElement('span');
      pSub.className = 'planet-tag-sub';
      pSub.textContent = mod.enName.split(' ')[0];

      tag.append(pDot, pName, pSub);
      tag.addEventListener('click', () => this.callbacks.onSelectModule(mod.id));
      planetLayer.appendChild(tag);
      this.planetTagEls.set(mod.id, tag);
    }

    this.coreHintBtn = document.createElement('button');
    this.coreHintBtn.type = 'button';
    this.coreHintBtn.className = 'core-star-hint';
    this.coreHintBtn.textContent = '✦ 点击主星 · 彩蛋';
    this.coreHintBtn.style.display = 'none';
    this.coreHintBtn.addEventListener('click', () => this.callbacks.onClickCoreHint());
    planetLayer.appendChild(this.coreHintBtn);
    this.root.appendChild(planetLayer);

    // 5. Top-right Gesture HUD Panel
    this.gestureHudEl = document.createElement('aside');
    this.gestureHudEl.className = 'gesture-hud';

    const gHead = document.createElement('div');
    gHead.className = 'gesture-hud-head';
    const gTitle = document.createElement('span');
    gTitle.textContent = '手势交互';
    this.gestureModeEl = document.createElement('span');
    this.gestureModeEl.className = 'gesture-mode-chip';
    this.gestureModeEl.textContent = '待机';
    gHead.append(gTitle, this.gestureModeEl);

    const gCanvasWrap = document.createElement('div');
    gCanvasWrap.className = 'gesture-canvas-wrap';
    this.gestureCanvasEl = document.createElement('canvas');
    this.gestureCanvasEl.className = 'gesture-canvas';
    this.gestureCanvasEl.width = 220;
    this.gestureCanvasEl.height = 124;
    this.gestureVideoEl = document.createElement('video');
    this.gestureVideoEl.className = 'gesture-video-hidden';
    this.gestureVideoEl.playsInline = true;
    this.gestureVideoEl.muted = true;
    gCanvasWrap.append(this.gestureCanvasEl, this.gestureVideoEl);

    this.gestureStatusEl = document.createElement('p');
    this.gestureStatusEl.className = 'gesture-status-text';
    this.gestureStatusEl.textContent = '未开启摄像头';

    const gLegend = document.createElement('ul');
    gLegend.className = 'gesture-legend';
    const hints: [string, string][] = [
      ['握拳', '聚成星系'],
      ['张开', '散成星河'],
      ['捏住', '拿起作品卡'],
      ['左右移动', '旋转宇宙'],
    ];
    for (const [action, effect] of hints) {
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = action;
      const span = document.createElement('span');
      span.textContent = effect;
      li.append(strong, span);
      gLegend.appendChild(li);
    }
    this.gestureHudEl.append(gHead, gCanvasWrap, this.gestureStatusEl, gLegend);
    this.root.appendChild(this.gestureHudEl);

    // 6. Bottom Floating Glass Dock
    const dockWrap = document.createElement('div');
    dockWrap.className = 'universe-dock-wrap';

    this.modulePopoverEl = document.createElement('div');
    this.modulePopoverEl.className = 'dock-module-popover';
    for (const mod of config.modules) {
      const opt = document.createElement('button');
      opt.type = 'button';
      opt.className = 'dock-module-option';
      opt.style.setProperty('--opt-accent', mod.accentColor);
      const oDot = document.createElement('span');
      oDot.className = 'planet-tag-dot';
      oDot.style.setProperty('--planet-color', mod.accentColor);
      const oLabel = document.createElement('span');
      oLabel.textContent = mod.name;
      opt.append(oDot, oLabel);
      opt.addEventListener('click', () => {
        this.modulePopoverEl.classList.remove('is-open');
        this.callbacks.onSelectModule(mod.id);
      });
      this.modulePopoverEl.appendChild(opt);
    }

    const dock = document.createElement('div');
    dock.className = 'universe-dock';

    this.disperseBtn = this.makeDockButton('星河', () => this.callbacks.onToggleDisperse());
    const modulesBtn = this.makeDockButton('模块', () => {
      this.modulePopoverEl.classList.toggle('is-open');
    });

    this.uploadInput = document.createElement('input');
    this.uploadInput.type = 'file';
    this.uploadInput.accept = 'image/*';
    this.uploadInput.multiple = true;
    this.uploadInput.className = 'sr-only';
    this.uploadInput.addEventListener('change', () => {
      if (this.uploadInput.files && this.uploadInput.files.length > 0) {
        this.callbacks.onUploadFiles(this.uploadInput.files);
        this.uploadInput.value = '';
      }
    });
    const uploadBtn = this.makeDockButton('上传', () => this.uploadInput.click());

    this.gestureBtn = this.makeDockButton('手势', () => this.callbacks.onToggleGesture());
    this.audioBtn = this.makeDockButton('声音', () => this.callbacks.onToggleAudio());
    const replayBtn = this.makeDockButton('重播', () => this.callbacks.onReplayGenesis());

    dock.append(
      this.disperseBtn,
      modulesBtn,
      uploadBtn,
      this.gestureBtn,
      this.audioBtn,
      replayBtn,
      this.uploadInput
    );
    dockWrap.append(this.modulePopoverEl, dock);
    this.root.appendChild(dockWrap);

    // 7. Quick Preview Polaroid Modal
    this.previewBackdrop = document.createElement('div');
    this.previewBackdrop.className = 'card-preview-backdrop';
    this.previewBackdrop.addEventListener('click', (e) => {
      if (e.target === this.previewBackdrop) {
        this.callbacks.onClosePreview();
      }
    });

    const sheet = document.createElement('div');
    sheet.className = 'card-preview-sheet';

    const media = document.createElement('div');
    media.className = 'card-preview-media';
    this.previewImg = document.createElement('img');
    this.previewImg.alt = '作品预览封面';
    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'card-preview-close';
    closeBtn.textContent = '×';
    closeBtn.setAttribute('aria-label', '关闭预览');
    closeBtn.addEventListener('click', () => this.callbacks.onClosePreview());
    media.append(this.previewImg, closeBtn);

    const body = document.createElement('div');
    body.className = 'card-preview-body';
    this.previewBadge = document.createElement('div');
    this.previewBadge.className = 'card-preview-badge';
    this.previewTitle = document.createElement('h2');
    this.previewSummary = document.createElement('p');
    this.previewActions = document.createElement('div');
    this.previewActions.className = 'card-preview-actions';
    body.append(this.previewBadge, this.previewTitle, this.previewSummary, this.previewActions);

    sheet.append(media, body);
    this.previewBackdrop.appendChild(sheet);
    this.root.appendChild(this.previewBackdrop);
  }

  private makeDockButton(label: string, onClick: () => void): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dock-btn';
    btn.textContent = label;
    btn.addEventListener('click', onClick);
    return btn;
  }

  syncGenesis(state: GenesisState): void {
    const idx = Math.max(0, Math.min(this.genesisLines.length - 1, state.visibleLines - 1));
    const total = String(this.genesisLines.length).padStart(2, '0');
    const cur = String(idx + 1).padStart(2, '0');
    this.codeProgressEl.textContent = `${cur}/${total}`;
    this.codeCurrentLineEl.textContent = this.genesisLines[idx] ?? '';
    this.codePanel.classList.toggle('is-settled', state.completed);
    this.skipBtn.classList.toggle('is-hidden', state.completed);
    this.heroTitleEl.classList.toggle('is-visible', state.weights.title > 0.25);
  }

  syncPlanets(planets: ProjectedPlanet[], disperse: number): void {
    const dimmed = disperse > 0.45;
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;

    // Collect clamped visible positions and gently separate any overlapping 2D labels
    const placed = planets.map((p) => ({
      planet: p,
      x: Math.max(78, Math.min(vw - 78, p.x)),
      y: Math.max(96, Math.min(vh - 122, p.y)),
    }));

    const minDx = 128;
    const minDy = 40;
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 0; i < placed.length; i++) {
        if (!placed[i].planet.visible) continue;
        for (let j = i + 1; j < placed.length; j++) {
          if (!placed[j].planet.visible) continue;
          const dx = placed[j].x - placed[i].x;
          const dy = placed[j].y - placed[i].y;
          if (Math.abs(dx) < minDx && Math.abs(dy) < minDy) {
            const pushY = (minDy - Math.abs(dy)) * 0.55;
            const sign = dy >= 0 ? 1 : -1;
            placed[i].y = Math.max(96, Math.min(vh - 122, placed[i].y - sign * pushY));
            placed[j].y = Math.max(96, Math.min(vh - 122, placed[j].y + sign * pushY));
          }
        }
      }
    }

    for (const item of placed) {
      const el = this.planetTagEls.get(item.planet.module.id);
      if (!el) continue;
      if (!item.planet.visible) {
        el.style.display = 'none';
        continue;
      }
      el.style.display = 'inline-flex';
      el.style.transform = `translate3d(${item.x.toFixed(1)}px, ${item.y.toFixed(1)}px, 0) translate(-50%, -135%) scale(${item.planet.scale.toFixed(2)})`;
      el.classList.toggle('is-dimmed', dimmed);
    }
  }

  syncCoreHint(pos: { x: number; y: number; visible: boolean }, show: boolean): void {
    if (!show || !pos.visible) {
      this.coreHintBtn.style.display = 'none';
      return;
    }
    this.coreHintBtn.style.display = 'inline-flex';
    this.coreHintBtn.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) translate(18px, -44px)`;
  }

  syncDockState(opts: { disperse: number; gestureActive: boolean; audioActive: boolean }): void {
    const isStarfield = opts.disperse > 0.5;
    this.codePanel.classList.toggle('is-starfield-faded', opts.disperse > 0.35);
    this.disperseBtn.textContent = isStarfield ? '聚星系' : '散星河';
    this.disperseBtn.classList.toggle('is-active', isStarfield);
    this.gestureBtn.classList.toggle('is-active', opts.gestureActive);
    this.audioBtn.classList.toggle('is-active', opts.audioActive);
  }

  syncGestureHud(active: boolean, statusMsg: string, modeLabel: string): void {
    this.gestureHudEl.classList.toggle('is-open', active);
    this.gestureStatusEl.textContent = statusMsg;
    this.gestureModeEl.textContent = modeLabel;
  }

  getGestureMediaElements(): { video: HTMLVideoElement; canvas: HTMLCanvasElement } {
    return { video: this.gestureVideoEl, canvas: this.gestureCanvasEl };
  }

  showCardPreview(card: PolaroidCardItem | null): void {
    this.currentPreview = card;
    if (!card) {
      this.previewBackdrop.classList.remove('is-open');
      return;
    }

    this.previewImg.src = card.coverUrl;
    this.previewImg.alt = card.title;
    this.previewBadge.textContent = `● ${card.badge}`;
    this.previewBadge.style.color = card.accentColor;
    this.previewTitle.textContent = card.title;
    this.previewSummary.textContent = card.summary;

    this.previewActions.innerHTML = '';
    if (card.isUploaded || !card.moduleId || !card.workId) {
      const tag = document.createElement('span');
      tag.className = 'card-preview-local-tag';
      tag.textContent = '本地临时预览 · 仅当前会话';
      this.previewActions.appendChild(tag);
    } else {
      const cta = document.createElement('button');
      cta.type = 'button';
      cta.className = 'card-preview-cta';
      cta.textContent = '进入完整详情 →';
      const modId = card.moduleId;
      const wId = card.workId;
      cta.addEventListener('click', () => {
        this.callbacks.onOpenWorkDetail(modId, wId);
      });
      this.previewActions.appendChild(cta);
    }

    this.previewBackdrop.classList.add('is-open');
  }

  isPreviewOpen(): boolean {
    return this.currentPreview !== null;
  }

  setVisible(visible: boolean): void {
    this.root.classList.toggle('is-hidden', !visible);
    if (!visible) {
      this.modulePopoverEl.classList.remove('is-open');
    }
  }
}

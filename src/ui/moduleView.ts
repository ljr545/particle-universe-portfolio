import {
  getModuleById,
  getWorkById,
  getWorksByModule,
  resolveWorkCover,
  type ModuleConfig,
  type ModuleId,
  type PortfolioConfig,
  type WorkItem,
} from '../data/portfolio';

export interface ModuleViewCallbacks {
  onBackToUniverse: () => void;
  onSelectModule: (id: ModuleId) => void;
  onSelectWork: (moduleId: ModuleId, workId: string) => void;
}

export class ModuleView {
  private readonly root: HTMLElement;
  private readonly config: PortfolioConfig;
  private readonly callbacks: ModuleViewCallbacks;
  private open = false;
  private activeTag = '全部';
  private lightboxEl: HTMLElement | null = null;

  constructor(root: HTMLElement, config: PortfolioConfig, callbacks: ModuleViewCallbacks) {
    this.root = root;
    this.config = config;
    this.callbacks = callbacks;
    this.root.className = 'module-overlay';
  }

  isOpen(): boolean {
    return this.open;
  }

  hasLightboxOpen(): boolean {
    return this.lightboxEl !== null;
  }

  closeLightbox(): void {
    if (this.lightboxEl) {
      this.lightboxEl.remove();
      this.lightboxEl = null;
    }
  }

  hide(): void {
    this.closeLightbox();
    this.open = false;
    this.root.classList.remove('is-open');
    this.root.innerHTML = '';
  }

  renderModule(moduleId: ModuleId): void {
    const mod = getModuleById(moduleId);
    if (!mod) {
      this.hide();
      return;
    }

    this.closeLightbox();
    this.open = true;
    this.activeTag = '全部';
    this.root.dataset.theme = mod.theme;
    this.root.classList.add('is-open');
    this.root.scrollTop = 0;

    this.paintModuleGallery(mod);
  }

  private paintModuleGallery(mod: ModuleConfig): void {
    this.root.innerHTML = '';
    this.root.appendChild(this.buildNavBar(mod.id));

    const container = document.createElement('main');
    container.className = 'module-container';

    // Hero
    const hero = document.createElement('section');
    hero.className = 'module-hero';
    const enLabel = document.createElement('span');
    enLabel.className = 'module-en-label';
    enLabel.textContent = mod.enName;
    const h1 = document.createElement('h1');
    h1.textContent = `${mod.name} · ${mod.tagline}`;
    const desc = document.createElement('p');
    desc.textContent = mod.description;
    hero.append(enLabel, h1, desc);
    container.appendChild(hero);

    const allWorks = getWorksByModule(mod.id);

    // Visual & general tag filter chips
    const uniqueTags = Array.from(new Set(allWorks.flatMap((w) => w.tags)));
    if (uniqueTags.length > 1) {
      const filterBar = document.createElement('div');
      filterBar.className = 'tag-filter-bar';
      for (const tag of ['全部', ...uniqueTags]) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `tag-filter-btn${this.activeTag === tag ? ' is-active' : ''}`;
        btn.textContent = tag;
        btn.addEventListener('click', () => {
          this.activeTag = tag;
          this.paintModuleGallery(mod);
        });
        filterBar.appendChild(btn);
      }
      container.appendChild(filterBar);
    }

    const filteredWorks =
      this.activeTag === '全部'
        ? allWorks
        : allWorks.filter((w) => w.tags.includes(this.activeTag));

    const grid = document.createElement('section');
    grid.className = 'works-grid';

    filteredWorks.forEach((work, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'work-card';
      card.addEventListener('click', () => this.callbacks.onSelectWork(mod.id, work.id));

      const media = document.createElement('div');
      media.className = 'work-card-media';
      const img = document.createElement('img');
      img.src = resolveWorkCover(work);
      img.alt = work.title;
      img.loading = 'lazy';
      media.appendChild(img);

      if (work.duration) {
        const chip = document.createElement('span');
        chip.className = 'work-duration-chip';
        chip.textContent = `▶ ${work.duration}`;
        media.appendChild(chip);
      }

      const body = document.createElement('div');
      body.className = 'work-card-body';

      const meta = document.createElement('div');
      meta.className = 'work-card-meta';
      const leftMeta = document.createElement('span');
      leftMeta.textContent = `SELECTED WORK 0${idx + 1}`;
      const rightMeta = document.createElement('span');
      rightMeta.textContent = work.year;
      meta.append(leftMeta, rightMeta);

      const title = document.createElement('h3');
      title.textContent = work.title;

      const summary = document.createElement('p');
      summary.textContent = work.summary;

      const tags = document.createElement('div');
      tags.className = 'work-tags';
      for (const t of work.tags) {
        const span = document.createElement('span');
        span.className = 'work-tag';
        span.textContent = t;
        tags.appendChild(span);
      }

      body.append(meta, title, summary, tags);
      card.append(media, body);
      grid.appendChild(card);
    });

    container.appendChild(grid);
    container.appendChild(this.buildFooter());
    this.root.appendChild(container);
  }

  renderWork(moduleId: ModuleId, workId: string): void {
    const mod = getModuleById(moduleId);
    const work = getWorkById(workId);
    if (!mod || !work || work.moduleId !== mod.id) {
      if (mod) {
        this.renderModule(mod.id);
      } else {
        this.hide();
      }
      return;
    }

    this.closeLightbox();
    this.open = true;
    this.root.dataset.theme = mod.theme;
    this.root.classList.add('is-open');
    this.root.scrollTop = 0;
    this.root.innerHTML = '';

    this.root.appendChild(this.buildNavBar(mod.id));

    const container = document.createElement('main');
    container.className = 'module-container';

    // Breadcrumb
    const crumb = document.createElement('div');
    crumb.className = 'detail-breadcrumb';
    const backMod = document.createElement('button');
    backMod.type = 'button';
    backMod.textContent = `← 返回 ${mod.name}`;
    backMod.addEventListener('click', () => this.callbacks.onSelectModule(mod.id));
    const sep = document.createElement('span');
    sep.textContent = '/';
    const cur = document.createElement('span');
    cur.textContent = work.title;
    crumb.append(backMod, sep, cur);
    container.appendChild(crumb);

    // Header + Metadata Strip
    const header = document.createElement('header');
    header.className = 'detail-header';
    const h1 = document.createElement('h1');
    h1.textContent = work.title;
    const sub = document.createElement('p');
    sub.className = 'detail-subtitle';
    sub.textContent = work.subtitle;

    const metaStrip = document.createElement('div');
    metaStrip.className = 'detail-meta-strip';
    const metaFields: [string, string][] = [
      ['年份', work.year],
      ['负责角色', work.role],
      ['工具 / 技术', work.tools.join(' · ')],
      ['分类模块', mod.name],
    ];
    for (const [k, v] of metaFields) {
      const item = document.createElement('div');
      item.className = 'detail-meta-item';
      const span = document.createElement('span');
      span.textContent = k;
      const strong = document.createElement('strong');
      strong.textContent = v;
      item.append(span, strong);
      metaStrip.appendChild(item);
    }

    header.append(h1, sub, metaStrip);
    container.appendChild(header);

    // External / Live Demo Actions (e.g. code planet)
    if (work.liveUrl || work.repoUrl) {
      const actionRow = document.createElement('div');
      actionRow.className = 'detail-action-row';
      if (work.liveUrl) {
        const live = document.createElement('a');
        live.className = 'detail-action-link';
        live.href = work.liveUrl;
        live.textContent = '在线体验 ↗';
        if (work.liveUrl.startsWith('http')) {
          live.target = '_blank';
          live.rel = 'noopener noreferrer';
        }
        actionRow.appendChild(live);
      }
      if (work.repoUrl) {
        const repo = document.createElement('a');
        repo.className = 'detail-action-link is-secondary';
        repo.href = work.repoUrl;
        repo.textContent = '查看源码 ↗';
        repo.target = '_blank';
        repo.rel = 'noopener noreferrer';
        actionRow.appendChild(repo);
      }
      container.appendChild(actionRow);
    }

    // Hero Media (HTML5 video when videoUrl exists, otherwise crisp zoomable cover)
    const heroMedia = document.createElement('div');
    heroMedia.className = 'detail-hero-media';
    const coverSrc = resolveWorkCover(work);

    if (work.videoUrl) {
      const video = document.createElement('video');
      video.src = work.videoUrl;
      video.poster = coverSrc;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      heroMedia.appendChild(video);
    } else {
      const img = document.createElement('img');
      img.src = coverSrc;
      img.alt = work.title;
      img.style.cursor = 'zoom-in';
      img.addEventListener('click', () => this.openLightbox(coverSrc, work.title));
      heroMedia.appendChild(img);
    }
    container.appendChild(heroMedia);

    // Body layout (with sticky TOC for strategy or multi-section case studies)
    const showToc = mod.id === 'strategy' || work.sections.length >= 3;
    const bodyLayout = document.createElement('div');
    bodyLayout.className = `detail-body-layout${showToc ? ' has-toc' : ''}`;

    const sectionEls: HTMLElement[] = [];
    const tocButtons: HTMLButtonElement[] = [];

    if (showToc) {
      const toc = document.createElement('aside');
      toc.className = 'detail-toc';
      const tocTitle = document.createElement('p');
      tocTitle.className = 'detail-toc-title';
      tocTitle.textContent = '内容目录';
      const ul = document.createElement('ul');

      work.sections.forEach((sec, idx) => {
        const li = document.createElement('li');
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = idx === 0 ? 'is-active' : '';
        btn.textContent = `${String(idx + 1).padStart(2, '0')} · ${sec.heading}`;
        btn.addEventListener('click', () => {
          sectionEls[idx]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          tocButtons.forEach((b, bIdx) => b.classList.toggle('is-active', bIdx === idx));
        });
        tocButtons.push(btn);
        li.appendChild(btn);
        ul.appendChild(li);
      });

      toc.append(tocTitle, ul);
      bodyLayout.appendChild(toc);
    }

    const sectionsCol = document.createElement('div');
    sectionsCol.className = 'detail-sections';

    work.sections.forEach((sec, idx) => {
      const card = document.createElement('article');
      card.className = 'detail-section-card';
      card.id = `work-section-${idx}`;

      const h2 = document.createElement('h2');
      h2.textContent = sec.heading;
      const p = document.createElement('p');
      p.textContent = sec.body;
      card.append(h2, p);

      if (sec.bullets && sec.bullets.length > 0) {
        const ul = document.createElement('ul');
        for (const bullet of sec.bullets) {
          const li = document.createElement('li');
          li.textContent = bullet;
          ul.appendChild(li);
        }
        card.appendChild(ul);
      }

      if (sec.image) {
        const figImg = document.createElement('img');
        figImg.src = sec.image;
        figImg.alt = sec.caption ?? sec.heading;
        figImg.style.width = '100%';
        figImg.style.borderRadius = '12px';
        figImg.style.marginTop = '16px';
        figImg.style.cursor = 'zoom-in';
        figImg.addEventListener('click', () => this.openLightbox(sec.image!, sec.heading));
        card.appendChild(figImg);
      }

      sectionEls.push(card);
      sectionsCol.appendChild(card);
    });

    bodyLayout.appendChild(sectionsCol);
    container.appendChild(bodyLayout);

    // Optional extra gallery images
    if (work.gallery && work.gallery.length > 0) {
      const galleryGrid = document.createElement('section');
      galleryGrid.className = 'works-grid';
      galleryGrid.style.marginTop = '28px';
      for (const src of work.gallery) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'work-card';
        const img = document.createElement('img');
        img.src = src;
        img.alt = work.title;
        img.style.width = '100%';
        img.style.display = 'block';
        btn.appendChild(img);
        btn.addEventListener('click', () => this.openLightbox(src, work.title));
        galleryGrid.appendChild(btn);
      }
      container.appendChild(galleryGrid);
    }

    // Prev / Next Work Navigation within Module
    const siblings = getWorksByModule(mod.id);
    const currentIdx = siblings.findIndex((w) => w.id === work.id);
    if (siblings.length > 1 && currentIdx >= 0) {
      const navRow = document.createElement('nav');
      navRow.className = 'detail-prev-next';
      const prevWork = siblings[(currentIdx - 1 + siblings.length) % siblings.length];
      const nextWork = siblings[(currentIdx + 1) % siblings.length];

      navRow.append(
        this.buildPrevNextBtn('← 上一个作品', prevWork, mod.id),
        this.buildPrevNextBtn('下一个作品 →', nextWork, mod.id)
      );
      container.appendChild(navRow);
    }

    container.appendChild(this.buildFooter());
    this.root.appendChild(container);
  }

  private buildPrevNextBtn(label: string, target: WorkItem, moduleId: ModuleId): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'detail-nav-card';
    const span = document.createElement('span');
    span.textContent = label;
    const strong = document.createElement('strong');
    strong.textContent = target.title;
    btn.append(span, strong);
    btn.addEventListener('click', () => this.callbacks.onSelectWork(moduleId, target.id));
    return btn;
  }

  private buildNavBar(activeModuleId: ModuleId): HTMLElement {
    const nav = document.createElement('header');
    nav.className = 'module-nav';

    const backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'module-back-btn';
    backBtn.textContent = '← 返回粒子宇宙';
    backBtn.addEventListener('click', () => this.callbacks.onBackToUniverse());

    const tabs = document.createElement('nav');
    tabs.className = 'module-tabs';
    for (const mod of this.config.modules) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `module-tab${mod.id === activeModuleId ? ' is-active' : ''}`;
      btn.textContent = mod.name;
      btn.addEventListener('click', () => this.callbacks.onSelectModule(mod.id));
      tabs.appendChild(btn);
    }

    nav.append(backBtn, tabs);
    return nav;
  }

  private buildFooter(): HTMLElement {
    const footer = document.createElement('footer');
    footer.className = 'module-footer';

    const left = document.createElement('span');
    left.textContent = `${this.config.ownerName} · 占位数据可在 src/data/portfolio.ts 一键替换`;

    const right = document.createElement('div');
    right.style.display = 'flex';
    right.style.gap = '14px';
    for (const link of this.config.contactLinks) {
      const a = document.createElement('a');
      a.href = link.href;
      a.textContent = link.label;
      if (link.href.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      right.appendChild(a);
    }

    footer.append(left, right);
    return footer;
  }

  private openLightbox(src: string, caption: string): void {
    this.closeLightbox();
    const el = document.createElement('div');
    el.className = 'card-preview-backdrop is-open';
    el.style.zIndex = '60';
    el.addEventListener('click', () => this.closeLightbox());

    const img = document.createElement('img');
    img.src = src;
    img.alt = caption;
    img.style.maxWidth = '92vw';
    img.style.maxHeight = '88vh';
    img.style.borderRadius = '16px';
    img.style.boxShadow = '0 28px 80px rgba(0,0,0,0.65)';
    el.appendChild(img);

    document.body.appendChild(el);
    this.lightboxEl = el;
  }
}

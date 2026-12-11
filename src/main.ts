import './styles/base.css';
import './styles/universe.css';
import './styles/modules.css';

import { CosmicAudio } from './audio/cosmicAudio';
import {
  PORTFOLIO_CONFIG,
  getFeaturedWorks,
  getModuleById,
  resolveWorkCover,
  type ModuleId,
} from './data/portfolio';
import { UniverseGestureController } from './interaction/gestureMath';
import { HandTracker, drawHandOverlay } from './interaction/handTracker';
import { HashRouter, type AppRoute } from './router';
import { EasterEggController } from './scene/easterEgg';
import { GenesisController } from './scene/genesis';
import { ParticleUniverseScene, type PolaroidCardItem } from './scene/particleUniverse';
import { ModuleView } from './ui/moduleView';
import { UniverseHud } from './ui/universeHud';

const stageEl = document.getElementById('scene-stage');
const hudRoot = document.getElementById('universe-hud');
const moduleRoot = document.getElementById('module-view');

if (!stageEl || !hudRoot || !moduleRoot) {
  throw new Error('Portfolio root containers are missing in index.html');
}

const genesis = new GenesisController(PORTFOLIO_CONFIG.genesisCodeLines.length, 6.5);
const easterEgg = new EasterEggController();
const gestureController = new UniverseGestureController();
const audio = new CosmicAudio();

let manualDisperseTarget = 0;
let gestureEnabled = false;
let gestureStatusMessage = '未开启手势';
let wasPinching = false;
let previewOpenedByPinch = false;

const initialCards: PolaroidCardItem[] = getFeaturedWorks().map((work) => {
  const mod = getModuleById(work.moduleId);
  return {
    id: work.id,
    title: work.title,
    subtitle: work.subtitle,
    badge: mod ? `${mod.name} · ${work.year}` : work.year,
    accentColor: mod?.accentColor ?? '#38bdf8',
    coverUrl: resolveWorkCover(work),
    summary: work.summary,
    moduleId: work.moduleId,
    workId: work.id,
  };
});

let scene: ParticleUniverseScene | null = null;

const router = new HashRouter((route) => applyRoute(route));

const hud = new UniverseHud(hudRoot, PORTFOLIO_CONFIG, {
  onSelectModule: (id) => {
    audio.playChime('module');
    router.navigate({ view: 'module', moduleId: id });
  },
  onToggleDisperse: () => {
    manualDisperseTarget = manualDisperseTarget > 0.5 ? 0 : 1;
    audio.playChime('card');
  },
  onUploadFiles: (files) => {
    void handleUploadedFiles(files);
  },
  onToggleGesture: () => {
    void toggleGestureTracking();
  },
  onToggleAudio: () => {
    audio.toggle();
  },
  onReplayGenesis: () => {
    easterEgg.cancel();
    manualDisperseTarget = 0;
    genesis.replay();
  },
  onSkipGenesis: () => {
    genesis.skip();
  },
  onClickCoreHint: () => {
    triggerCoreStarEasterEgg();
  },
  onOpenWorkDetail: (moduleId, workId) => {
    hud.showCardPreview(null);
    previewOpenedByPinch = false;
    audio.playChime('module');
    router.navigate({ view: 'work', moduleId, workId });
  },
  onClosePreview: () => {
    hud.showCardPreview(null);
    previewOpenedByPinch = false;
  },
});

const moduleView = new ModuleView(moduleRoot, PORTFOLIO_CONFIG, {
  onBackToUniverse: () => {
    router.navigate({ view: 'universe' });
  },
  onSelectModule: (id: ModuleId) => {
    audio.playChime('module');
    router.navigate({ view: 'module', moduleId: id });
  },
  onSelectWork: (moduleId: ModuleId, workId: string) => {
    audio.playChime('card');
    router.navigate({ view: 'work', moduleId, workId });
  },
});

const handTracker = new HandTracker({
  onStatus: (status, message) => {
    gestureStatusMessage = message;
    if (status === 'error') {
      gestureEnabled = false;
    }
    hud.syncGestureHud(
      gestureEnabled || status === 'loading' || status === 'error',
      gestureStatusMessage,
      gestureController.getState().modeLabel
    );
  },
});

function triggerCoreStarEasterEgg(): void {
  if (!genesis.getState().completed) {
    genesis.skip();
  }
  if (easterEgg.trigger()) {
    audio.playChime('star');
  }
}

async function handleUploadedFiles(files: FileList): Promise<void> {
  if (!scene) return;
  let lastAdded: PolaroidCardItem | null = null;
  for (const file of Array.from(files)) {
    if (!file.type.startsWith('image/')) continue;
    lastAdded = await scene.addUploadedPhoto(file);
  }
  if (lastAdded) {
    genesis.skip();
    manualDisperseTarget = 1;
    audio.playChime('card');
  }
}

async function toggleGestureTracking(): Promise<void> {
  if (gestureEnabled) {
    gestureEnabled = false;
    handTracker.stop();
    const { canvas } = hud.getGestureMediaElements();
    drawHandOverlay(canvas, null);
    hud.syncGestureHud(false, '手势追踪已关闭', '待机');
    return;
  }

  gestureEnabled = true;
  const { video } = hud.getGestureMediaElements();
  hud.syncGestureHud(true, '正在加载本地手势模型并请求摄像头...', '启动中');
  const ok = await handTracker.start(video);
  if (!ok) {
    gestureEnabled = false;
  }
}

function applyRoute(route: AppRoute): void {
  if (route.view === 'universe') {
    moduleView.hide();
    hud.setVisible(true);
    return;
  }

  // Deep-linked or entered module: complete genesis immediately and pause easter egg
  genesis.skip();
  easterEgg.cancel();
  hud.showCardPreview(null);
  previewOpenedByPinch = false;
  hud.setVisible(false);

  if (route.view === 'module') {
    moduleView.renderModule(route.moduleId);
  } else {
    moduleView.renderWork(route.moduleId, route.workId);
  }
}

// Mount Three.js scene with graceful CSS fallback when WebGL is unavailable
if (ParticleUniverseScene.isWebGLAvailable()) {
  scene = new ParticleUniverseScene(stageEl, PORTFOLIO_CONFIG.modules, initialCards, {
    onSelectModule: (moduleId) => {
      audio.playChime('module');
      router.navigate({ view: 'module', moduleId });
    },
    onClickCoreStar: () => {
      triggerCoreStarEasterEgg();
    },
    onPreviewCard: (card) => {
      previewOpenedByPinch = false;
      audio.playChime('card');
      hud.showCardPreview(card);
    },
    onFirstInteraction: () => {
      if (genesis.getState().progress > 0.12) {
        genesis.skip();
      }
    },
  });
} else {
  stageEl.classList.add('universe-fallback');
  genesis.skip();
}

// Keyboard Esc step-back navigation
window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (moduleView.hasLightboxOpen()) {
    moduleView.closeLightbox();
    return;
  }
  if (hud.isPreviewOpen()) {
    hud.showCardPreview(null);
    previewOpenedByPinch = false;
    return;
  }
  const cur = router.getCurrent();
  if (cur.view === 'work') {
    router.navigate({ view: 'module', moduleId: cur.moduleId });
  } else if (cur.view === 'module') {
    router.navigate({ view: 'universe' });
  }
});

// Start router & apply initial route
router.start();
applyRoute(router.getCurrent());

// Main animation loop
let lastFrameMs = performance.now();
let rafId = 0;

function tick(nowMs: number): void {
  rafId = window.requestAnimationFrame(tick);
  const dt = Math.min(0.05, Math.max(0, (nowMs - lastFrameMs) / 1000));
  lastFrameMs = nowMs;

  const moduleOpen = moduleView.isOpen();

  // Keep genesis & easter egg progressing only while in universe view
  const genesisState = moduleOpen ? genesis.getState() : genesis.update(dt);
  const eggState = moduleOpen ? easterEgg.getState() : easterEgg.update(dt);

  let gestureState = gestureController.getState();
  if (!moduleOpen) {
    if (gestureEnabled && handTracker.getStatus().status === 'running') {
      const landmarks = handTracker.detect(nowMs);
      gestureState = gestureController.updateFromLandmarks(landmarks, dt);
      const { canvas } = hud.getGestureMediaElements();
      drawHandOverlay(canvas, landmarks, gestureState.isPinching);

      // Sync manual target with current hand disperse when hand is visible
      if (gestureState.hasHand) {
        manualDisperseTarget = gestureState.disperse;
      }

      // Pinch engage/release edge transitions for Polaroid quick preview
      if (!wasPinching && gestureState.isPinching && scene) {
        const picked = scene.pickCardForCursor(gestureState.cursorX, gestureState.cursorY);
        if (picked) {
          previewOpenedByPinch = true;
          audio.playChime('card');
          hud.showCardPreview(picked);
        }
      } else if (wasPinching && !gestureState.isPinching && previewOpenedByPinch) {
        previewOpenedByPinch = false;
        hud.showCardPreview(null);
      }
      wasPinching = gestureState.isPinching;

      hud.syncGestureHud(true, gestureStatusMessage, gestureState.modeLabel);
    } else {
      wasPinching = false;
      gestureState = gestureController.updateManual(manualDisperseTarget, dt);
    }

    hud.syncGenesis(genesisState);
    hud.syncDockState({
      disperse: gestureState.disperse,
      gestureActive: gestureEnabled,
      audioActive: audio.isEnabled(),
    });

    if (scene) {
      const projected = scene.update(dt, {
        genesis: genesisState,
        easterEgg: eggState,
        gesture: gestureState,
        paused: false,
      });
      hud.syncPlanets(projected, gestureState.disperse);
      hud.syncCoreHint(
        scene.getCoreStarScreenPos(),
        genesisState.weights.core > 0.85 && !eggState.active && gestureState.disperse < 0.45
      );
    }
  }
}

rafId = window.requestAnimationFrame(tick);

window.addEventListener('beforeunload', () => {
  window.cancelAnimationFrame(rafId);
  router.destroy();
  handTracker.stop();
  audio.dispose();
  scene?.dispose();
});

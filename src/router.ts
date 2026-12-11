import { getModuleById, getWorkById, type ModuleId } from './data/portfolio';

export type AppRoute =
  | { view: 'universe' }
  | { view: 'module'; moduleId: ModuleId }
  | { view: 'work'; moduleId: ModuleId; workId: string };

export function parseRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#/, '').replace(/^\/+/, '').replace(/\/+$/, '');
  if (!cleaned) {
    return { view: 'universe' };
  }

  const segments = cleaned.split('/').map((s) => decodeURIComponent(s));
  if (segments[0] !== 'module' || !segments[1]) {
    return { view: 'universe' };
  }

  const mod = getModuleById(segments[1]);
  if (!mod) {
    return { view: 'universe' };
  }

  if (segments[2]) {
    const work = getWorkById(segments[2]);
    if (work && work.moduleId === mod.id) {
      return { view: 'work', moduleId: mod.id, workId: work.id };
    }
    return { view: 'module', moduleId: mod.id };
  }

  return { view: 'module', moduleId: mod.id };
}

export function formatRoute(route: AppRoute): string {
  if (route.view === 'universe') {
    return '#/';
  }
  if (route.view === 'module') {
    return `#/module/${encodeURIComponent(route.moduleId)}`;
  }
  return `#/module/${encodeURIComponent(route.moduleId)}/${encodeURIComponent(route.workId)}`;
}

export class HashRouter {
  private readonly onChange: (route: AppRoute) => void;
  private current: AppRoute;
  private readonly handleHashChange: () => void;

  constructor(onChange: (route: AppRoute) => void) {
    this.onChange = onChange;
    this.current = parseRoute(typeof window !== 'undefined' ? window.location.hash : '');
    this.handleHashChange = () => {
      const next = parseRoute(window.location.hash);
      this.current = next;
      this.onChange(next);
    };
  }

  getCurrent(): AppRoute {
    return this.current;
  }

  start(): void {
    window.addEventListener('hashchange', this.handleHashChange);
  }

  navigate(route: AppRoute): void {
    const targetHash = formatRoute(route);
    this.current = route;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      this.onChange(route);
    }
  }

  destroy(): void {
    window.removeEventListener('hashchange', this.handleHashChange);
  }
}

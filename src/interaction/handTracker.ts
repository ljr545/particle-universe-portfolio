/// <reference types="vite/client" />
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import type { Landmark3D } from './gestureMath';

export type TrackerStatus = 'idle' | 'loading' | 'running' | 'error';

export interface HandLandmarkerLike {
  detectForVideo(
    video: HTMLVideoElement,
    timestampMs: number
  ): {
    landmarks?: Landmark3D[][];
  };
  close(): void;
}

export interface HandTrackerOptions {
  wasmPath?: string;
  modelPath?: string;
  onStatus?: (status: TrackerStatus, message: string) => void;
  loadLandmarker?: (wasmPath: string, modelPath: string) => Promise<HandLandmarkerLike>;
  getUserMedia?: (constraints: MediaStreamConstraints) => Promise<MediaStream>;
}

const BASE_URL = import.meta.env?.BASE_URL ?? './';
const NORMALIZED_BASE = BASE_URL.endsWith('/') ? BASE_URL : `${BASE_URL}/`;
const DEFAULT_WASM_PATH = `${NORMALIZED_BASE}mediapipe/wasm`;
const DEFAULT_MODEL_PATH = `${NORMALIZED_BASE}mediapipe/hand_landmarker.task`;

const VIDEO_CONSTRAINTS: MediaStreamConstraints = {
  video: {
    facingMode: 'user',
    width: { ideal: 640 },
    height: { ideal: 480 },
  },
  audio: false,
};

const HAND_BONE_CONNECTIONS: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [0, 9], [9, 10], [10, 11], [11, 12],
  [0, 13], [13, 14], [14, 15], [15, 16],
  [0, 17], [17, 18], [18, 19], [19, 20],
  [5, 9], [9, 13], [13, 17],
];

const FINGERTIP_INDICES = new Set<number>([4, 8, 12, 16, 20]);

async function defaultLoadLandmarker(
  wasmPath: string,
  modelPath: string
): Promise<HandLandmarkerLike> {
  const vision = await FilesetResolver.forVisionTasks(wasmPath);
  try {
    return await HandLandmarker.createFromOptions(vision, {
      baseOptions: { modelAssetPath: modelPath, delegate: 'GPU' },
      runningMode: 'VIDEO',
      numHands: 1,
    });
  } catch {
    return await HandLandmarker.createFromOptions(vision, {
      baseOptions: { modelAssetPath: modelPath, delegate: 'CPU' },
      runningMode: 'VIDEO',
      numHands: 1,
    });
  }
}

async function defaultGetUserMedia(constraints: MediaStreamConstraints): Promise<MediaStream> {
  if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
    throw new DOMException('MediaDevices API unavailable', 'NotSupportedError');
  }
  return navigator.mediaDevices.getUserMedia(constraints);
}

function formatCameraErrorMessage(error: unknown): string {
  const name =
    error && typeof error === 'object' && 'name' in error
      ? String((error as { name?: unknown }).name)
      : '';
  if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
    return '摄像头权限被拒绝，已切回鼠标与触控浏览';
  }
  if (name === 'NotFoundError' || name === 'DevicesNotFoundError') {
    return '未检测到摄像头，已保持鼠标与触控浏览';
  }
  if (name === 'NotReadableError' || name === 'TrackStartError') {
    return '摄像头被占用或无法读取，请稍后重试';
  }
  if (name === 'NotSupportedError') {
    return '当前浏览器不支持摄像头访问，请使用鼠标浏览';
  }
  return '手势追踪启动失败，已保持鼠标与触控浏览';
}

function stopMediaStream(stream: MediaStream | null): void {
  if (!stream) return;
  try {
    for (const track of stream.getTracks()) {
      try {
        track.stop();
      } catch {
        // ignore
      }
    }
  } catch {
    // ignore
  }
}

function closeLandmarker(landmarker: HandLandmarkerLike | null): void {
  if (!landmarker) return;
  try {
    landmarker.close();
  } catch {
    // ignore
  }
}

export class HandTracker {
  private readonly wasmPath: string;
  private readonly modelPath: string;
  private readonly onStatus?: (status: TrackerStatus, message: string) => void;
  private readonly loadLandmarkerFn: (
    wasmPath: string,
    modelPath: string
  ) => Promise<HandLandmarkerLike>;
  private readonly getUserMediaFn: (constraints: MediaStreamConstraints) => Promise<MediaStream>;

  private status: TrackerStatus = 'idle';
  private message = '未开启手势';
  private landmarker: HandLandmarkerLike | null = null;
  private stream: MediaStream | null = null;
  private videoEl: HTMLVideoElement | null = null;
  private lastTimestampMs = -1;
  private runId = 0;

  constructor(options: HandTrackerOptions = {}) {
    this.wasmPath = options.wasmPath ?? DEFAULT_WASM_PATH;
    this.modelPath = options.modelPath ?? DEFAULT_MODEL_PATH;
    this.onStatus = options.onStatus;
    this.loadLandmarkerFn = options.loadLandmarker ?? defaultLoadLandmarker;
    this.getUserMediaFn = options.getUserMedia ?? defaultGetUserMedia;
  }

  async start(videoEl: HTMLVideoElement): Promise<boolean> {
    this.releaseResources();
    const currentRun = ++this.runId;
    this.setStatus('loading', '正在加载本地手势模型并请求摄像头...');

    let loadedLandmarker: HandLandmarkerLike;
    try {
      loadedLandmarker = await this.loadLandmarkerFn(this.wasmPath, this.modelPath);
    } catch {
      if (currentRun !== this.runId) return false;
      this.setStatus('error', '本地手势模型加载失败，请确认 public/mediapipe/ 完整');
      return false;
    }

    if (currentRun !== this.runId) {
      closeLandmarker(loadedLandmarker);
      return false;
    }

    let acquiredStream: MediaStream;
    try {
      acquiredStream = await this.getUserMediaFn(VIDEO_CONSTRAINTS);
    } catch (error) {
      closeLandmarker(loadedLandmarker);
      if (currentRun !== this.runId) return false;
      this.setStatus('error', formatCameraErrorMessage(error));
      return false;
    }

    if (currentRun !== this.runId) {
      stopMediaStream(acquiredStream);
      closeLandmarker(loadedLandmarker);
      return false;
    }

    try {
      videoEl.srcObject = acquiredStream;
      await videoEl.play();
    } catch (error) {
      if (videoEl.srcObject === acquiredStream) {
        videoEl.srcObject = null;
      }
      stopMediaStream(acquiredStream);
      closeLandmarker(loadedLandmarker);
      if (currentRun !== this.runId) return false;
      this.setStatus('error', formatCameraErrorMessage(error));
      return false;
    }

    if (currentRun !== this.runId) {
      if (videoEl.srcObject === acquiredStream) {
        videoEl.srcObject = null;
      }
      stopMediaStream(acquiredStream);
      closeLandmarker(loadedLandmarker);
      return false;
    }

    this.landmarker = loadedLandmarker;
    this.stream = acquiredStream;
    this.videoEl = videoEl;
    this.lastTimestampMs = -1;
    this.setStatus('running', '手势追踪已开启（本地离线运行）');
    return true;
  }

  detect(nowMs: number): Landmark3D[] | null {
    if (this.status !== 'running' || !this.landmarker || !this.videoEl) {
      return null;
    }
    if (this.videoEl.readyState < 2 || !Number.isFinite(nowMs)) {
      return null;
    }

    const candidateMs = Math.max(0, Math.floor(nowMs));
    const safeTimestamp =
      this.lastTimestampMs >= 0 && candidateMs <= this.lastTimestampMs
        ? this.lastTimestampMs + 1
        : candidateMs;
    this.lastTimestampMs = safeTimestamp;

    try {
      const result = this.landmarker.detectForVideo(this.videoEl, safeTimestamp);
      const firstHand = result?.landmarks?.[0];
      if (!firstHand || firstHand.length < 21) return null;
      return firstHand.map((pt) => ({ x: pt.x, y: pt.y, z: pt.z }));
    } catch {
      return null;
    }
  }

  stop(): void {
    this.runId += 1;
    this.releaseResources();
    this.setStatus('idle', '手势追踪已关闭');
  }

  getStatus(): { status: TrackerStatus; message: string } {
    return { status: this.status, message: this.message };
  }

  private releaseResources(): void {
    stopMediaStream(this.stream);
    this.stream = null;
    if (this.videoEl) {
      try {
        this.videoEl.srcObject = null;
      } catch {
        // ignore
      }
      this.videoEl = null;
    }
    closeLandmarker(this.landmarker);
    this.landmarker = null;
    this.lastTimestampMs = -1;
  }

  private setStatus(status: TrackerStatus, message: string): void {
    this.status = status;
    this.message = message;
    this.onStatus?.(status, message);
  }
}

export function drawHandOverlay(
  canvas: HTMLCanvasElement,
  landmarks: Landmark3D[] | null,
  isPinching = false
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { width, height } = canvas;
  ctx.clearRect(0, 0, width, height);

  if (!landmarks || landmarks.length < 21) {
    return;
  }

  ctx.save();
  ctx.strokeStyle = isPinching ? 'rgba(251, 191, 36, 0.92)' : 'rgba(125, 211, 252, 0.85)';
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.shadowColor = isPinching ? '#f59e0b' : '#38bdf8';
  ctx.shadowBlur = 8;

  ctx.beginPath();
  for (const [startIdx, endIdx] of HAND_BONE_CONNECTIONS) {
    const start = landmarks[startIdx];
    const end = landmarks[endIdx];
    if (!start || !end) continue;
    ctx.moveTo((1 - start.x) * width, start.y * height);
    ctx.lineTo((1 - end.x) * width, end.y * height);
  }
  ctx.stroke();

  for (let i = 0; i < 21; i++) {
    const pt = landmarks[i];
    if (!pt) continue;
    const px = (1 - pt.x) * width;
    const py = pt.y * height;
    const isTip = FINGERTIP_INDICES.has(i);
    ctx.beginPath();
    ctx.fillStyle = isPinching && (i === 4 || i === 8) ? '#fde68a' : isTip ? '#e0faff' : '#bae6fd';
    ctx.arc(px, py, isTip ? 3.5 : 2.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

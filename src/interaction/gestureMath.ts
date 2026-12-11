export interface Landmark3D {
  x: number;
  y: number;
  z: number;
}

export type UniverseGestureLabel = '聚成星系' | '散成星河' | '捏住作品' | '聚散过渡' | '待机';

export interface UniverseGestureState {
  disperse: number;
  targetDisperse: number;
  rotX: number;
  rotY: number;
  isPinching: boolean;
  cursorX: number;
  cursorY: number;
  hasHand: boolean;
  modeLabel: UniverseGestureLabel;
}

const WRIST_INDEX = 0;
const THUMB_TIP_INDEX = 4;
const INDEX_TIP_INDEX = 8;
const MIDDLE_MCP_INDEX = 9;
const FINGERTIP_INDICES = [4, 8, 12, 16, 20] as const;

const OPENNESS_RATIO_MIN = 0.95;
const OPENNESS_RATIO_MAX = 2.05;

const PINCH_ENGAGE_THRESHOLD = 0.34;
const PINCH_RELEASE_THRESHOLD = 0.46;
const PINCH_MIN_DISPERSE = 0.45;

const DISPERSE_OPEN_SPEED = 5.6;
const DISPERSE_CLOSE_SPEED = 7.2;
const ROTATION_SPEED = 5.0;
const ROTATION_RELAX_SPEED = 3.0;

const MAX_ROT_Y = 0.85;
const MAX_ROT_X = 0.36;
const ROT_Y_GAIN = 1.65;
const ROT_X_GAIN = 0.72;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function isFiniteLandmark(lm: Landmark3D | undefined): lm is Landmark3D {
  return (
    lm !== undefined &&
    Number.isFinite(lm.x) &&
    Number.isFinite(lm.y) &&
    Number.isFinite(lm.z)
  );
}

function hasValidHandLandmarks(landmarks: Landmark3D[] | null): landmarks is Landmark3D[] {
  if (!landmarks || landmarks.length < 21) return false;
  if (!isFiniteLandmark(landmarks[WRIST_INDEX]) || !isFiniteLandmark(landmarks[MIDDLE_MCP_INDEX])) {
    return false;
  }
  for (const idx of FINGERTIP_INDICES) {
    if (!isFiniteLandmark(landmarks[idx])) return false;
  }
  return true;
}

function sanitizeDt(dt: number): number {
  return Number.isFinite(dt) && dt > 0 ? dt : 0;
}

function expAlpha(speed: number, dt: number): number {
  return 1 - Math.exp(-speed * dt);
}

function computePalmLength(landmarks: Landmark3D[]): number {
  const wrist = landmarks[WRIST_INDEX];
  const middleMcp = landmarks[MIDDLE_MCP_INDEX];
  return Math.hypot(middleMcp.x - wrist.x, middleMcp.y - wrist.y, middleMcp.z - wrist.z);
}

export function computeHandOpenness(landmarks: Landmark3D[]): number {
  if (!hasValidHandLandmarks(landmarks)) {
    return 0;
  }

  const palmLength = computePalmLength(landmarks);
  if (palmLength < 1e-6) {
    return 0;
  }

  const wrist = landmarks[WRIST_INDEX];
  const middleMcp = landmarks[MIDDLE_MCP_INDEX];
  const palmCx = (wrist.x + middleMcp.x) * 0.5;
  const palmCy = (wrist.y + middleMcp.y) * 0.5;
  const palmCz = (wrist.z + middleMcp.z) * 0.5;

  let totalTipDist = 0;
  for (const idx of FINGERTIP_INDICES) {
    const tip = landmarks[idx];
    totalTipDist += Math.hypot(tip.x - palmCx, tip.y - palmCy, tip.z - palmCz);
  }

  const avgTipDist = totalTipDist / FINGERTIP_INDICES.length;
  const normalizedRatio = avgTipDist / palmLength;
  const openness =
    (normalizedRatio - OPENNESS_RATIO_MIN) / (OPENNESS_RATIO_MAX - OPENNESS_RATIO_MIN);

  return clamp(openness, 0, 1);
}

export function computePinchRatio(landmarks: Landmark3D[]): number {
  if (!hasValidHandLandmarks(landmarks)) {
    return Number.POSITIVE_INFINITY;
  }

  const palmLength = computePalmLength(landmarks);
  if (palmLength < 1e-6) {
    return Number.POSITIVE_INFINITY;
  }

  const thumb = landmarks[THUMB_TIP_INDEX];
  const index = landmarks[INDEX_TIP_INDEX];
  return Math.hypot(thumb.x - index.x, thumb.y - index.y, thumb.z - index.z) / palmLength;
}

export function computeHandCenter(landmarks: Landmark3D[]): { x: number; y: number } {
  if (
    !landmarks ||
    landmarks.length <= MIDDLE_MCP_INDEX ||
    !isFiniteLandmark(landmarks[WRIST_INDEX]) ||
    !isFiniteLandmark(landmarks[MIDDLE_MCP_INDEX])
  ) {
    return { x: 0.5, y: 0.5 };
  }

  const wrist = landmarks[WRIST_INDEX];
  const middleMcp = landmarks[MIDDLE_MCP_INDEX];
  return {
    x: (wrist.x + middleMcp.x) * 0.5,
    y: (wrist.y + middleMcp.y) * 0.5,
  };
}

function deriveModeLabel(disperse: number, isPinching: boolean): UniverseGestureLabel {
  if (isPinching) return '捏住作品';
  if (disperse < 0.14) return '聚成星系';
  if (disperse > 0.72) return '散成星河';
  return '聚散过渡';
}

export class UniverseGestureController {
  private disperse = 0;
  private targetDisperse = 0;
  private rotX = 0;
  private rotY = 0;
  private isPinching = false;
  private cursorX = 0.5;
  private cursorY = 0.5;
  private hasHand = false;
  private modeLabel: UniverseGestureLabel = '待机';

  updateFromLandmarks(landmarks: Landmark3D[] | null, dt: number): UniverseGestureState {
    const safeDt = sanitizeDt(dt);

    if (hasValidHandLandmarks(landmarks)) {
      this.hasHand = true;
      const center = computeHandCenter(landmarks);
      this.cursorX = clamp(1 - center.x, 0, 1);
      this.cursorY = clamp(center.y, 0, 1);

      const pinchRatio = computePinchRatio(landmarks);
      if (this.isPinching) {
        if (pinchRatio > PINCH_RELEASE_THRESHOLD) {
          this.isPinching = false;
        }
      } else if (this.disperse >= PINCH_MIN_DISPERSE && pinchRatio < PINCH_ENGAGE_THRESHOLD) {
        this.isPinching = true;
      }

      if (this.isPinching) {
        // Freeze disperse so bringing thumb and index together never collapses the starfield
        this.targetDisperse = this.disperse;
      } else {
        this.targetDisperse = computeHandOpenness(landmarks);
        this.stepDisperse(safeDt);
      }

      const targetRotY = clamp((0.5 - center.x) * ROT_Y_GAIN, -MAX_ROT_Y, MAX_ROT_Y);
      const targetRotX = clamp((center.y - 0.5) * ROT_X_GAIN, -MAX_ROT_X, MAX_ROT_X);
      const rotAlpha = expAlpha(ROTATION_SPEED, safeDt);
      this.rotY += (targetRotY - this.rotY) * rotAlpha;
      this.rotX += (targetRotX - this.rotX) * rotAlpha;

      this.modeLabel = deriveModeLabel(this.disperse, this.isPinching);
    } else {
      if (this.hasHand) {
        this.targetDisperse = this.disperse;
      }
      this.hasHand = false;
      this.isPinching = false;

      const relaxAlpha = expAlpha(ROTATION_RELAX_SPEED, safeDt);
      this.rotY += (0 - this.rotY) * relaxAlpha;
      this.rotX += (0 - this.rotX) * relaxAlpha;

      this.stepDisperse(safeDt);
      this.modeLabel = '待机';
    }

    return this.getState();
  }

  updateManual(manualTarget: number, dt: number): UniverseGestureState {
    const safeDt = sanitizeDt(dt);
    this.hasHand = false;
    this.isPinching = false;

    if (Number.isFinite(manualTarget)) {
      this.targetDisperse = clamp(manualTarget, 0, 1);
    }

    const relaxAlpha = expAlpha(ROTATION_RELAX_SPEED, safeDt);
    this.rotY += (0 - this.rotY) * relaxAlpha;
    this.rotX += (0 - this.rotX) * relaxAlpha;

    this.stepDisperse(safeDt);
    this.modeLabel = deriveModeLabel(this.disperse, false);
    return this.getState();
  }

  getState(): UniverseGestureState {
    return {
      disperse: this.disperse,
      targetDisperse: this.targetDisperse,
      rotX: this.rotX,
      rotY: this.rotY,
      isPinching: this.isPinching,
      cursorX: this.cursorX,
      cursorY: this.cursorY,
      hasHand: this.hasHand,
      modeLabel: this.modeLabel,
    };
  }

  private stepDisperse(safeDt: number): void {
    const speed =
      this.targetDisperse < this.disperse ? DISPERSE_CLOSE_SPEED : DISPERSE_OPEN_SPEED;
    const alpha = expAlpha(speed, safeDt);
    this.disperse = clamp(this.disperse + (this.targetDisperse - this.disperse) * alpha, 0, 1);
  }
}

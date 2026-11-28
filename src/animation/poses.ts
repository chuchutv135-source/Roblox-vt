export type PoseName =
  | 'idle'
  | 'walk'
  | 'run'
  | 'talk'
  | 'wave'
  | 'shocked'
  | 'point'
  | 'sit';

export type Vec3Tuple = [number, number, number];

export interface RigPoseState {
  torsoPosOffset: Vec3Tuple;
  torsoRot: Vec3Tuple;
  neckRot: Vec3Tuple;
  leftShoulderRot: Vec3Tuple;
  rightShoulderRot: Vec3Tuple;
  leftHipRot: Vec3Tuple;
  rightHipRot: Vec3Tuple;
}

export function blendPoses(a: RigPoseState, b: RigPoseState, alpha: number): RigPoseState {
  const c = Math.max(0, Math.min(1, alpha));
  const v = (x: Vec3Tuple, y: Vec3Tuple): Vec3Tuple => [
    x[0] + (y[0] - x[0]) * c,
    x[1] + (y[1] - x[1]) * c,
    x[2] + (y[2] - x[2]) * c,
  ];
  return {
    torsoPosOffset: v(a.torsoPosOffset, b.torsoPosOffset),
    torsoRot: v(a.torsoRot, b.torsoRot),
    neckRot: v(a.neckRot, b.neckRot),
    leftShoulderRot: v(a.leftShoulderRot, b.leftShoulderRot),
    rightShoulderRot: v(a.rightShoulderRot, b.rightShoulderRot),
    leftHipRot: v(a.leftHipRot, b.leftHipRot),
    rightHipRot: v(a.rightHipRot, b.rightHipRot),
  };
}

export function evaluatePose(
  pose: PoseName,
  frame: number,
  fps: number,
  phaseOffset = 0,
): RigPoseState {
  const t = frame / fps + phaseOffset;

  switch (pose) {
    case 'walk': {
      const w = t * 7.5;
      const swing = Math.sin(w);
      const bounce = Math.abs(Math.cos(w)) * 0.18;
      return {
        torsoPosOffset: [0, bounce, 0],
        torsoRot: [0.08, swing * 0.12, swing * 0.05],
        neckRot: [-0.06, -swing * 0.1, 0],
        leftShoulderRot: [-swing * 0.95, 0, 0.08],
        rightShoulderRot: [swing * 0.95, 0, -0.08],
        leftHipRot: [swing * 0.95, 0, 0],
        rightHipRot: [-swing * 0.95, 0, 0],
      };
    }

    case 'run': {
      const w = t * 13.0;
      const swing = Math.sin(w);
      const bounce = Math.abs(Math.cos(w)) * 0.32;
      return {
        torsoPosOffset: [0, bounce, 0],
        torsoRot: [0.28, swing * 0.18, swing * 0.06],
        neckRot: [-0.22, -swing * 0.12, 0],
        leftShoulderRot: [-swing * 1.45 - 0.18, 0, 0.12],
        rightShoulderRot: [swing * 1.45 - 0.18, 0, -0.12],
        leftHipRot: [swing * 1.35, 0, 0],
        rightHipRot: [-swing * 1.35, 0, 0],
      };
    }

    case 'talk': {
      const g1 = Math.sin(t * 5.5);
      const g2 = Math.cos(t * 4.2);
      const nod = Math.sin(t * 8.5) * 0.14;
      return {
        torsoPosOffset: [0, Math.sin(t * 2.8) * 0.06, 0],
        torsoRot: [0, Math.sin(t * 1.8) * 0.1, 0],
        neckRot: [nod, Math.sin(t * 2.4) * 0.22, Math.sin(t * 1.9) * 0.08],
        leftShoulderRot: [-0.5 + g1 * 0.58, 0, 0.24 + Math.abs(g1) * 0.16],
        rightShoulderRot: [-0.6 + g2 * 0.62, 0, -0.24 - Math.abs(g2) * 0.16],
        leftHipRot: [0, 0, 0],
        rightHipRot: [0, 0, 0],
      };
    }

    case 'wave': {
      const wave = Math.sin(t * 12.0);
      return {
        torsoPosOffset: [0, Math.sin(t * 2.8) * 0.05, 0],
        torsoRot: [0, 0.1, -0.05],
        neckRot: [0, -0.1, 0.1 + wave * 0.04],
        leftShoulderRot: [0.08, 0, 0.1],
        rightShoulderRot: [-2.3, 0, -0.4 + wave * 0.42],
        leftHipRot: [0, 0, 0],
        rightHipRot: [0, 0, 0],
      };
    }

    case 'shocked': {
      const shake = Math.sin(t * 28.0) * 0.055;
      return {
        torsoPosOffset: [shake, 0.1 + Math.abs(Math.sin(t * 10.0)) * 0.06, 0],
        torsoRot: [-0.18, 0, shake * 0.6],
        neckRot: [-0.16, shake * 2.0, 0],
        leftShoulderRot: [-2.5, 0, 0.44 + shake],
        rightShoulderRot: [-2.5, 0, -0.44 - shake],
        leftHipRot: [-0.12, 0, 0.08],
        rightHipRot: [-0.12, 0, -0.08],
      };
    }

    case 'point': {
      const pulse = Math.sin(t * 5.0) * 0.09;
      return {
        torsoPosOffset: [0, Math.sin(t * 2.5) * 0.04, 0],
        torsoRot: [0.08, -0.22, 0],
        neckRot: [-0.05, 0.2, 0],
        leftShoulderRot: [0.18, 0, 0.14],
        rightShoulderRot: [-1.6 + pulse, 0.18, -0.1],
        leftHipRot: [-0.1, 0, 0],
        rightHipRot: [0.12, 0, 0],
      };
    }

    case 'sit': {
      return {
        torsoPosOffset: [0, -1.25, 0],
        torsoRot: [0.05, 0, 0],
        neckRot: [0, Math.sin(t * 1.6) * 0.18, 0],
        leftShoulderRot: [-0.4, 0, 0.12],
        rightShoulderRot: [-0.4, 0, -0.12],
        leftHipRot: [-1.45, 0, 0.08],
        rightHipRot: [-1.45, 0, -0.08],
      };
    }

    case 'idle':
    default: {
      // FIX: 2.5x bigger amplitudes — previously 0.03/0.04/0.12 were invisible at video size
      const breath = Math.sin(t * 2.4);
      return {
        torsoPosOffset: [0, breath * 0.08, 0],
        torsoRot: [0, Math.sin(t * 1.0) * 0.08, 0],
        neckRot: [
          breath * 0.06,
          Math.sin(t * 1.3) * 0.25,
          Math.sin(t * 0.8) * 0.06,
        ],
        leftShoulderRot: [Math.sin(t * 2.0) * 0.14, 0, 0.08 + breath * 0.04],
        rightShoulderRot: [-Math.sin(t * 2.0) * 0.14, 0, -0.08 - breath * 0.04],
        leftHipRot: [0, 0, 0],
        rightHipRot: [0, 0, 0],
      };
    }
  }
}

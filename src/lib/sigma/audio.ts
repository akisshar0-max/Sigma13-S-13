import { useSyncExternalStore } from "react";

export type ToneKind = "puro" | "drone";

export type NowPlaying = { hz: number; kind: ToneKind };

let ctx: AudioContext | null = null;
let nodes: AudioNode[] = [];
let playing: NowPlaying | null = null;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getPlaying(): NowPlaying | null {
  return playing;
}

export function usePlaying(): NowPlaying | null {
  return useSyncExternalStore(subscribe, getPlaying, () => null);
}

function ensureCtx(): AudioContext {
  if (!ctx || ctx.state === "closed") {
    ctx = new AudioContext();
  }
  return ctx;
}

export async function playTone(hz: number, kind: ToneKind, volume: number) {
  stopTone();
  const audio = ensureCtx();
  if (audio.state === "suspended") await audio.resume();

  const master = audio.createGain();
  const level = 0.02 + Math.min(1, Math.max(0, volume)) * 0.12;
  master.gain.setValueAtTime(0, audio.currentTime);
  master.gain.linearRampToValueAtTime(level, audio.currentTime + 0.04);
  master.connect(audio.destination);

  const fundamental = audio.createOscillator();
  fundamental.type = "sine";
  fundamental.frequency.value = hz;
  fundamental.connect(master);
  fundamental.start();
  nodes = [fundamental, master];

  if (kind === "drone") {
    const second = audio.createOscillator();
    second.type = "sine";
    second.frequency.value = hz;
    second.detune.value = 7;
    const side = audio.createGain();
    side.gain.value = 0.55;
    second.connect(side);
    side.connect(master);
    second.start();
    nodes.push(second, side);
  }

  playing = { hz, kind };
  emit();
}

export function stopTone() {
  if (ctx && nodes.length) {
    const now = ctx.currentTime;
    for (const node of nodes) {
      if (node instanceof GainNode && node.gain) {
        try {
          node.gain.cancelScheduledValues(now);
          node.gain.setValueAtTime(node.gain.value, now);
          node.gain.linearRampToValueAtTime(0, now + 0.03);
        } catch {
          /* already stopped */
        }
      }
    }
    const snapshot = nodes;
    const audio = ctx;
    window.setTimeout(() => {
      for (const node of snapshot) {
        if (node instanceof OscillatorNode) {
          try {
            node.stop();
          } catch {
            /* already stopped */
          }
        }
        try {
          node.disconnect();
        } catch {
          /* already disconnected */
        }
      }
      void audio;
    }, 40);
  }
  nodes = [];
  if (playing) {
    playing = null;
    emit();
  }
}

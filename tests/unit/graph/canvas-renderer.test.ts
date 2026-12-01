import { describe, it, expect } from 'vitest';
import { zoomIdentity } from 'd3-zoom';
import { paintFrame } from '../../../components/graph/canvas-renderer';
import type { SimulationEdge, SimulationNode } from '../../../components/graph/simulation-types';

const node = (id: string, x: number): SimulationNode => ({
  kind: 'person', id, label: id, groups: [], colors: [], isCenter: false, x, y: 0,
});

const edge = (source: SimulationNode, target: SimulationNode, color: string): SimulationEdge => ({
  source, target, type: color, color, lineType: 'DASHED',
});

// Fake canvas context that records the strokeStyle of every edge line stroked.
function recordingCtx(): { ctx: CanvasRenderingContext2D; strokes: string[] } {
  const strokes: string[] = [];
  const state: Record<string, unknown> = {};
  const ctx = new Proxy(state, {
    get: (target, prop: string) => {
      if (prop in target) return target[prop];
      if (prop === 'stroke') return () => strokes.push(String(target.strokeStyle));
      if (prop === 'measureText') return () => ({ width: 0 });
      return () => {};
    },
    set: (target, prop: string, value: unknown) => {
      target[prop] = value;
      return true;
    },
  }) as unknown as CanvasRenderingContext2D;
  return { ctx, strokes };
}

function paint(edges: SimulationEdge[], hoveredNodeId: string | null): string[] {
  const { ctx, strokes } = recordingCtx();
  paintFrame(
    {
      ctx, transform: zoomIdentity, width: 100, height: 100, lod: 'dots',
      isDark: false, isMobile: false, hoveredNodeId, getPhoto: () => undefined,
    },
    [],
    edges,
  );
  return strokes;
}

describe('paintFrame edge deduplication', () => {
  const a = node('a', 0);
  const b = node('b', 50);
  const pair = [edge(a, b, 'a-to-b'), edge(b, a, 'b-to-a')];

  it('draws a bidirectional pair once, using the lower-id source', () => {
    expect(paint(pair, null)).toEqual(['a-to-b']);
  });

  it('draws only the edge leaving the hovered node', () => {
    expect(paint(pair, 'b')).toEqual(['b-to-a']);
    expect(paint(pair, 'a')).toEqual(['a-to-b']);
  });

  it('still draws one-directional edges', () => {
    expect(paint([edge(b, a, 'only')], null)).toEqual(['only']);
  });
});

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

describe('paintFrame edge highlighting', () => {
  const a = node('a', 0);
  const b = node('b', 50);
  const c = node('c', 100);
  const edges = [edge(a, b, 'a-b'), edge(c, b, 'c-b')];

  it('draws each edge once', () => {
    expect(paint(edges, null)).toEqual(['a-b', 'c-b']);
  });

  it('highlights edges touching the hovered node from either end, drawn last', () => {
    expect(paint(edges, 'a')).toEqual(['c-b', 'a-b']);
    expect(paint(edges, 'b')).toEqual(['a-b', 'c-b']);
  });
});

describe('paintFrame line types', () => {
  it('maps each lineType to its dash pattern', () => {
    const a = node('a', 0);
    const b = node('b', 50);
    const dashes: number[][] = [];
    const { ctx } = recordingCtx();
    const withDash = new Proxy(ctx, {
      get: (target, prop: string) =>
        prop === 'setLineDash' ? (d: number[]) => dashes.push(d) : Reflect.get(target, prop),
      set: (target, prop: string, value: unknown) => Reflect.set(target, prop, value),
    });
    paintFrame(
      {
        ctx: withDash, transform: zoomIdentity, width: 100, height: 100, lod: 'dots',
        isDark: false, isMobile: false, hoveredNodeId: null, getPhoto: () => undefined,
      },
      [],
      (['SOLID', 'DASHED', 'DOTTED'] as const).map((lineType) => ({ ...edge(a, b, lineType), lineType })),
    );
    expect(dashes).toEqual([[], [6, 4], [2, 2]]);
  });
});

import {
  forceSimulation, forceLink, forceManyBody, forceCenter,
  forceCollide, forceX, forceY,
  type ForceCenter, type ForceX, type ForceY, type Simulation,
} from 'd3-force';
import type { SimulationEdge, SimulationNode } from './simulation-types';

export interface GraphSimulationOptions {
  width: number;
  height: number;
  isMobile: boolean;
  linkDistance: number;
  chargeStrength: number;
}

const endpointId = (v: string | SimulationNode): string => (typeof v === 'string' ? v : v.id);

/**
 * Link strength per edge. Forces from all of a node's links add up, so a fixed
 * strength makes well-connected people overshoot and shake. Dividing by the
 * number of links (d3's own default) keeps the total bounded.
 *
 * Links to the center are nearly slack: only a handful of nodes fit at link
 * distance from it, so firm links would fight the collision force forever.
 */
function createLinkStrength(nodes: SimulationNode[], edges: SimulationEdge[]) {
  const centerIds = new Set(nodes.filter((n) => n.kind === 'person' && n.isCenter).map((n) => n.id));
  const linkCount = new Map<string, number>();
  for (const e of edges) {
    for (const id of [endpointId(e.source), endpointId(e.target)]) {
      linkCount.set(id, (linkCount.get(id) ?? 0) + 1);
    }
  }
  return (e: SimulationEdge): number => {
    if (e.type === 'membership') return 0.4;
    if (e.type === 'aggregated') return 1;
    const source = endpointId(e.source);
    const target = endpointId(e.target);
    if (centerIds.has(source) || centerIds.has(target)) return 0.02;
    return 1 / Math.min(linkCount.get(source) ?? 1, linkCount.get(target) ?? 1);
  };
}

/** Points the X/Y pull at the canvas center, or at each person's group area. */
export function setSimulationCenter(
  sim: Simulation<SimulationNode, SimulationEdge>,
  width: number,
  height: number,
): void {
  const anchorOf = (d: SimulationNode) => (d.kind === 'person' ? d.anchor : undefined);
  sim.force<ForceCenter<SimulationNode>>('center')?.x(width / 2).y(height / 2);
  sim.force<ForceX<SimulationNode>>('centerX')?.x((d) => width / 2 + (anchorOf(d)?.x ?? 0));
  sim.force<ForceY<SimulationNode>>('centerY')?.y((d) => height / 2 + (anchorOf(d)?.y ?? 0));
}

export function createGraphSimulation(
  nodes: SimulationNode[],
  edges: SimulationEdge[],
  { width, height, isMobile, linkDistance, chargeStrength }: GraphSimulationOptions,
): Simulation<SimulationNode, SimulationEdge> {
  const personLinkDistance = isMobile ? 110 : linkDistance;
  const membershipLinkDistance = isMobile ? 22 : 32;
  const aggregatedLinkDistance = isMobile ? 150 : 220;
  const personCollisionR = isMobile ? 38 : 52;

  // Visible-radius-aware collision so bubbles don't overlap "you" or each other.
  const collisionForNode = (d: SimulationNode): number => {
    if (d.kind === 'bubble') return (isMobile ? 12 : 14) + (isMobile ? 18 : 28);
    return personCollisionR;
  };

  // Stronger pull for "you" anchors it at canvas-center under normal forces,
  // while still letting the user drag it around for fun.
  const pullStrength = (d: SimulationNode): number => {
    if (d.kind === 'person' && d.isCenter) return 0.5;
    if (d.kind === 'bubble' && d.isExpanded) return 0;
    if (d.kind === 'person' && d.anchor) return d.anchor.strength;
    return 0.15;
  };

  // With group areas, long-range repulsion only pushes the areas further apart.
  const hasGroupLayout = nodes.some((n) => n.kind === 'person' && n.anchor);

  const sim = forceSimulation<SimulationNode, SimulationEdge>(nodes)
    .velocityDecay(0.6)
    .force('link', forceLink<SimulationNode, SimulationEdge>(edges)
      .id((d) => d.id)
      .distance((e) => {
        if (e.type === 'membership') return membershipLinkDistance;
        if (e.type === 'aggregated') return aggregatedLinkDistance;
        return personLinkDistance;
      })
      .strength(createLinkStrength(nodes, edges)))
    .force('charge', forceManyBody<SimulationNode>()
      .strength(isMobile ? -250 : chargeStrength)
      .distanceMax(hasGroupLayout ? 300 : Infinity))
    .force('center', forceCenter<SimulationNode>())
    .force('centerX', forceX<SimulationNode>().strength(pullStrength))
    .force('centerY', forceY<SimulationNode>().strength(pullStrength))
    .force('collision', forceCollide<SimulationNode>().radius(collisionForNode));

  setSimulationCenter(sim, width, height);
  return sim;
}

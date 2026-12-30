import { describe, it, expect } from 'vitest';
import { createGraphSimulation, setSimulationCenter } from '../../../components/graph/create-simulation';
import { assignGroupLayout } from '../../../components/graph/group-layout';
import { diffSimulationData } from '../../../components/graph/diff-simulation';
import type { PersonSimNode, SimulationEdge, SimulationNode } from '../../../components/graph/simulation-types';

const VIEW = { width: 1100, height: 650, isMobile: false };

function person(id: string, groups: string[], isCenter = false): PersonSimNode {
  return { kind: 'person', id, label: id, groups, colors: [], isCenter };
}

/** Both directions of each pair, the way the graph API emits them. */
function pair(a: string, b: string): SimulationEdge[] {
  return [
    { source: a, target: b, type: 'friend', color: '#fff' },
    { source: b, target: a, type: 'friend', color: '#fff' },
  ];
}

function network(peopleCount: number, groupCount: number, linkGroupMembers: boolean) {
  const nodes: SimulationNode[] = [person('user-1', [], true)];
  const edges: SimulationEdge[] = [];
  for (let i = 0; i < peopleCount; i++) {
    nodes.push(person(`p${i}`, groupCount > 0 ? [`g${i % groupCount}`] : []));
    edges.push(...pair(`p${i}`, 'user-1'));
    if (!linkGroupMembers) continue;
    for (let j = i % groupCount; j < i; j += groupCount) edges.push(...pair(`p${i}`, `p${j}`));
  }
  return { nodes, edges };
}

/** Lays out a network like the component does on first load, then runs it. */
function simulate(input: { nodes: SimulationNode[]; edges: SimulationEdge[] }, ticks: number) {
  assignGroupLayout(input.nodes, VIEW);
  const { nodes, edges } = diffSimulationData([], input.nodes, [], input.edges);
  const sim = createGraphSimulation(nodes, edges, { ...VIEW, linkDistance: 160, chargeStrength: -400 }).stop();
  sim.alpha(0.3);
  let movement = 0;
  let samples = 0;
  for (let t = 0; t < ticks; t++) {
    const before = nodes.map((n) => [n.x ?? 0, n.y ?? 0]);
    sim.tick();
    if (t < 30) continue;
    nodes.forEach((n, i) => {
      movement += Math.hypot((n.x ?? 0) - before[i][0], (n.y ?? 0) - before[i][1]);
      samples++;
    });
  }
  return { nodes, meanMovement: movement / samples };
}

function distance(a: SimulationNode, b: SimulationNode): number {
  return Math.hypot((a.x ?? 0) - (b.x ?? 0), (a.y ?? 0) - (b.y ?? 0));
}

/** Mean distance between group mates divided by mean distance between strangers. */
function groupSpread(nodes: SimulationNode[]): number {
  const people = nodes.filter((n): n is PersonSimNode => n.kind === 'person' && !n.isCenter);
  let within = 0, withinCount = 0, between = 0, betweenCount = 0;
  people.forEach((a, i) => people.slice(i + 1).forEach((b) => {
    if (a.groups[0] === b.groups[0]) { within += distance(a, b); withinCount++; }
    else { between += distance(a, b); betweenCount++; }
  }));
  return (within / withinCount) / (between / betweenCount);
}

describe('graph stability (#465)', () => {
  it.each([
    ['people only linked to the user', 20, false],
    ['densely linked groups', 10, true],
    ['two very large groups', 2, false],
    ['no groups at all', 0, false],
  ])('settles with 400 nodes: %s', (_name, groupCount, linked) => {
    const { meanMovement } = simulate(network(400, groupCount, linked), 90);
    expect(meanMovement).toBeLessThan(3);
  });
});

describe('group clustering (#261)', () => {
  it('keeps group mates together even when they have no links to each other', () => {
    const { nodes } = simulate(network(100, 5, false), 150);
    expect(groupSpread(nodes)).toBeLessThan(0.5);
  });

  it('keeps the group areas when the canvas is resized', () => {
    const { nodes, edges } = network(100, 5, false);
    assignGroupLayout(nodes, VIEW);
    const sim = createGraphSimulation(nodes, edges, { ...VIEW, linkDistance: 160, chargeStrength: -400 }).stop();
    sim.alpha(0.3).tick(100);
    setSimulationCenter(sim, 600, 400);
    sim.alpha(0.3).tick(150);
    expect(groupSpread(nodes)).toBeLessThan(0.5);
    expect(Math.abs((nodes[0].x ?? 0) - 300)).toBeLessThan(60);
  });

  it('separates groups again when coming back from bubbles', () => {
    const { nodes: incoming, edges } = network(100, 5, false);
    assignGroupLayout(incoming, VIEW);
    // Only the user was on screen as a person; everyone else was inside a bubble.
    const { nodes } = diffSimulationData([{ ...incoming[0], x: 500, y: 300 }], incoming, [], edges);
    expect(groupSpread(nodes)).toBeLessThan(0.5);
  });

  it.each([['one group', 1], ['no groups', 0]])('keeps the user in the middle with %s', (_name, groupCount) => {
    const { nodes } = simulate(network(12, groupCount, false), 150);
    const [user, ...people] = nodes;
    const meanX = people.reduce((s, n) => s + (n.x ?? 0), 0) / people.length;
    const meanY = people.reduce((s, n) => s + (n.y ?? 0), 0) / people.length;
    expect(Math.hypot(meanX - (user.x ?? 0), meanY - (user.y ?? 0))).toBeLessThan(40);
  });
});

import type { PersonSimNode, SimulationNode } from './simulation-types';

const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));
const ANGLE_STEPS = 48;
const UNGROUPED = '';

interface Circle { x: number; y: number; r: number }

/** Nearest free spot to the center, searching outwards ring by ring. */
function findFreeSpot(r: number, placed: Circle[], step: number): Circle {
  for (let radius = 0; ; radius += step) {
    for (let i = 0; i < ANGLE_STEPS; i++) {
      const angle = (2 * Math.PI * i) / ANGLE_STEPS;
      const x = radius * Math.cos(angle);
      const y = radius * Math.sin(angle);
      if (placed.every((p) => Math.hypot(p.x - x, p.y - y) >= p.r + r)) return { x, y, r };
    }
  }
}

/**
 * Gives every person an area to live in, one per primary group, sized to fit
 * its members, and starts them inside it. Starting everyone on the same point
 * makes the layout burst outwards and leaves the groups mixed.
 *
 * The center node sits in the middle. People without a group surround it, and
 * so does a group that is the only one. Positions of nodes already on screen
 * are restored later by diffSimulationData.
 */
export function assignGroupLayout(
  nodes: SimulationNode[],
  { width, height, isMobile }: { width: number; height: number; isMobile: boolean },
): void {
  const spacing = isMobile ? 38 : 52;
  const membersByGroup = new Map<string, PersonSimNode[]>();
  for (const node of nodes) {
    if (node.kind !== 'person') continue;
    if (node.isCenter) {
      node.x = width / 2;
      node.y = height / 2;
      continue;
    }
    const group = node.groups[0] ?? UNGROUPED;
    const members = membersByGroup.get(group);
    if (members) members.push(node);
    else membersByGroup.set(group, [node]);
  }

  const areaRadius = (count: number) => spacing * Math.sqrt(count) * 1.1 + spacing / 2;
  const coreGroup = membersByGroup.size === 1 ? [...membersByGroup.keys()][0] : UNGROUPED;
  const core = membersByGroup.get(coreGroup) ?? [];
  const placed: Circle[] = [{ x: 0, y: 0, r: areaRadius(core.length + 1) }];

  const place = (members: PersonSimNode[], area: Circle, firstSlot: number) => {
    // The pull grows with distance, so a big area needs a softer one: otherwise
    // it squeezes its members together and collision keeps pushing them back.
    const strength = Math.min(0.3, 0.7 / Math.sqrt(members.length));
    members.forEach((node, i) => {
      const slot = i + firstSlot;
      const radius = spacing * Math.sqrt(slot);
      node.anchor = { x: area.x, y: area.y, strength };
      node.x = width / 2 + area.x + radius * Math.cos(slot * GOLDEN_ANGLE);
      node.y = height / 2 + area.y + radius * Math.sin(slot * GOLDEN_ANGLE);
    });
  };

  // Slot 0 of the core belongs to the center node.
  place(core, placed[0], 1);

  // Largest first packs tighter; the id tie-break keeps the layout repeatable.
  const outer = [...membersByGroup]
    .filter(([group]) => group !== coreGroup)
    .sort(([a, x], [b, y]) => y.length - x.length || a.localeCompare(b));
  for (const [, members] of outer) {
    const area = findFreeSpot(areaRadius(members.length), placed, spacing / 2);
    placed.push(area);
    place(members, area, 0.5);
  }
}

export type SpaceTypeId =
  | 'campus'
  | 'library'
  | 'cafe'
  | 'gym'
  | 'housing'
  | 'office'
  | 'community';

export interface SpaceType {
  id: SpaceTypeId;
  label: string;
  shortLabel: string;
  description: string;
  /** Accent for chips and highlights (hex) */
  accent: string;
}

export const SPACE_TYPES: SpaceType[] = [
  {
    id: 'campus',
    label: 'College or university campus',
    shortLabel: 'Campus',
    description: 'Dorms, lecture halls, transit—built for student life.',
    accent: '#5eead4',
  },
  {
    id: 'library',
    label: 'Library or study center',
    shortLabel: 'Library',
    description: 'Reading rooms, stacks, and quiet zones.',
    accent: '#a78bfa',
  },
  {
    id: 'cafe',
    label: 'Café or restaurant',
    shortLabel: 'Café',
    description: 'Tables, patios, and counter pickup.',
    accent: '#fbbf24',
  },
  {
    id: 'gym',
    label: 'Gym or recreation center',
    shortLabel: 'Gym',
    description: 'Lockers, courts, and front desk holds.',
    accent: '#fb7185',
  },
  {
    id: 'housing',
    label: 'Housing or residence',
    shortLabel: 'Housing',
    description: 'Buildings, courtyards, and mailrooms.',
    accent: '#38bdf8',
  },
  {
    id: 'office',
    label: 'Office or coworking',
    shortLabel: 'Office',
    description: 'Floors, hot desks, and meeting rooms.',
    accent: '#94a3b8',
  },
  {
    id: 'community',
    label: 'Neighborhood or town',
    shortLabel: 'Community',
    description: 'Blocks, parks, and local hubs.',
    accent: '#4ade80',
  },
];

const byId = Object.fromEntries(SPACE_TYPES.map((s) => [s.id, s])) as Record<
  SpaceTypeId,
  SpaceType
>;

export function getSpaceType(id: string): SpaceType | undefined {
  return byId[id as SpaceTypeId];
}

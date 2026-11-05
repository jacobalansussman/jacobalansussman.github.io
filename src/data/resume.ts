/**
 * All résumé content lives in this file. The /resume page, the home page and
 * the skill filter all read from here.
 *
 * Tags connect items to the filter chips on /resume. A tag must be one of the
 * keys in SKILL_TAGS. An item with no tags is still shown; it simply never
 * matches a filter.
 */

export const SKILL_TAGS = {
  pcb: 'PCB design',
  test: 'Test systems',
  software: 'Software',
  avionics: 'Avionics',
  lean: 'Formal math',
} as const;

export type SkillTag = keyof typeof SKILL_TAGS;

/** Order of the filter chips on /resume (after "All"). */
export const FILTER_ORDER: SkillTag[] = ['pcb', 'test', 'software', 'avionics', 'lean'];

export interface Bullet {
  text: string;
  tags: SkillTag[];
}

export interface Role {
  title: string;
  company: string;
  location: string;
  /** Start and end as shown, e.g. 'September 2024' and 'Present'. */
  from: string;
  to: string;
  /** Machine-readable start (YYYY-MM) for the <time> element. */
  start: string;
  /** Machine-readable end (YYYY-MM), or undefined for a current role. */
  end?: string;
  bullets: Bullet[];
}

export interface SkillGroup {
  group: string;
  tag: SkillTag;
  items: string[];
}

export interface Certification {
  name: string;
  date: string;
  tags: SkillTag[];
}

export interface Education {
  school: string;
  location: string;
  degree: string;
}

/** Newest first. The first role is open by default on /resume. */
export const experience: Role[] = [
  {
    title: 'Avionics Test Systems Engineer',
    company: 'Delta TechOps',
    location: 'Atlanta, GA',
    from: 'September 2024',
    to: 'Present',
    start: '2024-09',
    bullets: [
      {
        text: 'Design and build automated test systems for aircraft avionics components, handling everything from schematics and software to assembly and validation.',
        tags: ['test', 'pcb', 'software', 'avionics'],
      },
      {
        text: 'Design custom circuit boards in Altium Designer: schematic capture, layout, component selection, fabrication files, supplier coordination and board bring-up.',
        tags: ['pcb'],
      },
      {
        text: 'Write test software and integrate custom electronics with lab instruments.',
        tags: ['software', 'test'],
      },
    ],
  },
  {
    title: 'Senior Avionics Component Engineer',
    company: 'Delta TechOps',
    location: 'Atlanta, GA',
    from: 'August 2022',
    to: 'September 2024',
    start: '2022-08',
    end: '2024-09',
    bullets: [
      {
        text: 'Provided engineering support to avionics component repair shops and outside vendors on jobs for Delta and third-party maintenance (MRO) customers.',
        tags: ['avionics'],
      },
      {
        text: 'Developed repairs and alternate test and tooling methods, and resolved engineering questions that held up work in the shop.',
        tags: ['avionics', 'test'],
      },
      {
        text: 'Contributed to cost-reduction efforts in component repair.',
        tags: ['avionics'],
      },
      {
        text: 'Worked with equipment manufacturers (OEMs) and partner repair stations, and served as a component expert for engineering, supply chain and planning teams.',
        tags: ['avionics'],
      },
    ],
  },
];

export const skills: SkillGroup[] = [
  {
    group: 'PCB design',
    tag: 'pcb',
    items: [
      'Altium Designer',
      'KiCad',
      'Schematic capture',
      'PCB layout',
      'Component selection',
      'Gerbers and BOMs',
      'Board bring-up',
      'IPC-7711/7721 rework and repair',
    ],
  },
  {
    group: 'Test systems',
    tag: 'test',
    items: [
      'Automated test systems',
      'Data acquisition',
      'Serial and GPIB instrument control',
      'Oscilloscopes',
      'Function generators',
      'Logic analyzers',
    ],
  },
  {
    group: 'Software',
    tag: 'software',
    items: ['Python', 'C', 'C++', 'MATLAB/Simulink', 'VHDL', 'MicroPython'],
  },
  {
    group: 'Avionics',
    tag: 'avionics',
    items: [
      'Aircraft component repair engineering',
      'Component Maintenance Manuals (CMMs)',
      'OEM and repair-station coordination',
    ],
  },
  {
    group: 'Formal math',
    tag: 'lean',
    items: ['Lean 4'],
  },
];

export const certifications: Certification[] = [
  {
    name: 'Certified IPC Specialist, IPC-7711/7721 (rework, modification and repair of electronic assemblies)',
    date: 'February 2022',
    tags: ['pcb'],
  },
  {
    name: 'Quantum Detectors and Sensors Certificate, PurdueX (part of the Quantum Technology: Detectors and Networking MicroMasters program)',
    date: 'December 2023',
    tags: [],
  },
];

export const education: Education[] = [
  {
    school: 'Georgia Institute of Technology',
    location: 'Atlanta, GA',
    degree: 'B.S. Electrical Engineering',
  },
];

export const funFact =
  'I was an extra on Season 8 of The Walking Dead, playing a soldier across three episodes. Depending on the scene, I was alive, dead or undead.';

/** Union of the tags used by a role's bullets, in filter order. */
export function roleTags(role: Role): SkillTag[] {
  const used = new Set(role.bullets.flatMap((b) => b.tags));
  return FILTER_ORDER.filter((t) => used.has(t));
}

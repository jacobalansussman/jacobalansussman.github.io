import type { SkillTag } from './resume';

/**
 * Public GitHub repositories shown on /projects, on the home page (featured)
 * and on /resume. Summaries are written from each repository's README.
 */
export interface Project {
  name: string;
  url: string;
  /** Primary language as GitHub reports it. */
  language: string;
  /**
   * The Claude model the AI agents ran on. Record it for every project (and
   * name it in the summary), since the models change over time.
   */
  model: string;
  /** Plain-language summary, one or two sentences. */
  summary: string;
  /** The repository's own description, verbatim. */
  technical: string;
  /** Shown on /resume in place of `technical`, when the résumé needs more than the repository description. */
  resume?: string;
  /** Résumé filter tags. */
  tags: SkillTag[];
  /** Shown on the home page. */
  featured?: boolean;
  /** Shown first among the home page's projects. */
  pinned?: boolean;
}

const gh = (repo: string) => `https://github.com/jacobalansussman/${repo}`;

export const projects: Project[] = [
  {
    name: 'wht-power-saving-lean',
    url: gh('wht-power-saving-lean'),
    language: 'Lean',
    model: 'Claude Opus 5.5',
    summary:
      'A Lean 4 proof that one fixed program computes the discrete Fourier transform of every length with an operation count that grows slightly more slowly than n log n. The proof uses OpenAI’s own problem statement and cost model and builds on a circuit by Marius-Paul Dumitrean from a community repository. I set the goals and directed a team of AI agents (Claude Opus 5.5), which wrote the Lean proofs and ran the searches.',
    technical:
      "Lean 4 proof: discrete Fourier transform of every length in O(n (log n)^z), z = 1 - 1.7887045e-3, in the RAM model of OpenAI's family 130; and the search for larger savings",
    tags: ['lean'],
  },
  {
    name: 'wht-fewer-operations',
    url: gh('wht-fewer-operations'),
    language: 'Python',
    model: 'Claude Opus 5.5',
    summary:
      'Circuits for the Walsh–Hadamard transform that use fewer operations than the textbook method, with Lean 4 proofs of the operation counts. On an FPGA they need fewer logic cells, but on a processor they save only a few percent of run time at best. I directed the work, and AI agents (Claude Opus 5.5) wrote the code and proofs and ran the searches.',
    technical:
      'Circuits for the exact Walsh-Hadamard transform with fewer operations: (5/6) N log2 N + N gates on 8^j points, and (3/4) N log2 N + N/4 multiply-adds on 2^k points, both proved in Lean 4. A better constant, not a better exponent.',
    tags: ['lean'],
    featured: true,
  },
  {
    name: 'sieve-ceilings',
    url: gh('sieve-ceilings'),
    language: 'TeX',
    model: 'Claude Opus 5.5',
    summary:
      'In 2021, Jori Merikoski proved that infinitely many primes have the form x² + (y² + 1)². His proof finds at least 60% of the expected number, counted with his weights. This paper shows that the same estimates give at least 96.36%, and that 96.36% is the most they can give in Ford and Maynard’s model. I did the work with AI agents (Claude Opus 5.5), and a separate agent checked each step by trying to break it.',
    technical:
      "Merikoski's estimates for primes x² + (y² + 1)² give at least 96.36% of the expected count, the most such estimates can give in Ford and Maynard's model: paper, Python checks, history",
    // No Lean proofs in this repository (its README says so), so it matches no résumé filter.
    tags: [],
    featured: true,
  },
  {
    name: 'qrh-zero-free-bounds',
    url: gh('qrh-zero-free-bounds'),
    language: 'Lean',
    model: 'Claude Opus 5.5',
    summary:
      'There were 1,072 hours and 18 minutes between OpenAI’s public Lean release of its quasi-Riemann hypothesis proof on 6 October 2026, which showed that no Dirichlet L-function has a zero with real part above 0.875, and Levent Alpöge’s public Lean release of his Generalized Riemann Hypothesis proof on 20 November 2026, which brought that down to 0.5. For 15 hours and 19 minutes on 28 October 2026, I held the world record for a published, formally verified bound between the two, with a Lean proof that none has a zero with real part above 0.8739558. The repository also maps 66 dead ends for anyone going after a bigger improvement. I did the work with the help of AI agents (Claude Opus 5.5).',
    technical:
      'My work on the Quasi-Riemann Tracker: a map of 66 dead ends below the record with its scripts, Lean proofs of θ = 0.8739558 (merged), 0.8739167 and 0.873903, a conditional θ = 0.8735111, the history, and replay tools',
    pinned: true,
    resume:
      'There were 1,072 hours and 18 minutes between OpenAI’s public Lean release of its quasi-Riemann hypothesis proof on 6 October 2026, which showed that no Dirichlet L-function has a zero with real part above 0.875, and Levent Alpöge’s public Lean release of his Generalized Riemann Hypothesis proof on 20 November 2026, which brought that down to 0.5. For 15 hours and 19 minutes on 28 October 2026, I held the world record for a published, formally verified bound between the two, with a Lean proof that none has a zero with real part above 0.8739558.',
    tags: ['lean'],
    featured: true,
  },
  {
    name: 'periodic-table-of-obstructions',
    url: gh('periodic-table-of-obstructions'),
    language: 'Python',
    model: 'Claude Opus 5.5',
    summary:
      'A way to size up a proof method before spending weeks on it. You list the clues the method can use and find the best “impostor” that matches every clue but isn’t the real thing. Then you work out how far a new clue would move the method’s limit. It includes four worked examples from analytic number theory and fast algorithms. I did the work with the help of AI agents (Claude Opus 5.5).',
    technical:
      'Barrier sheets: what a proof method can reach, the impostor that stops it, and what a new clue is worth; four worked examples',
    // Nothing here is formalized in Lean (its README says so), so it matches no résumé filter.
    tags: [],
  },
];

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));

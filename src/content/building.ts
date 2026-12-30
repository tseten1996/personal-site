// Only link destinations that visitors can open without an account.
type Tool = {
  name: string;
  href?: string;
  description: string;
};

export const tools: Tool[] = [
  {
    name: "Systems Lab",
    href: "https://systems-lab.systems-lab.workers.dev/",
    description: "A system design practice space for sketching architectures, drafting proposals and testing predictions in simulators. Progress stays on the device.",
  },
  {
    name: "Hidden Margin Studio",
    description: "A production tool for short videos about everyday costs. I can review a script, preview the illustrations and reuse unchanged narration when I edit the cut.",
  },
  {
    name: "DSA Interview Lab",
    description: "An 84-day sequence of data structures and algorithms lessons. The dashboard tracks completed exercises and syncs notes and progress across devices.",
  },
];

export const exploring = [
  "How can a reviewer tell when an automated test repair has weakened the original check?",
  "Which source records does a billing team need before it can approve a correction?",
  "How much of a page should stay visible when someone zooms in to check a single price?",
];

/**
 * Achievements and experience, newest first. Text in [square brackets] is a placeholder.
 * An empty list removes its section and its link in the header.
 */
interface Achievement {
  text: string;
  year: string;
}
interface Experience {
  position: string;
  text: string;
  time: string;
}

export const achievements: Achievement[] = [
  {
    text: "Dean's List, RWTH Aachen University, for the top 5 % of computer science students",
    year: 'Since 2024',
  },
  { text: 'German Mathematical Society (DMV) Award for Excellence in Mathematics', year: '2022' },
];

export const experience: Experience[] = [
  {
    position: 'Student research assistant, COMSYS, RWTH Aachen University',
    text: 'Designed and evaluated experiments on several industrial intrusion detection systems, with respect to the properties of their training data.',
    time: 'Nov 2025 to Feb 2026',
  },
  {
    position: 'B.Sc. in Computer Science with distinction, RWTH Aachen University',
    text: 'Overall grade 1.1 on the German scale, where 1.0 is the best. Thesis in network security, graded 1.0.',
    time: 'Oct 2022 to Sep 2025',
  },
  {
    position: 'Student intern, Forschungszentrum Jülich',
    text: 'Simulated Brownian motion in Jupyter notebooks with NumPy.',
    time: 'Jan to Feb 2020',
  },
];

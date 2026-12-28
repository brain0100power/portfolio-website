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
  { text: '[An award, publication, certificate or result you are proud of]', year: '[Year]' },
  { text: '[Another achievement, with one measurable detail]', year: '[Year]' },
  { text: '[Another achievement]', year: '[Year]' },
];

export const experience: Experience[] = [
  {
    position: '[Position], [Employer]',
    text: '[One or two sentences on responsibility and result.]',
    time: '[Start to end]',
  },
  { position: '[Position], [Employer]', text: '[One sentence.]', time: '[Start to end]' },
  { position: 'Diplom in computer science, [University]', text: '[Thesis topic or focus.]', time: '[Start to end]' },
];

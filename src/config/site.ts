/**
 * Everything about the owner that appears in more than one place.
 * Text in [square brackets] and links set to '#' are placeholders.
 * `npm run placeholders` lists what is still missing.
 */
export const site = {
  /** Address of the finished site. While it is example.com, search engines are asked to stay away. */
  url: 'https://example.com',

  name: 'Ediz Köller',
  degree: 'Diplom-Informatiker',
  /** Explains the degree to readers outside Germany */
  degreeNote: 'German degree in computer science',
  country: 'Germany',

  /** The most important text on the site */
  intro:
    '[Two sentences about what you do and what kind of work you are looking for. This is the most important text on the site, so it should be specific and sound like you.]',
  /** One sentence in the contact field */
  contact: '[One sentence inviting people to write, with what you are open to.]',

  email: 'ediz.koeller@rwth-aachen.de',
  github: 'https://github.com/brain0100power',
  linkedin: 'https://www.linkedin.com/in/ediz-k%C3%B6ller-66b5a3274/',
  /** Put the file into public/ and write its path here, for example '/cv.pdf' */
  cv: '#',

  /**
   * File name of a picture in src/assets/, for example 'photo.jpg' (4:5 fits best).
   * Empty: a placeholder stands in its place. false: no photo at all.
   */
  photo: '' as string | false,

  projectsPerPage: 4,
};

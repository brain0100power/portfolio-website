import { type CollectionEntry, getCollection } from 'astro:content';
import { site } from '../config/site.ts';

export type Project = CollectionEntry<'projects'>;

/** All projects in the order given by their `order` field. */
export async function getProjects(): Promise<Project[]> {
  const projects = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  projects.forEach((project, index) => {
    const before = projects[index - 1];
    if (before?.data.order === project.data.order) {
      throw new Error(`Projects '${before.id}' and '${project.id}' have the same order ${project.data.order}`);
    }
  });
  return projects;
}

export function paginate(projects: Project[]): Project[][] {
  const pages: Project[][] = [];
  for (let start = 0; start < projects.length; start += site.projectsPerPage) {
    pages.push(projects.slice(start, start + site.projectsPerPage));
  }
  return pages;
}

export const teamText = ({ data }: Project): string => (data.team === 'alone' ? 'Alone' : `In a group of ${data.team}`);

export const projectPath = (project: Project): string => `/projects/${project.id}/`;

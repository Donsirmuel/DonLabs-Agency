/**
 * Pure project slug helpers. Kept dependency-free so the prerender script and
 * tests can import them without loading React or browser APIs.
 */

export type ProjectLike = {
  title: string;
  slug?: string;
};

export const normalizeSlug = (value: string): string =>
  String(value || '')
    .toLowerCase()
    .trim()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const getProjectSlug = (project: ProjectLike): string => {
  if (project.slug && project.slug.trim()) {
    return normalizeSlug(project.slug);
  }

  return normalizeSlug(project.title);
};

export const getProjectPath = (project: ProjectLike): string =>
  `/projects/${getProjectSlug(project)}`;

export const findProjectBySlug = <T extends ProjectLike>(
  projects: T[],
  slug: string,
): T | undefined => {
  const target = normalizeSlug(slug);
  return projects.find((project) => getProjectSlug(project) === target);
};

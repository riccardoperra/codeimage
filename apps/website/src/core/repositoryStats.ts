import {repositoryStatsUrl} from './constants';

export type RepositoryStars = number | '?';

function parseStars(body: unknown): RepositoryStars {
  if (typeof body !== 'object' || body === null || !('repo' in body))
    return '?';
  const repo = body.repo;
  if (typeof repo !== 'object' || repo === null || !('stars' in repo))
    return '?';
  return typeof repo.stars === 'number' ? repo.stars : '?';
}

export async function loadRepositoryStars(): Promise<RepositoryStars> {
  try {
    const response = await fetch(repositoryStatsUrl);
    return parseStars(await response.json());
  } catch {
    return '?';
  }
}

export function formatStars(stars: number): string {
  if (stars < 1000) return String(stars);
  return `${Math.floor(stars / 1000)}k+`;
}

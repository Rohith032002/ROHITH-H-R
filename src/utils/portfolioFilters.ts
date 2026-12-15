import {
  CertificateEntry,
  WORK_PROJECTS_BY_CATEGORY,
  WorkCategory,
  WorkProject,
} from '../data/portfolioContent';

export type CertificateFilter = 'All' | CertificateEntry['category'];

export function filterWorkProjects(
  projects: WorkProject[],
  category: WorkCategory
): WorkProject[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((p) => WORK_PROJECTS_BY_CATEGORY[p.id] === category);
}

export function filterCertificates(
  certificates: CertificateEntry[],
  category: CertificateFilter
): CertificateEntry[] {
  if (category === 'All') {
    return certificates;
  }
  return certificates.filter((c) => c.category === category);
}

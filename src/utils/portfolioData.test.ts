import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CERTIFICATES,
  EDUCATION_ENTRIES,
  EXTRA_CURRICULAR_ACTIVITIES,
  SITE_PROFILE,
  SKILL_COLUMNS,
  WORK_PROJECTS,
} from '../data/portfolioContent';
import { filterCertificates, filterWorkProjects } from './portfolioFilters';

test('portfolio data preserves complete project, certificate, and activity entries', () => {
  assert.equal(WORK_PROJECTS.length, 5);
  assert.equal(EDUCATION_ENTRIES.length, 2);
  assert.equal(CERTIFICATES.length, 7);
  assert.equal(EXTRA_CURRICULAR_ACTIVITIES.length, 8);
  assert.equal(SKILL_COLUMNS.length, 5);
  assert.equal(
    SITE_PROFILE.linkedin,
    'https://www.linkedin.com/in/rohith-harikumar-233795436'
  );
  assert.equal(
    SITE_PROFILE.linkedinLabel,
    'linkedin.com/in/rohith-harikumar-233795436'
  );

  const certImages = CERTIFICATES.map((c) => c.image?.src).filter(Boolean);
  assert.equal(certImages.length, 4);

  const fashion = EXTRA_CURRICULAR_ACTIVITIES.find((a) => a.id === 'fashion-designing');
  const tugOfWar = EXTRA_CURRICULAR_ACTIVITIES.find((a) => a.id === 'tug-of-war');
  assert.ok(fashion);
  assert.ok(tugOfWar);
  assert.equal(fashion.images?.length, 3);

  const allActivityImages = EXTRA_CURRICULAR_ACTIVITIES.flatMap((a) => a.images ?? []).map(
    (img) => img.src
  );
  assert.equal(allActivityImages.length, 7);
  assert.equal(
    tugOfWar.images?.[0]?.src,
    '/assets/aistudio/IMG-20261213-WA0027_1__cb9b2f37.jpg'
  );
});

test('visually impaired hat project excludes friend photo attachments', () => {
  const hatProject = WORK_PROJECTS.find((p) => p.id === 'visually-impaired-hat');
  assert.ok(hatProject);
  assert.equal(hatProject.images.length, 3);
  for (const img of hatProject.images) {
    assert.equal(img.src.includes('WA0003_9_000989fb'), false);
    assert.equal(img.src.includes('WA0003_8_1b8da64b'), false);
  }
});

test('filterWorkProjects returns expected subsets by category', () => {
  assert.equal(filterWorkProjects(WORK_PROJECTS, 'all').length, 5);
  assert.equal(filterWorkProjects(WORK_PROJECTS, 'simulation').length, 1);
  assert.equal(filterWorkProjects(WORK_PROJECTS, 'prototyping').length, 2);
  assert.equal(filterWorkProjects(WORK_PROJECTS, 'vehicle-research').length, 2);
});

test('filterCertificates returns expected subsets by category', () => {
  assert.equal(filterCertificates(CERTIFICATES, 'All').length, 7);
  assert.equal(filterCertificates(CERTIFICATES, 'Degree & NDT').length, 2);
  assert.equal(filterCertificates(CERTIFICATES, 'Award').length, 2);
  assert.equal(filterCertificates(CERTIFICATES, 'Workshop & Expo').length, 3);
});

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(resolve(root, path), 'utf8');

const splashScreen = read('src/components/SplashScreen.tsx');
const home = read('src/components/content/Home.astro');
const rotatingRole = read('src/components/RotatingRole.tsx');
const projectCard = read('src/components/ProjectCard.tsx');
const projectSection = read('src/components/content/Project.astro');

const expectedRoles = ['AI Engineer', 'ML Engineer', 'Data Engineer', 'Backend Dev'];

for (const role of expectedRoles) {
  assert(
    splashScreen.includes(role) || home.includes(role) || rotatingRole.includes(role),
    `Expected rotating role copy to include "${role}"`,
  );
}

assert(
  !splashScreen.includes('Junior AI Engineer') && !home.includes('Junior AI Engineer'),
  'Static "Junior AI Engineer" copy should be removed from rendered content',
);

assert(
  home.includes('I ship data-driven products') && home.includes('model experiments to backend APIs'),
  'Hero headline should use sharper, less generic copy',
);

assert(
  !home.includes('Enthusiastic') && !home.includes('eager to explore'),
  'Hero headline should remove generic enthusiastic/eager phrasing',
);

assert(
  rotatingRole.includes('displayedRole') &&
    rotatingRole.includes('isDeleting') &&
    rotatingRole.includes('typingSpeedMs') &&
    rotatingRole.includes('deleteSpeedMs') &&
    rotatingRole.includes('animate-pulse'),
  'RotatingRole should type and delete each role with a visible cursor',
);

assert(
  home.includes('size-14 md:size-16 lg:size-[72px]') &&
    home.includes('w-8 h-6 md:w-10 md:h-8') &&
    home.includes('w-8 h-8 md:w-10 md:h-10'),
  'Social icon buttons and icons should be larger',
);

assert(
  projectCard.includes('size-12 md:size-14') &&
    projectCard.includes('w-7 h-7 md:w-8 md:h-8'),
  'Project chevron toggle should be larger',
);

assert(
  projectCard.includes('hasProjectImage') && projectCard.includes('imageExists === false'),
  'ProjectCard should render a tidy non-image layout when a project image is missing',
);

assert(
  projectSection.includes('project.data.image') && projectSection.includes('project.slug.toLowerCase()'),
  'Project section should support custom project image paths while keeping the slug fallback',
);

const f1Project = read('src/content/projects/F1TelemetryAnalytics.mdx');
assert(
  f1Project.includes('F1 Telemetry Analytics') &&
    f1Project.includes('FastF1') &&
    f1Project.includes('/assets/projects/f1-telemetry-analytics.png'),
  'F1 telemetry analytics should be listed as a portfolio project with its image',
);

const projectsWithoutImages = [
  'src/content/projects/DoTalk.mdx',
  'src/content/projects/EEGBasedBiometricSystem.mdx',
  'src/content/projects/EmotionDetection.mdx',
  'src/content/projects/titanic.mdx',
];

for (const projectPath of projectsWithoutImages) {
  assert(
    read(projectPath).includes('hasImage: false'),
    `${projectPath} should opt out of the project image frame`,
  );
}

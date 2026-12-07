import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(resolve(root, path), 'utf8');

const layout = read('src/layouts/main.astro');
const indexPage = read('src/pages/index.astro');
const home = read('src/components/content/Home.astro');
const about = read('src/components/content/About.astro');
const experience = read('src/components/content/Experience.astro');
const footer = read('src/components/content/Footer.astro');
const rotatingRole = read('src/components/RotatingRole.tsx');
const projectShowcase = read('src/components/ProjectShowcase.tsx');
const projectSection = read('src/components/content/Project.astro');
const utilsSource = read('src/lib/utils.ts');

// 1. CV & Hero content checks
const expectedRoles = ['Data Analyst', 'AI Engineer', 'ML Engineer', 'Data Engineer', 'Backend Dev'];
for (const role of expectedRoles) {
  assert(
    rotatingRole.includes(role),
    `Expected rotating role copy to include "${role}"`,
  );
}

assert(
  !home.includes('Junior AI Engineer'),
  'Static "Junior AI Engineer" copy should not be rendered',
);

assert(
  home.includes('I ship data-driven products') && home.includes('model experiments to backend APIs'),
  'Hero headline should keep sharp copy',
);

assert(
  home.includes('CV_Reza Arya Wijaya.pdf') && existsSync(resolve(root, 'src/assets/CV_Reza Arya Wijaya.pdf')),
  'Home section should link to the latest CV PDF',
);

assert(
  experience.includes('Cmlabs') && experience.includes('Sep 2026') && experience.includes('Looker Studio'),
  'Experience section should include Cmlabs Data Analyst role from latest CV',
);

assert(
  about.includes('Politeknik Negeri Malang') && about.includes('3.82 / 4.00') && about.includes('Antigravity'),
  'About section should include updated Education GPA and Antigravity skill',
);

const eegProject = read('src/content/projects/EEGBasedBiometricSystem.mdx');
assert(
  eegProject.includes('99.92%') && eegProject.includes('0.55%') && eegProject.includes('0.36 s'),
  'EEG project should include latest thesis verification metrics',
);

// 2. GTM / GA4 tracking & SEO checks
assert(
  layout.includes('GTM-WRTMGDSL') &&
    layout.includes('gtm.start') &&
    layout.includes('function gtag()') &&
    layout.includes('ns.html?id=GTM-WRTMGDSL'),
  'Main layout should include GTM/GA4 tracking snippet and noscript fallback',
);

assert(
  layout.includes('meta name="description"') && layout.includes('rel="canonical"'),
  'Main layout should include SEO description and canonical link',
);

// 3. Performance & HTML structure checks
assert(
  !existsSync(resolve(root, 'public/fonts/SF-Pro.ttf')),
  'Oversized 18 MB SF-Pro.ttf should be removed',
);

assert(
  !indexPage.includes('SplashScreen') && !indexPage.includes('<div>\n\t<Layout>'),
  'index.astro should not wrap Layout in <div> or render blocking SplashScreen',
);

assert(
  projectSection.includes('client:visible') && !projectSection.includes('client:load'),
  'ProjectShowcase island should hydrate lazily with client:visible',
);

assert(
  !projectShowcase.includes('new Image()') && projectShowcase.includes('loading="lazy"'),
  'ProjectShowcase should rely on native lazy loading instead of eager JS preloading',
);

// 4. Icon sizing, SVG viewBox, and asset integrity checks
assert(
  !home.includes('p-6 rounded-[64px]') && !footer.includes('p-6 rounded-[64px]'),
  'Social icon buttons should not apply crushing p-6 padding inside fixed circles',
);

assert(
  projectShowcase.includes('role="tablist"') &&
    projectShowcase.includes('FeaturedProjectCard') &&
    projectShowcase.includes('ArchiveProjectRow') &&
    projectShowcase.includes('aria-expanded={isExpanded}'),
  'ProjectShowcase should render filter tabs, featured cards, and accessible archive rows',
);

const iconFiles = readdirSync(resolve(root, 'public/assets/icons'));
for (const file of iconFiles) {
  if (!file.endsWith('.svg')) continue;
  const svgContent = read(`public/assets/icons/${file}`);
  assert(
    /viewBox\s*=\s*"[^"]+"/i.test(svgContent),
    `Icon SVG "${file}" is missing a viewBox attribute`,
  );
}

// Verify every mapped icon in utils.ts exists on disk
const mappedFiles = [...utilsSource.matchAll(/:\s*"([^"]+\.(?:svg|webp|png))"/g)].map((m) => m[1]);
assert(mappedFiles.length > 30, 'Expected icon map to contain technology mappings');
for (const fileName of mappedFiles) {
  assert(
    existsSync(resolve(root, 'public/assets/icons', fileName)),
    `Mapped icon file missing on disk: public/assets/icons/${fileName}`,
  );
}

// Verify project image references & sizes
const f1Project = read('src/content/projects/F1TelemetryAnalytics.mdx');
assert(
  f1Project.includes('F1 Telemetry Analytics') &&
    f1Project.includes('FastF1') &&
    f1Project.includes('/assets/projects/f1-telemetry-analytics.webp'),
  'F1 telemetry analytics should be listed with its optimized WebP image',
);

const projectImageFiles = readdirSync(resolve(root, 'public/assets/projects'));
for (const file of projectImageFiles) {
  const sizeKb = statSync(resolve(root, 'public/assets/projects', file)).size / 1024;
  assert(
    file.endsWith('.webp') && sizeKb < 150,
    `Project image "${file}" should be an optimized WebP under 150 KB (got ${sizeKb.toFixed(1)} KB)`,
  );
}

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

// Verify dead files were removed
for (const removedPath of ['src/pages/markdown-page.md', 'src/components/ImageSlider.tsx', 'src/components/SplashScreen.tsx']) {
  assert(!existsSync(resolve(root, removedPath)), `Dead file should be removed: ${removedPath}`);
}

console.log('All portfolio content, SEO, tracking, performance, and icon integrity checks passed!');

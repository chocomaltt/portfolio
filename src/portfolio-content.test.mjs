import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (path) => readFileSync(resolve(root, path), 'utf8');
const has = (path) => existsSync(resolve(root, path));

const layout = read('src/layouts/main.astro');
const indexPage = read('src/pages/index.astro');
const home = read('src/components/content/Home.astro');
const projectSection = read('src/components/content/Project.astro');
const story = read('src/components/content/Story.astro');
const working = read('src/components/content/Working.astro');
const experience = read('src/components/content/Experience.astro');
const footer = read('src/components/content/Footer.astro');
const projectFiles = readdirSync(resolve(root, 'src/content/projects'));
const projects = Object.fromEntries(
  projectFiles.map((file) => [file.replace('.mdx', ''), read(`src/content/projects/${file}`)]),
);
const allCopy = [home, projectSection, story, working, experience, footer, ...Object.values(projects)].join('\n');

// 1. Facts match the current CV and the deployed FaceCount model
assert(
  home.includes('CV_Reza Arya Wijaya.pdf') && has('src/assets/CV_Reza Arya Wijaya.pdf'),
  'Home section should link to the CV PDF',
);
assert(
  home.includes('AI and machine learning engineer'),
  'Hero should name one role, matching the CV headline',
);
assert(
  experience.includes('Cmlabs') && experience.includes('Sep 2026') && experience.includes('3.82'),
  'Experience section should include the current role and the GPA',
);
assert(
  experience.includes('Full-stack Developer, internship') && !experience.includes('Machine Learning Engineer, internship'),
  'The Graha Sarana Gresik internship was full-stack, not machine learning',
);
for (const credential of ['Machine Learning Specialization', 'Google Cloud Computing Foundations', 'Beasiswa Unggulan']) {
  assert(experience.includes(credential), `Education should list "${credential}"`);
}
assert(
  projects.EEGBasedBiometricSystem.includes('99.92%') && projects.EEGBasedBiometricSystem.includes('0.67%'),
  'EEG project should use the thesis figures from the current CV',
);
assert(
  projects.FaceCount.includes('97.5%') && projects.FaceCount.includes('11,649'),
  'FaceCount should use the figures of the deployed v2.1 model',
);
assert(
  story.includes('TFLite') && projects.FaceCount.includes('quantized it to TFLite'),
  'FaceCount should say the rebuilt model was quantized to TFLite for the VPS',
);
assert(
  /min-height:\s*min\(100svh/.test(home),
  'On short laptop screens the hero must shrink to fit the window height',
);
const chat = read('src/components/ChatSketch.astro');
assert(
  ['typing', 'sent', 'answering', 'replied', 'empty'].every((stage) => chat.includes(`dataset.stage = "${stage}"`)),
  'The DoTalk chat should loop: user types, message sent, bot types, bot replies, start again',
);
assert(
  chat.includes('prefers-reduced-motion') && chat.includes('data-chat-toggle'),
  'The DoTalk chat needs a pause button and should stay still for reduced motion',
);
for (const [name, source] of Object.entries({ projectSection, story, working, experience, footer })) {
  assert(source.includes('class="divider'), `${name} should open with a divider`);
}
for (const outdated of ['0.55%', '0.36', '98%', '90%', 'PyGUI']) {
  assert(!allCopy.includes(outdated), `Outdated figure or name should not come back: ${outdated}`);
}
assert(
  projects.F1TelemetryAnalytics.includes('github.com/chocomaltt/f1-telemetry-analytics'),
  'F1 project should link to the renamed repository',
);

// 2. Recruiters reach the projects before anything else
const order = ['<Home', '<Project', '<Story', '<Working', '<Experience', '<Footer'].map((tag) => indexPage.indexOf(tag));
assert(
  order.every((position, i) => position > -1 && (i === 0 || position > order[i - 1])),
  'Page order should be Home, Project, Story, Working, Experience, Footer',
);
for (const id of ['home', 'projects', 'about', 'experience', 'contact']) {
  assert(
    [home, projectSection, story, working, experience, footer].some((source) => source.includes(`id="${id}"`)),
    `Section anchor #${id} should exist`,
  );
}

// 3. Tracking, SEO and social preview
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
assert(
  layout.includes('og:image') && layout.includes('twitter:image') && has('public/og.jpg'),
  'Shared links should have a preview image',
);

// 4. Portrait photos come from Google Drive, not from files in the repo
const photos = read('src/data/photos.ts');
const driveLinks = photos.match(/https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/view/g) ?? [];
assert(driveLinks.length >= 2, 'The portrait carousel should list at least two Drive photos');
assert(
  (photos.match(/hair: [\d.]+,/g) ?? []).length === driveLinks.length,
  'Every photo needs its hair position, which lines the head up with the headline',
);
assert(
  photos.includes('lh3.googleusercontent.com') && read('astro.config.mjs').includes('lh3.googleusercontent.com'),
  'Astro should be allowed to fetch the Drive photos at build time',
);
assert(
  !/assets\/REZA/i.test(read('src/components/Portrait.astro') + read('src/components/FacePhoto.astro')),
  'Portrait should not fall back to a static photo file',
);

// 5. Assets
for (const [name, source] of Object.entries(projects)) {
  const image = source.match(/^image:\s*(\S+)/m)?.[1];
  if (image) assert(has(`public${image}`), `${name} points to a missing image: ${image}`);
}
for (const file of readdirSync(resolve(root, 'public/assets/projects'))) {
  const sizeKb = statSync(resolve(root, 'public/assets/projects', file)).size / 1024;
  assert(
    file.endsWith('.webp') && sizeKb < 150,
    `Project image "${file}" should be an optimized WebP under 150 KB (got ${sizeKb.toFixed(1)} KB)`,
  );
}
for (const file of readdirSync(resolve(root, 'public/assets/icons'))) {
  if (!file.endsWith('.svg')) continue;
  assert(
    /viewBox\s*=\s*"[^"]+"/i.test(read(`public/assets/icons/${file}`)),
    `Icon SVG "${file}" is missing a viewBox attribute`,
  );
}

console.log('All portfolio content, SEO, tracking and asset checks passed!');

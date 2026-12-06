import { execFileSync } from 'node:child_process';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' });
}

process.chdir(git('rev-parse', '--show-toplevel').trim());

const repositoryFiles = new Set([
  '.gitignore',
  '.github/ISSUE_TEMPLATE/bug_report.yml',
  '.github/ISSUE_TEMPLATE/config.yml',
  '.github/pull_request_template.md',
  '.github/workflows/release-checks.yml',
  'CONTRIBUTING.md',
  'LICENSE',
  'PRE-PUBLISH.md',
  'README.md',
  'SECURITY.md',
  'scripts/check-public-tree.mjs',
  'gobirdie/app/AuthScreen.tsx',
  'gobirdie/app/OnboardingScreen.tsx',
  'gobirdie/app/VerifyEmailScreen.tsx',
  'gobirdie/app/hooks/useActiveScreenEffect.ts',
  'gobirdie/app/hooks/useScreenExitTransition.ts',
  'gobirdie/app/lib/compassHeading.ts',
  'gobirdie/app/lib/screenTransitions.ts',
]);

const uiSource = /^gobirdie\/(?:components|app\/(?:components|constants|screens))\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.tsx?$/;
const readmeMedia = /^readme\/[A-Za-z0-9._-]+\.(?:png|jpe?g|webp|gif|mp4)$/;
const errors = [];

for (const path of git('ls-files', '-ci', '--exclude-per-directory=.gitignore', '-z').split('\0').filter(Boolean)) {
  errors.push(`Tracked file matches a repository ignore rule: ${JSON.stringify(path)}`);
}

let sourceCount = 0;
for (const entry of git('ls-files', '--stage', '-z').split('\0').filter(Boolean)) {
  const tab = entry.indexOf('\t');
  const [mode, , stage] = entry.slice(0, tab).split(' ');
  const path = entry.slice(tab + 1);
  if (!repositoryFiles.has(path) && !uiSource.test(path) && !readmeMedia.test(path)) {
    errors.push(`File outside the public UI source: ${JSON.stringify(path)}`);
  }
  if (mode !== '100644' || stage !== '0') {
    errors.push(`Expected a regular, resolved file: ${JSON.stringify(path)}`);
  }
  if (path.startsWith('gobirdie/')) sourceCount += 1;
}

if (sourceCount === 0) errors.push('Expected tracked GoBirdie native UI source.');

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Public tree passed with ${sourceCount} native UI source files.`);
}

import { execFileSync } from 'node:child_process';

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' });
}

const root = git('rev-parse', '--show-toplevel').trim();
process.chdir(root);

const approvedFiles = new Set([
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
  'surface/.env.example',
  'surface/app.json',
  'surface/eslint.config.js',
  'surface/index.ts',
  'surface/package-lock.json',
  'surface/package.json',
  'surface/tsconfig.json',
]);

const approvedSource = /^surface\/src\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_-]+\.tsx?$/;
const errors = [];

for (const path of git('ls-files', '-ci', '--exclude-per-directory=.gitignore', '-z').split('\0').filter(Boolean)) {
  errors.push(`Tracked file matches a repository ignore rule: ${JSON.stringify(path)}`);
}

for (const entry of git('ls-files', '--stage', '-z').split('\0').filter(Boolean)) {
  const tab = entry.indexOf('\t');
  const [mode, , stage] = entry.slice(0, tab).split(' ');
  const path = entry.slice(tab + 1);
  if (!approvedFiles.has(path) && !approvedSource.test(path)) {
    errors.push(`File outside the public surface: ${JSON.stringify(path)}`);
  }
  if (!['100644', '100755'].includes(mode) || stage !== '0') {
    errors.push(`Expected a regular, resolved file: ${JSON.stringify(path)}`);
  }
}

const lock = JSON.parse(git('show', ':surface/package-lock.json'));
for (const [path, dependency] of Object.entries(lock.packages)) {
  if (path === '') continue;
  const url = dependency.resolved && URL.parse(dependency.resolved);
  if (dependency.link || !url || url.origin !== 'https://registry.npmjs.org' ||
      url.username || url.password || url.search || url.hash ||
      !dependency.integrity?.startsWith('sha512-')) {
    errors.push(`Expected a public npm tarball with SHA-512 integrity: ${JSON.stringify(path)}`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Public paths, file types and npm lockfile passed.');
}

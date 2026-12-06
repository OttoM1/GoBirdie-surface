# Pre-publish verification

Run this checklist against the exact commit and GitHub repository slated for public access. Keep the visibility change pending until the owner completes the checklist.

## Repository contents and history

- [ ] Review the complete release diff and `git ls-files`. Every file should serve the public preview or its contributor workflow. Confirm the production checkout, local audit notes, signing files, customer data and generated output are absent.
- [ ] Confirm `git status --porcelain` is empty in a fresh checkout. Run `node scripts/check-public-tree.mjs` with Node.js 24.
- [ ] Compare the local release refs with `git ls-remote origin`. In a disposable mirror, review `git log --all --name-status` and run the history scan below. Review PRs, forks, release assets, Actions logs and artifacts, wiki, Pages, Git LFS and issue or discussion attachments in GitHub as applicable. A Git scan covers Git objects available to the scanner.
- [ ] Revoke or rotate any confirmed credential and review access logs. For sensitive material requiring removal, coordinate with collaborators and follow the GitHub removal procedure before publication. [GitHub history remediation](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)

```sh
gitleaks git --redact=100 --log-opts='--all --full-history' .
snapshot=$(mktemp -d)
git archive HEAD | tar -xf - -C "$snapshot"
gitleaks dir --redact=100 "$snapshot"
```

## Clean build

- [ ] Run the following in a fresh clone using Node.js 24 and public npm access. Review dependency advisory output and resolve or explicitly record remaining risk before publication.
- [ ] Start the preview with `EXPO_NO_TELEMETRY=1 npm start`. Check the first scenario and switch to the second with the mouse and keyboard at a narrow viewport. Confirm the browser only contacts the local preview for app resources.

```sh
cd surface
npm ci --ignore-scripts --registry=https://registry.npmjs.org
npm audit --registry=https://registry.npmjs.org
npm run lint
npm run typecheck
EXPO_NO_TELEMETRY=1 npm run build
```

## GitHub and release approval

- [ ] Obtain rights-holder approval for the public UI source, branding and final license. The provided license is for inspection. If the owner selects open source, adopt the approved license and review dependency notices before changing visibility.
- [ ] Confirm Release checks passes on GitHub for the exact release commit. Mark it required on the default branch and enable secret scanning, push protection and private vulnerability reporting where available. Confirm that someone monitors security reports.
- [ ] Confirm the GitHub owner has authorized the visibility change and reviewed the repository settings, integrations and retained history. Verify visibility and clone access after the change.

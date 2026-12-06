# Pre-publish verification

Run against the exact release commit in a fresh checkout.

- [ ] Review `git ls-files` and run `node scripts/check-public-tree.mjs`. Verify that only intended native UI source and repository documentation are included.
- [ ] Confirm that service and build configuration, backend code, private packages, course data, internal tools and unreviewed media are absent.
- [ ] Review all refs locally and on the remote. Audit hosted PRs, forks, release assets, Actions logs and artifacts, wikis, Pages, Git LFS and attachments where applicable.
- [ ] Scan a release snapshot and the Git history. Revoke or rotate any confirmed credential and review access logs. Use the GitHub removal procedure for sensitive material that requires history cleanup. [GitHub history remediation](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)

```sh
gitleaks git --redact=100 --log-opts='--all --full-history' .
snapshot=$(mktemp -d)
git archive HEAD | tar -xf - -C "$snapshot"
gitleaks dir --redact=100 "$snapshot"
```

- [ ] Confirm Release checks passes on GitHub. Copy representative components and their dependencies into a separate Expo app and check them there.
- [ ] Confirm release rights for the source and final reuse terms. Enable secret scanning, push protection and private vulnerability reporting where available. Confirm that someone monitors security reports.
- [ ] Verify authorized changes to repository visibility and clone access.

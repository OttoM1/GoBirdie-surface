# Contributing

GoBirdie does not review pull requests from outside contributors. Copy the UI into your own project under the [license](LICENSE), and include that copyright and permission notice with the copied source.

Maintainers keep components in their native source paths under `gobirdie/`. Reuse the shared design tokens and pass project-specific state through props where practical. Name the component, the dependencies a copy needs, and how you checked it in React Native. Visual changes ship with a screenshot that uses sample data you can share.

From the repository root, run `node scripts/check-public-tree.mjs` after staging. The Release checks workflow also checks the TypeScript and TSX source syntax and scans the release tree and Git history for secrets.

Submit work you have permission to share. See the [security policy](SECURITY.md) for private vulnerability reporting.

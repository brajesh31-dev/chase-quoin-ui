# Installation formats

1. **GitHub Packages:** sign in to GitHub Packages, then install `@brajesh31-dev/chase-quoin-ui` for the complete set or `@brajesh31-dev/chase-register-chase` for one part. Use `--registry=https://npm.pkg.github.com` if the package scope is not already configured.
2. **Release tarball:** use the GitHub Releases tab and verify the downloaded file against its `SHA256SUMS` listing. Run `npm install ./<tarball>.tgz` locally.
3. **Versioned source:** source and shadcn registry entries are in the matching release tag. Put the JS file in your public directory and use a deferred script; alternatively pass the pinned `r/<component>.json` URL to `npx shadcn add`.
4. **Public npm:** a staged but unapproved version will not install from npmjs. Wait for owner approval before using npmjs as a registry.

Each component registers its own browser element. A client-side import is required; do not evaluate the element script in a server-only render.

# Chase & Quoin UI

Five tactile controls from a fictional letterpress workbench. Printed marks, fine rules, screws, paper and dark ink are drawn directly in CSS and SVG. Nothing is suitable for controlling a real machine.

| Control | What changes | Form value |
| --- | --- | --- |
| [Register Chase](register-chase/) | Move the proof on a two-axis bed; cancel restores the prior offset | Pair of offsets, each −6 to 6 |
| [Ink Knife](ink-knife/) | Spread a measured ink charge across the mixing slab | 0–100% in five-point steps |
| [Feed Gauge](feed-gauge/) | Set one physical feeder stop with a spinner or buttons | 0–8 points |
| [Frisket Fold](frisket-fold/) | Lift the native disclosure to reveal the proof window | No form field; Boolean `open` property |
| [Proof Flip](proof-flip/) | Flip the offset plate to its aligned impression | `offset` or `aligned` |

[Live gallery](https://brajesh31-dev.github.io/chase-quoin-ui/) · [GitHub releases](https://github.com/brajesh31-dev/chase-quoin-ui/releases)

## Run the workbench

Serve the root directory with `python3 -m http.server 8000`. The gallery is the compact entry point; each root component directory contains an independent full preview.

## Install

Sign in to GitHub Packages to install a published GitHub release:

```sh
npm i @brajesh31-dev/chase-quoin-ui --registry=https://npm.pkg.github.com
npm i @brajesh31-dev/chase-register-chase --registry=https://npm.pkg.github.com
```

The first package registers all five elements. Individual names use `@brajesh31-dev/chase-<folder>`. Once a staged version has been approved by the owner on public npm, omit the registry flag for public npm. GitHub tarballs can be downloaded directly without npm approval. A versioned registry item is available under `r/<folder>.json` in release source. No runtime dependencies or audio recordings are included.

```html
<script defer src="./register-chase/register-chase.js"></script>
<form><register-chase name="offset"></register-chase></form>
```

For a client-side bundle use `import '@brajesh31-dev/chase-register-chase'`. Programmatic value updates do not emit user interaction events. See [choreography and interaction contracts](docs/CHOREOGRAPHY.md).

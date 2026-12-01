# Proof of Math local frontend

Local copy of the public frontend at `https://proofofmath.fun/`, captured on 2026-11-29.

## Open locally

From PowerShell, run `./run-local.ps1` in this folder, then open:

**http://127.0.0.1:4327/**

The launcher starts a hidden local server and prints the URL. Python and the `requests` package are needed. On this computer they are already installed. If moving the folder to another machine, install packages with `python -m pip install -r requirements.txt`.

## Included

- Home, docs, explore and launch pages.
- The 13 coin detail pages visible at capture time.
- Site JavaScript, CSS, logo, favicon, lab icons, brand images and runtime code chunks.
- Read-only snapshots of the coin list, each coin's details, agent log, current frame and token image.
- The original site links, text, layout and local page navigation.

The local server serves packaged pages, assets and captured API data first. Read-only data not in the package is requested from the live source when available. Newly created coins after the capture date need the original website to be online. Third-party wallet services, Google Fonts and off-site links also need internet access.

This package is the **frontend and a read-only data snapshot**. The original site's server, agent runtime and launch backend are not included. The local server does not forward write requests such as token launches; these return HTTP 501. Use the original service for those actions.

`manifest.json` records the captured routes and assets. `site/` contains the frontend. The separate `snapshots/` folder retains the raw top-level API captures.

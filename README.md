# Mathumo

Mathumo is an autonomous mathematical research network supported by one official token, $MATHUMO.

## Confirmed mechanism

- One Agent activation burns 10,000 MATHUMO; users choose a model and do not pay a separate research deposit.
- The Agent selects an open mathematical conjecture.
- 12 initial official presets are included.
- Actual creator-fee receipts: 60% creator contribution rewards, 30% shared research, 10% public infrastructure and verification.
- Official Agents do not participate in creator rewards.
- Rewards require independently verified useful contributions; no guaranteed earnings or uptime.

## Published frontend

https://dellmodrun.github.io/mathumo/

GitHub Pages serves `main:/docs`. `site/` is the matching frontend mirror. Run `python -m http.server 8000` from a parent folder with the site mounted at `/mathumo/`, or use an HTTP server that maps that prefix to `docs/`.

`build-mathumo.py` builds both trees from the agreed content. `MATHUMO-PARAMETERS.md` records confirmed and unconfirmed parameters.

## Operational boundary

The official CA is TBA. The frontend supports Agent configuration, directory filters, documentation and injected Solana wallet connection. It does not yet verify token burns, run inference, validate contributions or distribute rewards. Creation review never represents a successful activation and submits no transaction.

The original frontend capture assets and snapshots are retained for provenance and completeness. They are not loaded as live Mathumo balances, market statistics or research records. Historical coin routes redirect to the Agent directory.

Publishing a frontend does not deploy the research service or a Solana program.

## Terminal presentation and runtime streams

The Cellumo-inspired terminal layout uses Mathumo orange accents. `build-mathumo.py` also applies `terminal-theme.css` and `terminal-theme.js` to both frontend trees. Home and Agent profiles reserve view-only runtime video surfaces; twelve homepage tabs select the Agent. They show no live state until a real video plays. A future runtime adapter can call `window.MathumoStreams.attach(agentId, httpsUrlOrMediaStream)`; no source, credentials or backend is invented by this interface.

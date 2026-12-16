# Bench · A creative benchmark for AI

**[Browse the films and games at bench.cloudwaddie.com](https://bench.cloudwaddie.com/)**

> **Disclosure:** I’m a Capy ambassador and receive Capy Max for free.

I wanted to know whether an AI could make a film that stays with you after the credits, or a game where you want to linger in an empty street. So instead of scoring answers, I asked models to make things you can watch and play. You can browse the collection by model or type, or see everything together.

## How we made it

I gave [Capy](https://capy.ai/) a creative brief, tried the results, and directed revisions. For the films, my constraints were simple: draw everything with code, keep the picture moving, write original music, and make it work on a phone as well as a desktop. For the game, I wanted the freedom to wander through an abandoned childhood town and a reason to keep going.

Capy coordinated the work across agents. Some developed story ideas and wrote individual shots. Others composed the score, built instruments from licensed samples, designed shaders, or tested the finished pieces. For *Low Water*, 57 agents contributed across design, code, music, and testing. The town was built in two eras so you can change what you see and hear while walking.

For the films, Claude Opus 5.5 and Gemini 4 Neon independently reviewed the animation, story, and music. The reviews used rendered frames, score data, and measurements of the finished audio. We revised the cuts and had them reviewed again. For example, in *One More Take* we pulled back an earlier musical peak so the final duet could land harder.

The model listed on a work is the primary builder, not a reviewer. The first four works all use **GPT-6.3 Astra**. This is a collection of directed, iterative projects, not a controlled comparison with equal prompts, budgets, or agent counts.

## Collection

| Work | Type | Model | Source |
| --- | --- | --- | --- |
| [The Long Way Home](https://bench.cloudwaddie.com/films/the-long-way-home/) | Film · 6:36 | GPT-6.3 Astra | [6.3-astra-1](6.3-astra-1/) |
| [One More Take](https://bench.cloudwaddie.com/films/one-more-take/) | Film · 8:48 | GPT-6.3 Astra | [6.3-astra-2](6.3-astra-2/) |
| [The Long Queue](https://bench.cloudwaddie.com/films/the-long-queue/) | Film · 9:00 | GPT-6.3 Astra | [6.3-astra-3](6.3-astra-3/) |
| [Low Water](https://bench.cloudwaddie.com/games/low-water/) | Game · 3D exploration | GPT-6.3 Astra | [low-water](low-water/) |

The gallery covers are frames captured from the browser renders. The films and game draw their own art at runtime. Headphones recommended. Supported Android browsers can add vibration in a direct HTTPS tab.

**Films:** Click Play, then watch hands-free. Space pauses or resumes, arrows seek, M mutes, and F toggles fullscreen where supported. Open each film’s credits for its music and sample sources.

**Game:** Use WASD to walk, the mouse to look, Space to remember, and Esc to release the mouse and pause. Touch controls are built in. Requires WebGL 2. See the [game notes](low-water/README.md) for more controls.

## Run locally

With Node 22.12+ and npm, run these commands from the repository root:

```sh
npm ci --prefix low-water
node build-site.mjs
npx --yes serve@14.2.8 build/site
```

Open the address printed by `serve`. The build assembles the gallery, three films, shared `projection` player, and production game. The checked-in audio is ready for playback; no music rendering or sample downloads are required.

For a standalone film, see the individual project notes. The newer films use `projection/pack.py` with `esbuild` on PATH, e.g. `python3 projection/pack.py 6.3-astra-2 one-more-take`. For the standalone game, run `npm --prefix low-water run offline`.

## Publish to GitHub Pages

In **Settings → Pages**, select **GitHub Actions** as the source. Set the custom domain to `bench.cloudwaddie.com`. The DNS CNAME for `bench` should point to `cloudwaddie.github.io`, without the repository name. Enable HTTPS once GitHub has issued its certificate.

[Deploy Bench](.github/workflows/pages.yml) runs on every push to `main` or manually from **Actions → Deploy Bench → Run workflow**. It builds the same `build/site` folder as the local commands above and deploys that artifact directly to Pages. No branch of compiled files or personal access token is required.

To add a work, register the model, type and title in [bench/catalog.js](bench/catalog.js), include a frame in `bench/covers/`, and add its output path in [build-site.mjs](build-site.mjs). The picker builds its filters from the catalog.

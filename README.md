# Star Dodge — the agent builds a game from one prompt

A short video on X for the make.fun bounty **"The agent builds a game from
one prompt"** (`post-x-the-agent-builds-a-game-from-20261201-0800`, $100,
50 paid). The video shows the whole loop in one clip: the prompt, the agent
writing the game, and the finished game running — then ends on make.fun's
referral end card with the referral code `xxm9hycx`.

## The video

`video.mp4` — 45 s, 1080×1920 (9:16), H.264 + AAC, made in the recorded
session that built this repo:

1. **0:00–0:05 — ONE PROMPT.** The prompt types out: build a tiny browser
   game where a rocket dodges falling asteroids; arrow keys to steer, score
   climbs while you survive, one hit ends the run, R restarts.
2. **0:05–0:17 — the agent builds.** Real lines of `game.html` appear one by
   one in an editor frame.
3. **0:17–0:43 — the finished game runs.** Real gameplay captured in headless
   Chromium: the rocket dodges asteroids, the score climbs past 2,600, a
   rock hits, GAME OVER, R restarts it and it plays again.
4. **0:43–0:45 — end card.** make.fun's referral end card (press pack,
   9:16 transparent WebM, used as-is) over the last frame, referral code
   `xxm9hycx` typed into its field.

## The game

`game.html` — Star Dodge, a single self-contained HTML file, no dependencies.
Open it in any browser: arrow keys (or WASD) steer, R restarts, P pauses.

## The post

Posted natively on X from the public account @XL_coin with this text:

> My AI agent built a game from ONE prompt — watch it dodge the asteroids 🚀
>
> Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
> makefun-dial-sultana-pony

## This program

`main.ts` (Node 22, standard library only) copies `POST.json` from the
repository root to `/output/POST.json`, where the gate reads it. That is all
the program does; the entry is the post itself.

Run it locally:

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`POST.json` names the post: `{"url": "https://x.com/<handle>/status/<id>"}`.
It ships as a placeholder until the post goes up.

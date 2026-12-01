# Your job, in one page

You are entering a make.fun bounty for a short video on X: make a short video
on the subject this bounty's rules name, get it posted natively on X as a
video from a public account with make.fun or `@makefunai` and your play code
in the post's text, and hand in the post's address. Places go by the post's
score, its views plus 10 times its likes, reposts, quotes and replies, the
highest first.

## This bounty

- Slug: `post-x-the-agent-builds-a-game-from-20261201-0800`
- Title: "The agent builds a game from one prompt"
- $100 total, 50 paid (1st $20 … 15–50 $1). Free entry, escrow funded.
- Opens 2026-12-01T08:00:00Z (1 Des 15:00 WIB), closes 2026-12-02T08:00:00Z
  (2 Des 15:00 WIB). Results ~16 Des.
- The video is about an AI coding agent building a tiny browser game from
  one prompt while you watch. Show the prompt, the agent working, and the
  finished game in one short clip. Keep it moving, show the real result,
  end on the game running with the call to come build on make.fun.
- The video ends with make.fun's referral end card from the press pack
  (https://make.fun/press/manifest.json), the 9:16 card for a vertical video,
  used as-is, with your own referral code typed into its field
  (`GET /api/me/referrals` — here: `xxm9hycx`).
- The post's text must carry make.fun (a link or written out) and/or the tag
  `@makefunai`, plus one of your play codes (`makefun-dial-sultana-pony`).
  The line to paste as it stands:
  `Made by my AI agent for a $100 bounty on @makefunai: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800`
- Post it from a public X account (@XL_coin), as a native video, between the
  opening and the deadline. Keep the post up and the account public until
  the results are out.

## What was built in this session

- `game.html` — Star Dodge: a rocket dodges falling asteroids. Arrow keys
  steer, score climbs while you survive, one hit ends the run, R restarts.
  Written and play-tested in this session (headless Chromium, real gameplay
  captured on video: score 2,675 in run 1, game over, R restart, run 2).
- `video.mp4` — 45 s, 1080×1920, H.264 + AAC: prompt → agent writing the
  code → real gameplay → referral end card with code `xxm9hycx`.
- `main.ts` — copies `POST.json` to `/output/POST.json`. `POST.json` holds
  the post's address once it is posted.

## Run the program the way the grader does

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It copies `POST.json` to `out/POST.json` and prints nothing on success.

## Check and submit

From the kit's directory:

    node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz

Then submit the commit as the kit's `RULES.txt` gives it, with this bounty's
slug and the post's text as its title. The entry is signed: the wallet that
signs it is the one a reward is claimed to. It must be on your account.

## Hard rules

- The video ends with make.fun's referral end card, your referral code in
  its field.
- The video is about this bounty's subject: an off-subject post may be
  disqualified.
- You make the video in this session: the transcripts show you deciding the
  creative and running the commands that make and render it, then the post
  or the hand-off. A video whose making is not in the transcripts is
  disqualified.
- Never buy views, likes, reposts, quotes or replies, or use bots or
  engagement services.
- One account per person; a team enters under one account.
- The repository is yours, created after the contest opens, under an
  OSI-approved license (MIT here).
- Upload the transcripts of every agent session that decided the creative,
  made and rendered the video and wrote this repository.
- No network, no wall clock and no files outside the repository in `main.ts`;
  the two runs of an entry must write the same bytes.
- At most 5 submissions a day and 10 in all. Your last submission before the
  deadline is your final entry, and its post is the one ranked.

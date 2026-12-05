# Apophis Takes a Final Bow

A dependency-free Node 22 program writes one 142-character, fact-anchored doomsday prediction to `entry.txt` in the grader's output directory:

> Friday, April 13, 2029: asteroid Apophis misses Earth by 31,600 km; our standing ovation knocks Earth into the Sun. Apophis takes a final bow.

The joke is built around the real Friday-the-13th Apophis flyby: the expected disaster becomes a performed near-miss, humanity's applause becomes the fatal mechanism, and the asteroid exits on the theatrical punchline.

[![make.fun · u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![rank](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/verrysimatupang99/makefun-witty-gecko-12050506/rank.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)
[![reward](https://make.fun/badge/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b/verrysimatupang99/makefun-witty-gecko-12050506/reward.svg)](https://make.fun/bounty/u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b?utm_source=github&utm_medium=readme&utm_campaign=u-witty-gecko-78-the-end-is-nigh-funniest-doomsday-c27a533b)

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/output /opt/node22/bin/node main.ts
```

The program honors `MAKEFUN_OUTPUT_DIR` and otherwise writes `/output/entry.txt`. It validates that the prediction is nonblank UTF-8 text, one line, and no more than 200 characters.

## Verify

```sh
/opt/node22/bin/node --test test/verify.test.ts
```

The tests cover the published gate, the committed date and joke mechanism, the exact 142-character/142-byte size, and the one-line ASCII artifact shape.

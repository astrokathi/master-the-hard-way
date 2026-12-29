#!/bin/sh
# Builds every Game Boy lesson. Run it from this folder on your Mac.
LCC="${GBDK:-$HOME/gbdk}/bin/lcc"
mkdir -p out
for f in day10_hello day11_memory day12_sprite day13_move day14_walls \
         day15_fall day16_score day17_sound day18_states day23_anim day24_budget; do
  "$LCC" -o "out/$f.gb" "$f.c" && echo "ok $f"
done
"$LCC" -Wm-yt0x03 -Wm-ya1 -Wm-ynSTARCATCHER -o out/day19_save.gb day19_save.c && echo "ok day19_save"
"$LCC" -Wm-yt0x01 -Wm-yoA -o out/day22_banks.gb day22_main.c day22_bank2.c day22_bank3.c && echo "ok day22_banks"

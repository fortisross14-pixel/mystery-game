#!/bin/bash
# all.sh: every still at full quality, one after another (about a minute each)
PY=/tmp/claude-0/s/083724646378/scratchpad/bl/bin/python; export CASE_OUT=final
run() { s=$1; shift; for a in "$@"; do $PY $s $a 2>&1 | grep -E 'DONE|Error|OFFSCREEN'; done; }
run s_town2.py hq
run s_mercer.py ext
cp final/mercer_ext.png assets/gen/view_mercer.png
run s_living.py living table shelf night_living night_table
run s_mercer.py hall dining kitchen study bedroom garden night_ext
run s_town2.py drive
cp final/pryce_drive.png assets/gen/ph_house.png
run s_town.py whitlow studio daniel accounts lantern tom
run s_town2.py interview kestrel fore shop span pkitchen utility phall
echo ALLDONE

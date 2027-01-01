#!/bin/bash
# Case 03, final quality. Waits for the case 02 queue, because one render uses the whole machine.
PY=${PY:-/tmp/claude-0/s/083724646378/scratchpad/bl/bin/python}
export CASE_OUT=final
until grep -q QDONE final/log_orsino.txt; do sleep 15; done
for a in room corridor bath desk hall r402 r207 laundry ext card ear tab clock hallcam:j1 hallcam:j2 hallcam:j3 hallcam:j4; do $PY s_alder.py $a 2>&1 | grep -E "DONE|Error|OFFSCREEN|line [0-9]+, in"; done
echo QDONE

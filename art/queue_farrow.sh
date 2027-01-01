#!/bin/bash
# Case 01, final quality.
PY=${PY:-/tmp/claude-0/s/083724646378/scratchpad/bl/bin/python}
export CASE_OUT=final
for a in photoev room table kitchen shop decanter album tin garcam:g1 garcam:g2; do $PY s_farrow.py $a 2>&1 | grep -E "DONE|Error|OFFSCREEN|line [0-9]+, in"; done
echo QDONE

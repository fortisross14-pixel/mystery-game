#!/bin/bash
# the recordings the shorter case still needs
PY=/tmp/claude-0/s/083724646378/scratchpad/bl/bin/python; export CASE_OUT=final
r() { $PY s_cctv.py "$@" 2>&1 | grep -E 'DONE|Error'; }
r doorbell:a3 9 10 11
for c in doorbell:a8 doorbell:a7 bridgecam:d2 shopcam:c1 doorbell:a1 doorbell:a4; do r $c; done
echo QDONE

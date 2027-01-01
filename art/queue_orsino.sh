#!/bin/bash
# everything case 02 needs
PY=${PY:-/tmp/claude-0/s/083724646378/scratchpad/bl/bin/python}; export CASE_OUT=final
r() { $PY "$@" 2>&1 | grep -E 'DONE|Error|OFFSCREEN'; }
for v in opening yard dining wall kitchen stop flat garage creek shed night scarf glass shirt lock; do r s_orsino.py $v; done
r s_town2.py hq
for c in insidecam:g1 insidecam:g2 parkcam:h1 stopcam:i1 stopcam:i2 stopcam:i3; do r s_orsino.py $c; done
echo QDONE

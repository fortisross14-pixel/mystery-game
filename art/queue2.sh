#!/bin/bash
# evidence photos, then every camera segment, once the stills are done
PY=/tmp/claude-0/s/083724646378/scratchpad/bl/bin/python; export CASE_OUT=final
while ! grep -q ALLDONE final/log.txt; do sleep 10; done
for a in tray mark awardp clock suitcase award coat glassA glassB rack_glass bottle gloves phone po_key chip boot ash laptop shoes crystal; do $PY s_ev.py $a 2>&1 | grep -E 'DONE|Error'; done
for c in doorbell:a5 doorbell:a6 bridgecam:d1 bridgecam:d3 shopcam:c2 forecourt:b4 forecourt:b3 doorbell:a2 doorbell:a3 barcam:f1 barcam:f2 barcam:f3 lobby:e2 lobby:e3 lobby:e1 doorbell:a7 doorbell:a8 doorbell:a1 doorbell:a4 forecourt:b1 forecourt:b2 shopcam:c1 bridgecam:d2; do $PY s_cctv.py $c 2>&1 | grep -E 'DONE|Error'; done
echo QDONE

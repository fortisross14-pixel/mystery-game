import { useEffect, useRef } from 'react';
import { has } from '../engine/engine';
import { Btn, Face } from './bits';
import { useGame } from './store';
import { play } from './sound';
/** The first case teaches the game: one thing at a time, until it's done. Only cases that bring lessons have this. */
export function Coach() {
  const { c, s, I, go, nav, edit, you } = useGame(), off = 'coachoff' in s.fl || !!s.result, step = off ? undefined : c.coach?.find((x) => has(c, s, [x.cond ?? []]) && !has(c, s, [x.until])), was = useRef(step?.id);
  useEffect(() => { if (step && was.current !== step.id) play('tap'); was.current = step?.id; }, [step?.id]);
  if (!step || nav.to === 'submit') return null; const there = step.go && nav.to === step.go[0];
  return <aside className="coach" aria-live="polite"><Face id={I.pe.get('iris')!.portrait} /><p>{you(step.text)}</p>{step.go && !there && <Btn kind="main" on={() => go(step.go![0], step.go![1])}>{step.say ?? 'Show me'}</Btn>}<Btn kind="quiet" on={() => edit((x) => { x.fl.coachoff = x.now; })}>I know how this works</Btn></aside>;
}

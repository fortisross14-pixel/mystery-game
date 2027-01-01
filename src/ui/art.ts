import spotsJson from '../cases/second-glass/spots.json';
declare const __VERSION__: string;
const Q = '?v=' + __VERSION__.split('.').slice(0, 2).join('.') + '.4';
export const art = (n: string) => `./art/${n}.webp${Q}`;
export const face = (id: string) => art('p/' + id);
export const tape = (src: string, seg: string) => art(`cctv/${src}_${seg}`);
export const spots = spotsJson as unknown as Record<string, Record<string, [number, number, number, number]>>;

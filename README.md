# Casefile

A detective game for tablet, computer and phone. Three cases so far, each about 30 to 40 minutes:

- **The Second Glass:** a murder at home.
- **Last Seen at 9:42:** a woman walks out of a restaurant and never reaches her car.
- **Room 314:** a death in a hotel, on the last night of a chess tournament.

Nothing on this page gives the case away. **Don’t open `src/cases/` or `docs/spoilers/` if you want to solve it yourself.**

## Working on it

```
npm install
npm run dev      # play while you work
npm test         # the rules, the saves, and a detective who checks that the case can be solved
npm run build    # the finished site, in dist/
```

Every push to `main` is tested and published to GitHub Pages.

## How it’s put together

| Folder | What’s there |
| --- | --- |
| `src/engine/` | The rules: time, requests, interviews, saves, scoring. Knows nothing about any one case. |
| `src/cases/` | One folder for each case. All content, no screens. **Spoilers.** |
| `src/ui/` | The screens. |
| `public/art/` | Finished pictures and camera footage. |
| `art/` | The scripts that draw them: Blender (`bpy`) for places, objects and footage. `faces.py` cuts up the portrait sheets made with Gemini; `standins.mjs` draws the faces that don’t have a sheet yet. |
| `tests/` | Automatic checks. |

To add a case, write a folder like `src/cases/second-glass/`, then add it to `src/cases/index.ts`. It appears in the Cases list by itself. Every case starts at its scene, with three or four settings there, three to five places to unlock, eight to ten people to interview, three to five of whom can become suspects, and about 30 to 40 minutes of play. Names of pictures, portraits and recordings must be different from every other case’s (a test checks this).

## Credits

3D models and textures: [Poly Haven](https://polyhaven.com) (CC0). Fonts: Archivo, Newsreader, Courier Prime, Kalam (SIL Open Font License). The photographic portraits were generated with Gemini. Everything else was made for this game. All people, places and events are invented.

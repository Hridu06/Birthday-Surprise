# Birthday Surprise

An interactive birthday story in eight chapters, made by a big brother for his little brother. Each chapter fills the screen and has to be finished before the next one unlocks.

Built with React, TypeScript, Vite, Tailwind CSS v4, Motion, Lucide and Canvas Confetti. There is no backend.

## Run it

```bash
npm install
npm run dev       # develop at http://localhost:5173
npm run lint      # check the code
npm run build     # type-check and build into dist/
npm run preview   # try the production build
```

## Make it yours

All personal content is in [`src/data/birthdayData.ts`](src/data/birthdayData.ts). Search that file for `REPLACE` to find every placeholder.

| What | Field |
| --- | --- |
| His name | `brotherName` |
| Date of birth (`'2012-03-14'`), or `null` to hide it | `birthDate`, `birthDateNote` |
| Portrait and greeting | `profilePhoto`, `greeting` |
| Photos and captions | `memories` |
| Questions, answers and score messages | `quiz` |
| The letter | `letter` |
| The gift | `gift` |
| Closing words | `finale` |
| Music, sounds and volume | `audio` |

Most text comes in pairs, `{ en: '…', bn: '…' }`, so update both languages. Text that is the same in both can be a plain string, such as `brotherName: 'Rafi'`.

Headings, hints and button labels are in [`src/data/interfaceText.ts`](src/data/interfaceText.ts), also in both languages.

### Language

The **BN / EN** switch at the top right changes the whole site between Bangla and English. It starts in English and remembers the choice in that browser.

### Photos

1. Copy your photos into `src/assets/images/`.
2. Change the import paths at the top of `birthdayData.ts`, for example:

   ```ts
   import memory01 from '../assets/images/memory-01.jpg'
   ```

3. Update each photo's `alt` and `caption`.

Memory photos are cropped to a square and the portrait to 4:5. If a face is cut off, add `position: '50% 20%'` to move the crop. Resize large phone photos to about 1200 px wide so the site loads quickly. Add or remove entries in `memories` to change the number of photos.

To add a video to the memories, copy it into `src/assets/video/`, import it in `birthdayData.ts`, and add `video: yourVideo` to an entry. Its `src` is then the picture shown before the video plays. Use MP4 (H.264), so it plays in every browser.

### Quiz

`correctIndex` counts from 0, so `2` means the third option. Options within one question must be different from each other. If you change the number of questions, adjust `minScore` in `verdicts` to match.

### Secret gift

`title` and `message` are always shown. Add `media` to include a picture or a video:

```ts
media: { type: 'image', src: giftPhoto, alt: 'Your new bike' }
media: { type: 'video', src: giftVideo, label: 'A message from the family' }
```

Import the file at the top of `birthdayData.ts`, the same way as the photos. Background music pauses while a video plays.

### Music and sounds

Replace any file in `src/assets/audio/` and keep its name. The included sounds were generated for this project, and the music is a music-box version of "Happy Birthday to You". If you use another song, make sure you have the right to share it.

## Before you give it to him

- Play it from start to finish on the phone he will use.
- Press the restart button at the top right, so he begins at chapter one. Progress is saved separately in each browser.

## Publish on Vercel

Import the repository at [vercel.com/new](https://vercel.com/new), or run `npx vercel` in this folder. Vercel detects Vite, so no settings are needed.

Anyone with the link can open the site, including the photos and the letter. It asks search engines not to list it, but it has no password.

## How it is organised

```text
src/
├── assets/        photos and audio
├── components/
│   ├── animations/  star field, fireworks, balloons, cake, gift box
│   ├── chapters/    one file per chapter
│   └── common/      buttons, top controls, progress constellation
├── context/       journey progress, audio and language
├── data/          birthdayData.ts (personal content), interfaceText.ts (labels), chapters.ts (order and skies)
├── hooks/
├── layouts/       JourneyLayout, the shared stage and transitions
├── types/
└── utils/
```

Fonts (Gloock, Figtree and Caveat, with Noto Bengali and Atma for Bangla) are installed from npm and served with the site.

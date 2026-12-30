export type Language = 'en' | 'bn'

/** The same shape as T, where any text or list may be split into { en, bn }. */
export type Localizable<T> = T extends string
  ? T | Record<Language, T>
  : T extends (infer Item)[]
    ? Localizable<Item>[] | Record<Language, Item[]>
    : T extends object
      ? { [Key in keyof T]: Localizable<T[Key]> }
      : T

export interface MemoryPhoto {
  src: string
  /** Makes this a video. `src` is then the picture shown before it plays. */
  video?: string
  /** Describes the photo for screen readers. */
  alt: string
  caption: string
  /** CSS object-position, for photos whose subject is off-centre. e.g. "50% 20%" */
  position?: string
}

export interface QuizQuestion {
  question: string
  options: string[]
  /** Index of the right answer in `options`, starting at 0. */
  correctIndex: number
  correctNote: string
  wrongNote: string
}

export interface QuizVerdict {
  /** The lowest score that earns this verdict. */
  minScore: number
  title: string
  message: string
}

export interface LetterContent {
  salutation: string
  paragraphs: string[]
  signOff: string
  signature: string
}

export type GiftMedia =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; src: string; label: string; poster?: string }

export interface SecretGiftContent {
  title: string
  message: string
  media?: GiftMedia
}

export type SoundName =
  | 'open'
  | 'tap'
  | 'pop'
  | 'blow'
  | 'correct'
  | 'wrong'
  | 'celebrate'
  | 'firework'

export interface AudioConfig {
  music: string
  /** 0 to 1 */
  musicVolume: number
  /** 0 to 1 */
  soundVolume: number
  sounds: Record<SoundName, string>
}

/** The personal content in one language. */
export interface BirthdayContent {
  brotherName: string
  /** YYYY-MM-DD, or null to leave the date out. */
  birthDate: string | null
  birthDateNote: string
  profilePhoto: { src: string; alt: string; position?: string }
  greeting: string
  memories: MemoryPhoto[]
  quiz: { questions: QuizQuestion[]; verdicts: QuizVerdict[] }
  letter: LetterContent
  gift: SecretGiftContent
  finale: { quote: string; wish: string }
}

/** What birthdayData.ts holds: the content in both languages, plus the audio. */
export type BirthdayData = Localizable<BirthdayContent> & { audio: AudioConfig }

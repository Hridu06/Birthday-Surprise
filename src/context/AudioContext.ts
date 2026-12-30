import { createContext } from 'react'
import type { SoundName } from '../types'

export interface AudioValue {
  musicPlaying: boolean
  soundsOn: boolean
  /** Starts the music unless it was paused by choice. Call from a click or key press. */
  startMusic: () => void
  /** Pauses for something else, such as a video, without changing his preference. */
  pauseMusic: () => void
  toggleMusic: () => void
  toggleSounds: () => void
  play: (sound: SoundName) => void
}

export const AudioContext = createContext<AudioValue | null>(null)

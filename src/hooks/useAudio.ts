import { use } from 'react'
import { AudioContext } from '../context/AudioContext'

export function useAudio() {
  const audio = use(AudioContext)
  if (!audio) throw new Error('useAudio must be used inside AudioProvider')
  return audio
}

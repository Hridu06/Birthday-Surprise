import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { birthdayData } from '../data/birthdayData'
import type { SoundName } from '../types'
import { readStorage, writeStorage } from '../utils/storage'
import { AudioContext, type AudioValue } from './AudioContext'

const STORAGE_KEY = 'birthday-audio'
const { music, musicVolume, soundVolume, sounds } = birthdayData.audio

interface AudioPreferences {
  music: boolean
  sounds: boolean
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<AudioPreferences>(() => ({
    music: true,
    sounds: true,
    ...readStorage<Partial<AudioPreferences>>(STORAGE_KEY),
  }))
  const [musicPlaying, setMusicPlaying] = useState(false)
  const track = useRef<HTMLAudioElement | null>(null)

  useEffect(() => writeStorage(STORAGE_KEY, preferences), [preferences])

  const playMusic = useCallback(() => {
    if (!track.current) {
      const audio = new Audio(music)
      audio.loop = true
      audio.volume = musicVolume
      audio.addEventListener('play', () => setMusicPlaying(true))
      audio.addEventListener('pause', () => setMusicPlaying(false))
      track.current = audio
    }
    // Rejects if the file is missing or the browser blocks it. The story goes on without music.
    track.current.play().catch(() => setMusicPlaying(false))
  }, [])

  // Pause while the tab is hidden, and pick up again when he comes back.
  useEffect(() => {
    let resume = false
    const onVisibilityChange = () => {
      if (document.hidden) {
        resume = track.current ? !track.current.paused : false
        track.current?.pause()
      } else if (resume) {
        playMusic()
      }
    }
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange)
      track.current?.pause()
    }
  }, [playMusic])

  const startMusic = useCallback(() => {
    if (preferences.music) playMusic()
  }, [preferences.music, playMusic])

  const pauseMusic = useCallback(() => track.current?.pause(), [])

  const toggleMusic = useCallback(() => {
    if (musicPlaying) track.current?.pause()
    else playMusic()
    setPreferences((p) => ({ ...p, music: !musicPlaying }))
  }, [musicPlaying, playMusic])

  const toggleSounds = useCallback(
    () => setPreferences((p) => ({ ...p, sounds: !p.sounds })),
    [],
  )

  const soundsOn = preferences.sounds
  const play = useCallback(
    (name: SoundName) => {
      if (!soundsOn) return
      const sound = new Audio(sounds[name])
      sound.volume = name === 'firework' ? soundVolume * 0.4 : soundVolume
      sound.play().catch(() => {})
    },
    [soundsOn],
  )

  const value = useMemo<AudioValue>(
    () => ({ musicPlaying, soundsOn, startMusic, pauseMusic, toggleMusic, toggleSounds, play }),
    [musicPlaying, soundsOn, startMusic, pauseMusic, toggleMusic, toggleSounds, play],
  )

  return <AudioContext value={value}>{children}</AudioContext>
}

import { Bell, BellOff, Pause, Play, RotateCcw } from 'lucide-react'
import { useRef, type ComponentProps } from 'react'
import { useAudio } from '../../hooks/useAudio'
import { useJourney } from '../../hooks/useJourney'
import { useLanguage } from '../../hooks/useLanguage'
import { LanguageSwitch } from './LanguageSwitch'

function IconButton({ label, ...props }: ComponentProps<'button'> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className="grid size-11 place-items-center rounded-full text-snow/75 transition hover:bg-snow/10 hover:text-snow active:scale-90"
      {...props}
    />
  )
}

export function JourneyControls({ title }: { title: string }) {
  const { musicPlaying, soundsOn, toggleMusic, toggleSounds } = useAudio()
  const { unlocked, restart } = useJourney()
  const { controls } = useLanguage().text
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between gap-4 p-3 pl-6">
      <p aria-hidden className="truncate text-sm text-snow/70">
        {title}
      </p>
      <div className="pointer-events-auto flex shrink-0">
        <LanguageSwitch />
        <IconButton label={musicPlaying ? controls.pauseMusic : controls.playMusic} onClick={toggleMusic}>
          {musicPlaying ? <Pause size={19} /> : <Play size={19} />}
        </IconButton>
        <IconButton
          label={soundsOn ? controls.soundsOff : controls.soundsOn}
          onClick={toggleSounds}
        >
          {soundsOn ? <Bell size={19} /> : <BellOff size={19} />}
        </IconButton>
        {unlocked > 0 && (
          <IconButton label={controls.restart} onClick={() => dialog.current?.showModal()}>
            <RotateCcw size={19} />
          </IconButton>
        )}
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="restart-title"
        className="pointer-events-auto m-auto w-[min(88vw,24rem)] rounded-3xl bg-snow p-8 text-center text-navy shadow-2xl backdrop:bg-navy/80"
      >
        <h2 id="restart-title" className="font-display text-2xl">
          {controls.restartTitle}
        </h2>
        <p className="mt-3 text-navy/75">{controls.restartNote}</p>
        <form method="dialog" className="mt-7 flex justify-center gap-3">
          <button className="rounded-full px-5 py-3 font-semibold hover:bg-navy/5">{controls.keepGoing}</button>
          <button
            className="rounded-full bg-royal px-5 py-3 font-semibold text-snow transition hover:brightness-110"
            onClick={restart}
          >
            {controls.startAgain}
          </button>
        </form>
      </dialog>
    </div>
  )
}

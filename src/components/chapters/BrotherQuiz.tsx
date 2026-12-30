import { Check, X } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'
import { useAudio } from '../../hooks/useAudio'
import { useJourney } from '../../hooks/useJourney'
import { useLanguage } from '../../hooks/useLanguage'
import { burst, cannons } from '../../utils/confetti'
import { QuietButton } from '../common/QuietButton'
import { TagButton } from '../common/TagButton'

const STAR = 'M0-11L3.2-3.6 11-3 5 2.2 6.9 10 0 5.8-6.9 10-5 2.2-11-3-3.2-3.6Z'

const focusOnMount = (element: HTMLElement | null) => element?.focus({ preventScroll: true })

function ScoreStars({ results, total, large = false }: { results: boolean[]; total: number; large?: boolean }) {
  return (
    <div aria-hidden className={`flex ${large ? 'gap-3' : 'gap-2'}`}>
      {Array.from({ length: total }, (_, i) => (
        <motion.svg
          key={i}
          viewBox="-12 -12 24 24"
          className={large ? 'size-[clamp(2.75rem,9vw,5rem)]' : 'size-7'}
          initial={false}
          animate={results[i] ? { scale: [1, 1.6, 1], rotate: [0, 72] } : { scale: 1 }}
          transition={{ duration: 0.6, delay: large ? i * 0.15 : 0 }}
        >
          <path
            d={STAR}
            fill={results[i] ? '#FBBF24' : i < results.length ? '#475577' : 'transparent'}
            stroke={results[i] ? '#FBBF24' : '#8391b0'}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </motion.svg>
      ))}
    </div>
  )
}

export function BrotherQuiz() {
  const { complete, goNext } = useJourney()
  const { play } = useAudio()
  const { content, text } = useLanguage()
  const { questions, verdicts } = content.quiz
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [results, setResults] = useState<boolean[]>([])

  const finished = index >= questions.length
  const score = results.filter(Boolean).length

  const answer = (option: number) => {
    if (selected !== null) return
    const right = option === questions[index].correctIndex
    setSelected(option)
    setResults([...results, right])
    play(right ? 'correct' : 'wrong')
    if (right) burst(0.5, 0.6, 70)
  }

  const next = () => {
    setSelected(null)
    setIndex(index + 1)
    if (index + 1 === questions.length) {
      complete()
      play('celebrate')
      cannons()
    }
  }

  const replay = () => {
    setIndex(0)
    setSelected(null)
    setResults([])
  }

  if (finished) {
    const verdict = verdicts.find(({ minScore }) => score >= minScore) ?? verdicts[verdicts.length - 1]
    return (
      <div className="stage gap-6 text-center">
        <ScoreStars results={results} total={questions.length} large />
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <h1
            ref={focusOnMount}
            tabIndex={-1}
            className="font-display text-[clamp(2.4rem,8vw,5.5rem)] leading-none outline-none"
          >
            {verdict.title}
          </h1>
          <p className="mt-5 text-xl text-snow/85">
            {text.quiz.score(score, questions.length)} {verdict.message}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <TagButton onClick={goNext}>{text.quiz.continue}</TagButton>
            <QuietButton onClick={replay}>{text.quiz.again}</QuietButton>
          </div>
        </motion.div>
      </div>
    )
  }

  const { question, options, correctIndex, correctNote, wrongNote } = questions[index]
  const right = selected === correctIndex

  return (
    <div className="stage">
      <div className="w-full max-w-4xl">
        <ScoreStars results={results} total={questions.length} />
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -70 }}
            transition={{ duration: 0.35 }}
          >
            <h1
              ref={focusOnMount}
              tabIndex={-1}
              className="mt-3 font-display sm:mt-5 text-[clamp(1.9rem,min(6vw,8dvh),4.25rem)] leading-[1.08] outline-none"
            >
              <span className="sr-only">
                {text.quiz.question(index + 1, questions.length)}{' '}
              </span>
              {question}
            </h1>

            <div className="mt-[clamp(1.25rem,4dvh,3rem)] grid gap-2.5 sm:grid-cols-2 sm:gap-4">
              {options.map((option, i) => {
                const isRight = selected !== null && i === correctIndex
                const isWrong = selected === i && !right
                return (
                  <motion.button
                    key={i}
                    type="button"
                    aria-disabled={selected !== null}
                    onClick={() => answer(i)}
                    animate={isWrong ? { x: [0, -10, 10, -6, 6, 0] } : isRight ? { scale: [1, 1.05, 1] } : {}}
                    transition={{ duration: 0.45 }}
                    className={`flex min-h-12 items-center justify-between gap-3 rounded-full border-2 px-6 py-2 sm:min-h-14 text-left text-lg font-semibold transition-colors duration-300 ${
                      isRight
                        ? 'border-gold bg-gold text-navy'
                        : isWrong
                          ? 'border-[#8391b0] bg-[#2a3350] text-snow'
                          : selected !== null
                            ? 'cursor-default border-snow/15 text-snow/50'
                            : 'border-royal bg-royal/25 hover:bg-royal'
                    }`}
                  >
                    {option}
                    {isRight && <Check aria-label={text.quiz.rightAnswer} className="shrink-0" />}
                    {isWrong && <X aria-label={text.quiz.yourAnswer} className="shrink-0" />}
                  </motion.button>
                )
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-4 flex min-h-29 flex-col items-start gap-3 sm:mt-6 sm:min-h-16 sm:flex-row sm:items-center sm:justify-between">
          <p aria-live="polite" className="text-lg text-snow/90">
            {selected !== null && (right ? correctNote : wrongNote)}
          </p>
          {selected !== null && (
            <TagButton
              autoFocus
              onClick={next}
              className="shrink-0"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {index + 1 === questions.length ? text.quiz.seeScore : text.quiz.next}
            </TagButton>
          )}
        </div>
      </div>
    </div>
  )
}

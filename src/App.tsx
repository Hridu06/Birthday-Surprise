import { MotionConfig } from 'motion/react'
import { AudioProvider } from './context/AudioProvider'
import { JourneyProvider } from './context/JourneyProvider'
import { LanguageProvider } from './context/LanguageProvider'
import { chapters } from './data/chapters'
import { JourneyLayout } from './layouts/JourneyLayout'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AudioProvider>
          <JourneyProvider total={chapters.length}>
            <JourneyLayout />
          </JourneyProvider>
        </AudioProvider>
      </LanguageProvider>
    </MotionConfig>
  )
}

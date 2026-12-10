import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AirmailEnvelope, EnvelopePhase } from './components/AirmailEnvelope';
import { LetterSheet } from './components/LetterSheet';
import { LiteraryMapView } from './components/LiteraryMapView';

type AppStage = EnvelopePhase | 'map';

export default function App() {
  const [stage, setStage] = useState<AppStage>('sealed');
  const [reducedMotion, setReducedMotion] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const handleChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const handleOpenLetter = () => {
    if (stage !== 'sealed') return;
    clearTimers();

    if (reducedMotion) {
      setStage('letter');
      return;
    }

    // 1. Flip envelope to back
    setStage('flipping');

    // 2. Open triangular top flap
    const t1 = window.setTimeout(() => {
      setStage('flap-open');
    }, 680);

    // 3. Slide tucked letter upward out of envelope
    const t2 = window.setTimeout(() => {
      setStage('rising');
    }, 1220);

    // 4. Present full readable editorial letter sheet
    const t3 = window.setTimeout(() => {
      setStage('letter');
    }, 1920);

    timersRef.current = [t1, t2, t3];
  };

  const handleOpenMap = () => {
    clearTimers();
    setStage('map');
  };

  const handleReadLetterAgain = () => {
    clearTimers();
    setStage('letter');
  };

  const handleReturnToEnvelope = () => {
    clearTimers();
    setStage('sealed');
  };

  if (stage === 'map') {
    return (
      <LiteraryMapView
        reducedMotion={reducedMotion}
        onReadLetterAgain={handleReadLetterAgain}
        onReturnToEnvelope={handleReturnToEnvelope}
      />
    );
  }

  return (
    <main className="min-h-screen w-full bg-[#F5F3EE] text-[#242825] flex flex-col items-center justify-center px-4 py-10 sm:px-8 sm:py-16 overflow-x-hidden">
      <div className="w-full max-w-[960px] mx-auto flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {stage !== 'letter' ? (
            <motion.div
              key="envelope-stage"
              className="w-full"
              initial={false}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 18, transition: { duration: 0.3 } }
              }
            >
              <AirmailEnvelope
                phase={stage}
                reducedMotion={reducedMotion}
                onOpenClick={handleOpenLetter}
              />
            </motion.div>
          ) : (
            <motion.div
              key="letter-stage"
              className="w-full"
              initial={reducedMotion ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0.01 : 0.25 }}
            >
              <LetterSheet
                reducedMotion={reducedMotion}
                onOpenMap={handleOpenMap}
                onReturnToEnvelope={handleReturnToEnvelope}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

import { AnimatePresence, motion } from 'framer-motion';

interface LoadingScreenProps {
  visible: boolean;
}

export function LoadingScreen({ visible }: LoadingScreenProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.55, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#070A14]"
          aria-label="Loading portfolio"
        >
          <div className="absolute inset-0 cyber-grid opacity-30 pointer-events-none" />
          <div
            className="absolute w-[340px] h-[340px] rounded-full blur-[120px] opacity-30 pointer-events-none"
            style={{ background: 'radial-gradient(circle, #9747FF 0%, #21D4FD 60%, transparent 100%)' }}
          />

          <div className="relative flex flex-col items-center gap-6">
            {/* Orbital loader */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#21D4FD] border-r-[#9747FF]"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 2.1, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-3 rounded-full border border-transparent border-b-[#E879F9] border-l-[#258BFF]"
              />
              <span className="font-heading text-xl font-bold tracking-wider gradient-text-brand">
                SP
              </span>
            </div>

            <div className="text-center space-y-2">
              <p className="font-heading text-lg tracking-[0.22em] text-[#F4F6FF] uppercase">
                Saikumari Pilli
              </p>
              <p className="font-mono text-xs text-[#21D4FD] tracking-widest uppercase">
                Initializing 3D Backend Environment
              </p>
            </div>

            <div className="w-48 h-1 rounded-full bg-[#151D33] overflow-hidden border border-[#96a0dc]/20">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#9747FF] via-[#258BFF] to-[#21D4FD]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

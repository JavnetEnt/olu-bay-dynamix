import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const STAGES = [
  '1. Feeding Sand & Cement Mix',
  '2. Vibro-Compacting Mold',
  '3. Ejecting Fresh Concrete Blocks'
];

export default function BlockMachineAnimation() {
  const [stageIndex, setStageIndex] = useState(0);
  const [blocksProduced, setBlocksProduced] = useState(3240);

  useEffect(() => {
    const stageTimer = setInterval(() => {
      setStageIndex((prev) => (prev + 1) % STAGES.length);
    }, 2400);

    const counterTimer = setInterval(() => {
      setBlocksProduced((prev) => prev + 3);
    }, 2400);

    return () => {
      clearInterval(stageTimer);
      clearInterval(counterTimer);
    };
  }, []);

  const isCompacting = stageIndex === 1;
  const isEjecting = stageIndex === 2;

  return (
    <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-6 shadow-2xl">
      <div className="flex items-center justify-between gap-2 mb-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-amber-400 font-semibold">
            Live Rig Simulation • Abuja Dispatch Unit
          </p>
          <h3 className="text-lg font-bold text-white mt-0.5">
            {STAGES[stageIndex]}
          </h3>
        </div>
        <span className="bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-mono px-3 py-1 rounded-full">
          {blocksProduced.toLocaleString()} blocks
        </span>
      </div>

      {/* Animated Block Machine Stage */}
      <div className="relative h-64 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex flex-col justify-end p-4">
        {/* Top Hopper */}
        <div className="mx-auto w-28 h-10 bg-amber-500/90 clip-hopper rounded-t-md border-b-4 border-amber-700 flex items-center justify-center text-[10px] font-bold text-slate-950 uppercase tracking-tight">
          Mix Hopper
        </div>

        {/* Falling Aggregate / Mix Particles in Stage 0 */}
        {stageIndex === 0 && (
          <div className="flex justify-center gap-3 my-1 h-6">
            {[0, 1, 2].map((dot) => (
              <motion.span
                key={dot}
                initial={{ y: -8, opacity: 0 }}
                animate={{ y: 18, opacity: [0, 1, 0] }}
                transition={{
                  duration: 0.9,
                  repeat: Infinity,
                  delay: dot * 0.22,
                  ease: 'easeIn'
                }}
                className="w-2.5 h-2.5 rounded-full bg-amber-300 inline-block"
              />
            ))}
          </div>
        )}

        {/* Press Head & Mold Assembly */}
        <motion.div
          animate={
            isCompacting
              ? { y: 10, x: [-2, 2, -2, 2, 0] }
              : { y: 0, x: 0 }
          }
          transition={
            isCompacting
              ? {
                  y: { duration: 0.35 },
                  x: { duration: 0.25, repeat: Infinity }
                }
              : { duration: 0.4 }
          }
          className="mx-auto w-44 bg-slate-700 border-2 border-slate-500 rounded-lg p-2.5 relative z-10"
        >
          <div className="flex items-center justify-between text-[10px] text-slate-300 font-mono mb-1.5">
            <span>VIBRO-PRESS</span>
            <span className={isCompacting ? 'text-amber-400 font-bold' : 'text-slate-400'}>
              {isCompacting ? 'ACTIVE' : 'READY'}
            </span>
          </div>

          {/* 3 Mold Cavities */}
          <div className="grid grid-cols-3 gap-1.5 h-10 bg-slate-900 p-1.5 rounded border border-slate-600">
            {[0, 1, 2].map((cavity) => (
              <div
                key={cavity}
                className="bg-slate-600/70 rounded-xs border border-slate-500/50"
              />
            ))}
          </div>
        </motion.div>

        {/* Ejected Blocks Sliding Along Conveyor / Pallet */}
        <div className="mt-2 h-10 flex items-center justify-center relative">
          <motion.div
            key={blocksProduced}
            initial={{ x: -30, opacity: 0.4 }}
            animate={{
              x: isEjecting ? 48 : 0,
              opacity: 1
            }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="flex gap-2"
          >
            {[0, 1, 2].map((block) => (
              <div
                key={block}
                className="w-9 h-6 bg-stone-400 border border-stone-500 rounded-xs shadow-inner flex items-center justify-center"
              >
                <span className="w-4 h-3 bg-stone-600/40 rounded-2xs" />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Ground / Pallet Base */}
        <div className="w-full h-3 bg-slate-800 border-t border-slate-700 rounded-full mt-1" />
      </div>

      <p className="text-xs text-slate-400 mt-3 leading-relaxed">
        On-site molding in Abuja and neighboring states cuts block transport breakage while keeping daily output steady.
      </p>
    </div>
  );
}
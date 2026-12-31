import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import type { ArchitectureStep } from '../types';

const toneClasses: Record<ArchitectureStep['tone'], string> = {
  blue: 'border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-200',
  emerald: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-200',
  violet: 'border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-200',
  amber: 'border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-200',
  cyan: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:text-cyan-200',
  rose: 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-200',
};

export function ArchitectureFlow({ steps }: { steps: ArchitectureStep[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {steps.map((step, idx) => (
        <div key={step.label} className="flex items-center gap-2">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`rounded-xl border px-3 py-2 min-w-[125px] ${toneClasses[step.tone]}`}
          >
            <p className="text-xs font-semibold leading-tight">{step.label}</p>
            <p className="mt-0.5 text-[11px] opacity-80">{step.sublabel}</p>
          </motion.div>
          {idx < steps.length - 1 && (
            <motion.span
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, delay: idx * 0.2 }}
              className="text-slate-400 dark:text-slate-500"
            >
              <ArrowRight className="h-4 w-4" />
            </motion.span>
          )}
        </div>
      ))}
    </div>
  );
}

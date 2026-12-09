import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAdaptivePerformance } from '../../lib/smartMotion';

interface AnimatedMetricValueProps {
  /** Already-formatted financial value. Never parse or round this display string. */
  value: string;
  className?: string;
}

/**
 * Per-character odometer transition. Formatting, Persian digits, separators and
 * precision remain owned by the accounting formatter; this component only animates glyphs.
 */
export const AnimatedMetricValue: React.FC<AnimatedMetricValueProps> = ({
  value,
  className = '',
}) => {
  const { renderQuality, effectiveTier, hardwareHint } = useAdaptivePerformance();
  const skipMotion =
    renderQuality === 'max_performance' ||
    effectiveTier === 'eco' ||
    hardwareHint.prefersReducedMotion;

  if (skipMotion) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span className={'inline-flex items-baseline tabular-nums ' + className} aria-label={value}>
      <AnimatePresence initial={false} mode="popLayout">
        {Array.from(value).map((char, index) => {
          const isDigit = /[0-9۰-۹٠-٩]/.test(char);
          if (!isDigit) {
            return <span key={'static-' + index + '-' + char} aria-hidden="true">{char}</span>;
          }
          return (
            <span key={'digit-slot-' + index} className="relative inline-block overflow-hidden align-baseline" aria-hidden="true">
              <AnimatePresence initial={false} mode="popLayout">
                <motion.span
                  key={char}
                  className="inline-block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-105%', opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 38, mass: 0.55 }}
                >
                  {char}
                </motion.span>
              </AnimatePresence>
            </span>
          );
        })}
      </AnimatePresence>
    </span>
  );
};

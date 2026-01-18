import React from 'react';
import GridCell from './GridCell';
import styles from './GridDemo.module.css';

interface ProgressBarProps {
  label: string;
  value: number; // 0-100
  variant?: 'blue' | 'pink' | 'green';
}

const ProgressBar: React.FC<ProgressBarProps> = ({ label, value, variant = 'blue' }) => {
  const clampedValue = Math.min(100, Math.max(0, value));

  return (
    <GridCell variant={variant}>
      <div className={styles.progressBar}>
        <div className={styles.progressLabel}>
          <span>{label}</span>
          <span className={styles.progressPercent}>{clampedValue}%</span>
        </div>
        <div className={styles.progressTrack}>
          <div className={styles.progressFill} style={{ width: `${clampedValue}%` }} />
        </div>
      </div>
    </GridCell>
  );
};

export default ProgressBar;

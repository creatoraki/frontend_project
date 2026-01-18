import React from 'react';
import GridCell from './GridCell';
import styles from './GridDemo.module.css';

interface StatusIndicatorProps {
  status: string;
  shape?: 'circle' | 'square';
  variant?: 'blue' | 'pink' | 'green';
}

const StatusIndicator: React.FC<StatusIndicatorProps> = ({
  status,
  shape = 'circle',
  variant = 'green'
}) => {
  return (
    <GridCell variant={variant}>
      <div className={styles.statusIndicator}>
        <div className={`${styles.statusDot} ${shape === 'square' ? styles.statusSquare : ''}`} />
        <div className={styles.statusText}>{status}</div>
      </div>
    </GridCell>
  );
};

export default StatusIndicator;

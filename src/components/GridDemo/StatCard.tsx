import React from 'react';
import GridCell from './GridCell';
import styles from './GridDemo.module.css';

interface StatCardProps {
  title: string;
  value: string | number;
  variant?: 'blue' | 'pink' | 'green';
}

const StatCard: React.FC<StatCardProps> = ({ title, value, variant = 'blue' }) => {
  return (
    <GridCell variant={variant}>
      <div className={styles.statCard}>
        <div className={styles.statTitle}>{title}</div>
        <div className={styles.statValue}>{value}</div>
      </div>
    </GridCell>
  );
};

export default StatCard;

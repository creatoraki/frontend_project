import React from 'react';
import GridCell from './GridCell';
import styles from './GridDemo.module.css';

interface MiniChartProps {
  data: number[]; // Array of values (will be normalized to percentages)
  variant?: 'blue' | 'pink' | 'green';
}

const MiniChart: React.FC<MiniChartProps> = ({ data, variant = 'blue' }) => {
  const maxValue = Math.max(...data);
  const normalizedData = data.map(value => (value / maxValue) * 100);

  return (
    <GridCell variant={variant}>
      <div className={styles.miniChart}>
        <div className={styles.chartBars}>
          {normalizedData.map((height, index) => (
            <div
              key={index}
              className={styles.chartBar}
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </GridCell>
  );
};

export default MiniChart;

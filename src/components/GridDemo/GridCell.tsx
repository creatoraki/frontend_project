import React from 'react';
import styles from './GridDemo.module.css';

interface GridCellProps {
  children: React.ReactNode;
  variant?: 'blue' | 'pink' | 'green';
  className?: string;
}

const GridCell: React.FC<GridCellProps> = ({ children, variant, className }) => {
  const variantClass = variant ? styles[`gridCell${variant.charAt(0).toUpperCase() + variant.slice(1)}`] : '';

  return (
    <div className={`${styles.gridCell} ${variantClass} ${className || ''}`}>
      {children}
    </div>
  );
};

export default GridCell;

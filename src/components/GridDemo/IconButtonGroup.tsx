import React from 'react';
import GridCell from './GridCell';
import styles from './GridDemo.module.css';

interface IconButtonGroupProps {
  icons: string[]; // Array of icon characters or emojis
  variant?: 'blue' | 'pink' | 'green';
}

const IconButtonGroup: React.FC<IconButtonGroupProps> = ({ icons, variant = 'blue' }) => {
  return (
    <GridCell variant={variant}>
      <div className={styles.iconButtonGroup}>
        {icons.map((icon, index) => (
          <button key={index} className={styles.iconButton}>
            {icon}
          </button>
        ))}
      </div>
    </GridCell>
  );
};

export default IconButtonGroup;

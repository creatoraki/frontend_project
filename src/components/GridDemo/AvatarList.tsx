import React from 'react';
import GridCell from './GridCell';
import styles from './GridDemo.module.css';

interface AvatarListProps {
  avatars: string[]; // Array of initials or single letters
  variant?: 'blue' | 'pink' | 'green';
}

const AvatarList: React.FC<AvatarListProps> = ({ avatars, variant = 'pink' }) => {
  return (
    <GridCell variant={variant}>
      <div className={styles.avatarList}>
        {avatars.map((initial, index) => (
          <div key={index} className={styles.avatar}>
            {initial}
          </div>
        ))}
      </div>
    </GridCell>
  );
};

export default AvatarList;

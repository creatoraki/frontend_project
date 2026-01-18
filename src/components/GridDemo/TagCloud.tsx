import React from 'react';
import GridCell from './GridCell';
import styles from './GridDemo.module.css';

interface TagCloudProps {
  tags: string[];
  variant?: 'blue' | 'pink' | 'green';
}

const TagCloud: React.FC<TagCloudProps> = ({ tags, variant = 'pink' }) => {
  return (
    <GridCell variant={variant}>
      <div className={styles.tagCloud}>
        {tags.map((tag, index) => (
          <div key={index} className={styles.tag}>
            {tag}
          </div>
        ))}
      </div>
    </GridCell>
  );
};

export default TagCloud;

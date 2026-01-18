import React from 'react';
import GridCell from './GridCell';
import styles from './GridDemo.module.css';

interface RatingStarsProps {
  rating: number; // 0-5
  variant?: 'blue' | 'pink' | 'green';
}

const RatingStars: React.FC<RatingStarsProps> = ({ rating, variant = 'pink' }) => {
  const fullStars = Math.floor(rating);
  const stars = Array.from({ length: 5 }, (_, index) => index < fullStars);

  return (
    <GridCell variant={variant}>
      <div className={styles.ratingStars}>
        <div className={styles.stars}>
          {stars.map((filled, index) => (
            <span key={index} className={`${styles.star} ${!filled ? styles.starEmpty : ''}`}>
              ★
            </span>
          ))}
        </div>
        <div className={styles.ratingValue}>{rating.toFixed(1)} / 5.0</div>
      </div>
    </GridCell>
  );
};

export default RatingStars;

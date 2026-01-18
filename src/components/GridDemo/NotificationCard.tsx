import React from 'react';
import GridCell from './GridCell';
import styles from './GridDemo.module.css';

interface NotificationCardProps {
  icon: string;
  title: string;
  description: string;
  time: string;
  variant?: 'blue' | 'pink' | 'green';
}

const NotificationCard: React.FC<NotificationCardProps> = ({
  icon,
  title,
  description,
  time,
  variant = 'green'
}) => {
  return (
    <GridCell variant={variant}>
      <div className={styles.notificationCard}>
        <div className={styles.notificationIcon}>{icon}</div>
        <div className={styles.notificationContent}>
          <div className={styles.notificationTitle}>{title}</div>
          <div className={styles.notificationDesc}>{description}</div>
          <div className={styles.notificationTime}>{time}</div>
        </div>
      </div>
    </GridCell>
  );
};

export default NotificationCard;
